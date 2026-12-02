#!/usr/bin/env node
/* SPOTIFY PULL for the CD RACK (2026-12-02, cd-spotify pass).
   Reads Darek's Spotify through the connector CLI (/opt/hatch/bin/spotify-api)
   and writes assets/cds-spotify.json, which scripts/build-cds.js merges into
   the rack behind the hand-picked seeds in assets/cds.json.

   What the connector CLI actually exposes (verified 2026-12-02):
   - library --filter ALBUMS   -> every saved album (paginated)
   - library --filter ARTISTS  -> every saved/followed artist (paginated)
   - experience --id <artist>  -> that artist's Albums + Top Tracks sections
   - experience --id <Liked Songs collection> -> liked tracks, newest first
   It does NOT expose personal top-tracks / recently-played endpoints or
   artist genre fields, so:
   - "his artists' albums" = saved artists' discographies (first page each);
   - genre comes from iTunes album metadata at build time, not Spotify;
   - the featured "TOP SONG THIS WEEK" pick is the head of Liked Songs
     (his most recently liked track), refreshed on every pull.
   Run: node scripts/pull-spotify.js   (from the repo root) */
"use strict";
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "assets", "cds-spotify.json");
const CLI = "/opt/hatch/bin/spotify-api";

const MAX_ARTISTS = 40;        // discography expansion cap (1 experience call each)
const MAX_LIKED = 40;          // liked tracks kept (newest first)
const MAX_PAGES = 60;          // pagination safety cap per list

function call(args) {
  const out = execFileSync(CLI, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return JSON.parse(out);
}

function sectionItems(json) {
  /* First-page responses wrap items in sections[]; next-page responses
     are flat: { items: [...], next: <url> }. Handle both. */
  const items = [];
  let next = null;
  for (const it of (json && json.items) || []) items.push(it);
  if (json && json.next) next = json.next;
  for (const s of (json && json.sections) || []) {
    for (const it of s.items || []) items.push(it);
    if (s.next) next = s.next;
  }
  return { items, next };
}

/* Follow a paginated library list to the end (or the safety cap). */
function paginate(firstArgs) {
  let { items, next } = sectionItems(call(firstArgs));
  let pages = 1;
  while (next && pages < MAX_PAGES) {
    const r = sectionItems(call(["next-page", "--url", next]));
    items = items.concat(r.items);
    next = r.next;
    pages++;
  }
  return items;
}

function albumRow(it) {
  return {
    artist: it.subtitle || "",
    album: it.title || "",
    spotifyUrl: it.spotify_url || null,
    spotifyUri: it.spotify_uri || null
  };
}

(function main() {
  const status = call(["status"]);
  if (status.status !== "connected") throw new Error("Spotify is not connected (status: " + status.status + ")");

  /* ---- saved albums ---- */
  const savedAlbums = paginate(["library", "--filter", "ALBUMS"])
    .filter(it => (it.spotify_uri || "").startsWith("spotify:album:"))
    .map(albumRow);
  console.log(`Saved albums: ${savedAlbums.length}`);

  /* ---- saved artists -> their albums ---- */
  const artists = paginate(["library", "--filter", "ARTISTS"])
    .filter(it => (it.spotify_uri || "").startsWith("spotify:artist:"))
    .slice(0, MAX_ARTISTS)
    .map(it => ({ name: it.title || "", spotifyUri: it.spotify_uri, spotifyUrl: it.spotify_url || null }));
  console.log(`Saved artists (expanding first ${artists.length}): ...`);
  const artistAlbums = [];
  for (const a of artists) {
    try {
      const exp = call(["experience", "--id", a.spotifyUri]);
      for (const s of exp.sections || []) {
        if (s.title !== "Albums") continue;
        for (const it of s.items || []) {
          if ((it.spotify_uri || "").startsWith("spotify:album:")) {
            /* On an artist page the item subtitle is "2026 • ALBUM", not
               the artist — the artist is the page's owner. */
            artistAlbums.push({ artist: a.name, album: it.title || "", spotifyUrl: it.spotify_url || null, spotifyUri: it.spotify_uri || null });
          }
        }
      }
    } catch (e) {
      console.log(`  artist page failed for ${a.name}: ${e.message}`);
    }
  }
  console.log(`Artist-discography albums: ${artistAlbums.length}`);

  /* ---- Liked Songs: featured pick + recent likes ---- */
  const libAll = call(["library"]);
  const likedEntry = ((libAll.sections || [])[0]?.items || []).find(it => it.title === "Liked Songs");
  let likedTracks = [];
  if (likedEntry && likedEntry.spotify_uri) {
    let { items, next } = sectionItems(call(["experience", "--id", likedEntry.spotify_uri]));
    let pages = 1;
    while (items.length < MAX_LIKED && next && pages < 4) {
      const r = sectionItems(call(["next-page", "--url", next]));
      items = items.concat(r.items);
      next = r.next;
      pages++;
    }
    likedTracks = items.slice(0, MAX_LIKED).map(it => ({
      title: it.title || "",
      artist: it.subtitle || "",
      spotifyUrl: it.spotify_url || null,
      spotifyUri: it.spotify_uri || null
    }));
  }
  console.log(`Liked tracks (newest ${likedTracks.length}): ${likedTracks.length ? likedTracks[0].artist + " — " + likedTracks[0].title : "none"}`);

  const out = {
    pulledAt: new Date().toISOString(),
    source: "Spotify via /opt/hatch/bin/spotify-api (saved albums, saved artists' albums, Liked Songs)",
    featuredTrack: likedTracks[0] || null,
    savedAlbums,
    artistAlbums,
    likedTracks
  };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`Wrote ${path.relative(ROOT, OUT)}: ${savedAlbums.length} saved + ${artistAlbums.length} artist albums, featured = ${out.featuredTrack ? out.featuredTrack.artist + " — " + out.featuredTrack.title : "none"}.`);
})()
