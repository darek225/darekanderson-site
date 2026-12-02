# CD FRAMING FIX REPORT — 2026-12-02

Branch `cd-framing-fix`, worktree `~/workspace/darekanderson-site-wt/cdfix`.
Commits: `9ef0897` (fix + harness), `3c1bc50` (merge of origin/main, mobile-pass composition), `d7cc3bd` (merge to main). All darek225 identity.

## The symptom (Darek's Chrome, Dec 2, 15:14 ET, ~1438×848)

The 3D scene rendered (wall, art panels, rack tower) but the deck, credenza, lamp, speakers and floor were below the visible area and the tower was clipped top and bottom. No errors, no fallback.

## Diagnosis — mechanism, with the measurements that prove it

Reproduced headlessly (sandboxed Chromium + Fetch-served repo + local three@0.160.0 mirror, real page stack) at 1438×848, pre-fix:

- **The stage was never the problem.** Stage / view / mount / canvas all measured `0,0 1438×848`, canvas buffer 1438×848, `position: fixed`, and no ancestor of the canvas carries a transform, filter, will-change, perspective or containment (full ancestor chain measured). Suspects (1) containing block, (2) inset/dvh resolution and (4) layout timing are ruled out by those measurements.
- **The camera fit framed a canvas that does not exist.** The old `frameCamera` fit fixed half-extents (5.0 wide / 4.55 tall) around (−0.2, 3.8) on the raw canvas — suspect (3), confirmed. But the canvas is heavily occluded by DOM chrome the fit never measured:
  - the deck bar (`.cdr3d-bar`) is **310px tall** at 1438×848 (measured rect y 538→848 — the 26-album bank + genre + transport stack), covering the bottom 37% of the window;
  - the site nav (`.site-nav`, sticky, z-index 190 per pass3 — above the stage's z-40) covers the top ~94px;
  - the side panel (`.cdr3d-side`, 292px) covers the right edge, putting the lamp (world x 4.55 → screen x ≈1126) exactly behind its left edge (1132).
- Projecting the old fit: deck centre lands at screen y ≈516 of 848 — 22px above the bar's top edge, so the deck's lower half, the credenza (front bottom at NDC −0.82 → y ≈772) and the floor all fell **behind the bar**, and the tower's top row (y ≈76) went behind the nav. At the R2 harness's 1600×1000 the same math left the deck at y 550–655 vs a bar top at 691 — just enough room — which is why the harness passed and real windows failed. The failure scales with window height because the occluders are fixed-pixel while the fit was not.

## The fix (assets/cd-rack-3d.js only; no scene, transport, filter or data changes)

`frameCamera` rewritten:

1. **Measure the unoccluded rect live**, in canvas pixels: below the top chrome (`.kit-top, .site-nav`, confirmed as a real occluder by an `elementFromPoint` hit test so a hidden in-flow header never counts), above `.cdr3d-bar`, and left of `.cdr3d-side` when it is a right rail (or above it when it is the ≤900px bottom sheet). Re-measured on mount/bar/panel ResizeObservers, window resize/load, and a 1.5s settle pass (webfonts re-wrap the bar).
2. **Fit real bounding boxes**: Box3 of the deck (`playerGroup`), tower (`rack`), credenza, lamp and both speakers, computed once from the built scene (union: x [−6.43, 6.43], y [0, 8.20], centre (0, 4.10)). A solver binary-searches camera distance per fov, projecting all 48 box corners through the actual camera and requiring them inside the rect's NDC bounds (shrunk 4% as a parallax guard). FOV ladder 38→44→50→56°, preferring the smallest fov whose distance stays ≤15.5 (inside the fog line); short windows widen the lens instead of exiling the camera.
3. **Compose into the rect with a virtual-image `setViewOffset`**: the canvas is treated as a window into a larger virtual frame centred on the visible rect's centre (`VW = 2·max(visCx, w−visCx)`, offsets `VW/2 − visCx`, …), so an on-axis camera lands the composition in the visible rect while the frustum still covers the whole canvas — the room continues behind the translucent panel instead of stretching. (A naive view-offset of the visible rect itself stretches that rect across the full canvas; that was the first attempt here and the solver proved it can never fit — the axis point projects outside the crop bounds at any distance.)
4. **Portrait**: canvas aspect < 0.75 keeps the mobile pass's narrow composition (below); between that and landscape, height fits on all boxes and width on the deck only (the old cinematic crop, now occlusion-aware).
5. Test hook `window.__cdr3dTest` (camera, fit boxes, visible rect, box projector) for the harness.

### Composition with the mobile pass (merged mid-flight, `3c1bc50`)

origin/main had advanced: the mobile pass rewrote `frameCamera` for phone portrait and added `lookTarget`. The merge keeps both, composed, not clobbered:

- Their narrow-portrait branch survives **verbatim** inside `frameCamera` (canvas aspect < 0.75: console-span fit hw 3.35 around x −0.85, dist cap 23, pixel ratio 1.5, `clearViewOffset()` first, `camTarget` reset so resizes across the boundary can't leak solver state).
- The loop's `camera.lookAt(lookTarget)` is theirs; the solver now also writes `lookTarget` alongside `camTarget` so the two never diverge.
- Their cd-rack.css touch-target block (≤700px) merged clean; this fix changed no CSS.
- A later arcade-page merge on main touched no CD files (empty diff for cds.html / cd-rack*.js / cd-rack.css between the verified merge tree and final main).

## Verification

**Framing harness** (`cd-framing-harness.js`, committed; serves the repo + local three.js mirror to sandboxed Chromium, boots the real page, projects the live camera's bounding boxes): **50 pass, 0 fail**, run twice — on the fix branch and again on the merged tree (exit 0 both times).

| Viewport | Visible rect (x, y, w×h) | FOV | Dist | Deck centre |
|---|---|---|---|---|
| 1366×768 | 0, 94, 1052×357 | 56° | 25.70 | 546, 318 |
| 1438×848 | 0, 94, 1124×437 | 56° | 22.93 | 586, 367 |
| 1600×1000 | 0, 94, 1286×589 | 56° | 19.73 | 674, 461 |
| 1920×1080 | 0, 94, 1606×669 | 56° | 18.63 | 838, 510 |
| 2560×1080 | 0, 94, 2246×684 | 56° | 18.08 | 1159, 519 |

At every viewport: stage = full viewport, canvas = full viewport, and the deck, tower, credenza, lamp and both speaker bounding boxes project **fully inside the visible rect** (no clipped tower rows; deck centre mid-rect). Screenshot at 1438×848 eyeballed: whole tower (4 rows), deck centred on the credenza, credenza, floor strip + rug, lamp and both speakers all in frame above the bar and left of the panel.

**Phone sanity** (390×844, merged tree): boots the 3D scene (no fallback), narrow branch frames the tower's disc columns in the visible strip; composition is the mobile pass's own, unchanged.

**Suites**: `scripts/test-cd-player.js` **37/37**, `scripts/test-cd3d.js` **34/34** — on the fix branch and on the merged tree.

**Honest cost**: at short windows the fit is height-bound (8.2 units of tower + floor into ~360–440px of visible height), so the ladder ends at 56° and the camera sits at 18–26 units — inside the scene's own fog (starts at 16), so the room reads hazier at small sizes than the old close-up did. That is the price of everything being in frame; the fog and scene are untouched per scope.

## Live verification (Dec 2, 2026, 15:48 ET)

- Production `https://www.darekanderson.me/assets/cd-rack-3d.js` sha256 `12af45955e27c61a…` — byte-identical to the shipped file; carries the `__cdr3dTest`/`visibleRect` framing code.
- Production `https://www.darekanderson.me/cds.html` sha256 `7bfc746955144f16…` — byte-identical to shipped.
- Framed elements at 1438×848 (from the harness on the identical tree + screenshot): deck centred and whole on the credenza, credenza and floor strip visible above the bar, lamp clear of the side panel, both speakers in frame, rack tower complete with no clipped rows.
