# CD PANEL REPORT — boot-failure hardening + in-scene floating panel (2026-12-02)

Branch `cd-panel`. Commits under the darek225 identity. Files:
`cds.html`, `assets/cd-rack-3d.js`, `assets/cd-rack.css`,
`cd-framing-harness.js`.

## Phase 0 — why Darek's Chrome sat on a black stage

His report (Dec 2, 16:27–16:34 ET, real Chrome, RTX 4070): cds.html
loaded, the 2D core was alive, but the 3D stage was uniformly black,
the "WARMING UP THE AMP…" veil pulsed forever, no canvas was ever
appended, and the 2D fallback never took over.

### What the boot path looked like (evidence from the code)

`cds.html`'s boot script dynamic-imports `assets/cd-rack-3d.js`,
calls `start()`, and keeps ONE rescue: a 12s `setTimeout` fallback.
Inside the module, `init()` did, in order:

1. `stage.hidden = false` — the black stage + veil become visible
   immediately;
2. `await fetch("assets/cds-data.json")` — the ONLY await before
   the renderer exists;
3. renderer creation → `mount.appendChild(canvas)`;
4. ~1,600 lines of scene building;
5. veil dismissed at the very end.

So any step between (1) and (5) that **never settles** produces
exactly his screenshot: open black stage, pulsing veil, no canvas,
and a fallback that depends on a single timer firing in a page
whose main thread / timer queue is being interfered with.

### Reproduction attempts (sandboxed Chromium, his 1150×678 @ DPR 1.25)

- **Normal boot** (local tree AND production bytes — fetched from
  www.darekanderson.me and diffed: `cds.html`, `cd-rack-3d.js`,
  `cd-rack.js`, `cd-rack.css`, `cd-filter.js`, `cds-data.json` are
  byte-identical to origin/main): boots clean, veil off in ~3s.
- **Canvas-fingerprint spoofing, noise variant** (toDataURL /
  getImageData return noise): boots clean. Canvas readback is not
  on the boot path.
- **Canvas spoofing, throw variant** (toDataURL / getImageData /
  readPixels throw): boots clean.
- **Never-settling fetch** (cds-data.json request never answered):
  **reproduces his exact visible state** — stage open, no canvas,
  veil on — held there until the 12s timer rescued to the 2D
  fallback.

### Honest conclusion

I could **not** reproduce a *permanent* stall in the sandbox: every
variant either boots or is rescued by the timer. What is proven is
the failure *shape*: the boot had a single point of no return (a
promise that never settles between stage-unhide and canvas-append),
a single 12s timer as the only rescue, an error swallow in the boot
script's `.catch(function(){})`, and a fallback that itself depended
on `window.__CDStartFallback` from a deferred script — if that
script is blocked, the old `fallback()` hid the 3D stage and showed
**nothing at all**. On Darek's machine something in his environment
(privacy tooling was present: "Canvas Fingerprinting: Spoofed")
stalled a boot step without failing it, and the rescue never
visibly landed. The exact trigger is still unproven; the
instrumentation below means his next load names it if it recurs.

### Hardening shipped (structural — the class can't strand the page again)

- **Milestones**: `init()` reports progress on
  `window.__cdrBoot.stage` — `module → renderer → scene → room →
  build → data → ready → running` — and `start()`'s catch records
  the error there too.
- **Progress watchdog** (cds.html): a 1s interval checks the
  milestone; any step with **no progress for 10s** forces the
  fallback. It is deliberately progress-based, not a deadline — a
  first version used a flat 10s deadline and false-fired on a
  merely slow (loaded, software-rendered) boot in the sandbox;
  that failure is what the milestone design answers.
- **Error surface**: the boot script captures the first
  `error`/`unhandledrejection` during boot. On a forced fallback,
  the 2D stage shows a factual note (`#cdr-boot-note`): that the
  3D room didn't start, the step it stalled on, and the caught
  error if any.
- **Self-sufficient fallback**: `fallback()` now unhides
  `#cdr-fallback-stage` itself, then calls `__CDStartFallback` if
  present (and retries on window load). Verified with cd-rack.js
  404-blocked AND the 3D module hung: the fallback stage and the
  note appear regardless.
- **No silent paths**: the boot `.catch` records the error into
  the note instead of discarding it; a late-resolving `start()`
  after a watchdog fallback can no longer resurrect the 3D stage
  state over the 2D player (guarded in the boot script — this race
  was observed live in the sandbox during testing).
- **The fetch can't hang boot**: the renderer + canvas now exist
  BEFORE the data fetch, and the fetch is abort-timed at 6s
  (albums default to empty; the rack reads empty). Verified: with
  the fetch never answered, the scene boots to "running".
- **Module-hang verified**: with the module import never settling,
  the watchdog fires at ~10s ("no progress past boot step
  'probe'") and the 2D player takes over with the note.

**What his next load will reveal if it recurs:** the note in the
2D player names the stalled milestone (e.g. `'probe'` = module
import, `'build'` = data fetch, `'scene'`/`'room'` = scene build)
and any caught error — that distinguishes an import stall, a
fetch stall, and a build stall, which the black stage never could.

## Phase 1 — the floating panel

Darek: "the UI is so huge compared to everything it should just
be a floating panel in the room that can be turned to and
controlled."

- **DOM killed on the 3D path**: the 310px `.cdr3d-bar` (album
  bank, genre chips, sort, transport, LCD) and the `.cdr3d-side`
  program panel are deleted from cds.html; their CSS (~160 lines)
  is deleted from cd-rack.css. Remaining DOM on the 3D path: page
  header/nav, the hint line (moved to bottom: 14px now the bar is
  gone), the veil, and a visually-hidden aria-live status node
  mirroring now-playing (minimal accessibility text). The 2D
  fallback keeps its full DOM UI, untouched.
- **The panel**: a furniture-scale screen (2.94 × 1.93 units) on a
  stand at the credenza's right end (x 3.42), angled toward the
  deck — proportionate to the deck (4.3 wide) and tower. Its face
  is a 1024×672 canvas texture redrawn from the same CDRackCore
  snapshots the DOM UI used:
  - header + TRACKS / LIBRARY tabs;
  - now-playing block (artist — album, track, status, TRK n/m,
    elapsed/duration, segmented progress; refreshes at 1Hz);
  - TRACKS page: the selected album's tracks, 6 per page, paged,
    playing row highlighted; a row click plays that track (load
    the album first if needed — same semantics as the old side
    list);
  - LIBRARY page: genre chips (All + per-genre counts) and a
    SORT button cycling RACK → ARTIST A–Z → YEAR, driving the
    shared `__cdrFilter` state + `cdr:filter` event, so the tower
    re-shelves exactly as before; album rows (5 per page) show
    artist/year/genre + state (LOADED — TAP TO EJECT / ON THE
    TOWER / IN THE LIBRARY / TOP SONG THIS WEEK); a row click
    loads the album (tower flight if shelved, direct load if not,
    eject if already loaded — the old album-bar semantics);
  - transport row: OPEN / PREV / PLAY-PAUSE (amber) / NEXT /
    STOP / EJECT with drawn glyphs, wired to the same `doAction`
    the deck's physical buttons use; volume stays on the deck
    knob, as before.
- **Interaction**: one raycast target (the panel plane);
  UV→canvas hit-testing against the rects the draw pass laid out.
  Hover highlights, press flashes. Buttons work from the room
  view; clicking the panel's background flies the camera to face
  it (0.9s ease), and the ROOM VIEW button, a tap on empty room,
  or Esc flies back. Parallax fades out during the inbound flight
  and is 0.12× while focused.
- **A framing catch found by screenshot**: the room camera
  composes through `setViewOffset`; a naive `lookAt` the panel
  left it cropped/off-centre in the focused view. The flight now
  interpolates the view offset to identity on the way in and back
  to the room's offset on return, and `frameCamera` restores the
  unshifted frame if a resize lands while focused.
- **Framing rework**: with the bar/side gone, the unoccluded rect
  is the full canvas below the kit nav (nav occlusion logic kept,
  hit-test-confirmed). The panel's own Box3 joined the fit union.
  A second static-review catch: track row 6 overlapped the pager
  buttons and would have eaten their clicks — row heights fixed
  (50/52px) before shipping.
- **Mobile/touch**: panel taps go through the same pointer →
  raycast path; the mobile pass's portrait composition (aspect <
  0.75 branch) is preserved verbatim and the panel fits by height
  there. Portrait boot verified at 390×844 (boots to "running",
  no fallback). DPR caps unchanged.

## Verification

- `scripts/test-cd-player.js`: **37/37**. `scripts/test-cd3d.js`:
  **34/34** (PURE block untouched).
- `cd-framing-harness.js` (extended): all five viewports assert
  every fit box (now incl. the panel) inside the visible rect and
  the visible rect = full canvas below the nav — 12/12 at each of
  1366×768, 1600×1000, 1920×1080, 2560×1080; at 1438×848 the full
  run is **23/23**, including the panel suite: boots on TRACKS in
  room mode · LIBRARY tab switches page · pager advances
  (album:0 → album:5) · panel click flies camera to face it ·
  library row click loads the album · load switches to TRACKS ·
  NEXT advances the track (0→0 on the 1-track featured disc is
  the correct wrap) · texture version advances on state change
  (v11 → v22) · ROOM flies back · background click refocuses.
  Two harness bugs were found and fixed on the way (profile-dir
  creation raced the browser spawn; the load poll was shorter
  than a slow software-rendered tray flight). The harness also
  gained a viewport argument. Screenshot eyeballed: room view
  shows the panel on its stand right of the deck, no DOM chrome
  over the canvas; focused view shows the full panel face.
- Boot-hardening variants (sandboxed Chromium, console captured):
  normal / canvas-spoof noise / canvas-spoof throw → boot clean;
  hang-fetch → 3D boots with an empty rack (abort-timed fetch);
  hang-module → watchdog fallback at ~10s with the step named;
  module hung + fallback script blocked → fallback stage + note
  still appear.
- **Live verification** (2026-12-02, after merge `d3e9bd2` →
  main): production `cds.html` (sha256 `1ad20882…`),
  `assets/cd-rack-3d.js` (`f85fcbfd…`) and `assets/cd-rack.css`
  (`2202efe2…`) fetched from www.darekanderson.me are
  byte-identical to the merged tree, and the production bytes
  themselves were booted in the sandboxed Chromium: milestones
  advanced to "running", veil off, no fallback.

## Open item — needs Darek's machine

Sandbox success does not close his case: his browser is the one
that failed, with tooling the sandbox doesn't have. Final
confirmation is his next load of darekanderson.me/cds.html: the
room should boot with the panel in it; if anything stalls again,
the 2D player's note will name the boot step and error, which is
the evidence the next fix gets built on.
