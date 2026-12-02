# CD Rack 3D — Rebuild Report

Shipped Dec 2, 2026. Branch `cd-3d` (worktree `~/workspace/darekanderson-site-wt/cd3d`), merged over the visual-fix and hero-cuts landings with no conflicts (disjoint files), pushed to main as `14869f2`. Live-verified 2026-12-02 16:38 UTC (11:38 ET), details at the bottom.

## What the page is now

`cds.html` boots in two stages:

1. **3D stage (default when WebGL is available and motion is allowed):** one Three.js scene fills the stage. A dim listening-room corner: floor, back + side wall (canvas gradient), a low wood credenza, a warm lamp (point + spot with shadows), 130 dust motes drifting in the light. On the credenza sits the player; beside it a wooden crate holding the six discs upright, leaning ~14° with per-disc variance, labels out; three jewel cases lean by the lamp.
2. **2D fallback stage:** the previous CD Rack page, byte-for-byte the shipped experience, kept intact and used whenever the 3D path cannot or should not run (see Fallbacks).

The player is a big 80s/90s component box in the Kenwood/Fisher idiom with a fictional badge, **SOUNDWAVE KV-9000** (no real logos anywhere): brushed-metal faceplate (canvas texture), motorized front tray, a fluorescent green dot-matrix display (canvas texture: artist, track title, TRK n/N, elapsed/total, state, segmented progress bar, STANDBY screen), six chunky metal transport buttons, a volume knob with an amber marker, power button with LED, headphone jack. A smoked-glass window strip on the faceplate shows the loaded disc spinning inside.

## Architecture

- `assets/cd-rack-3d.js` (~1,080 lines, ES module, no build step). Three.js pinned at **0.160.0** via import map to jsDelivr (`three` + `three/addons/` for RoundedBoxGeometry and RoomEnvironment/PMREM reflections). jsDelivr serves `Access-Control-Allow-Origin: *` (verified), which module scripts require.
- `assets/cd-rack.js` was refactored, not replaced: the transport state machine (`createPlayerCore`) is now also exposed as `window.CDRackCore`, and the 2D UI layer is wrapped in `startFallback2D()` behind a started-guard. The Node test path is untouched. The 3D layer builds its own core instance over an HTMLAudio adapter on the same shared `<audio id="cdr-audio">` element, so there is exactly one audio element and one state machine implementation on the page.
- Boot (`cds.html` inline script): on DOMContentLoaded, reduced-motion or a failed WebGL probe goes straight to fallback. Otherwise it dynamic-imports the 3D module and calls `start()`; a 12s timeout, a rejection, or a falsy return all land on the fallback. The fallback hides the 3D stage and calls `window.__CDStartFallback()`.
- Rendering discipline: pixelRatio capped at 1.75, one shared disc geometry and edge/hub materials (only the label texture and data-side shader are per-disc), canvas textures everywhere (no image assets besides album art), rendering paused by IntersectionObserver when the stage is off-screen.

## The discs

Thin cylinders (r 0.6, h 0.04, 72 segments) with a 3-material array: metal edge, label side, data side.

- **Label side:** 512² canvas texture. Album art is cover-drawn clipped to the disc circle when the artwork image loads with CORS (Apple's CDN sends `Access-Control-Allow-Origin: *`, verified); on any failure a procedural period label stays (two-tone wedge, album title set big, artist, ring text `ARTIST • ALBUM • YEAR •` around the rim, hub ring + center hole painted in). One orientation subtlety: three r160's CylinderGeometry cap UVs map `u` from local Z and `v` from local X (read from the shipped source, not assumed), which lands art rotated 90° on the cap. The label is therefore painted pre-rotated −90° in canvas space and lands upright.
- **Data side:** custom ShaderMaterial. Hue is a function of radial distance, groove angle, and view facing (`pow(facing, 1.6)` sheen), with fine groove banding `sin(r·620)`, a silver hub zone and a dark center hole. The rainbow rakes as the disc tilts or the camera parallaxes, like a real CD. Racked discs catch it whenever they move.

## Drag and drop (the core interaction)

Pointer Events throughout (mouse + touch, pointer capture on the mount, `touch-action: none`).

- **Pickup:** pointerdown raycasts the clickable set (disc meshes, buttons, knob, power). A racked disc enters drag state with a drag plane facing the camera (normal +Z) parked 1.15 units in front of the disc's slot depth, so the disc lifts toward the viewer as it leaves the crate.
- **Carry:** pointermove unprojects the pointer to a ray; the target is the ray ∩ drag plane, or the tray well (below). Each frame the disc lerps to the target (rate `1 − exp(−11·dt)`) and tilts: base tilt 1.12 rad toward the viewer plus a velocity tilt from horizontal lag, clamped ±0.4 rad. The data side rakes light the whole carry.
- **Tray auto-open:** while a disc is held, the player front-center is projected to NDC each move; if the pointer is within 0.52 NDC of it, the tray opens (ejecting the loaded disc first if there is one). The OPEN button also toggles the tray manually.
- **Drop zone:** the tray well center is projected to NDC per move; within 0.34 NDC the drop is armed: the target snaps to well + 0.55y hover, the well ring lights green. On release inside the zone, the disc flies the last stretch, is reparented into the tray group (`trayGroup.attach`, world transform preserved), the tray closes with a mechanical ease (0.8–0.9s easeInOutCubic), and `finalizeLoad` hides the tray disc, swaps the window disc's label to this album, and calls `core.insert()`.
- **Seat math:** the seat is a local constant in tray-group space, `(0.30, 0.115, 0.30)`; the world target is `trayGroup.localToWorld(seat)`. The tray group carries only a Z translation (0 ↔ 1.55), so the well world position is exact at any point in the slide.
- **Release elsewhere:** the disc flies back to its recorded slot position/quaternion. **Click without drag** (≤7px movement) runs the same insert flow as a flight from the crate — click-to-insert is preserved. **Eject:** tray opens, disc is reparented to the scene, flies home, tray closes. Album-bar buttons, side-panel track rows, and keyboard (arrows select, Enter inserts/ejects) all drive the same flows. A single `opBusy` lock serializes flows; drags are refused for discs not in the rack.
- **Physical buttons:** the modeled OPEN/PLAY/PAUSE/STOP/PREV/NEXT buttons are raycast-clickable with a press-in animation (0.028 dip and return). The volume knob rotates on vertical drag or wheel (±2.35 rad mapped linearly to volume) and is wired to the actual audio volume. Power toggles standby (display dims, LED red, transport locked except PLAY wakes).

## Playback

Unchanged audio core: the same state machine the 2D page shipped with — `scripts/test-cd-player.js` still passes **37/37** against the refactored `cd-rack.js`, and the 3D UI only talks to it through the adapter + `insert/play/pause/next/prev/stopPlayback/eject/trackEnded` surface. 30-second Apple previews, auto-advance on `ended`, tracklist in the side panel (click a row to load that album at that track), now-playing chip over the scene, disc spin in the window ramping to 6.5 rad/s while PLAYING, display timer on `timeupdate`.

A new pure-helper suite, `scripts/test-cd3d.js`, covers the math that can be tested without a GPU: crate slot layout/symmetry, easing endpoints, the NDC drop-zone test, volume↔angle roundtrip and clamps, time formatting — **25/25 pass**. The helpers live in a marked `PURE` block at the top of `cd-rack-3d.js` so the test exercises the shipped code, not a copy.

## Verification (headless Chromium, this VM)

No live-browser lane was available to this subagent, so verification ran in the Playwright headless Chromium on the VM (SwiftShader software WebGL), against a local copy whose only changes were perf reductions for software rendering (pixelRatio 0.6, shadows off, fewer motes) and a local mirror of the pinned CDN files (the VM's egress proxy rejects Chrome's proxied fetches; the mirror serves the identical bytes with jsDelivr's CORS header). Findings:

- Boot resolves to the 3D stage with a live canvas when WebGL + CDN are reachable; with WebGL unavailable it lands on the 2D fallback, fully populated (both paths screenshot-verified).
- The scene renders as designed: room, credenza, lamp, crate with all six discs, player with lit READY display, jewel cases. Badge and COMPACT DISC DIGITAL AUDIO faceplate text verified legible after a fit fix (they clipped in the first render).
- Full insert flow exercised by clicking an album button: tray sequence completed, now-playing chip read "❚❚ Stone Temple Pilots — Dead & Bloated", side panel listed Core with its 12 tracks, display showed the album/track, window disc carried the album's label. In the sandbox the artwork CDN is unreachable from Chrome, so labels rendered were the procedural fallback — that path is therefore visually proven; real-art labels are the same canvas code with the image drawn in.
- Timing caveat from the same test: tween time advances on frame time with a 0.05s dt clamp, so at SwiftShader's ~2–4 fps the insert sequence took ~30s wall-clock to complete. At a real 60fps it runs at the authored durations (tray 0.9s, flight 0.65s). On a genuinely slow device (sustained <20fps) animations will run proportionally slower rather than skipping — a deliberate trade, named here.

## Fallbacks

- No WebGL / WebGL context creation fails / module or CDN unreachable / 12s boot timeout / `prefers-reduced-motion: reduce` → the complete 2D CD Rack (rack, Discman player, LCD, transport, tracklist) exactly as shipped before this rebuild.
- Artwork CORS or network failure per album → procedural label (in 3D) — the disc is never blank.
- Keyboard: the fallback list is fully operable as before; in the 3D stage the mount is focusable, arrow keys move a highlight across the crate discs (and update the side panel), Enter inserts/ejects. The album bar under the scene is plain HTML buttons, operable without WebGL interaction at all.
- Empty crate (no albums in data) → designed empty states in both stages; the 3D veil reads "THE CRATE IS EMPTY".

## Known limits (honest)

- **Drag-out of an open tray is not implemented.** Once seated/loaded, a disc leaves via EJECT (modeled button, control bar, album button, or Enter on its slot). Dragging only starts from the rack. This was the spec's allowed fallback ("else eject button is the path").
- **The window disc is a stand-in:** a separate r 0.57 clone sits behind the smoked glass; on load its label texture swaps to the loaded album's, and the real disc hides inside the closed tray. At window-strip size the substitution is not distinguishable, but it is a substitution.
- **No lived pointer-drag test yet.** Drag math is unit-tested and every non-drag flow was exercised headlessly, but nobody has yet grabbed a disc with a real mouse in Darek's Chrome and felt the carry/drop. That check belongs to the consolidated visual pass.
- **Audio audibility unconfirmed** (headless test cannot hear); the audio element, adapter, and state transitions are the shipped 2D ones.
- **Framing on squarish canvases** fits the full room width (crate edge to lamp), which leaves wall/floor bands above and below the credenza line; portrait canvases (<1.15 aspect) crop the room sides cinematically instead, keeping the player whole.
- The knob exceeds spec: specified decorative, shipped functional (it sets volume). Noted so the record is straight.
- Cosmetic: the shared kit's "ON THIS PAGE" index lists headings from both stages, including the hidden one ("NOW IN THE ROOM / Pick a disc / THE RACK"). Pre-existing kit behavior on a two-stage page; not changed here.

## Live verification

2026-12-02 16:38 UTC (11:38 ET), after pushing main `14869f2` and Vercel's deploy:

- `https://www.darekanderson.me/cds.html` → 200; contains the import map pinning `three@0.160.0` and 22 `cdr3d` markers.
- `https://www.darekanderson.me/assets/cd-rack-3d.js` → 200; sha256 `b379f7512fb9a204fd91ca93126a7f7eb1fb05953ed6429f19d922a2ab21407e`, byte-identical to the local file.
- `https://www.darekanderson.me/assets/cds-data.json` → 200; 6 albums, 63 tracks (data pipeline untouched, as specced).
