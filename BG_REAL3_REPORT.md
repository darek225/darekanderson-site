# BG FIDELITY ROUND 3 — report

Scope: the WebGL background behind `?bg=webgl` / `?bg=faithful`
only (`assets/bg-faithful.js`, version `bg-faithful-3` →
`bg-faithful-4`). **The default background (BG v2) does not
change, and the default swap still awaits Darek's lived verdict
on this build.** This round is driven by his Dec 5 verdict plus
the reference image he sent of the real PS3 XMB background
(archived in this worktree as `bg-real3-reference.png`):

> "still has the weird bloom spots … it looks more cartoony than
> the real PS3 … [the real one] has light in it, and it can layer
> on top of itself, and it's like more beams."

## 1. Diagnosis — the "weird bloom spots" in the current default (v2)

Captured the shipping default at 1280×720
(`bg-real3-captures/before-v2-1280x720.png`) and read the code
that produces it (`assets/interactive-bg.js`). Three mechanisms,
all in v2, none of them in the console's design:

1. **A radial glow pooled mid-frame.** `drawBase()` paints a
   radial gradient ("the room's ambient glow, pooled behind the
   wave") centred at (0.5W, 0.47H) with radius 0.72·max(W,H) and
   alpha up to 0.34 — one big soft luminance blob sitting in the
   middle of the picture, hue drifting with the palette.
2. **The sparkle motes.** `drawSparks()` suspends 105 dots over
   the whole frame; 10% are "big" (r 1.8–2.6) at up to ~0.68
   alpha, and the big ones draw a **cross glint** when their
   twinkle peaks. In the capture they read exactly as Darek
   described: discrete spots and little crosses floating in
   empty field (far-field high-pass outliers: **276 px** in the
   top/bottom zones of one frame, vs **0** in the reference and
   **0** in the round-3 build's graded poses).
3. **Flat cartoon bands.** The wave is three flat `hsl()`
   gradient fills composited with `screen`, and the whole palette
   migrates indigo → teal → violet → amber every 360 s. Flat
   fills + drifting saturated hues are the "cartoony" read; the
   real background holds one colour and gets its richness from
   light layering, not fill colour.

The round-2 WebGL build had its own spot sources (far-defocused
flake discs in the field — visible in
`before-webgl-day-1280x720.png` as soft round spots, e.g. top
right and the cluster at lower left). Round 3 removes the
particle layer from this build entirely (below).

## 2. What the reference shows (measured, `bg-real3-grade.py`)

Reference resized to 1280×720, luminance (0.2126/0.7152/0.0722):

| metric | reference |
|---|---|
| field mean, top 15% of rows | 64.1 |
| profile v=0.02 / 0.10 / 0.20 / 0.30 | 65.8 / 63.4 / 55.6 / 45.6 |
| profile v=0.70 / 0.80 / 0.90 / 0.98 | 17.1 / 9.9 / 4.3 / 1.0 |
| field colour at top | (44,72,111) steel blue |
| band core (rows > 1.6× field) | v 0.475–0.525, centroid 0.499 |
| band peak row-mean | 187.0 |
| near-white fraction inside band core | 13.8% |
| edge gradient inside band (mean \|Δlum\|/row) | 15.78 |
| far-field speck pixels | 0 |

Full beam extent including translucent bodies: roughly
v 0.36–0.60. Beam interiors sample pale cyan — (191,255,255) at
the core — i.e. bodies are translucent, edges are white-hot, and
where beams stack the light adds to near-white. Everything else
is a clean vertical gradient.

## 3. Changes (all in `assets/bg-faithful.js`)

1. **Particles off.** `PARTICLES_ON=false` gates the particle
   step and both particle draws (flake + glint). The pool code is
   retained, inert. The reference field is clean; the flakes —
   above all the far-defocused discs — were this build's spot
   source. `__bgFaithfulTest.alive()` now reports 0.
2. **Backdrop = the reference field.** `backdropSet()` no longer
   derives colours from the site palette (which at capture time
   produced a saturated violet wash: field luminance 14.5 vs the
   reference's 64.1). It returns fixed constants fitted to the
   reference: pre-tone day top (0.225, 0.329, 0.473) / bottom
   (0.060, 0.063, 0.068), inverting the composite's tone at the
   day pin; the two-point ramp then tracks the reference's
   mid-field within ~3/255 at v=0.4 and v=0.7. The night pair
   keeps the firmware's night structure (bottom-anchored ramp
   falling to black at the top) in the same blue family. The
   month wipe is a no-op by construction. The 360 s hue migration
   no longer reaches this build — the console holds its colour.
3. **Wave gain + tint.** Our surface approximation's m regime
   runs higher than the firmware's (round 2's known divergence),
   so the firmware shading constants landed far too dim:
   measured band peak row-mean 38.8, near-white crossings 0.01%.
   The wave fragment now multiplies its light by `WAVE_GAIN=7.5`,
   and the composite tint takes the reference's pale-cyan cast
   `WAVE_TINT=[0.92, 1.04, 0.96]` (reference beam interiors are
   green-full, red-held-back). Layering then does what Darek
   pointed at: strands add light where they cross, up to
   near-white, over bodies that stay translucent.
4. **Framing calibration.** The FFD vertical gain `scale2[1]`
   goes 1.27579/1.2 → 0.65/0.62 and POS Y −1.08844 → −0.85 (both
   documented in code as calibrations): the sheet's vertical
   excursion sprawled v ~0.30–0.78 with enclosed dark "eyes" in
   the folds; the reference band is a ~0.36–0.60 ribbon whose
   strands sit close enough to stack light. Every other preset
   value remains the firmware's.

## 4. Grading — build vs reference (1280×720, day pin)

The wave is a living simulation, so the build is graded on a
3-pose set (`after-webgl-day-1280x720{,-p2,-p3}.png`); ranges are
across poses. Before = the round-2 build, same pin.

| metric | reference | before (r2 build) | round 3 (3 poses) |
|---|---|---|---|
| field mean, top 15% | 64.1 | 14.5 | 67.7–68.2 |
| profile v=0.20 | 55.6 | 14.4 | 55.5–56.5 |
| profile v=0.70 | 17.1 | 28.4 | 16.9–18.3 |
| profile v=0.90 | 4.3 | 27.1 | 8.3 |
| band centroid | 0.499 | 0.593 | 0.485–0.578 (breathes) |
| band peak row-mean | 187.0 | 38.8 | 140–155 |
| near-white in band | 13.8% | 0.01% | 15–18% |
| edge gradient in band | 15.78 | 1.71 | 6.8–8.9 |
| far-field speck px | 0 | (flakes in field) | 0 in graded poses |

Side-by-sides: `bg-real3-captures/sbs-ref-vs-after-day.jpg`
(reference over the round-3 build) and
`sbs-ref-vs-before-day.jpg` (reference over the round-2 build).
Eyeball verdict: same object — deep blue gradient field, one
luminous ribbon of translucent glass beams crossing at
mid-height, white-hot where they stack, clean field. Night pin
(`after-webgl-night-1280x720.png`): black top, bottom-anchored
blue ramp, bright ribbon — the firmware's night structure in the
reference's colour family; there is no night reference frame to
grade it against.

**Honest divergences.**
- The reference ribbon is calmer: its strands run mostly
  horizontal with a gentle twist. Ours billows more — the sheet's
  folds make swirls and occasional enclosed pockets, varying by
  pose. This is the spring-sheet's character in our surface
  approximation; the framing calibration tamed its extent, not
  its temperament.
- Edges are softer than the reference's (gradient 6.8–8.9 vs
  15.78): the firmware's own glare pyramid plus our wider
  strands. Peak core brightness is likewise ~75–83% of the
  reference's single brightest row (140–155 vs 187).
- At the noon grading pin the backdrop's own small glow crosses
  the top edge (the firmware program's documented behaviour,
  restored exactly in round 2) — a broad soft sheen at top
  centre, max ~1.21× local lift, present only near midday. It is
  the console's mechanism, not a spot; noted because Darek's eye
  is on exactly this class of artifact.
- The backdrop is pinned to the reference's blue at all times of
  day (brightness still follows the firmware's preset cycle);
  the console's month-colour rotation is not reproduced in this
  build.

## 5. Verification

- **bg-harness: 61 passed, 0 failed** — the harness contracts the
  default V2 module; `assets/interactive-bg.js` is untouched, and
  the faithful module still loads only behind `?bg=webgl` /
  `?bg=faithful`.
- Reduced motion: no code path touched; the harness's
  stub-reduce checks pass (static frame, default path — the
  site's established reduced-motion behaviour).
- No-JS / content visibility: background only; nothing else in
  the page changes.
- **Perf.** No new passes; two passes and the CPU particle step
  are *removed*. The only added cost is one multiply in the wave
  fragment shader. SwiftShader frame cost at 1280×720 (software
  rendering, this VM): day pin median ~1.25 s/frame after vs
  ~1.77 s/frame before — direction only; as in rounds 1–2, the
  ~6 ms real-hardware budget cannot be re-measured in this
  sandbox and should be confirmed on Darek's machine. Nothing
  structural suggests a real-hardware regression: the frame does
  strictly less work than the round-2 build.
- Production byte-check: **verified.** Build commit `9c8f882`
  merged to main as `cabf186`; the Vercel webhook missed the
  merge (production served the old file through ~8 min of
  polling), one empty darek225 re-trigger was pushed (main
  `42fe1bb` after merging the polish lane's concurrent work),
  and production then matched: `assets/bg-faithful.js` sha256
  `8c2a2604a59e92d6a6fdd84409605cd8826c18cb09f35f969158130539dc4287`,
  `bg-faithful-4` marker present, HTTP 200.

Tools left in the worktree: `bg-real3-capture.js` (before/after
captures incl. the day pose set), `bg-real3-grade.py` (the
metrics above), `bg-real3-sbs.py` (side-by-side composites),
captures under `bg-real3-captures/`.
