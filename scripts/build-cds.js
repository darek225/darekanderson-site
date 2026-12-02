#!/usr/bin/env node
/* CD RACK BUILDER (2026-12-01, cd-rack pass).
   One source of truth, re-runnable:
   1. Reads the seed list assets/cds.json — dead simple, edited by hand:
        [ { "artist": "...", "album": "...", "year": 1999, "note": "..." } ]
      "note" is optional and is Darek's own words only; it is carried
      through untouched and rendered only when present.
   2. Resolves each seed against the public iTunes Search API:
      album match -> artwork (600x600), then a lookup for the tracklist
      with each track's 30-second previewUrl.
   3. VERIFIES every preview URL actually serves audio (GET with a small
      Range header, checks status + content-type). Tracks whose previews
      fail are dropped and logged; an album left with zero playable
      tracks is dropped entirely and logged.
   4. Writes the resolved collection to assets/cds-data.json, which is
      what cds.html loads. The seed file is never modified.
   Run: node scripts/build-cds.js   (from the repo root) */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const SEED = path.join(ROOT, "assets", "cds.json");
const OUT = path.join(ROOT, "assets", "cds-data.json");

const API = "https://itunes.apple.com";

async function getJSON(url) {
  const r = await fetch(url, { headers: { "User-Agent": "darekanderson-site cd-rack builder" } });
  if (!r.ok) throw new Error("HTTP " + r.status + " for " + url);
  return r.json();
}

/* A preview counts as real only if a ranged GET comes back 200/206 with
   an audio content type and at least a few hundred bytes. */
async function verifyPreview(url) {
  try {
    const r = await fetch(url, {
      headers: { Range: "bytes=0-2047", "User-Agent": "darekanderson-site cd-rack builder" },
      redirect: "follow"
    });
    if (r.status !== 200 && r.status !== 206) return false;
    const ct = r.headers.get("content-type") || "";
    if (!/audio|mpeg|mp4|octet-stream/.test(ct)) return false;
    const buf = await r.arrayBuffer();
    return buf.byteLength >= 256;
  } catch (e) {
    return false;
  }
}

function norm(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

async function resolveAlbum(seed) {
  const wantA = norm(seed.artist), wantT = norm(seed.album);
  if (seed.collectionId) {
    const lookup = await getJSON(`${API}/lookup?id=${seed.collectionId}&entity=song&country=US`);
    return finishAlbum(seed, lookup);
  }
  const term = encodeURIComponent(seed.artist + " " + seed.album);
  const search = await getJSON(`${API}/search?term=${term}&entity=album&limit=10&country=US`);
  let hit = (search.results || []).find(
    r => norm(r.artistName) === wantA && norm(r.collectionName) === wantT
  );
  if (!hit) {
    hit = (search.results || []).find(
      r => norm(r.collectionName) === wantT && norm(r.artistName).includes(wantA.split(" ")[0])
    );
  }
  if (!hit) {
    // Fallback: walk the artist's album catalog and match on a
    // suffix-stripped title (catalog titles carry "(Remastered)" etc.,
    // and plain album search misses whole records — AJFA, FBD, FotL).
    const strip = s => norm(s).replace(/\b(remastered|remaster|deluxe|expanded|anniversary|edition|super|box set)\b/g, " ").replace(/\s+/g, " ").trim();
    const aRes = await getJSON(`${API}/search?term=${encodeURIComponent(seed.artist)}&entity=musicArtist&limit=5&country=US`);
    const cand = (aRes.results || []).find(r => norm(r.artistName) === wantA) || (aRes.results || [])[0];
    if (cand) {
      const cat = await getJSON(`${API}/lookup?id=${cand.artistId}&entity=album&limit=200&country=US`);
      const albums = (cat.results || []).filter(r => r.wrapperType === "collection");
      const scored = albums.map(r => {
        let sc = 0;
        if (strip(r.collectionName) === strip(seed.album)) sc += 4;
        if (seed.year && String(r.releaseDate || "").startsWith(String(seed.year))) sc += 2;
        if (/deluxe|expanded|anniversary|box set/i.test(r.collectionName)) sc -= 2;
        return { r, sc };
      }).filter(x => x.sc >= 4).sort((a, b) => b.sc - a.sc || a.r.trackCount - b.r.trackCount);
      if (scored.length) hit = scored[0].r;
    }
  }
  if (!hit) throw new Error("no iTunes album match");

  const lookup = await getJSON(`${API}/lookup?id=${hit.collectionId}&entity=song&country=US`);
  return finishAlbum(seed, lookup);
}

async function finishAlbum(seed, lookup) {
  const rows = lookup.results || [];
  const meta = rows.find(r => r.wrapperType === "collection");
  const songs = rows
    .filter(r => r.wrapperType === "track" && r.kind === "song")
    .sort((a, b) => (a.discNumber - b.discNumber) || (a.trackNumber - b.trackNumber));

  const tracks = [];
  for (const s of songs) {
    if (!s.previewUrl) { console.log(`  - drop "${s.trackName}": no previewUrl`); continue; }
    const ok = await verifyPreview(s.previewUrl);
    if (!ok) { console.log(`  - drop "${s.trackName}": preview failed verification`); continue; }
    tracks.push({
      n: tracks.length + 1,
      title: s.trackName,
      ms: s.trackTimeMillis || 30000,
      previewUrl: s.previewUrl
    });
  }
  if (!tracks.length) throw new Error("zero playable tracks after verification");

  const art = (meta && meta.artworkUrl100) || hit.artworkUrl100 || "";
  return {
    artist: (meta && meta.artistName) || hit.artistName,
    album: (meta && meta.collectionName) || hit.collectionName,
    year: seed.year || (meta ? new Date(meta.releaseDate).getFullYear() : null),
    genre: (meta && meta.primaryGenreName) || hit.primaryGenreName || "",
    artwork: art.replace(/\/\d+x\d+bb\.jpg$/, "/600x600bb.jpg"),
    note: seed.note || "",
    tracks
  };
}

(async function main() {
  const seeds = JSON.parse(fs.readFileSync(SEED, "utf8"));
  if (!Array.isArray(seeds)) throw new Error("assets/cds.json must be a JSON array");
  const albums = [];
  for (const seed of seeds) {
    console.log(`Resolving: ${seed.artist} — ${seed.album}`);
    try {
      const a = await resolveAlbum(seed);
      console.log(`  OK: ${a.tracks.length} verified tracks, art ${a.artwork ? "yes" : "MISSING"}`);
      albums.push(a);
    } catch (e) {
      console.log(`  DROPPED: ${e.message}`);
    }
  }
  const out = { builtAt: new Date().toISOString(), source: "iTunes Search API (30s previews)", albums };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`Wrote ${path.relative(ROOT, OUT)}: ${albums.length} album(s), ${albums.reduce((n, a) => n + a.tracks.length, 0)} verified preview track(s).`);
})().catch(e => { console.error("BUILD FAILED:", e); process.exit(1); });
