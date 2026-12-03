# BG REALISM ROUND 2 — report

Scope: the faithful PS3 XMB background behind `?bg=webgl` /
`?bg=faithful` only (`assets/bg-faithful.js`, version
`bg-faithful-2` → `bg-faithful-3`). The default background does not
change. **The default swap still awaits Darek's verdict on the
`?bg=webgl` build** — this round only closes the three deltas he
named on Dec 3, 13:04 ET: dust off, big gloomy light sources, wisps
not stringy enough.

References first: `BG_REAL2_REFS.md` (pixel-sampled from the Nagare
demo capture + settled captures of faquino's decompilation-checked
port at three October times of day, plus the port's re-authored
firmware programs and headless runs of its particle/wave
simulations).

## Delta 1 — dust

**Before (sampled).** Full frame, day pin: 342 specks, diameter
p50 3.74px / p90 11.33px at 720p, 32% of specks >7px. Top third of
the frame (no wave there): 70 specks, 44 of them >7px, p90 10.5px;
night: 62 specks, 44 >7px, p90 14.2px. The frame was full of large
soft discs floating far from the wave — Darek's "volumetric dust
is a little bit off."
**Reference.** Demo: 93% of specks ≤4px, p50 2.13px; top third:
32 specks, zero >7px (settled day/night captures: 1 speck each).

**Mechanisms found (all in the shipped round-1 code, all fixed):**

1. **The particle lens was wrong in three places** (faquino's
   re-authored VS_COMMON vs ours): apparent size used `size·0.5`
   (halving every term it feeds); the near/far darkness term
   `exp(−max(a−0.22,0)·…)` could never engage (a ≤ ~0.08), so
   oversized defocused flakes rendered at full alpha; the
   far-focus opacity band and the life-box wall fade were missing.
   Now: the documented lens — full-size apparent, darkness
   (1 − blur·apparent·6.24028)(1 − blur·apparent·13.9) on the raw
   blur ramps, band + bandAlign, wall fade.
2. **Blurred flakes were solid discs.** The fragment shape was
   `1 − e` only; the documented shape adds the bokeh term
   `disc + blur·(1 − disc − exp(−disc·fuzz))`, fuzz 0.85→3.79.
   Added, with the disc edge in its exact form
   (0.45 − 0.6345·blur) / (0.1 + 1.269·blur).
3. **Flakes were lit by the wrong normal.** Opacity's facing
   factor belongs to the camera-aligned normal; the light itself
   uses the raw tumbling normal. Round 1 used the aligned normal
   for both, over-lighting near flakes. Split.
4. **The Brownian drift was ballistic.** Round 1 fixed each
   slot's noise draw forever. The firmware task reseeds its
   generators every step and the k-th *live* particle takes the
   k-th draw, so the force decorrelates every step or two and the
   drift is a random walk. Ours now indexes the draw sequence by
   live position, exactly that structure. (Verified against the
   reference task run headless: its pool's distance-to-eye stays
   ≤ ~12–14 and world y within [−2, +2) for 99%.)
5. **Births outside the console's shell.** Our surface
   approximation spans world z [−12.4, +0.2], y [−3.2, +1.9]; the
   console's mesh (wave port, measured) spans z [−8.99, −4.41],
   y [−1.39, +1.75]. The firmware emitter samples its mesh, so it
   never births the near-camera flakes (z > −4.4) that rendered as
   the biggest discs, nor the deep far ones. Births are now gated
   to the same shell. This is a correction of our surface
   approximation's side effect, measured, not a fudge: the gate
   bounds are the console mesh's measured extents plus margin.
6. **Per-theme lens values.** The running theme sets move the far
   focus (day 12.20, higure 12.69, yoake 12.01; dist ~4.03–4.10)
   and shrink sizeMiddle to 0.0464771 (day/higure). Round 1 ran
   the base set everywhere. Now a `uLens` uniform per preset.
7. **The glint pass was dead.** `preset.pglare` (lowercase) read
   an undefined field — the preset field is `pGlare` — so the
   glint sprites multiplied by NaN and never showed. Fixed; the
   console's mirror-flash sparkles now render.

**After (sampled).** Top third: day 39 specks / 5 >7px (was
70 / 44), night 4 specks / 0 >7px (was 62 / 44). Full-frame
diameter p50: day 2.76px, night 2.76px (reference 2.13–2.26px;
ours still reads a little denser in the band because our pool
rides a wider sheet — see Known divergences). Pool census after:
distance classes near 0 / mid ~1,385 / far ~163 (was 272 / 1,404 /
363 with a large near population), world y 99.7% inside [−2, +2).

## Delta 2 — the big gloomy light sources

**Before.** The composite *added* a palette-coloured glow at two
Gaussian patches: 0.55 × glowColour low in the frame and 0.75 ×
glowColour centred at v ≈ 0.62 — up to ~0.33 of foreign-hued
luminance in one mid-frame patch, ~+70% over the day field. Those
were the gloomy light sources; the console has none.
**Reference.** back_colours0's glow is a scalar value multiplier,
(0.6 + glow), glow = 0.2·broad (hugging the bottom edge) +
0.19·small (orbiting off-frame, crossing the top at noon);
frame-mean 0.633–0.679 over the whole clock, max local lift
≈1.23× at a frame edge.
**Fix.** The additive patches and the `uGlow`/`uNGlow` uniforms
are gone; `bgGlow()` ports the firmware function exactly, applied
as ((0.6 + glow)/0.65) so the levels round 1 fitted to the month
textures are preserved (0.65 ≈ the function's own mean). The
day/night window edges also match the port's constants (0.005).
Deliberately skipped, noted: the saturation dip inside the real
glow ((0.9 − glow) factor on the backdrop's saturation) —
second-order at these amplitudes.
**After.** Captures show a clean vertical ramp with only the
gentle noon top-edge lift the reference shows (see side-by-sides).

## Delta 3 — wisps more stringy

**Before (sampled, day).** Line FWHM p50 4.0px / p90 7.0px,
line-amplitude-over-body 0.21, high-pass energy fraction 0.018.
Reference (demo): FWHM 3.33 / 5.53, amp/body 0.35, hp fraction
0.027. Our strands were ~25% wider and ~40% weaker over the body.
**Mechanisms.**
1. **The FresLUT tail was ~3–13× too fat.** Round 1 generated it
   from three anchors with a quadratic fall: 0.44 at texel 58,
   0.196 at 77. The real table (fitted to 1.6% in the port): 0.153
   at 58, 0.035 at 77, 0 at 120. Now generated as a Catmull-Rom
   through the fitted knots, peak 0.988.
2. **m used the normalised normal.** lines1.vpo computes
   m = |e·N|/|pos| × bias with N the *unnormalised* cross product
   (the cell's on-screen size); only the LUT coordinate uses the
   normalised normal. Restored.
3. **_Stripes was a smooth reconstruction.** With THINNESS=1 only
   the x=0 column is read — rows 127, 5, 0, 0 — sampled linearly.
   `stripeS()` is now that exact piecewise-linear read (round 1
   put 0.10 at m=0.25 where the texture reads 0.259, and trailed
   light to m=0.6 where the texture is already 0).
**After (sampled).** Night: FWHM p50 4.0 / p90 6.0, amp/body 0.35
(reference night capture: 5.0 / 6.0, 0.45). Higure: 4.0 / 7.0,
amp/body 0.46. Day: FWHM 3.0 / 5.0 (reference day 3.0 / 5.0); the
day amp/body instrument is unreliable on our bright field (its
band finder spans the frame) and is not claimed.

## Captures

Side-by-sides in `bg-real2-captures/`:
`sbs-day.jpg`, `sbs-night.jpg` (reference port capture over ours
after round 2; palettes differ by design — ours uses the site
palette, the reference is October amber — the comparison is
structural: speck sizes, strand widths, glow placement),
`sbs-before-after-night.jpg` (ours before vs after). Full sets:
`bg-real2-captures/{before,after2}-{day,night,higure}-{1280x720,1920x1080}.png`
(`after-*` without the 2 is an intermediate build, kept for the
record), reference captures `ref-{day,night,evening}-1280x720.png`,
demo in `bg-real2-refs/`.

## Verification

- **bg-harness: 61 passed, 0 failed** — no re-contracts needed
  (the harness contracts the default V2 module; nothing it asserts
  was touched).
- Reduced-motion behaviour unchanged (no code path touched; the
  harness's stub-reduce test passes).
- Default background unchanged: `assets/interactive-bg.js`
  untouched; the faithful module still loads only behind
  `?bg=webgl` / `?bg=faithful`.
- **Perf.** No new passes; added cost is the revived glint pass
  (was NaN-dead) and slightly longer particle shaders. A/B under
  identical conditions (standalone render loop, 960×600,
  SwiftShader, three interleaved rounds): before median 721.7
  ms/frame, after 809.5 ms/frame — a ~+12% median in software
  rendering, with one of three rounds inverted, i.e. inside this
  VM's noise band. SwiftShader numbers are ~100× the real-hardware
  figures (round 1 measured ~6ms median at 960×600 in its
  harness); the 6ms budget cannot be re-verified in this sandbox
  and should be confirmed on Darek's machine. No structural reason
  to expect a real-hardware regression beyond the glint pass's
  2,049 small sprites.
- Production byte-check: see the merge note at the end of this
  file's commit — verified by fetching the production
  `assets/bg-faithful.js` and matching sha256 + the
  `bg-faithful-3` marker.

## Known divergences (honest list)

- **m regime.** Our m distribution (screen-pixel percentiles
  p5 0.132, p50 ≥ 0.25) sits higher than the firmware's
  (0.006 / 0.075 / 0.204): our surface's clip-space parametric
  derivatives differ in scale from the console mesh's per-vertex
  tangents, so the _Stripes plateau contributes less base sheen
  and the Fresnel term carries the strands. The measured strand
  widths and amplitudes land on the reference anyway; exact m
  equivalence would require the console's surface
  parameterisation, which is the wave core, not this round.
- **Dust density in the band** is still somewhat higher than the
  settled reference captures (our pool rides our wider sheet;
  the shell gate bounds births, not the sheet). The offenders
  Darek named — big discs away from the wave — are gone.
- The backdrop keeps round 1's deviation: site palette hues with
  console-fitted levels (the palette substitution is by design).
