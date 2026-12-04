# STUDY WARP REPORT — Psychedelia fidelity rebuild

Verdict up front: the study page now implements the mockup Darek picked
(`~/workspace/study-style-examples/psychedelia.png`) as a system, not a
reskin: warped liquid display type (real SVG displacement), a liquid
swirl masthead, an illustrated ornament frame, peacock-eye entry
medallions, scalloped billing strips, a CSS 3D book on a sunburst
stage, and a navy log-strip footer. Content is byte-identical to the
page it replaces.

Branch `study-warp`, build commit `ba57d6d`, plan commit `ce1ac6c`
(`STUDY_WARP_PLAN.md` — Phase 1 research + gap map, written before the
build, per the gate).

## What was wrong with v1 (the "reskin" verdict)

v1 was flat poster: a sunburst wedge fan + gradient title + keyline
rings. The mockup's defining traits were all absent: letterforms that
melt and interlock, a liquid multicolor swirl behind the title, an
ornate illustrated frame, dimensional objects (the 3D book), and open,
unboxed page furniture. The 11-row gap map in the plan is closed below,
row by row.

## Gap-map closure (plan → shipped)

1. **Page frame** — was: plain keyline border. Now: generated SVG vine
   tiles (paisley drops, flowers, suns, peacock eyes on a wavy vine)
   tiled on all four sides of `.page` + sun-disc corners, over a
   magenta keyline. Tiled ornament approximates the mockup's
   hand-drawn frame density; stated as a deliberate difference in the
   plan (a true hand-drawn frame is illustration work, not CSS).
2. **Masthead band** — was: flat sunburst. Now: a layered liquid swirl
   (navy/azure/violet/hot-pink SVG waves, one layer counter-drifting
   at 26s, sparkle layer on its own parallax depth). Band interior is
   colorful throughout, per the mockup.
3. **Display title** — was: gradient fill, unwarped. Now: per-letter
   spans (rotation −7°…+6°, scale .92–1.08, baseline jitter) under a
   real `feTurbulence` + `feDisplacementMap` filter (scale 16) with a
   slow SMIL baseFrequency breath, flat poster-pink ink, 2px navy
   stroke, orange underlay + blue offset in the drop-shadow chain.
   Same treatment, smaller scale, on the footer "Contact" title.
4. **Gloss** — was: plain paragraph. Now: cream blob tab (asymmetric
   radius), hard offset shadow, riding over the band's lower edge.
5. **Nav** — unboxed text links with ✶ separators; active = magenta
   text + underline. (The rectangular box visible on the active link
   in captures is the site kit's own active-state chrome, present on
   every page; not this skin.)
6. **Contents** — unboxed; flower-and-vine divider above, wavy rules
   between rows (was: boxed panel, dotted leaders only — leaders kept).
7. **Entry bills** — were: flat panels with a small № chip. Now: open
   entries with a 54px peacock-eye medallion (number in a navy core,
   teal ring, gold ring, cream keyline) overlapping a full-bleed
   billing strip (navy/magenta/teal per entry) with a scalloped lower
   edge. Entry titles carry the soft displacement filter.
8. **Book panel** — was: flat panel, gradient title. Now: sunburst +
   swirl title plate (warped orange title, feather-strip top edge)
   and a real CSS 3D book: 150×210×26px with spine, page block, back
   board, and gold-foil cover art (geometric diagram, crescent,
   peacock eye), floating on a sunburst stage disc with a floor
   shadow; pointer parallax tilts it (rotateY −17° base ±7°).
9. **Excerpt** — stays inside the existing drawer (study.js owns
   drawers; DOM parity), restyled as the mockup's nested plate:
   navy border + magenta outline offset −9px + ✶ corner marks.
   Deliberate difference from the mockup (which shows it inline),
   called out in the plan before building.
10. **Cross-references** — wavy SVG separators replace straight
    rules; the "where" column is burnt orange.
11. **Footer** — was: plain rows + pill nav. Now: contact rows keep
    wavy magenta underlines; the foot-nav is the mockup's navy log
    strip (gold inner keyline, cream links, ✶ end caps).

## Depth / motion

- Pointer parallax, rAF-throttled, fine pointers only: masthead
  sparkles (−7px range), gloss tab (+5px), book tilt. Verified by
  probe with exact var math (`--px/--py`, `--bx/--by`; tilt moved
  −17° → −10.7° at bx=0.9 = −17 + 0.9×7).
- Ambient: liquid counter-drift 26s, title breath 9s, book float 7s.
  All transform/opacity except the SMIL filter breath.
- Reduced motion: filters off, all animation off, book keeps its
  static −17° tilt; page complete (verified by capture + facts:
  title filter none, scrap transform none).

## Defects found and fixed during the build (diagnosis-first)

1. **Gradient title rendered hollow.** `background-clip:text` loses
   its fill anywhere inside an SVG-filtered subtree in Chromium —
   proven twice (clip on the filtered element, then clip moved to
   child word spans under the filtered H1; both hollow). Fix: flat
   poster ink + stroke + colored shadow chain. Documented in the CSS.
2. **Every box-shadow and rounded corner on the page was dead.**
   Root cause: `pass2.css` line 42, a brutalist-era reset —
   `body.t-textbook *{box-shadow:none!important;border-radius:0!important}`.
   Found by sheet-disabling bisection (disabling pass2.css restored
   the radius). Pseudo-elements are not matched by `*`, which is why
   the medallion's shadow survived and element shadows didn't. Fix:
   the declarations the poster depends on are re-asserted with
   `!important` at higher specificity inside the skin (pass2.css is
   shared; not edited). Side finding: v1's keyline rings were dead
   in production for the same reason — its frame was always just the
   navy border.
3. **Liquid band too dark in the middle** (first capture: flat navy
   with a pink hem). Fix: azure mid ribbon + pink ribbon + teal curl
   added to the tile; title zone stays predominantly blue so the pink
   letters keep their read.
4. **Medallion covered the billing-strip label** ("ESSAYS" → "SAYS").
   Fix: strip left padding 24px → 54px (48px on mobile).

## Verification evidence

- **Parity**: whitespace-free character stream of visible text,
  old vs new: 2657/2657 identical. Links: 50/50 identical. Excerpt:
  724 chars byte-equal vs the source document. (A naive tag-split
  extractor shows the three letter-spanned headings as "diffs" —
  inserted spaces between letter spans; the character-stream check
  is the valid one.)
- **Captures** (`study-warp-captures/`): desktop-front,
  desktop-entry-open (drawer opens on click; hidden on load),
  mobile-front (390px: overflow 0, consult buttons 44px),
  reduced-front, nojs-front (script execution disabled via CDP:
  drawers ship open, excerpt plate and 3D book fully visible).
- **Contrast** (computed WCAG ratios): body ink on paper 14.16;
  nav teal 6.54; entry-no cream on chip 11.56; medallion cream on
  navy core 13.58; foot-nav cream on navy 13.58, hover orange 7.55;
  excerpt head 7.37; stamps 6.53; contents/xref orange 5.05/5.70;
  book title (display) 6.75 on the lightest sun ray, 4.67 on the
  deepest. Every reading-text pair ≥4.5:1. The masthead title is
  display type: pink fill measures 5.35 on the band's navy zones and
  1.98 on the azure ribbon, where the continuous navy outline
  (3.03 vs azure, 4.38 vs the pink wave) carries the letterforms —
  the same construction as the mockup (outlined letters over swirls).
- **Harness quirks** (sandbox, not page defects): capture/probe
  scripts often exit silently on first run and succeed on rerun;
  `window.scrollY` misreports under step-scroll; the kit's fixed
  header overlays the masthead in stitched full-page shots taken
  mid-scroll; reveal-on-scroll bills can be photographed mid-fade at
  stitch boundaries.

## Files

- `study.html` — inline SVG filter defs, per-letter spans in the
  three display headings, book-stage markup, study-warp.js include.
- `assets/study-psychedelia.css` — full rewrite (~58KB; ornament and
  liquid art as generated SVG data-URIs).
- `assets/study-warp.js` — pointer parallax only; no-op on coarse
  pointers and reduced motion.
- `study-warp-capture.js`, `study-warp-nojs.js`, `study-warp-probe.js`
  — verification tooling. `STUDY_WARP_PLAN.md` — Phase 1.
