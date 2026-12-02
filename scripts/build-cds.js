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
const SPOTIFY = path.join(ROOT, "assets", "cds-spotify.json");

/* Genre taxonomy (cd-spotify pass): Spotify's connector exposes no genre
   fields, so genre comes from the iTunes album metadata and is normalized
   into this small bucket set (<= 10 incl. Other) for the rack's filter UI.
   Order matters: first matching rule wins ("Nu Metal" -> Metal, not Rock). */
const GENRE_RULES = [
  [/soundtrack|original score|musical/, "Soundtrack"],
  [/metal/, "Metal"],
  [/blues/, "Blues"],
  [/country|americana|bluegrass|folk/, "Country"],
  [/hip.?hop|rap|trap/, "Hip-Hop"],
  [/electronic|dance|house|techno|edm|big beat/, "Electronic"],
  [/jazz|swing|bebop/, "Jazz"],
  [/pop/, "Pop"],
  [/rock|alternative|punk|grunge|indie|singer|songwriter/, "Rock"]
];
function genreBucket(raw) {
  const g = String(raw || "").toLowerCase();
  for (const [re, bucket] of GENRE_RULES) if (re.test(g)) return bucket;
  return "Other";
}

function stripTitle(s) {
  return norm(s).replace(/\b(remastered|remaster|deluxe|expanded|anniversary|edition|legacy|super|box set)\b/g, " ").replace(/\s+/g, " ").trim();
}
function albumKey(artist, album) { return norm(artist) + " :: " + stripTitle(album); }
/* Looser second key: same stripped title + artist's first word. Catches
   billing variants like "Stevie Ray Vaughan" vs the seed's
   "Stevie Ray Vaughan & Double Trouble" for the same record. */
function albumKeyLoose(artist, album) { return norm(artist).split(" ")[0] + " :: " + stripTitle(album); }

/* Run async fn over items with a small concurrency cap, preserving order. */
async function mapPool(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, worker));
  return out;
}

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
    return finishAlbum(seed, lookup, null);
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
  return finishAlbum(seed, lookup, hit);
}

async function finishAlbum(seed, lookup, hit) {
  const rows = lookup.results || [];
  const meta = rows.find(r => r.wrapperType === "collection");
  const songs = rows
    .filter(r => r.wrapperType === "track" && r.kind === "song")
    .sort((a, b) => (a.discNumber - b.discNumber) || (a.trackNumber - b.trackNumber));

  const checked = await mapPool(songs, 6, async s => {
    if (!s.previewUrl) { console.log(`  - drop "${s.trackName}": no previewUrl`); return null; }
    const ok = await verifyPreview(s.previewUrl);
    if (!ok) { console.log(`  - drop "${s.trackName}": preview failed verification`); return null; }
    return s;
  });
  const tracks = checked.filter(Boolean).map((s, i) => ({
    n: i + 1,
    title: s.trackName,
    ms: s.trackTimeMillis || 30000,
    previewUrl: s.previewUrl
  }));
  if (!tracks.length) throw new Error("zero playable tracks after verification");

  const art = (meta && meta.artworkUrl100) || (hit && hit.artworkUrl100) || "";
  const rawGenre = (meta && meta.primaryGenreName) || (hit && hit.primaryGenreName) || "";
  const out = {
    artist: (meta && meta.artistName) || (hit && hit.artistName) || seed.artist,
    album: (meta && meta.collectionName) || (hit && hit.collectionName) || seed.album,
    year: seed.year || (meta ? new Date(meta.releaseDate).getFullYear() : null),
    genre: genreBucket(rawGenre),
    genreRaw: rawGenre,
    artwork: art.replace(/\/\d+x\d+bb\.jpg$/, "/600x600bb.jpg"),
    note: seed.note || "",
    source: seed.source || "seed",
    spotifyUrl: seed.spotifyUrl || null,
    tracks
  };
  if (seed.featured) { out.featured = true; out.badge = seed.badge || ""; if (seed.singleOf) out.singleOf = seed.singleOf; }
  return out;
}

/* Resolve one Spotify liked track to a playable 1-track "single" disc
   (the featured TOP SONG THIS WEEK) or to its parent album. */
async function searchSong(track) {
  const term = encodeURIComponent(track.artist + " " + track.title);
  const res = await getJSON(`${API}/search?term=${term}&entity=song&limit=10&country=US`);
  const wantT = norm(track.title), firstA = norm(track.artist).split(" ")[0];
  return (res.results || []).find(r => norm(r.trackName) === wantT && norm(r.artistName).includes(firstA)) || null;
}

async function resolveFeatured(track) {
  const hit = await searchSong(track);
  if (!hit) throw new Error("no iTunes song match");
  if (!hit.previewUrl || !(await verifyPreview(hit.previewUrl))) throw new Error("preview failed verification");
  const rawGenre = hit.primaryGenreName || "";
  return {
    artist: hit.artistName,
    album: hit.trackName,
    year: hit.releaseDate ? new Date(hit.releaseDate).getFullYear() : null,
    genre: genreBucket(rawGenre),
    genreRaw: rawGenre,
    artwork: (hit.artworkUrl100 || "").replace(/\/\d+x\d+bb\.jpg$/, "/600x600bb.jpg"),
    note: "",
    source: "spotify",
    spotifyUrl: track.spotifyUrl || null,
    featured: true,
    badge: "TOP SONG THIS WEEK",
    singleOf: hit.collectionName || "",
    tracks: [{ n: 1, title: hit.trackName, ms: hit.trackTimeMillis || 30000, previewUrl: hit.previewUrl }]
  };
}

(async function main() {
  const seeds = JSON.parse(fs.readFileSync(SEED, "utf8"));
  if (!Array.isArray(seeds)) throw new Error("assets/cds.json must be a JSON array");
  const albums = [];
  const seen = new Set();
  for (const seed of seeds) {
    console.log(`Resolving: ${seed.artist} — ${seed.album}`);
    try {
      const a = await resolveAlbum({ ...seed, source: "seed" });
      console.log(`  OK: ${a.tracks.length} verified tracks, art ${a.artwork ? "yes" : "MISSING"}`);
      albums.push(a);
      seen.add(albumKey(a.artist, a.album));
      seen.add(albumKeyLoose(a.artist, a.album));
    } catch (e) {
      console.log(`  DROPPED: ${e.message}`);
    }
  }

  /* ---- Spotify merge (assets/cds-spotify.json, from pull-spotify.js) ----
     Seeds always win: anything already on the rack is skipped. Spotify
     albums that resolve to zero playable tracks are dropped, same rule
     as seeds, and logged. */
  let featured = null;
  if (fs.existsSync(SPOTIFY)) {
    const sp = JSON.parse(fs.readFileSync(SPOTIFY, "utf8"));
    const candidates = [];
    const candSeen = new Set(seen);
    for (const row of [...(sp.savedAlbums || []), ...(sp.artistAlbums || [])]) {
      const k = albumKey(row.artist, row.album), kl = albumKeyLoose(row.artist, row.album);
      if (candSeen.has(k) || candSeen.has(kl)) continue;
      candSeen.add(k); candSeen.add(kl);
      candidates.push({ artist: row.artist, album: row.album, source: "spotify", spotifyUrl: row.spotifyUrl || null });
    }
    /* Albums behind his newest liked tracks (capped: the like list is a
       firehose; the newest ~40 tracks are the current taste window). */
    const MAX_LIKED_ALBUMS = 12;
    let likedAlbums = 0;
    for (const t of sp.likedTracks || []) {
      if (likedAlbums >= MAX_LIKED_ALBUMS) break;
      try {
        const hit = await searchSong(t);
        if (!hit || !hit.collectionName) continue;
        const k = albumKey(hit.artistName, hit.collectionName), kl = albumKeyLoose(hit.artistName, hit.collectionName);
        if (candSeen.has(k) || candSeen.has(kl)) continue;
        candSeen.add(k); candSeen.add(kl);
        candidates.push({ artist: hit.artistName, album: hit.collectionName, source: "spotify", spotifyUrl: null });
        likedAlbums++;
      } catch (e) { /* track lookup miss: skip silently, album pass logs enough */ }
    }
    console.log(`Spotify candidates: ${candidates.length} (${likedAlbums} from liked tracks)`);
    for (const cand of candidates) {
      console.log(`Resolving (spotify): ${cand.artist} — ${cand.album}`);
      try {
        const a = await resolveAlbum(cand);
        console.log(`  OK: ${a.tracks.length} verified tracks, genre ${a.genre}`);
        albums.push(a);
        seen.add(albumKey(a.artist, a.album));
        seen.add(albumKeyLoose(a.artist, a.album));
      } catch (e) {
        console.log(`  DROPPED: ${e.message}`);
      }
    }
    /* Featured: TOP SONG THIS WEEK single-track disc, first on the rack. */
    if (sp.featuredTrack) {
      console.log(`Resolving featured: ${sp.featuredTrack.artist} — ${sp.featuredTrack.title}`);
      try {
        const f = await resolveFeatured(sp.featuredTrack);
        featured = {
          label: "TOP SONG THIS WEEK",
          title: f.album, artist: f.artist, album: f.singleOf,
          genre: f.genre, spotifyUrl: f.spotifyUrl, pulledAt: sp.pulledAt || null
        };
        albums.unshift(f);
        console.log(`  OK: featured disc ready (${f.singleOf})`);
      } catch (e) {
        console.log(`  FEATURED DROPPED: ${e.message}`);
      }
    }
  }

  const out = {
    builtAt: new Date().toISOString(),
    source: "iTunes Search API (30s previews); album set = hand-picked seeds + Darek's Spotify (saved albums, saved artists, recent Liked Songs)",
    featured,
    albums
  };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`Wrote ${path.relative(ROOT, OUT)}: ${albums.length} album(s), ${albums.reduce((n, a) => n + a.tracks.length, 0)} verified preview track(s).`);
})().catch(e => { console.error("BUILD FAILED:", e); process.exit(1); });
