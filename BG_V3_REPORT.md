# BG V3 Report — the wave rebuilt in 3D, the way the PS3 actually did it (2026-12-02)

Darek's pivot (Dec 2, 15:16 ET), superseding the filament pass that
was in flight: "It shouldn't read like 2D sprites. Build it in 3D. I
don't want you to generate it because it needs to be interactive —
how did the PS3 background get made? Copy whatever that was."

So the 2D-canvas wave is replaced by a WebGL2 implementation of the
documented XMB architecture (the original is Q-Games' work,
reverse-engineered from PS3 firmware 4.93 in RPCS3, project
faquino/PlayStation-3-XMB). This is our own code written to that
architecture and parameter behavior — no code lifted. One file
changed: `assets/interactive-bg.js` (+ `bg-harness.js`). The bubbles,
their lens sampling, the DOM bubble-tank toy, and every other canvas
mode are untouched.

## Architecture mapping — their five parts, ours

| Original (firmware render plugin) | Ours (`interactive-bg.js`, BG V3 block) |
|---|---|
| 1. Line simulation: a 1D chain of points undulating | `glSimLine`: 26 control points on a fixed x ladder (±5.6 world units); y from three layered sine octaves — the V2 centreline math carried into world units; z from two slower sines, so the line itself breathes in depth |
| 2. Deformation lattice warping the line/surface | `glSurfPoint` / `buildRibbon` lattice terms: a secondary sine field (u×v coupled, amplitude growing down the sheet) plus a gaussian swell (σ≈0.22 in u) that slowly traverses the wave on a ~300 s circuit |
| 3. B-spline surface skinned from the line, rendered translucent | Catmull-Rom spline strip (144×22 desktop, 104×16 mobile) hanging from the simulated line, curling away from camera as v grows; real perspective camera, low and close; additive blending; brightness from crest proximity (pow(1−v, 3)) + a fresnel view-angle term, so it reads as light with depth, not cloth. A second, expanded, dimmer pass of the same surface sits behind it as the halo |
| 4. Sparkles from a dedicated particle emitter task | `createParticleField` + one `gl.POINTS` draw: 264 points desktop (230 fine sparkles, ~12 of them "big" with the cross glint, 34 defocused dust), 136 mobile. Positions are true 3D (z from −2.2 to +2.2); size attenuates with depth; sprite falloff is procedural in the fragment shader (tight pow-3.2 for sparkles, soft pow-1.15 for dust); twinkle is the V2 pow curve; dust drifts wider and breathes instead of twinkling |
| 5. Backdrop + post passes (glare/tone) | Backdrop pass in-shader: deep room gradient + the palette glow pooled at wave height (the V2 `drawBase` composition, as a fullscreen pass). Glare = the additive crest blowout (brightness up to ~2.05 at the crest before clamp) + the halo pass. No post-processing chain — the additive stack is the tone pass |

Month color + time-of-day brightness were already parameter sets on
top (BG XMB); `paletteXmbAt` / `paletteAt` are reused **verbatim** —
the resolved palette is converted once per frame and fed to the
shaders as uniforms (wave color, glow color, sparkle/dust colors,
backdrop pool), and the XMB exposure scales the ribbon and backdrop
alphas exactly as it scaled the 2D alphas. Sparkles stay
exposure-independent, per the XMB lane's documented choice.

## Interactivity

The scene is a real 3D space, so it reacts like one: the camera
drifts with the pointer (lerped, ±0.35 world units x, ±0.18 y, gaze
leaning slightly further), and the depth layers — ribbon at z≈0,
sparkles behind, dust in front — separate by true parallax. No
pointer, no drift; on touch devices the camera simply rests.

## Sim parameters (the numbers that make it move the way it does)

- Line: y octaves (amp, freq, rate) = (0.150, 0.60, +0.058),
  (0.048, 1.58, −0.033), (0.075, 0.246, +0.0133); z = 0.34·sin(0.21x
  − 0.037t) + 0.10·sin(0.53x + 0.021t). Full undulation still takes
  minutes, matching the V2 stateliness.
- Sheet: hangs 1.04 × half-frame-height below the line; back-curl
  1.15·v²; lattice warp 0.16·sin(7.3u + 0.11t)·sin(2.9v − 0.083t)
  weighted (0.3 + 0.7v), plus 0.045·sin(11u − 0.06t + 2v)·v ripple.
- Camera: 52° fov; distance 4.82 × clamp(1.25/aspect, 1, 2.1) so
  portrait screens pull back instead of cropping the wave.
- Particles rise and wrap in a 6.8-unit column (rise rate
  0.012–0.022 u/s sparkles, ~half that for dust), sway ±0.10
  (sparkles) / ±0.34 (dust).
- GPU clock is wrapped at 3600 s for shader float precision; the CPU
  sim keeps full double precision.

## Why raw WebGL2, not Three.js

The scene is one ribbon, one point cloud, one backdrop triangle.
Three.js (rightly used on the CD page, a full room of furniture)
would add a library download and an abstraction layer between this
code and the two things that matter here: exact additive blending
and per-frame dynamic geometry. Raw GL keeps the whole renderer
~450 lines, zero dependencies, and every draw call visible: 4 per
frame (backdrop, ribbon ×2, points).

## Performance

- Per frame CPU: one ribbon build — sim + surface + normals. The
  spline point and lattice factors are hoisted per column (shared by
  all rows), which is the difference between ~26× redundant spline
  evaluations and one. Measured on this VM's shared core: 0.8–2.3 ms
  for a 168×26 stress build (deliberately above the shipped
  tessellation); the harness asserts < 5 ms. `glSimLine` alone is
  0.02 ms.
- Per frame GPU: 2 dynamic buffer uploads (positions + normals,
  144×22), 4 draw calls, ~6.3k ribbon triangles + 264 points, at
  CSS-pixel resolution (no DPR upscale — the softness is the look,
  and it caps fill cost, as in V2).
- Compositing: the GL canvas is offscreen; each frame is blitted
  once into the existing 2D scene canvas (`preserveDrawingBuffer:
  true` so the blit is always valid), and the page blit + bubble
  lens sampling downstream are byte-for-byte the old path.
- Guards kept: visibility pause, rAF throttling, mobile tessellation
  / particle reductions, point size clamped at 220 px (some stacks
  cap point sprites; the largest dust stays under common caps).

## Fallbacks, proven

- **No WebGL2 / GL setup failure → the shipped V2 2D renderer**,
  intact and still wired: `initGL()` is attempted once, and any
  failure (no context, shader compile, link) leaves `glOK` false and
  `renderScene` takes the `drawBase`/`drawWave`/`drawSparks` path.
  Proof: under the harness stub DOM (whose fake context fails shader
  compilation), `__bgTest.webgl === false` and 240 frames run clean
  on the fallback; the reduced-motion child run likewise.
- **Reduced motion**: one static frame through the same
  `renderScene(26)` — a GL frame where WebGL2 exists (sim sampled at
  t=26, correct month/time palette), the 2D frame where it doesn't.
- Bubbles composite above the scene exactly as before, including
  their whisper-lens sampling of the scene — they now refract the 3D
  wave.

## Verification

- `node --check` clean. `node bg-harness.js`: **56/56 PASS** —
  all V2/XMB assertions unchanged and green (lens contract, palette
  continuity, month wheel, exposure, warmth), plus new V3 checks:
  webgl2 attempt + ribbon/POINTS structure in code, GL-into-sceneCv
  compositing, fallback functions intact; extracted-geometry tests
  (line bounded and moving, spline midpoint sane, sheet hangs
  ≥1.5 units and curls ≥0.5 away at mid-column, normals unit,
  fast-path build == `glSurfPoint` reference to float32 precision,
  particle counts 230+34 desktop / 136 mobile, all three kinds,
  dust in the large-size class); stub-DOM normal + reduced runs.
- **Real-engine render proof** (Playwright headless Chromium,
  SwiftShader, 800×500, the shipped file on a `t-gloss` page):
  `__bgTest` reported `webgl: true, renderer: "wave-v3"`, 13
  bubbles live, and the composited canvas sampled 390/404 non-dark
  pixels, max sample 669/765 (the bright crest), 59 distinct color
  buckets — a rendered gradient scene with a lit wave, not a blank
  frame and not the fallback (the fallback cannot set `webgl:true`).
- Merged over the concurrent mobile-pass landing (08ecce1; it did
  not touch the bg files) and the harness re-run green on the merged
  tree before pushing.

## Live verification

Pushed to main (`bd12f00`) 2026-12-02. Fetched production
`https://www.darekanderson.me/assets/interactive-bg.js` at 15:29 ET,
2026-12-02: sha256
`3386860fdb91c9afc7c07751a0a48683d74050d6136ecfca41d94b56f506ad07`,
**byte-identical to the shipped local file** on the first fetch.
The WebGL XMB scene is what production now serves wherever WebGL2
exists; the V2 scene serves everywhere else. As always, the lived
read — whether the wave finally feels like light and dust instead of
a drawing — is Darek's Chrome pass.

## Note on the superseded filament pass

The earlier V3 brief (2D filaments + heavier dust on the canvas
renderer) was abandoned mid-lane by the pivot, before any of it was
written. Nothing from it ships. One idea survives scrutiny: if the
2D fallback ever gets its own polish pass, thinning its filled bands
toward filament strokes would still be the right direction for it —
but the fallback's job now is to be a dignified stand-in, and it is
left exactly as shipped in V2/XMB.
