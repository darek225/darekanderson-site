# Bubble Realism Report — photoreal lens bubbles (2026-12-01, ~22:2x ET)

Darek's directive (22:12 ET): the bubbles + background "still look very cartoony
instead of photorealistic and volumetric — there should be magnification that
happens in the bubbles. Think PS3 moving background with realistic bubbles."
Reference clarified same minute: match the bubbles in
`assets/video/ambient-loop.mp4` (frame: `redesign-previews/pass3/ambient-loop-
reference.png`) — thin soap films, near-transparent interiors, soft iridescent
rims, luminous cyan field — with the lens magnification added on top. Note:
the polish lane is removing the ambient-loop banner element, so these canvas
bubbles are now the only bubbles on the page.

## What changed

Files: `assets/interactive-bg.js` (renderer rewrite, bubbles mode only),
`assets/pass3.css` (one-line box-shadow upgrade for the DOM bubble-tank toy:
deeper inner bottom shade + stronger offset drop shadow for volume; the toy
uses DOM/CSS bubbles and shares no code with the canvas renderer).

### Technique
1. **Offscreen scene.** The background scene (azure gradient stack replicating
   the `body.t-gloss` CSS background, cached per resize in `paintBase()`, plus
   the existing Vista/PS3 ribbons) renders each frame into `sceneCv`
   (`renderScene()`), then blits to the visible canvas. A 0.25× downscaled
   copy (`blurCv`) is kept as a pre-blurred scene for the far depth plane.
2. **Real lens magnification.** Each bubble clips concentric discs and
   re-draws the scene region behind it with `drawImage` sampling: source
   window = disc size / magnification. Magnification follows a spherical-lens
   profile, highest at centre, smooth to the rim:
   `m(ρ) = magE + (magC − magE)·(1 − ρ²)^1.35`. Ribbons visibly bend and
   enlarge through the bubble. Disc count degrades by size: 4 (r>26),
   3 (r>13 → implemented as 2 full-profile discs via the <4 branch), 2 (small).
3. **Photoreal finish.** Interior is the magnified scene itself (near-clear,
   like a real film). On top: limb shading (clear centre, whisper of shade at
   the edge), a thin iridescent rim drawn as 26 arc segments whose hue travels
   around the circumference and over time, alpha weighted toward the
   upper-left light (0.13–0.43, subtle — not rainbow-clown), a soft elongated
   specular upper-left, a glint point (near bubbles only), a faint secondary
   reflection arc + wash lower-right, and a soft contact shadow offset below
   each bubble so it sits in the space.
4. **Depth/volume.** Each bubble gets a depth plane z∈[0,1] at spawn:
   size 5–56px, centre magnification 1.10 (far) → 1.48 (near), rise speed,
   specular strength and pointer parallax (0.03·z horizontal) all scale with
   z; far bubbles (z<0.45) sample the pre-blurred scene copy. Bubbles draw
   far→near each frame. Gentle radius/wobble pulse per bubble.
5. **Interactions preserved.** Cursor push, click-pop (respawns two small),
   drag-follow — unchanged logic; parallax is a render-only offset.
6. **Reduced motion.** One static frame: scene + all lens bubbles rendered
   once with magnification baked in.

### Performance notes
Per frame: 1 cached-base blit + ribbon pass into the scene canvas, 1 scene
blit, 1 quarter-scale downscale, then ≤46 bubbles × ≤4 clipped drawImages of
their own bounding disc (small bubbles 2 discs). No per-frame gradient
rebuilds except ribbons (unchanged from before) and per-bubble finish
gradients (bounded by bubble radius). Existing caps (46 desktop / 22 mobile)
and visibility pause unchanged.

## Verification
- `node --check assets/interactive-bg.js` — OK.
- **Lens-math unit harness** (Node; extracts the `LENS-MATH-BEGIN/END` section
  from the shipped file and evaluates it): 15/15 PASS —
  profile(0)=magC, profile(1)=magE, monotonic centre→rim, continuity (max
  step 0.0031 over Δρ=0.005), centre mag > mid > edge, 4 default rings with
  mags 1.131 < 1.283 < 1.400 < 1.470 strictly inside (magE, magC), adjacent
  ring step bounded (0.152), ring-count degradation for small bubbles,
  plus code-level checks: `drawLensBubble` samples via `drawImage(src,…)`,
  far plane = `blurCv`, near plane = `sceneCv`, scene composited from cached
  base + ribbons.
- **Visual simulation (not the browser renderer):** no headless browser and
  no node-canvas/sharp exist in this environment, so sample frames of the
  actual JS canvas could not be rendered. As a substitute, the identical
  ring-profile math was applied in Python/PIL to the ambient-loop reference
  frame: where a synthetic lens disc crosses a ribbon, the ribbon visibly
  enlarges and bends inside the disc. Faint ring steps are visible in a
  frozen still; in the live renderer they sit under the rim/specular pass
  and in motion. Stated plainly: the live look still needs Darek's eyes.
- **Live check:** see below (filled after deploy).

## Live verification
Pushed to main (`962f728`) and fetched production
`https://www.darekanderson.me/assets/interactive-bg.js` at 22:17 ET,
2026-12-01: HTTP 200, new renderer markers present in live bytes —
`lens-v1` ×2, `drawLensBubble` ×3, `LENS-MATH-BEGIN` ×1. The lens renderer
is what production now serves.
