# STUDY WARP — Phase 1: research + plan (2026-12-03)

Task: the shipped Study Psychedelia page reads as a flat reskin of the
mockup Darek picked (`~/workspace/study-style-examples/psychedelia.png`).
His verdict: "warpy and colorful and blobby… depth and 3D effects…
research and come up with a plan." This plan is the gate: no build
until the gap map and the per-element treatments below were written.

## 1. Gap map — mockup vs shipped page, element by element

| # | Element | The mockup | The shipped page | Gap |
|---|---|---|---|---|
| 1 | Page frame | A thick (~8% of width) continuous illustrated border on all four sides: peacock feathers, paisley swirls, flowers, corner sunbursts, drawn in pink/orange/teal/blue on the cream. The poster is *inside* ornament. | 3px navy border + flat box-shadow keyline rings (magenta/paper/navy). Geometric, thin, printed-rule look. | **Total.** No ornament, no organic line, no corners. |
| 2 | Title band | "FROM THE STUDY" in enormous liquid letters that fill the band edge to edge: letterforms melt, drip, squash and stretch into each other (Wilson-style space-filling), pink→orange gradient fill, navy outline, blue offset shadow, sitting on a swirling liquid field of blue/pink waves. | Navy band with conic sunburst rays; Shrikhand title at 62px max with a flat gradient, cream stroke, one drop-shadow. Letters sit *on* the band, evenly spaced, unwarped, occupying the middle ~60% of it. | **Total.** No warp, no melt, no liquid field, letters don't fill the frame. |
| 3 | Nav | A cream tab overlapping the title band's bottom edge; open text links (teal/orange) separated by star dingbats. No boxes. | Site nav above the masthead: brand + five boxed pill links with borders. | **Large.** Wrong placement, wrong treatment (boxes vs open type). |
| 4 | Gloss line | (No gloss in mockup; the cream tab carries the secondary line.) | Cream italic centered on navy, flat. | Medium — needs the cream-tab home the mockup gives secondary type. |
| 5 | Contents | (Mockup's analog is its open essay list; no contents box.) | Boxed bill: navy border + magenta outline ring, dotted leaders. | Medium — box fights the mockup's open-list language; leaders/waves can stay. |
| 6 | Book panel | A wide inner poster panel with its own ornate double border and peacock-feather top edge. Inside, one composition: warped blue title with orange outline over a swirl + sunburst field (left), a real 3D book with spine/pages/cover art (center), the excerpt on an ornate cream plate nested inside the panel (right). | Entry bill like the others; the title sits on a flat conic-sunburst panel flanked by two CSS peacock-eye discs; excerpt lives in the drawer below, styled as a plain quote block. No book object at all. | **Total.** The centerpiece composition is missing: no 3D book, no nested excerpt plate, no feather frame. |
| 7 | Entry bills (Essays / Off the clock) | Open rows on the cream: magenta numeral, small round medallion icon, big warped display title in alternating accent colors, right-aligned colored date, wavy hairline separators. Nothing is boxed. | Rectangles with flat accent billing strips, keyline ring shadows, ±0.3° rotations. Titles are flat Shrikhand. | **Large.** Boxy/flat vs open/warped; no medallions, no wavy separators, no title warp. |
| 8 | Section divider | Flower-burst ornaments + a wavy vine line flanking the label on one line ("✿ ESSAYS — FIELD RECORDS ✿"). | A small swirl SVG above a centered label. | Medium. |
| 9 | Footer | A deep-navy log strip across the bottom: cream/orange type, star dingbats — a printed band that closes the poster. | Contact opener repeated + list + foot-nav over a double rule, all on cream. | Medium — no closing band. |
| 10 | Depth / motion | Nested frames inside frames, the 3D book, hard offset shadows under letters: the poster has *layers*. Static print, but dimensional. | One plane. Rotations are the only depth cue. No ambient motion at all. | **Large.** No layering, no parallax, no life. |
| 11 | Color | Hot pink, orange, electric blue, teal, gold — equiluminant vibrating pairs everywhere in the decoration. | Same hues but muted toward AA-safe text tones across whole surfaces; vibration confined to a few glows. | Medium — decoration can run hotter than text; the build conflated the two budgets. |

## 2. Technique research (sourced)

**Poster craft.**
- Wes Wilson's Fillmore lettering: letters are *drawn to fill all
  available space*, "fluid forms made from letters" — white space was
  the enemy; the style descends from Alfred Roller's Vienna Secession
  block lettering, which Wilson "loosened… and set in motion"
  (wes-wilson.com biography; Colin Brignall's typographic review,
  wes-wilson.com). Wikipedia's summary: Wilson popularized lettering
  that made letters look like they were "moving or melting."
  → Implication: an unwarped font at even spacing cannot read as this
  style no matter the colors. The warp must be *in the letterforms*:
  per-letter scale/rotation/baseline shifts + a displacement pass.
- Vibrating color: the Big Five posters pair equiluminant complements
  (pink/green, blue/orange) so edges shimmer — "colours chosen to
  clash and vibrate" (Nanditha C P, *Psychedelic Design*,
  nandithacp.com). → Vibration belongs in decoration and display
  edges, never behind reading text (the shipped build's division of
  labor was right; it just under-spent the decoration budget).

**Web implementation.**
- Real warp = `feTurbulence` + `feDisplacementMap`: displacement is
  `scale × (channel − 0.5)` per axis, so low `baseFrequency`
  (0.01–0.03) gives large soft bends and neighbours move together —
  lines melt instead of breaking (sunsided.github.io, *Water ripple —
  Visual FX*). Fixed seed = a stable, cached raster.
- Cost rules: recomputing turbulence per frame is the expensive path —
  never animate `seed`, and animating the displacement `scale` forces
  a filter recompute every frame (Zettersten, *SVG Filter Pipeline
  Reference*: "Avoid animating scale… animate CSS transforms or
  opacity on the layers instead"; keep total filtered elements low,
  ~5–6/page). A *slow* SMIL cycle of `baseFrequency` on one contained
  display element is a proven production pattern (MembraneHero,
  tfe-svelte-templates.vercel.app — SMIL "breathing" of the warp,
  frozen under reduced-motion) and is the one exception we take, on
  the page title only, at an 18s cycle.
- Rough/blobby edges belong on a *separate decorative layer*, never on
  the text-bearing element (Matkleve, STUDY-028 *Irregular borders*:
  "apply the filter to a border-only layer, not the whole card —
  otherwise text and icons warp"). → Our displacement goes on display
  type (which is decoration-grade) and on standalone decorative
  layers; reading plates are never filtered.
- Blobby frames: organic `border-radius` (asymmetric multi-value) for
  medallions/blobs; hand-authored SVG paths for scallops, waves and
  the ornament tiles — resolution-independent and tileable.
- Depth: layered hard offset shadows (print-style), nested bordered
  panels, one true 3D object (CSS `perspective` + `rotateY` book with
  cover/spine/pages), and pointer parallax by CSS custom properties
  set from a rAF-throttled listener, moving *transform only* at small
  amplitudes (≤8px) across 3 rates. Transforms/opacity are the
  composited, 60fps-safe properties; background-position and filter
  animation are not (per the filter reference above).
- Reduced motion: `prefers-reduced-motion` removes the filters,
  kills SMIL exposure (filter: none), zeroes parallax vars and all
  keyframe animation — the page is then a complete static poster,
  which is what the print original is anyway.

## 3. The plan — per-element treatments

Legibility contract (unchanged, re-verified after build): reading
text lives on calm cream plates, unfiltered, unanimated; warp lives
in display type, frames, backgrounds and decoration; every text pair
≥ 4.5:1; content parity (105/105 visible lines), excerpt byte-equal,
all links intact, no-JS renders everything, 390px overflow 0.

1. **Page frame** → two pseudo-element ornament strips on `.page`
   (top/bottom via `::before`, sides via `::after`) painted from
   hand-authored SVG tiles (peacock eye, paisley swirl, flower,
   dots) in the hot palette on cream, keyed by thin navy rules;
   corner sunburst medallions as extra background layers. Page
   padding grows to hold the frame; ≤700px keeps top/bottom only.
2. **Masthead** → liquid field: layered SVG wave backgrounds on two
   pseudo layers drifting in counter-phase (transform only, 26s),
   deep-blue dominant so display type pops; sparkles layer.
3. **Title** → per-letter spans (markup; text content identical),
   hand-set rotate/scale/translateY per letter for the Wilson
   undulating fill; pink→orange gradient, navy stroke, blue hard
   offset via `drop-shadow` chained *after* `url(#warp-title)`
   (feTurbulence 0.012/0.028, scale 14, slow SMIL baseFrequency
   breath). Contact title gets the same spans + filter.
4. **Gloss + kicker** → cream tab plate overlapping the band's
   bottom edge (the mockup's tab), ink text; kicker stays on the
   band's deep-blue crest in cream.
5. **Nav** → unboxed open row: letterspaced teal links, ✶
   separators, magenta active; brand in Shrikhand. (Study page only —
   the skin is body-scoped.)
6. **Contents** → unboxed; label becomes the mockup divider
   (flower bursts + vine line); rows keep dotted leaders, get wavy
   SVG hairlines and orange display numerals.
7. **Entries** → scalloped billing banner (radial-gradient scallop
   edge), peacock-eye number medallion overlapping the top-left
   corner, layered poster shadow (hard offset + soft), h3s get
   `url(#warp-soft)` (scale 7). Rotations keep.
8. **Book panel** → the centerpiece: ornate double-bordered panel,
   sunburst + swirl field, peacock-feather strip along the top;
   title in per-letter spans, blue gradient, orange stroke,
   `url(#warp-book)`; below it a stage with a **CSS 3D book**
   (cover with SVG art — peacock eye, moon/stars, geometric diagram
   in gold on deep teal; spine; page edges) at rotateY(−16°),
   floor shadow, gentle float, pointer tilt via the parallax script.
9. **Excerpt** → the mockup's nested plate: cream card, double
   border with corner marks, its existing label as the magenta
   plate header. (Stays in the drawer — DOM and study.js untouched;
   drawers ship open without JS.)
10. **Xref rows / field-notes log** → wavy hairline separators,
    colored dates, leaders keep.
11. **Subheads** → mockup divider: flower burst + wavy vine line
    flanking the label on one line (flex pseudo-elements).
12. **Contact footer** → closing navy log strip: foot-nav becomes
    the deep-navy band, cream links, star separators, inner keyline.
13. **Motion/depth system** → new `assets/study-warp.js`
    (progressive, ~40 lines): pointer parallax via CSS vars on the
    two openers + book tilt; no-op on touch/reduced-motion; the
    page is complete without it. Ambient: liquid drift, title
    breathing (transform), book float, SMIL warp breath — all
    removed under `prefers-reduced-motion`.

Deliberate differences from the mockup (stated now, closed in the
report): the mockup's hand-drawn illustration density (full-bleed
feather walls) is approximated by tiled SVG ornament, not reproduced
1:1; the mockup's fake essay titles/dates are its own content — our
rows keep the page's real entries; the excerpt plate sits in the
drawer rather than inside the panel because study.js owns the
drawers and DOM parity is a hard constraint.
