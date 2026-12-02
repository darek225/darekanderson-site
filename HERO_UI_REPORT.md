# HERO UI REPORT — readout removal + hyperfuture glass (Darek 22:28 ET)

Direction, verbatim substance: "On the screen with my face we don't need to see
the mode or status or the Darek Anderson. And the windows that do display
should read hyperfuturistic and be affected by the light around them and not
be boring squares."

Branch `hero-ui`, worktree `~/workspace/darekanderson-site-wt/heroui`.
The clip player (clips, poster bridge, aim, reach-poke, tagline rotator) is
untouched in behavior; only its HUD-writing code was removed.

## 1. Removed

- `index.html`: the three readout plates are deleted from the hero markup —
  `#ah-status` ("STATUS: IDLE // AWAITING INPUT"), `#ah-mode`
  ("MODE: OBSERVE"), and the `.ah-hud-tl` name plate
  ("DAREK ANDERSON // EST. 2026").
- `assets/android-hero.js`: the `status`/`mode` element lookups are gone;
  `hudFlicker()` (which wrote STATUS text on poke) is deleted along with both
  call sites; the per-frame MODE text write in the render loop is deleted.
  Repo-wide grep confirms zero remaining references to `ah-status`,
  `ah-mode`, or `ah-hud` in HTML/JS/CSS.
- `assets/pass3.css`: all `.ah-hud` rules removed (base, -tl/-tr/-br,
  the defect-fix stacking section, the mobile hide rule, the halo
  text-shadow). The old item-1 HUD-overlap defect section is replaced with a
  note: resolved by removal, the elements no longer exist to collide.
- `assets/pass2.css`: the two dead base `.ah-hud` rules removed.
- Kept, as specified: the Detroit numbered menu (01 WORK … 08 CONTACT),
  the tagline plate (`.ah-dialog`), the SCROLL cue, and kit.js's site nav
  (not hero overlay).

## 2. Hyperfuturistic windows, not squares

The remaining windows (`.ah-menu`, `.ah-dialog`, `.ah-scroll`) share one
glass treatment in `assets/pass3.css`:

- Angular geometry via `clip-path`: the menu is chamfered top-left +
  bottom-right (16px diagonal cuts); the tagline plate mirrors the chamfer
  (top-right + bottom-left, it lives on the right); the scroll cue is a
  trapezoid tab, wide at the top, point down. No border-radius anywhere.
- Luminous edge: a 1px inset ring in the ambient edge color, plus a
  `drop-shadow` glow that follows the clipped silhouette, so the diagonal
  cuts glow too (a plain border cannot follow a clip-path).
- Layered glass: `backdrop-filter: blur(9px) saturate(1.3)` under a
  three-layer background (specular sheen, deep-navy gradient, ambient tint
  wash).
- Technical detailing: a micro tick strip (repeating 1px ticks) along the
  menu's top edge and the dialog's bottom edge, a ◆ glyph + hairline rule
  on the menu head, hairline row rules in the menu, and a luminous left
  tick on the hovered row. The reach-poke pressed state and glow ring now
  derive from the ambient edge color instead of a fixed blue.

## 3. Affected by the light around them — implemented literally

**Ambient sampling** (`sampleAmbient` in `assets/android-hero.js`):
every 500 ms the active hero video is drawn to an 8×8 offscreen canvas.
The pixel average gives scene luminance; a saturation-and-brightness
weighted average gives the dominant hue. `clampAmbient()` converts those
to CSS variables set on `#ah-window`:

- `--ah-edge` — edge color: dominant hue, saturation clamped to
  [0.38, 0.82], lightness pinned at 0.66.
- `--ah-tint` — glass wash: same hue, saturation capped at 0.60.
- `--ah-glow` — edge-glow strength, 0.55 (dark scene) to 1.00 (bright).

The variables are registered with `@property` (`<color>` / `<number>`) and
transitioned over 0.9 s on `#ah-window` and the panels, so light changes
glide. Sampling pauses when the hero is off-screen
(IntersectionObserver, threshold 0.02) or the tab is hidden
(`document.hidden` check in the interval). No canvas-2d support =
sampling silently disables and the CSS defaults carry the look.

**Specular response**: the render loop already tracks a smoothed cursor
(`cx`/`cy`); it now also writes `--sheen-x` (12–88%) and `--sheen-y`
(0–52%) each frame, and every panel's top background layer is a radial
highlight positioned at those coordinates — light rakes across the glass
as the cursor moves, over the aim transform as before.

**Reduced motion / data-saver**: one static `sampleAmbient()` from the
poster frame at load; no interval, and the render loop (hence sheen
tracking) does not run in that mode, matching the existing player rules.

## 4. Readability clamp

The plate base never changes: a deep navy gradient at 0.84–0.88 alpha
plus at most a 0.14 tint wash. `plateContrast()` computes the worst case
(plate composited directly over the sampled scene color, text #dceefb)
and the harness asserts ≥ 4.5 at seven scene extremes. Measured:

| Scene extreme | Contrast | Edge color | Glow |
|---|---|---|---|
| white | 8.49 | #c98787 | 1.00 |
| black | 13.91 | #c98787 | 0.55 |
| saturated red | 12.36 | #ef6161 | 0.65 |
| saturated blue | 13.38 | #6161ef | 0.58 |
| pale studio (actual hero backdrop) | 8.44 | #84aacd | 0.96 |
| saturated green | 8.70 | #61ef99 | 0.82 |
| saturated yellow | 7.93 | #efdb61 | 0.93 |

The real scene (pale studio backdrop) yields a steel-blue edge — the
Detroit palette falls out of the footage itself.

## 5. Harness

`clipv3/harness2.js` (the v3.1 harness, now committed to the repo;
run `node clipv3/harness2.js`): **PASS 122 FAIL 0**.

- All 86 pre-existing player assertions still pass unchanged (bridge,
  zones, aim table, reach-poke flows, fallback, durations, tagline).
- Updated: the stub DOM no longer contains `ah-status`/`ah-mode`
  elements, so `getElementById` returns null for them exactly as in
  production — the player runs clean against the new markup. The one
  CSS assertion that referenced the old square plates
  (`rgba(7,22,38,.78)`) was replaced with the glass markers.
- New (hero-ui): removed elements absent from HTML/CSS/JS; sampler
  no-ops safely without canvas 2d; `clampAmbient` output shape; glow
  within [0.55, 1]; `plateContrast` ≥ 4.5 at the seven extremes above.
- Note: the older `clipv3/harness.js` (v3.0, kept in /tmp) fails
  identically on pristine origin/main ("look pending" — it predates the
  v3.1 bridge rewrite). Pre-existing staleness, not a regression from
  this pass; harness2 is the live gate.

## 6. Live verification

Merged to main (`a956691`, on top of Tank v2 / CD Rack which landed
mid-pass; merge verified clean — readouts absent, tank caption intact,
harness re-run post-merge: PASS 122 FAIL 0). Fetched from production
2026-12-02T03:36:16Z (22:36 ET Dec 1):

- `https://www.darekanderson.me/` 200; `assets/android-hero.js` 200;
  `assets/pass3.css` 200.
- Absence in live bytes: `ah-status` 0× in HTML and JS; `ah-mode` 0× in
  HTML and JS; `DAREK ANDERSON // EST. 2026` 0× in HTML; `.ah-hud` 0×
  in CSS.
- Presence in live bytes: `sampleAmbient` 5× and `clampAmbient` 6× in
  JS; `@property --ah-edge` 1×, menu chamfer `clip-path:polygon(16px 0`
  1×, `--sheen-x` 3× in CSS and 2× in JS.
