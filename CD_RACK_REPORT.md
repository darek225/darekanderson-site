# CD RACK REPORT — 2026-12-01 (cd-rack pass)

New page: **cds.html** ("The CD Rack") + `assets/cd-rack.css` + `assets/cd-rack.js`,
data pipeline `scripts/build-cds.js`, harness `scripts/test-cd-player.js`.
Nav: one "CD RACK" link appended in `assets/kit.js` via the exact pattern the
search lane used for SEARCH (nav link where a nav exists, footer contact list on
home, plain link only on WildClash — no overlay/popup added anywhere).

## Architecture: CSS 3D discs (not WebGL)

Each disc is a DOM element with `transform-style: preserve-3d` inside a
`perspective` slot. Pointer position drives CSS variables (`--rx/--ry` tilt,
`--ang` sheen angle, `--mx/--my` specular position), so the diffraction sheen —
a conic rainbow gradient in `screen` blend mode plus a radial specular — rakes
across the printed art exactly like light on a real disc. Why not WebGL: the
disc face carries real album art and an SVG textPath label ring (artist •
album • year around the rim); DOM keeps both crisp at any size, focusable and
screen-reader labelled for free, and costs no canvas. The player disc spins
with a CSS rotation on the face (art gets a slight blur at speed); under
`prefers-reduced-motion` the tilt, spin, insert/eject animations are all off
and the disc still loads and plays.

## The player

Retro Discman/boombox hybrid ("SOUNDWAVE CD-2000" — a functional UI label, not
copy in Darek's voice): smoked translucent lid with glass reflection over a
round tray, dot-matrix-style LCD (artist / track title / TRK n/N / elapsed /
state / segmented progress bar), five chunky beveled transport buttons
(EJECT, PREV, PLAY/PAUSE, NEXT, STOP). Flow: click a rack CD (or press Enter
on it — discs are real `<button>`s) → disc animates into the tray, lid state
settles, LCD shows the album → PLAY spins it up and streams the preview.
Clicking a track in the info card loads that album at that track and plays.
Eject animates the disc out and returns the rack slot to unpressed. Clicking
the glass is not a transport control; there is no drag (click-to-insert was
the required baseline; drag was left out deliberately to keep the insert
path robust on touch).

Transport logic is a DOM-free state machine (`createPlayerCore` in
cd-rack.js) over an audio adapter; the `<audio>` element is only an adapter.
States: EMPTY → LOADED → PLAYING ⇄ PAUSED, STOP → LOADED at 0:00, NEXT on the
last track wraps to track 1 stopped, track-end advances or stops at album end,
PREV restarts the track after 3s elapsed (standard CD behavior).

## Audio: iTunes 30-second previews, resolved at build time

`scripts/build-cds.js` reads the seed, finds the album via the iTunes Search
API, upgrades artwork to 600×600, looks up the full tracklist, and **verifies
every track's previewUrl with a ranged GET (status 200/206 + audio
content-type + ≥256 bytes)** before keeping it. Failures are dropped and
logged; an album with zero verified tracks is dropped whole. Copy on the page
says "30-second previews" — nothing claims full songs.

## Data: how Darek seeds it

Edit **`assets/cds.json`** — a plain array, one object per album:

```json
[
  { "artist": "Fleetwood Mac", "album": "Rumours", "year": 1977, "note": "Optional: his own words, shown on the info card." }
]
```

`note` is optional and renders only when present; no notes are ever invented.
Then run `node scripts/build-cds.js` (or ask Muse to) — it rewrites
`assets/cds-data.json`, which is all the page reads.

## Test-album verification (pipeline proof, then removed)

The full pipeline was built and tested with two temporary albums:

| Seed | Resolved | Tracks verified serving audio |
|---|---|---|
| Daft Punk — Random Access Memories (2013) | collectionId 617154241, 600×600 art | 13 / 13 |
| Fleetwood Mac — Rumours (1977) | full tracklist + art | 11 / 11 |

24/24 preview URLs passed the ranged-GET audio check. The page was served
locally with this data: cds.html, cds-data.json, cd-rack.js, cd-rack.css all
200 (42 `cdr-` markers in the page). **Shipped state: both test albums
removed** — `assets/cds.json` is `[]` and `assets/cds-data.json` has
`"albums": []` (builder re-run confirms 0 albums / 0 tracks). With zero
albums the rack renders its designed empty state ("THE RACK IS EMPTY /
ALBUMS GO HERE", a neutral UI label) with the player present and idle.
The test data remains visible in this branch's git history (first commit)
as the pipeline evidence.

## Transport harness

`node scripts/test-cd-player.js` — **37 pass / 0 fail**: insert/play/pause/
toggle/next (playing + paused)/prev (restart-after-3s + step-back)/stop/
trackEnded (mid-album + last track)/next-wrap/eject, plus refusal cases
(play/eject with no disc, inserting an album with no tracks), asserting both
state and the exact adapter call sequence.

## Rules held

No autoplay (playback starts only from insert+play or a transport click);
keyboard accessible (native buttons, focus-visible outlines, aria-live LCD);
reduced-motion honored; artwork lazy-loaded in the info card; no popups added;
LCD track titles are the API's real titles; body/secondary text on chrome
panels is #16222f–#43536a on light gradients (AA on the panel backgrounds),
LCD is #c9ff8f on #22350f (≈10.9:1).

## Live verification

Merged to main (`77db9f8`) and verified on production at **22:31 ET,
2026-12-01**: `cds.html` 200 (5,161 B, byte-size identical to the shipped
file), `assets/cds-data.json` 200 with `"albums": []` (the empty ship
state), `assets/cd-rack.js` 200 (13,319 B), `assets/cd-rack.css` 200
(11,995 B), and production `assets/kit.js` contains `addCdRackLink`
(the CD RACK nav entry is live). No browser screenshot from this lane —
subagents have no browser; the eyes-on check (disc shine, insert
animation, empty-rack render) belongs to a visual pass in Darek's Chrome.
