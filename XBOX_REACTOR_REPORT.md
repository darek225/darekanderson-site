# XBOX REACTOR FIX — Report (xbox-reactor lane, Dec 3, 2026)

Darek's verdict on the fidelity build: the page "really does look like
OG Xbox" but "the glowing reactor is off." This lane touched only the
orb render (shader + its CSS) and re-tuned it against pixel samples of
genuine dash captures. Everything he praised — menu node chain, yellow
selected bar, readout, A/B prompts, copy, facts — is byte-untouched;
`contact.html` itself is unchanged.

## References gathered

- **REF1** `xbox-refs/og-dash.jpg` (625×350) — the genuine main-menu
  capture from the fidelity dossier (Xbox Wiki / Fandom).
- **REF2** `xbox-refs/og-dash-2001-wiki.jpg` (330×186) — NEW this lane:
  the 2001 pre-Live UI from Wikipedia's "Xbox system software" (the
  original `Xbox_original_ui.jpg`). Low-res; used qualitatively. It
  confirms REF1's read: a blown yellow-white core filling most of the
  face, thin dark shell, hot spots at (255,255,135).
- **Video for churn rate: not obtained.** Two attempts to pull dash
  footage (YouTube, yt-dlp) failed — the platform served no
  downloadable formats to this client. Reference churn is therefore
  bounded by the dossier ("cells drift") and the stills, not measured;
  our own churn is measured and reported below.

Method: ellipse geometry fitted per image (REF1 orb center (172,183),
radii 118×139 in its 625×350 frame); annulus-median radial profiles in
linear luminance; bright-pixel color medians inside the core.

## The delta table (v1 shipped orb vs REF1)

| Measure | REF1 (real dash) | v1 (shipped) |
|---|---|---|
| Core luminance (r<0.2, X included) | 0.515 | 0.531 |
| Shell luminance at 0.95R | **0.019** (#0c2c08) | **0.470** (#79cb28) |
| Core/shell contrast | **~27×** | **~1.1×** |
| Radial profile | plateau ~0.51 to ρ0.60, 0.35 @0.625, 0.09 @0.725, void @0.80 | ~0.5 flat to the edge, rim bump 0.50 @0.975, cliff at 1.0 |
| Rim vs mid-shell (0.94–1.0 / 0.70–0.80) | **0.46** (edge goes dark) | **1.26** (bright rim ring) |
| Core diameter at half-max | **0.66 of diameter** | metric degenerate (shell ≈ core brightness) |
| Core color, bright-pixel median | #bfcc34 (r<0.45), inner #d4df4c, peaks #f3ffd5 | #bede5a — too green, not yellow enough |
| Halo beyond the edge | subtle lift: +0.03–0.04 L at ρ1.0–1.1 (up ray), gone by ~1.15 | **zero** — shader discarded r>1.0; page bg added +0.002 |
| Cells | small bubbles ~0.06–0.12 of diameter, clustered near the shell | voronoi at scale 2.7 → dark slabs ~0.37 of diameter across the whole face |
| Churn (ours, measured) | — | pattern rotation ~1.7°/s in the cell band |

The reactor read as a uniform lime ball with a bright rim because the
shell was nearly as bright as the core. Root cause, found during the
fix: **the WebGL context used the default `premultipliedAlpha: true`
while the shader outputs straight alpha**, so every translucent pixel
(the shell at α≈0.62, any glow) rendered ~1/α too bright. The fidelity
lane's colors were sampled correctly; the compositing doubled them.

## What changed

`assets/contact-xbox-orb.js` (shader + context only):

- Context: `premultipliedAlpha: false` (both WebGL entry points), with
  a comment marking it load-bearing.
- The disc now renders at **0.86 of the canvas**, leaving room for an
  in-shader halo: exponential falloff from the edge, stronger toward
  the core side, force-faded before the canvas edge so it never clips.
- Core model rebuilt: `pow(facing, 1.5)` against a hot spot up-left,
  with a smooth boundary at ρ0.68–0.88 (asymmetric — the far side
  falls dark sooner, as in REF1) and a slow ±6% pulse. The plateau now
  holds to ~ρ0.6 before the cliff.
- Shell darkened to the sampled glass: mid-green (0.36, 0.65, 0.20) →
  (0.10, 0.32, 0.035); alpha floor 0.62 → 0.42 so the void and web
  read through the glass; the fresnel term cut 0.55 → 0.10 and an
  explicit edge-darkening replaces the bright rim.
- Cells: voronoi scale 2.7 → 6.0 (bubbles ~0.09 of diameter), masked
  to the rim band (they live near the shell), drift slowed; measured
  visible pattern drift on the shipped build ≈ **0.5°/s** (polar
  correlation 0.98 across 5 s) — a lazy churn.
- Specular softened (power 48 → 60, weight 0.5 → 0.35).

`assets/contact-xbox.css` (orb rules only):

- `.xb-rings` inset −9% → 1.5%: the arcs stay at ~1.1 disc radii now
  that the disc is 0.86 of the wrap. The X is unchanged — at 48% of
  the wrap it is now 56% of the disc, matching REF1's ~55%.
- CSS fallback orb: disc inset 7% to match the GL disc's size, and its
  gradient restaged to the sampled profile (broad #f9ff6d plateau →
  #dce84e → #a3c91f → #4d8a1c → near-void edge), stops pre-divided by
  ~1.7 because a radial-gradient's percentages run to the farthest
  corner, not the disc radius; outer glow strengthened
  (0 0 11vmin rgba(105,195,55,0.36)).

## After vs reference (same sampler, same geometry)

| Measure | REF1 | After (GL) | After (CSS fallback) |
|---|---|---|---|
| Core luminance | 0.515 | **0.508** | 0.473 |
| Shell luminance @0.95R | 0.019 | **0.024** | 0.029 |
| Rim vs mid | 0.46 | **0.35** | 0.33 |
| Halo excess @ρ1.02 / 1.05 / 1.10 | ~+0.03 at edge, gone ~1.15 | **+0.024 / +0.017 / +0.008** | +0.027 / +0.024 / +0.018 |
| p99 luminance inside | 0.933 | **0.933** | 0.81 |
| Profile @ρ0.625 / 0.675 / 0.725 | 0.35 / 0.20 / 0.094 | **0.37 / 0.26 / 0.11** | 0.21 / 0.16 / 0.11 |

The annulus profile now tracks REF1 within ~0.07 luminance at every
radius. One metric stays apart, disclosed rather than hidden: the
ray-median core diameter reads 0.43 on ours vs 0.67 on REF1. That
metric is X-coverage-sensitive — our X's dark drop-shadow and thicker
lower arm hold individual rays under the half-max threshold longer;
with the X hidden, ours reads 0.56, and the X-tolerant annulus profile
(the governing measure above) agrees at every radius. The X itself is
the fidelity lane's build, outside this lane's named scope.

Captures in `contact-xbox-reactor-captures/`:
`orb-side-by-side.png` (reference | before | after),
`orb-before-1280.png`, `orb-after-1280.png`,
`dashboard-after-1280.png`, `dashboard-after-390.png`.
The fidelity capture set was also refreshed by the smoke run.

## Verification

- **contact-xbox-smoke.js: ALL PASS, exit 0** — 36 checks execute
  (24 call sites; the no-JS loop expands to 6 and the contrast loop to
  8). The fidelity report's "37" does not match the script's own
  expansion; no check was added, removed, or re-contracted by this
  lane — no smoke check asserts an orb value. Includes: orb mode `gl`
  live, `still` under reduced-motion emulation, selection walk,
  **390px scrollWidth = 390**, no-JS content complete, zero page
  errors, AA floor 4.89:1.
- **harness2: PASS 242 FAIL 0. harness3: PASS 41 FAIL 0** on the
  merged tree (42/0 on this branch pre-merge; the one-count delta
  rides with the upstream study-plan merge, zero failures both ways).
- Reduced motion draws one still frame of the corrected orb (smoke
  asserts mode `still`); no-WebGL gets the corrected CSS orb above.
- No boot animation added. Facts contract untouched (contact.html is
  byte-identical to origin/main).

## Live proof

Dec 3, 2026, after the push to main (`b096055`): production serves all
three files **byte-identical** to the merged tree on the first poll
(Python requests, sha256): `assets/contact-xbox-orb.js`
`6b109c6529cb…`, `assets/contact-xbox.css` `5886aa11b25c…`,
`contact.html` `2334e8f64c4d…` (unchanged by this lane, as required).
