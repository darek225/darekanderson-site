# CD SPOTIFY REPORT — Spotify-connected CD Rack (2026-12-02)

Branch `cd-spotify`, merged to main as `41101e8`. Live-verified Dec 2, 2026 14:16 ET:
production `assets/cds-data.json` sha256 `d03ccfbc…` byte-identical to the local build
(26 albums, featured block present); production `cds.html` carries both genre-chip
containers + the `cd-filter.js` script tag; `assets/cd-filter.js` serves HTTP 200.

## Connection verification

`spotify-api status` → `connected`. Live reads confirmed against the account:
saved albums (12), saved artists (2), Liked Songs collection (4,581 tracks) all return.

## What the connector actually exposes (drives three design calls)

The `/opt/hatch/bin/spotify-api` CLI (Partner API) has **no** personal top-tracks /
recently-played endpoints and returns **no genre fields** anywhere (checked library,
search, and artist experience payloads). So, honestly adapted:

- "His top artists" = his **saved/followed artists**; their albums come from each
  artist page's Albums section.
- **Genre comes from the iTunes album metadata** the pipeline already fetches
  (`primaryGenreName`), normalized into the bucket taxonomy below.
- **TOP SONG THIS WEEK** = the head of Liked Songs (his most recently liked track),
  refreshed on every pull. It is a recency pick, not a play-count pick, because the
  connector exposes no play counts. The disc is labeled with his words; this note is
  the record of what the pick actually is.

## Data pipeline

- `scripts/pull-spotify.js` (new): paginates `library --filter ALBUMS` (12 saved),
  `library --filter ARTISTS` (2 saved; discography expansion cap 40), one
  `experience` call per artist (5 Metallica albums), and the newest 40 Liked Songs
  via the collection experience page. Writes `assets/cds-spotify.json`
  (savedAlbums / artistAlbums / likedTracks / featuredTrack).
  Gotcha found + fixed: `next-page` responses are flat `{items, next}`, not
  sectioned — the first pull silently truncated every list at page 1.
- `scripts/build-cds.js` (extended): rack = manual seeds (`assets/cds.json`,
  untouched, `source:"seed"`) merged with the Spotify set (`source:"spotify"`),
  deduped on stripped-title keys (plus a loose artist-first-word key that caught
  "Stevie Ray Vaughan" vs the seed's "Stevie Ray Vaughan & Double Trouble" —
  no duplicate Texas Flood). Spotify side: 12 saved + 5 artist albums, plus up to
  12 albums resolved from the newest liked tracks (26 candidates total).
  Every album resolves through the existing iTunes path (art + verified 30s
  previews). **Unresolvable rule (same as seeds): an album that resolves to zero
  playable tracks is dropped and logged** — 7 dropped this build (6 no iTunes
  match: Ozzy's *Tribute*, *Heavy Metal Soundtrack*, the Pantera compilations,
  *S&M2*, the ReLoad box set; 1 zero playable tracks).
- Result: **26 albums, 323 verified preview tracks** (6 seeds + 19 Spotify albums
  + 1 featured single). Each album in `cds-data.json` now carries `source`,
  `spotifyUrl` (when Spotify provided one), `genre` (bucket) and `genreRaw`.

## Genre taxonomy (≤ 10 buckets, first match wins, from iTunes genre)

Metal (any "metal") · Soundtrack · Blues · Country (+americana/bluegrass/folk) ·
Hip-Hop (+rap/trap) · Electronic (+dance/house/techno) · Jazz · Pop ·
Rock (+alternative/punk/grunge/indie/singer-songwriter, incl. "Hard Rock") · Other.
Live distribution: Rock 13, Metal 7, Electronic 2, Other 2 (Holiday, British
Invasion), Pop 1, Jazz 1.

## Featured: TOP SONG THIS WEEK

`assets/cds-data.json.featured` + a 1-track disc pinned first on the rack:
**White Zombie — "Warp Asylum"** (from *La Sexorcisto: Devil Music, Vol. 1*, which
is also on the rack in full). The disc carries `featured:true`, badge
"TOP SONG THIS WEEK", a verified iTunes preview for play, and the track's Spotify
link. UI markers: amber badge + outline on the 2D slot, amber tag on the 3D bar
button, pinned first under every sort order.

## Genre filter + sort UI

- New shared controller `assets/cd-filter.js`: renders chips (ALL + per-genre
  counts) into both stages, owns state, broadcasts `cdr:filter`; sort cycles
  RACK → ARTIST A-Z → YEAR (featured pinned first).
- 3D (`cd-rack-3d.js`, ~40 added lines): genre shelves non-matching discs
  (`root.visible=false` for rack-state discs only — loaded/flying discs untouched)
  and hides their bar buttons; sort reorders the bar buttons (`refreshBar` now
  keys off `data-idx`). Side panel gained a "Listen on Spotify" link per album.
- 2D fallback (`cd-rack.js`): rack re-renders from the filtered/ordered list with
  real indices in `data-idx`; info panel gained the Spotify link; featured badge
  rendered on the slot.
- Markup in `cds.html` kept minimal: one GENRE bar group in the 3D bottom bar
  (chips + sort button), one filter bar above the 2D rack, two Spotify-link
  anchors. The CD 3D round-2 lane had NOT landed when this merged (CD files on
  main were byte-identical to the branch base), so no structure conflict arose;
  if R2 restructures the bottom bar, the hooks live in `#cdr3d-genre-chips` /
  `#cdr3d-sort-btn` containers and the `cdr:filter` listener, all movable as a unit.
- Tests: `scripts/test-cd-player.js` 37/37, `scripts/test-cd3d.js` 25/25, all
  edited files syntax-checked.

## Known limit

26 discs now stand in the round-1 crate layout (centered slot row, 0.315
spacing ≈ 8 units wide) — they overflow the crate mesh visually until the
round-2 real-rack furniture lands. All discs remain clickable/draggable.

## Weekly refresh

Cron job **`cd-rack-spotify-weekly`** (owned by goal
personal-portfolio-site-and-online-presence): Mondays, 09:00 America/New_York
window (first run Mon 2026-12-07 ~09:25 ET). It works in the dedicated clean
clone `~/workspace/darekanderson-site-cron` (main, darek225 identity), records
the previous featured pick, runs pull + build, commits/pushes ONLY
`assets/cds-spotify.json` + `assets/cds-data.json` if they changed, and reports
only on failure or when the TOP SONG THIS WEEK pick changes.
