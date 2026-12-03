# CD ROOM ROUND 3 — report (2026-12-02)

Darek's list (Dec 2, 19:08 ET), all five items shipped in
`assets/cd-rack-3d.js` (commit c31dc1c, merged to main and live
on www.darekanderson.me — production module byte-identical to
the merged tree, verified by cmp after download). The in-scene
panel architecture and the boot hardening from CD_PANEL_REPORT
are unchanged; CDRackCore untouched (core 37/37, math 34/34
green before, during, and after, including on the merged tree).
Boot watchdog and 2D fallback untouched.

## 1. Panel resolution — the real root cause was bigger than the texture

Two stacked defects made the panel unreadable:

- The panel canvas texture was 1024×672. Raised to 2048×1344
  (PANEL_SCALE = 2; all layout, fonts, and hit-testing still
  work in logical 1024×672 coordinates, one setTransform in
  drawPanel). Anisotropy is now the renderer's maximum (reads
  back 16 in the sandbox probe). Redraw-on-state-change kept.
- **The drawing buffer itself was 300×150.** frameCamera's
  landscape path called setPixelRatio but never setSize, so
  the renderer kept its constructor-default 300×150 buffer
  and CSS stretched it across the whole stage — on Darek's
  machine exactly as in the sandbox. A bigger panel texture
  alone would still have been mush. The landscape path now
  calls renderer.setSize(w, h, false), the call the portrait
  path already had. Probe proof, before/after: buffer
  300×150 → 1438×848 at the 1438×848 viewport; the same probe
  on production-served files also reports 1438×848.

Legibility proof: focused capture at 1438×848
(/tmp/cd-r3-panel-1438.png during the run) — the panel's
LIBRARY page is fully readable: genre chips with counts
(ALL 26 · ROCK 13 · METAL 7 …), album rows with artist /
year / genre and ON THE TOWER tags, pager "PAGE 1 / 6".

## 2. Panel placement

Panel group moved right on the credenza (x 3.42 → 4.28). The
harness now asserts, at all five viewports, that the panel
Box3 intersects none of: deck, lamp, tower, left main, right
main, sub. All pass (nearest neighbours: deck clears by
~0.14 in x, right main by ~0.13 in x, lamp in z).

## 3 + 4. Speakers out of the table; the 80s stack

The old towers were genuinely inside the furniture: at ±5.85
with width 1.15 their inner edges (5.275) overlapped the
credenza's sides (5.5). Gone. In their place:

- **Mains** at ±6.7, floor-standing (harness asserts
  min.y = 0.00 for both, and zero intersection with the
  credenza box). Wood-veneer cabinets (procedural grain
  canvas in the room's texture style), black baffles,
  EXPOSED drivers — silver trim rings, rubber surrounds,
  moving cone + dust cap: 10" woofer (r 0.56), mid (r 0.20),
  static tweeter dome. Generic badge plates: "SOUNDWAVE /
  SW-10 · 3-WAY" — the deck's fictional brand, no real
  trademarks.
- **Sub**: one wide floor cabinet centred in front of the
  credenza (back face clears its front by 0.025), 15" driver
  (r 0.78) facing the room, "SW-15 · SUBWOOFER" badge.
  Harness asserts min.y = 0.00.

**Cone pump.** One audio graph, one truth: drawViz computes
band energies from the same `levels` array the window
visualizer draws — sub = bars 0–2, woofer = bars 2–6, mid =
bars 6–11 — and publishes them as drive targets. The render
loop smooths each band (attack rate 20, release 6.5) and
sets cone z = drive × excursion (sub 0.16, woofer 0.10,
mid 0.04). Targets are only ever non-zero inside the
live-and-playing analyser branch: pause, digital silence
(the honesty guard that flips the deck display to its
state-driven fallback), and the fallback itself all leave
the cones exactly at rest. They never fake-pump.

Harness cone suite (test hook drives the targets, reads
real cone positions): rest = 0.000 on all five cones;
driven Δz — sub 0.101 of 0.16 max, woofer 0.063 of 0.10,
mid 0.025 of 0.04 (sandbox frames run at a few fps with dt
clamped, so travel is partial in wall-clock; ordering
sub > woofer > mid asserted); release settles back to
|z| < 0.02 on all cones. Two-frame visual proof in
/tmp/cd-r3-cones-on.png vs the room capture: woofer cones
visibly protrude when driven, flush at rest.

## 5. Library

The tower still shows its 8-disc subset. The rack's frame
(cheeks, divider, top cap, plinth) is now clickable, and a
plaque on the plinth reads "LIBRARY — ALL 26 ALBUMS".
Clicking either flies the camera to the library; Esc, an
empty-space tap, the panel's ROOM VIEW button, or the
in-scene "◂ ROOM VIEW" plaque fly back. The panel's LIBRARY
page is untouched.

**Placement took three tries** (each rejected on capture
evidence, not taste): a floor bookcase on the left wall,
then the same unit corner-angled — from every camera in
the room, the 3.5-tall left main stands in front of the
bookcase's lower covers and some are always hidden behind
it. What shipped is a **credenza hutch**: a veneer shelf
unit on the credenza's back edge, centred behind the deck
(x −1.8…1.8, z −2.1…−1.0, top at y 8.6). Every sight line
from its camera passes over the deck, so all 26 covers are
visible at once (counted in the capture: 1 + 5×5) and each
is raycast-clickable with the same hover/touch behaviour
as the panel. Covers are 0.60 boxes in a 5×6 grid, filled
bottom-up like the tower, textured with the album's real
artwork (Apple CDN, CORS *, the loader pattern round 2
verified) over a procedural genre-tinted cover that paints
title/artist/year until the art arrives.

A cover click runs the exact paths the panel's library
rows use: selectAlbum, then the tower flight if the disc
is shelved, a direct load if it isn't, an eject if it's
the loaded one — then the camera flies back to the room to
watch it load. Harness: count() = 26, flight lands in
library mode, clickCover loads album 25 into the deck,
camera returns to room mode.

## Framing: what is in the fit, what is not, and why

- **In the solver's corner list:** deck, tower, credenza,
  lamp, panel, both mains, and the library hutch — the
  hutch must always be in frame, so the solver fits it.
- **Out of the fit union:** the hutch (union membership
  raised the fit centre and pushed the foreground sub out
  of the bottom of the frame; corners-only fitting keeps
  the centre where rounds 1–2 put it — camera distance at
  1438×848 is 14.11, unchanged) and the sub (foreground
  dressing; it is in frame in the room capture, standing
  in front of the credenza).
- Portrait branch untouched (its composition is constant-
  driven, not fit-driven), so the phone framing from the
  mobile pass is preserved.

## Verification

- `node scripts/test-cd-player.js` — 37 pass, 0 fail.
- `node scripts/test-cd3d.js` — 34 pass, 0 fail.
- `node cd-framing-harness.js` — all five viewports green:
  1438×848 = 42/42 (framing, geometry assertions, panel
  suite, cone suite, library suite); 1366×768, 1600×1000,
  1920×1080, 2560×1080 = 22/22 each. 130 checks total.
- Live: production serves the R3 module (116,603 bytes;
  PANEL_SCALE, the setSize fix, and the SW-15 badge all
  present in the served bytes). The production-served
  cds.html + module, downloaded and booted in the sandbox
  browser, reach `__cdrBoot.stage === "running"` with
  cdr3d-full set, a 1438×848 drawing buffer, 26 library
  covers, and 5 cone drivers.

## Caveats

- Sandbox captures fulfill artwork requests with a 1×1
  placeholder, so covers/discs render green-tinted in the
  harness shots; on the real site the Apple artwork loads
  (same loader the tower discs already use).
- SwiftShader runs the scene at a few fps, so sandbox cone
  travel reads partial; on a real GPU the attack/release
  constants are wall-clock and the pump is at full depth.
- Final lived confirmation is Darek's machine, as with the
  panel round: panel legibility at his resolution, cone
  pump against real music, and the library flight feel.
