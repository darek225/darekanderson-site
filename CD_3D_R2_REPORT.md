# CD Rack 3D — Round 2 Report

Shipped to main Dec 2, 2026 (merge head f6c03cd, branch cd-3d-r2).
Live-verified Dec 2, 2026, 14:34 ET: https://www.darekanderson.me/cds.html
returns 200; production `assets/cd-rack-3d.js` sha256
`74599a2df6ceb1d93d6c0e127d6bf7c7bafd17b16d580ed542a95d0ddddcc44b` and
`assets/cd-rack.css` sha256
`0d32520d8e58313f2fde117ea24ee99929d4353edb08c6651971a5cd3f4173bb` are
byte-identical to the worktree files; production `assets/cds-data.json`
serves 26 albums.

Tests on the final tree: `scripts/test-cd3d.js` 34/34 pass,
`scripts/test-cd-player.js` (transport core) 37/37 pass. The core
(CDRackCore) and the data pipeline were not modified.

## Item 1 — No box: the room is the page

- `.cdr3d-stage` is now `position:fixed; inset:0` at 100vw/100dvh,
  z-index 40 (below the site nav dock and hire pill, which float over
  the room as before). On 3D boot success the page adds
  `body.cdr3d-full` (scroll locked; the opener and footer are hidden);
  any fallback path removes it and the 2D page renders exactly as
  before.
- Below-scene content became overlay UI: the album/track panel is a
  smoked metal-glass panel floating at the right of the room (a bottom
  sheet above the bar at ≤900px), and the control bar is an absolute
  bottom overlay. A CSS vignette and a film-grain overlay sit over the
  canvas for the night-room grade.
- Root-cause fix worth recording: the first full-viewport attempt
  rendered as a centered 1180px column even though `position:fixed`
  computed correctly. `web2.css` has a global
  `section{max-width:var(--pagew);margin:0 auto}` rule and the stage
  class never declared max-width/margin, so the element rule clamped
  the fixed box (same root cause as the round-1-era hero full-bleed
  bug). `.cdr3d-stage` now declares `max-width:none; margin:0;
  padding:0`. Verified by measurement: stage rect 0,0 1600×1000 in
  headless Chromium.

## Item 2 — Atmosphere and identity

- Warm tungsten key light stays the room's source; hemisphere/fill
  dimmed and a cool rim directional added so the deck face reads warm
  against a cooler room edge.
- Room dressing: rug under the console, two tower speakers flanking
  the console (driver rings and cones), dust widened to 170 motes
  across the whole room volume.
- Wall art is abstract and period only, no real band art: an amber
  oscilloscope-trace panel and a concentric horizon-arcs panel, both
  procedural canvas. (Placement fixed after the first merged render:
  the scope panel started behind the taller tower and was moved into
  the open wall between tower and deck.)

## Item 3 — Deck textures

- Faceplate: 1024×512 procedural brushed-metal canvas plus a matching
  roughness canvas, on a `MeshPhysicalMaterial` with anisotropy 0.7.
- Chassis: canvas texture with scratches and edge wear.
- Volume knob: knurl crosshatch bump map on the knob's side material.
- Transport buttons: matte rubber (roughness .82, near-black) with
  light glyph ink for contrast against the faceplate.
- Window: smoked glass at opacity .34 with raised envMapIntensity so
  it tints and reflects instead of reading as clear plastic.

## Item 4 — Volume knob direction (was backwards)

- Pure mapping flipped: `angleFromVolume(v) = 2.35 − v·4.7`,
  `volumeFromAngle(a) = (2.35 − a)/4.7`. Volume 0 sits at −2.35 rad
  (~7 o'clock), volume 1 at +2.35 rad (~5 o'clock); turning the knob
  clockwise (angle decreasing in screen space) raises volume.
- Drag: `knobDragAngle(start, startY, y)` — dragging up decreases the
  angle, so drag-up = louder. Wheel: `knobWheelAngle` applies −0.18
  per wheel-up notch, so wheel-up = louder.
- Pinned by unit tests in `scripts/test-cd3d.js`: knob mapping ×6,
  drag direction ×5, wheel direction ×4.
- Also verified live through the real raycast + handler path in
  headless Chromium (probe hook existed only in the verify copy):
  boot angle −1.41 at volume 0.8 (exactly the new mapping);
  wheel-up → −1.59 / vol 0.838; wheel-down → back to −1.41 / 0.8;
  drag-up 60px → −2.13 / vol 0.953.

## Item 5 — Window disc replaced by a spectrum visualizer

- The stand-in window disc is gone. In its place, behind the smoked
  glass: a 512×112 canvas display (28 bars × 14 segments, green body,
  amber upper rows, red peaks, falling peak caps), drawn at 30Hz from
  the render loop — the classic receiver analyzer look.
- Data path: the shared `<audio id="cdr-audio">` element gets
  `crossOrigin="anonymous"` before any src loads. The Web Audio graph
  (MediaElementSource → AnalyserNode, fftSize 256, smoothing .72,
  log-spaced bin mapping) is created lazily on the first user gesture
  or 'play' event, per autoplay rules. States: standby pattern before
  audio exists, calm low pattern when paused, live spectrum when
  playing.
- CORS: verified open. A probe of an Apple preview URL with an Origin
  header returned `Access-Control-Allow-Origin: *` (Dec 2, 2026), so
  the analyser receives real spectrum data for the preview audio.
- Honesty guard, disclosed as designed: if the analyser reads digital
  silence while the core reports PLAYING for more than 2 seconds
  (the symptom of a CORS-tainted stream), the display switches to a
  state-driven pattern (amplitude follows player status) instead of
  pretending to show spectrum. It is a fallback driven by playback
  state, not fake spectrum, and this report is its label.

## Item 6 — Bottom UI is player UI

- The bar is skinned as hardware: brushed dark-metal gradients,
  chunky raised transport buttons with physical travel (amber PLAY),
  album buttons as lit slots in a bank.
- The now-playing chip moved into the bar as `.cdr3d-lcd`, an inset
  LCD readout (idle line: "SOUNDWAVE KV-9000 · READY"); the side
  panel's tracklist is styled as the deck's program display
  (monospace rows, hairlines, green LCD playing state).
- With 26 albums the disc bank scrolls inside its slot in the bar
  (max-height + thin scrollbar) instead of growing the bar; measured
  bar height 309px at 1600×1000 including LCD, genre chips, sort,
  transport, and the preview note.

## Item 7 — A real disc rack

- The crate is replaced by a tower furniture piece: black-metal
  frame, wood side cheeks, center divider, back panel, and a shelf
  ledge with a front stop per slot. Fixed 2-column × 4-row grid
  (8 slots), discs upright at ~80° lean with per-disc lean variance
  keyed by slot position, labels facing the room.
- Drag still starts from the rack (drag plane, drop zone, tray
  auto-open unchanged from round 1); eject flies the disc back to
  its own slot. Pure layout math moved from `slotX` to
  `rackSlot(i, cols, …)`, bottom-row-first, covered by 5 unit tests.

## Spotify merge integration (parallel lane, merged mid-round)

origin/main gained the Spotify connection while this round was in
flight (26 albums, genre filter + sort broadcast as `cdr:filter`).
The 3D stage now honors the same contract as the 2D stage:

- `applyShelf()` deals the tower from `__cdrOrderAlbums` order
  (featured pinned first) after the genre filter; the first 8 fill
  the tower, the rest park off-stage (invisible, raycast-safe).
  Filter/sort changes re-deal with flight animations; the loaded disc
  and mid-flight discs are never yanked.
- Albums not on the tower load through a mesh-less direct path
  (bar button or track row): the core inserts and plays them with no
  tray theatrics, and eject clears the stub cleanly. Verified live in
  the sandbox: Van Halen (off-shelf) loaded as `virtual:8` and the
  now-playing chip populated.
- The Spotify lane's own bar listener (button hide/reorder) and the
  side-panel Spotify link were kept; its disc-visibility toggle was
  removed so shelving has one owner. Keyboard navigation now walks
  only discs actually on the tower. Camera framing was raised for
  the 4-row tower (target y 3.8, vertical fit 4.55).
- Sandbox verification of the merged build: boot OK, shelf = 8 discs,
  26 bar buttons, 7 genre chips; Metal filter shelves exactly 7
  (the data has exactly 7 Metal albums); back to All restores 8.

## Verification method and limits

- Headless Chromium (SwiftShader) against a local mirror of the page
  with a vendored three.js (the VM proxy blocks Chrome's CDN
  fetches; shipped files are untouched and load three from jsDelivr
  as in round 1). The verify copy carried perf-only tweaks
  (pixelRatio 0.6, shadows off, 40 dust motes) plus probe hooks that
  do not exist in the shipped file.
- Proven there: full-viewport stage rect, boot to ready, full
  insert → play flow (bar LCD and deck display populated, tracklist
  row highlighted, rack slot emptied), knob directions, fallback
  under `--disable-webgl` (2D stage, no full-room class), and the
  merged-build shelf/filter/direct-load behavior above.
- Not proven by a real hand: a lived pointer drag on production and
  audible preview audio. Those remain part of the consolidated
  in-Chrome pass with Darek; the sandbox cannot judge either
  (SwiftShader runs 2–4fps, so tween flows take minutes of wall
  clock, and it has no audio out).
- Known cosmetic limit: at 1600px wide the floor lamp sits behind
  the side overlay panel; its light still contributes to the room.
