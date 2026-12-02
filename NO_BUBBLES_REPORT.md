# NO BUBBLES — background soap bubbles removed

Darek, Dec 2, 17:20 ET: "the bubbles can go now too." The soap-bubble
layer that floated over the wave background is gone. The wave itself,
both renderers, and the palette clocks are untouched.

## What was removed (all in `assets/interactive-bg.js`; +21/−163 lines in that file vs the pre-change main)

- **Bubble spawning**: the `bubbles`-mode branch of `spawn()` (depth
  planes, far/main classes, satellite "kid" bubbles, lens strengths)
  and the desktop-13 / mobile-8 bubble cap override. Gloss mode no
  longer populates the particle array at all.
- **Bubble rendering**: `filmHue()`, `drawBubbleBody()`, `drawBubble()`
  — the thin-film rim with travelling hue bands, key specular, window
  glint, bounce light, volume-preserving wobble, satellite bubbles.
- **The lens composite path**: the whole LENS-MATH block
  (`lensProfile()` / `lensRings()`) and the per-disc `drawImage`
  sampling of the scene canvas that refracted the wave through each
  bubble's interior. Nothing else used it.
- **Bubble interaction**: click-to-pop on pointerdown, drag-follow and
  pointer-repulsion physics in the tick loop, and the `parX`/`parY`
  parallax globals that only the bubbles consumed.
- **Bubble draw calls**: the far→near bubble pass after the scene blit,
  in both the animated loop and the reduced-motion static frame.
- **Test hooks**: `lensProfile`/`lensRings` removed from both
  `window.__bgTest` exposures.

## What remains, behavior-identical

- The wave scene and its renderers exactly as shipped. Renderer
  selection note: while this pass was in flight, the BG revert lane
  landed on main (V2 2D is the default again; the V3 WebGL scene is
  opt-in via `?bg=webgl` / `window.__bgWebGL`). This branch merged
  over it; the merged `renderScene()` keeps the revert's gating
  (`BG_WEBGL && initGL()`) verbatim, and the bubble removal applied
  cleanly around it. Neither lane's change altered the other's
  behavior.
- The palette clocks: `paletteAt()`, the XMB ambient layer
  (`paletteXmbAt()`, month bias, time-of-day exposure, evening warmth)
  — byte-identical.
- The wave's own sparkle motes (`drawSparks` / the GL particle field).
  Those are part of the PS3 wave scene, not the soap bubbles.
- Every other mode: ash (Frontier), embers (Dowser), dust (Muse PC),
  starfield (Notes) — code and behavior untouched.
- The gloss mode id stays `"bubbles"` internally (body class `t-gloss`
  → mode), so page classes, the `__bgTest` contract, and polish-loop's
  `paletteXmbAt` sampling don't churn. A comment in the file header
  records that the name is historical.

## Out of scope, verified untouched

- **Arcade Bubble Tank toy** (`assets/toys.js`): a shelf game, not the
  background. Not edited.
- **Fishtank** internals: not edited.
- **Polish-loop files**: not edited. Checked their bubble references:
  pass 21's `.dom-bubble` rim light targets the toys.js Bubble Tank's
  DOM bubbles, which still exist, and `polish-loop.js` samples
  `__bgTest.paletteXmbAt`, which is unchanged — so no polish selector
  or hook was orphaned by this removal. Polish harness: 298/298.

## Harness

`bg-harness.js` on the merged tree: **61 passed, 0 failed.** The three
lens assertions (profile endpoints, monotonicity, ring counts) were
retired with an explanatory comment in the harness — the math they
tested existed only to serve the bubbles — the lens extraction was
dropped from the pure block, and one new assertion was added: the
shipped source contains no `drawBubble`/`lensProfile`/`lensRings`/
`filmHue` at all. The revert lane's flag assertions (default renderer
wave-v2, opt-in flag off by default) pass alongside; the stub now
asserts the gloss particle count is 0 (was: 13 bubbles).

## Headless verification (Chromium headless shell, real pages, CDP)

Every page that loads `interactive-bg.js`, pixel-sampled on its
`#bg-canvas` (wave band = middle 35–70% of the canvas), run against
the merged tree (bubbles removed + BG revert in place):

| Page | Mode | Renderer (default) | Particles | Wave band non-dark | Bg errors |
|---|---|---|---|---|---|
| index.html | gloss | wave-v2 (2D default) | 0 | 72.4% | 0 |
| updates.html | gloss | wave-v2 (2D default) | 0 | 71.9% | 0 |
| notes.html | starfield | 2D | 150 | n/a (particle mode) | 0 |
| work/dowser.html | embers | 2D | 46 | n/a | 0 |
| work/frontier.html | ash | 2D | 46 | n/a | 0 |
| work/muse-pc.html | dust | 2D | 46 | n/a | 0 |

Home page, extra paths:

- **Opt-in WebGL** (`?bg=webgl`): the flag still engages the V3 scene
  (`renderer: wave-v3`, WebGL live, band 91.9% non-dark, 37 colour
  buckets), particle count still 0, 0 bg errors.
- **Reduced motion** (emulated): static frame painted through the same
  `renderScene(26)` path on the default V2 renderer, canvas visible,
  band 75.4% non-dark, 0 bg errors.
- (The pre-merge standalone build was also checked with WebGL fully
  disabled: GL init failed gracefully and the 2D path carried the
  wave — that is now simply the default path above.)

The only console noise on any page was `ERR_TUNNEL_CONNECTION_FAILED`
for external resources through this VM's egress proxy — environmental,
present independent of the background, and not a bg error.

## Live verification

Shipped on main at `6b77e3d` (feature commit `e092bee`, merged over
the BG revert + polish batch 9 landings). Verified Dec 2, 2026 after
the push: production `assets/interactive-bg.js` sha256
`4e741998…` and this report sha256 `545699f7…` are byte-identical to
the shipped files on first fetch. Since the production file is
byte-identical to the locally verified build, the headless results
above are the production behavior: gloss pages serve the V2 wave by
default with zero bubble code paths present.
