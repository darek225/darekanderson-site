# Pass 3 Defect Fix Report — 2026-12-01

Source: real-browser verification run (user's Chrome, 21:44–21:51 ET) + three
Darek additions during the pass (Vista ribbons 21:53, fishtank integration
21:54, era-band upgrade + hero full-bleed 21:58–21:59).
Built on branch `pass3-defectfix` in a separate worktree (the main working
tree was left untouched for the clip agent), merged to main as `36e6679`
(commits `e76f94f` + merge, darek225 identity), pushed, Vercel auto-deployed.
Live verification at 22:06 ET (03:06 UTC) — see "Live verification" below.
Hero clips and the hero player state machine were NOT touched.

## Cross-cutting root cause (items 2 and 3)

`assets/pass2.css` line 6: `body>*:not(#bg-canvas){position:relative;z-index:1}`.
The `:not(#bg-canvas)` argument gives the selector ID-level specificity
(1,0,2), which silently beats the (0,1,0) `position:fixed` / `position:sticky`
rules in web2.css/pass3.css for **every JS-injected direct body child**:
`.pop-veil`, `.kit-top`, `.hire-pill`, `.p3-orbit`, `.to-top`. That single
rule explains the modal jump, the disappearing dock, and the cut-off
back-to-top button. Fixes are targeted `!important` overrides in pass3.css
("DEFECT FIXES" section), not a rewrite of the pass2 rule (other layout code
depends on its stacking behavior).

## Item 1 — Hero HUD overlap

- **Root cause:** `#ah-mode` carries both classes `ah-hud ah-hud-br`.
  pass3.css `#ah-window .ah-hud{top:18px}` (specificity 1,1,0) beat
  `.ah-hud-br{bottom:18px}` (0,1,0), so "MODE: TRACKING" was pinned to
  top:18px/right:22px — the exact spot of `#ah-status`
  ("STATUS: IDLE // AWAITING INPUT"). Two lines, one position, garbled.
- **Fix (CSS only, player JS untouched):** `#ah-window .ah-hud-br{top:auto;
  bottom:18px}` restores mode to bottom-right; `#ah-status` gets
  `line-height:1.5; text-align:right; max-width:54vw` so long statuses wrap
  cleanly instead of colliding. At ≤700px (status already hidden there),
  mode moves to top-left under the name line (top:44px) instead of fighting
  the menu/dialog at the bottom. HUD text color contrast: #0d5a94 on the
  hero sky = 5.9:1 (AA).

## Item 2 — Modal jump / pages load at the bottom

- **Root cause:** with `.pop-veil` forced to `position:relative` by the
  pass2 rule above, the "fixed overlay" was actually an in-flow block
  appended at the very end of `<body>`. kit.js then calls `x.focus()` on the
  modal's close button, and the browser scrolls the focused element into
  view — i.e. straight to the bottom of the document. Notes/work pages
  therefore *loaded* showing the footer with the notice modal open at the
  bottom; on home, dismissing left the page sitting at the bottom.
- **Fix:** `body>.pop-veil{position:fixed!important;inset:0;z-index:200}` in
  pass3.css restores the true overlay. Belt-and-braces in kit.js: openPop
  captures `pageYOffset`, focuses with `focus({preventScroll:true})`, and
  restores scroll if it moved; closePop restores the pre-open scroll
  position if focus removal shifted the page. Pages with no `#hash` now
  load at the top with the modal centered; anchor actions (e.g. SEE THE
  WORK → #work) still navigate as designed.

## Item 3 — Nav dock visibility + back-to-top button

- **Root cause:** same pass2 override. On home, kit.js injects `.kit-top`
  as a direct body child → `position:relative`, so the "sticky" dock
  scrolled away mid-page (visible only at the very top; what reads as a
  dock at the bottom is the footer nav). `.to-top` (injected by
  enhance.js, also a body child) was likewise in-flow at the document end,
  rendered as a 42px orange circle at bottom-left half-covered by the
  in-flow `.p3-orbit` badge — the "half cut off at the left edge" on
  notes.html/dowser.html.
- **Fix:** `body>.kit-top{position:sticky!important;top:10px}` and
  `body .site-nav{position:sticky!important;top:10px}` — dock present
  through the whole scroll on both nav shapes. `.hire-pill` and `.p3-orbit`
  restored to `position:fixed!important` at their designed corners.
  `.to-top` moved to a fixed pill at bottom-right above the hire pill
  (`right:14px;bottom:70px;width:auto;padding:0 14px;border-radius:999px`)
  so the "↑ TOP" label fits and nothing overlaps it.

## Item 4 — Fishtank: rebuilt as a real WebGL scene, integrated (amended)

Shipped: **hand-rolled WebGL** (the honest route), not a canvas trick.

- **Integration:** "Desktop Aquarium" window chrome deleted from markup and
  CSS (`.tank-window`/`.tank-titlebar` gone/neutralized). The tank is now a
  full-width band (`.tank-wrap`, max 1180px) whose edges feather into the
  era-aero band via a gradient overlay (top/bottom/left/right fade to the
  band's own #bfe6f7→#e8f8ff colors). No frame, no title bar.
- **Real 3D:** perspective projection (fov ≈ 42°), depth-tested occlusion,
  per-face flat shading, **depth fog** (smoothstep blend toward water fog
  color by view depth), **parallax** (pointer-driven camera target, lerped,
  plus slow autonomous sway; foreground plants at z≈+3.5 frame the scene,
  castle mid-depth z=−3.5, rock backdrop z=−4.5, backdrop plane z=−6.5).
  Geometry: octahedron fish (body + wagging tail + dorsal), cone plants
  (6-facet), cuboid castle — the chunky papier-mâché facets are kept.
- **Behavior:** click/tap water = drop food; fish converge and eat (same
  seek/eat logic, now in 3D world coords); IntersectionObserver pause
  off-screen; tab-hidden pause; reduced motion = one static frame; WebGL
  failure falls back to a static water gradient (logged `no-webgl`).
- **Acceptance test (Node harness, stubbed DOM/GL, CPU z-buffer rasterizer
  over the renderer's own view-space frame arrays) — ALL PASS:**
  - 8 fish at depths 14.4–20.9 (span > 4); projected screen heights
    15–38px (ratio 2.53 > 1.3) — genuine perspective scaling.
  - Fog factor by depth: 0.00 (near) → 0.43 (far) — depth fog applied.
  - Rasterized frame: 70,803 non-backdrop pixels; per-fish attributed
    pixel areas 118–730 (all 8 fish visible, area ratio > 1.8 by depth);
    408 orange-fish pixels.
  - Feed: `feed(0.5)` → fish converge, `eaten=5`, log contains `eat`.
  - Harness also covers interactive-bg (below): 3 ribbon gradient fills
    per frame behind 400+ bubble arc draws; reduced-motion static frame
    draws exactly 3 ribbons + bubbles with `__bgTest.static === true`.

## Addition — Vista / PS3 ribbons behind the bubbles (21:53–21:54 ET)

Reference frame copied to `redesign-previews/pass3/ambient-loop-reference.png`
(the ambient-loop frame Darek uploaded: two sweeping rainbow ribbons on a
bright cyan field, soap bubbles in front, grass at the corners).

- Implemented in `assets/interactive-bg.js` (bubbles mode only, i.e. the
  gloss home page): `drawRibbons(t)` paints 3 wide glassy ribbons per tick
  BEFORE the soap bubbles — S-curve sine bands (amplitude 26–38px, width
  48–92px varying along length), rainbow gradient along their length
  (pink→orange→gold→green→cyan→blue→purple, alpha .25–.34), bright glassy
  top-edge stroke, darker bottom-edge stroke, slow phase drift
  (≤0.5 rad/s, differing directions per band).
- **Layer order (verified in code):** body CSS azure radial gradient
  (pass3.css `body.t-gloss`) → ribbons (fixed #bg-canvas) → soap bubbles
  (same canvas, drawn after) → page content (pass2 gives body children
  position:relative;z-index:1 above the canvas). The soap-film bubble
  renderer from the earlier fix pass is unchanged and matches the
  reference's bubbles.
- **Performance:** 3 bands × ~90 sine points + 1 gradient each per frame;
  existing particle caps unchanged; tab-hidden pause via the existing
  `vis` flag; reduced motion = one static ribbons+bubbles frame.

## Addition — Hero full-bleed + smooth scroll transition (21:59 ET)

- `#android-hero{padding:0}`; `#ah-window{width:100vw;max-width:none;
  height:min(100vh,56.25vw);border-radius:0;box-shadow:none}` — no window
  border, frame ring, or boxed margin; the video fills the viewport width
  edge-to-edge (mobile: 88vh). Player hooks/ids untouched (layout only).
- Smooth exit: `#ah-window::after` is a 22%-height bottom gradient fading
  the video into #18a9e9, the azure at the top of the gloss band below, so
  scrolling glides from the hero into the first band; the fixed
  bubbles/ribbons canvas continues across the seam underneath.
- Readability without the frame: HUD/menu/dialog text got stronger light
  halos (`text-shadow` white glow) — HUD blue on hero sky = 5.9:1 (AA);
  scroll cue unchanged.

## Item 5 (expanded) — Era bands: full costume pass

Bands were tint swaps on a shared shell; each now carries era chrome,
typography, controls, and a distinct layout. Content/facts unchanged.
The unclassed SECTION DOORS section (the News / Project Updates /
Businesses index cards the browser saw as plain white cards) is now
`.era-band era-doors` in Win95 costume — no plain white cards remain in
the journey (the brutalist band is white *by design*: black rules, Swiss
grid). Contrast computed with the WCAG relative-luminance formula.

| Band | Era | Unmistakable elements (chrome / type / layout) | Contrast |
|---|---|---|---|
| era-gloss | Frutiger Aero (hero) | Glass orbs floating over the azure field, glass pill stats (white gradient, inset highlight, blue inner glow), gloss buttons | ink #0d2f45 on azure 10.3:1 |
| era-aero | Aero / Vista (tank) | Glass pill section title (white gradient, pill radius, inset highlight), integrated water band feathered into the band, WebGL aquarium as the scene itself | title #0b5f86 on #bfe6f7 5.3:1 |
| era-doors | Windows 95 | Teal desktop band; cards are gray windows: outset bevels, navy gradient title bars with `_ ▢ ✕` glyphs, Tahoma, navy underlined links | white on navy bar 16.0:1; black on silver 11.5:1 |
| era-source | Source engine menu | Dark translucent menu panel, rows as menu items with ▸ markers, orange hover slide-in, thin white 300-weight title with orange rule, `~ console` footer line in mono | text 11.6:1; orange (deco/hover) 4.8:1 |
| era-xp (was era-win95) | Windows XP (Luna) | Bliss gradient sky→hill band, rounded white windows with 2px Luna-blue frames, Tahoma headings in XP blue, filter tabs as Luna tabs turning Start-green when active | title white on sky 4.9:1 (large); link #0b3fa0 on white 9.4:1 |
| era-news | Newspaper broadsheet | Masthead double rules (6px top / double bottom), paper grain, two-column body with column rule, Playfair headline spanning columns, red drop cap, square serif buttons | ink on paper 14.3:1 |
| era-medieval | Medieval manuscript | Parchment scraps with double-rule borders, wax seals (red radial medallion + ✦), IM Fell type, illuminated red initials, stamp outlines | ink on parchment 8.8:1 |
| era-fallout | Fallout / Pip-Boy CRT | Full-band scanline overlay, riveted terminal panels (●●●● corners), mono type throughout, amber-on-green-black terminal buttons | green 15.0:1; amber 10.4:1 |
| era-brutal | Swiss brutalist | 8px black top rule, raw 3px-rule grid, huge Helvetica numerals (−2px tracking), mono labels, single red accent numeral, zero radius/shadow | black on white 21.0:1; red 5.5:1 |
| era-teletext | Ceefax teletext | Block-mosaic color strip (red/green/blue/yellow/cyan/magenta blocks) across the band top, double-blue-rule terminal frame, yellow uppercase headings on black | yellow on black 19.6:1 |

All body text pairs ≥ 4.5:1 (AA normal); the two large-text/decoration
pairs (XP title, Source orange) are ≥ 4.8:1 as well.

## Live verification (2026-12-01 22:06 ET, production bytes)

- `GET /` 200; `assets/pass3.css`, `assets/fishtank.js`, `assets/kit.js`,
  `assets/interactive-bg.js` all 200.
- Live pass3.css contains: `DEFECT FIXES` section,
  `body>.pop-veil{position:fixed!important`, `#ah-window{width:100vw`,
  `ah-hud-br{top:auto`, 18 era-xp/era-doors rule matches.
- Live home markup: 10 era bands (gloss, aero, doors, source, xp, news,
  medieval, fallout, brutal, teletext), `tank-wrap` present,
  `tank-titlebar` count = 0.
- Live JS contains: `getContext("webgl"` (fishtank), `preventScroll`
  (kit.js), `drawRibbons` (interactive-bg.js).
- Computed-style reasoning for band visibility: `.era-band{opacity:1;
  transform:none}` remains the default (Pass 3 fix), each band's
  `--bandbg` is set by its costume rules above, and no rule gates band
  visibility on a JS class. The earlier "plain white/blue cards" reading
  was the pre-fix state plus tint-only costumes; both causes are gone in
  the served bytes.
