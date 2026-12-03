# BG REAL2 REFS — what the actual PS3 XMB background looks like, sampled

Round 2 reference pass for the faithful background (`?bg=webgl`).
Method, same as the Xbox lane's dash sampling: pixel measurements on
real captures plus the decompilation-checked formulas behind them,
not impressions.

## References used

1. **Nagare demo capture** (1920×1080, October, evening) — the
   screenshot shipped in bungholesurfers/Nagare, the port of the
   firmware background verified against the RPCS3 decompilation.
   Saved: `bg-real2-refs/nagare-demo.png`.
2. **Live captures of the same port**, run locally and pinned:
   October 15, 12:00 / 00:00 / 19:00, 1280×720, settled 45 s.
   Saved: `bg-real2-captures/ref-{day,night,evening}-1280x720.png`.
3. **The port's re-authored firmware programs** (checked against
   the decompilation by its author): `ps3xmbwave/nagare-backdrop.js`
   (the exact backdrop value + glow function), `nagare-particles.js`
   (flake/glint lens + shaders), `nagare-spline.js` (lines1.vpo/fpo,
   the FresLUT fit, the _Stripes column), `particles-settings.js`
   (PARTICLES.mnu values), `scene-themes.js` (per-theme overrides),
   `particles-reverse.js` (the SPU particle task), `wave-reverse.js`
   (the wave itself). Durable clone: `~/workspace/nagare-ref`.
4. **The reference particle/wave simulations run headless** on those
   programs: the particle task fed (a) a sheet in the documented
   birth slab and (b) our own surface; the wave port run 30 s at the
   day set to measure the mesh the emitter samples.
   Scripts: `bg-real2-refsim.js`, `bg-real2-refsim2.js`,
   `bg-real2-wavesim.js`.

All sizes below are 720p-equivalent pixels. Dust measurement:
connected components of luminance excess over a wide-blur local
background (threshold +0.045), the same instrument used on our own
captures, so the numbers are comparable across the report.

## Dust — what it actually looks like

- **Size.** Demo: 486 specks, 93% at ≤4px (229 at 0–2px, 221 at
  2–4px), diameter p50 2.13px, p90 3.45px, only 12 specks >7px in
  the whole frame. Settled port captures are sparser still (day:
  141 specks, p50 2.26px; night: 66, p50 2.26px).
- **Away from the wave there is almost nothing.** Top third of the
  frame (no wave in any reference): demo 32 specks, all ≤4px, zero
  >7px; day capture 1 speck; night capture 1 speck. Even at a
  +0.02 threshold the night capture's top third is empty.
- **Brightness.** Specks are dim: they pass a +0.045 excess
  threshold mostly inside the bright part of the wave band. The
  per-flake light is Lambert ×8 plus a sharp specular
  (pow 35.2904 × 74.74), exposed at 0.0390458 — a randomly oriented
  flake shows at ~2–9% and only flashes when it tumbles through
  the mirror direction. There is no ambient term that keeps every
  flake visible.
- **Density / placement.** ~2,049 particles exist, but they live
  where they are born: the wave mesh. Measured on the wave port:
  the mesh spans world x [−10.9, +12.3], **y [−1.39, +1.75],
  z [−8.99, −4.41]** — a thin shell around the sheet. The particle
  task's steady state (run headless 45 s): distance-to-eye never
  past ~12–14, world y in [−2, +2) for 99% of the pool.
- **Drift.** Small and diffusive. The task's Brownian force is not
  a per-particle constant: the generators reseed every step and
  the k-th *live* particle takes the k-th draw, so a particle's
  force is re-drawn whenever a death below it shifts its live
  index (in steady state, every step or two). The pool therefore
  stays in the birth shell instead of spreading over the life box
  (−10..10, −10..10, −12..7).
- **Defocus behaviour.** Flakes outside the focus band (near
  6.12–7.44, far 12.83–16.37 in the base set; the running themes
  move the far focus to 12.01–12.83 with dist ~4.03–4.10) are
  multiplied down by the darkness terms, which use the *raw* blur
  ramps: (1 − nearBlur·apparent·6.24028)(1 − farBlur·apparent·13.9),
  plus an opacity dip just in front of the far focus and a fade at
  the life-box walls. Blurred flakes also lose their disc to the
  bokeh shape term — they do not render as solid soft discs.

## Backdrop light — what it actually is

- **A clean vertical ramp and one weak multiplicative glow.**
  Firmware (backdrop value function, exact): the month colour is
  multiplied by `window · exp(−6.4·v·(1−window)) · (0.6 + glow)`,
  where the day/night windows crossfade over the day.
- **The glow is small and mostly off-frame.** glow(clock, uv) =
  0.2·exp(−4·broad) + 0.19·exp(−8·(1.25·ey² + ex²)), with the broad
  term centred at v = 0.05 (the bottom edge) drifting in u with the
  clock, and the small term orbiting at radius (0.8, 0.99) around
  the frame centre — outside the frame except near noon, when it
  crosses the top edge. Evaluated over the whole clock: frame-mean
  of (0.6 + glow) is 0.633–0.679, max glow 0.200. Normalised at
  0.65, the strongest local lift anywhere is ≈1.23×, at a frame
  edge, briefly. There is **no mid-frame light source**: the noon
  reference capture shows only a gentle brightening toward the top
  edge over the ramp.
- The night side uses the same glow on the shifted night clock.

## Wave strands — what they actually look like

- **Thin hair-lines on a dim sheet.** Demo: line FWHM p50 3.33px,
  p90 5.53px; line amplitude over the sheet body p50 0.35. Settled
  day capture: FWHM p50 3.0px, p90 5.0px, amp/body 0.26. Night
  capture: FWHM 5.0/6.0px, amp/body 0.45.
- **Why they are thin:** the Fresnel table (freslut1.tga, fitted to
  1.6% in the port) peaks at 0.988 around texel 29 and is already
  0.153 at texel 58, 0.035 at 77, 0 at 120 — a narrow spike, not a
  broad shoulder. The _Stripes texture read by the fragment
  program is a single column: 127/255 flat to m = 0.125, falling to
  5/255 at 0.375 and 0 at 0.625.
- **m, the coordinate that drives both**, is |e·N|/|pos| × mip-bias
  with N the *unnormalised* cross product of the surface tangents
  (per-vertex-step tangents of the mesh). Firmware distribution
  over the surface: p5/p50/p95 ≈ 0.006 / 0.075 / 0.204.
- **Strand count/spacing** is set by the mesh folds themselves:
  a handful of long continuous threads running the length of the
  sheet where it folds toward the eye, widely separated, with the
  sheet body between them close to the backdrop level.
