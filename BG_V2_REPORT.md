# BG V2 Report — PS3 wave background + real soap bubbles (2026-12-02)

Darek's directive (Dec 2, 13:30 ET): the bubbles "still don't look very
realistic, they should just be like a real bubble," and the background
"looks cartoony — it needs to look like the PS3 background, it almost
looks like fabric but it's like particle liquid, lots of hues and
lighting." This pass replaces both halves of the bubbles mode in
`assets/interactive-bg.js`. No other file changed. Other canvas modes
(ash, embers, dust, teletext, starfield) are byte-identical in behavior.

## Before

- Background: bright azure Frutiger field (cached radial-gradient stack)
  with three wide rainbow-gradient Vista ribbons — saturated, glossy,
  cartoon sky. It fought the page's new direction and made the bubbles
  read as clip-art pasted on a pool.
- Bubbles: up to 46, small (5–56px), fast, drawn as strong spherical
  lenses (centre magnification up to 1.48×). The heavy lensing + contact
  shadows + dense count is exactly what read "fake": real bubbles don't
  magnify like marbles and don't cast floor shadows.

## After — the scene (PS3 XMB dynamic wave)

Layer order contract unchanged: fixed canvas behind content
(`#bg-canvas`, z-index 0, pointer-events none), scene rendered offscreen
then blitted, bubbles far→near on top.

1. **Deep base.** Near-black indigo vertical gradient with one ambient
   glow pooled behind the wave (radial, palette-tinted). The room is
   dark; the light lives in the wave.
2. **Silk wave.** Three bands composited with `screen`: a deep echo
   (thick, alpha .16), a mid echo (.22), and the main silk wave (.40).
   Each centreline is 3 sine octaves drifting at stately speeds
   (phase rates .036–.058 rad/s — a full undulation takes minutes, not
   seconds); thickness breathes along the length. Body fill is a
   vertical gradient bright near the crest and dissolving downward.
   The signature PS3 crest: a wide soft light pass + a 1.6px luminous
   hairline along the top edge.
3. **Sparkle particles.** 105 (55 mobile) suspended motes: slow twinkle
   (mostly dim, pow-curved), near-imperceptible drift up/sideways, the
   largest ~10% occasionally throwing a tiny cross glint. This is the
   "particle liquid" dust the PS3 themes hang in the light.
4. **Hue migration.** One palette drives everything (base glow, wave,
   sparkles, bubble key light): keyframes indigo (233°) → teal (190°) →
   violet (268°) → amber (36°, deliberately desaturated to 58% so the
   warm phase stays classy) → indigo, over a 360s cycle, smoothstepped
   between families. Max hue velocity measured: <3° per 0.5s. No strobe,
   no rainbow — the room changes mood as one organism.

## After — the bubbles (real soap bubbles)

- **Fewer, larger, slower.** Cap 46 → 13 desktop / 8 mobile. Mains are
  ~30–100px (were 5–56), rise at 0.07–0.28 px/frame (roughly a third of
  the old speed). A far class (4–12px, simple finish) keeps depth.
- **95% nothing.** Interior is the scene seen through the kept lens math
  at a whisper of its old strength (magC 1.03–1.075 vs 1.48, 2 rings):
  the wave bends almost imperceptibly at the rim instead of bulging.
- **Thin-film rim.** 18–44 arc segments whose hue is a travelling
  thin-film pattern (bands rotate and slide as if the film is draining,
  pooling weight toward the bottom of the bubble), plus a plain-light
  hairline catch on the upper-left rim and two faint film-sheen washes
  just inside the rim, matched to the ambient-loop reference frames.
- **Double specular.** One soft elongated key highlight upper-left +
  a small sharp window glint near the rim + a faint warm bounce wash
  lower-right. The old contact shadow is deleted (bubbles hang in dark
  air; they don't sit on a floor).
- **Liquid bodies.** Volume-preserving wobble (axes squashed ±3%, out
  of phase) + a breath of rotation + sway on the rise path. ~1/3 of
  mains carry 1–2 satellite bubbles riding the rim.
- Interactions kept: cursor push (gentler), drag-follow, click-pop
  (now simply retires the bubble; a fresh one rises from below).
- The DOM bubble-tank toy (`assets/toys.js`, `.dom-bubble`, `#bt-*`)
  is untouched and shares no code with this renderer.

## Reduced motion

One static frame of the wave room + bubbles is painted once (the script
forces the canvas visible for that painting, since the stylesheet hides
`#bg-canvas` under `prefers-reduced-motion`). Other modes unchanged.

## Performance

Canvas stays at CSS-pixel resolution (no DPR upscale — the softness
suits ambience and caps fill cost). Per frame: ~4 fullscreen gradient
fills + 3 wave paths (~90 pts each) + ≤105 tiny arcs into the offscreen
scene, 1 blit, ≤13 bubbles × ≤2 lens discs + rim segments. Visibility
pause unchanged; rAF throttles in background tabs as before.

## Verification

- `node --check` clean.
- Unit harness (extracts the shipped pure blocks): **14/14 PASS** —
  lens contract preserved (profile endpoints, monotonicity, weak-band
  rings), palette continuity (no jumps, cycle closes, all four families
  visited, amber desaturated), code checks (screen composite, sparkles
  present, ribbons + azure gone, few-bubble cap).
- Stub-DOM execution: **240 ticks, zero errors**, 13 bubbles live,
  palette sampled at indigo/teal/amber as designed. The stub caught one
  real bug pre-ship (an eager `sizeScene()` call before its canvas
  existed); fixed by keeping scene sizing lazy in `renderScene`.
- Reduced-motion branch executed clean in the same stub.
- No screenshots exist in-lane; the lived look (wave silkiness, bubble
  realism, hue drift) is Darek's Chrome pass, as with every visual lane.
  The design deliberately errs conservative: darker, slower, dimmer
  than the cartoon it replaces.

## Live verification

Merged to main (`5dc96d6`) and pushed 2026-12-02. Fetched production
`https://www.darekanderson.me/assets/interactive-bg.js` at 13:35 ET,
2026-12-02: sha256 `235787ea16cc21ed477a9c79bf7c974baf6efe39a0b02b0f26e0f2677c92fe1e`,
**byte-identical to the shipped local file**; new-renderer markers
present in live bytes (`wave-v2`, `drawWaveBand`, `drawSparks` — 8 hits).
The wave-v2 renderer is what production now serves.
