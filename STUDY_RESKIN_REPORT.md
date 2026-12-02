# STUDY RESKIN — UTOPIAN SCHOLASTIC

Dec 2, 2026. AESTHETICS_MAP.md recommendation #2, approved by Darek
13:46 ET ("all those recommendations"). study.html only; the home
FROM THE STUDY band was out of scope and is untouched.

## Mechanism

One new file, `assets/study-scholastic.css`, linked on study.html
after alive.css (the page-layer pattern WildClash already uses).
No shared stylesheet was edited: the Swiss-brutalist rules in
pass2.css, the red accent + dither in pass3.css, and the alive.css
hooks all still exist but are overridden for this page by the later
layer at equal-or-higher specificity. The `t-textbook` body class
(study.html only, verified by grep) is unchanged, so kit.js /
pass3.js behavior is identical.

study.html diff is three lines: the new stylesheet link, the
theme-color (now the cream ground #f7f1e3), and one factual
colophon clause: "Set in Arial and IBM Plex Mono, brutalist." →
"Set in PT Serif and Libre Franklin." — the colophon is a
production note about the page itself; leaving it would have
shipped a false statement about the shipped page. Every other
word, link, and section is byte-identical.

## Traits applied (vs the wiki's Utopian Scholastic list)

Wiki list: encyclopedic collage of specimens/diagrams; classical
serif type; optimistic educational imagery; the world as a
well-labeled exhibit; muted print colors on cream; earnest
wonder register (DK Eyewitness / Encarta / museum graphics).

- **Muted print colors on cream.** Ground #f7f1e3, plate white
  #fffdf5, warm ink #2a2118, print teal #1d5c50, brick #8f341d,
  directory blue #2e4a7d, hairline tan #c9bb9c (decorative only).
- **Classical serif, disciplined measure.** PT Serif (already
  loaded for the dead LMS skin) for display and body at
  16.5px/1.62, measure capped by the existing 62–66ch rules;
  Libre Franklin letterspaced small labels as the museum-label
  grotesque. No new font loads.
- **Title-page opener.** Centered: brick diamond printer's
  ornament, letterspaced running head, title-case serif title
  (the brutalist 110px uppercase Arial + 8px black bar is gone),
  italic centered standfirst, and the double rule the old skins
  suppressed, restored and centered.
- **The well-labeled exhibit: a catalog.** The three scraps are
  now catalog entries separated by hairline rules, each with a
  CSS-counter figure number ("No. 01 / 02 / 03", brick serif)
  and its category label set in the margin column at ≥900px
  (marginalia apparatus), stacking above the heading on mobile.
  Headings in small caps.
- **Specimen plates.** The photo sits in a matted plate frame
  (plate-white mat, hairline inner rule) with its caption
  centered beneath in letterspaced label type. The caption text
  is unchanged ("PLATE 01, DAREK WITH FRIENDS ON A RED PICKUP
  TRUCK AT A MOUNTAIN OVERLOOK") — on this page the plate
  register makes captions native, per the brief.
- **Specimen stamps.** The status stamps are double-ruled
  (border + inset outline) brick-ink plate marks, slight rotate
  kept.
- **Contents apparatus.** LATEST is a small-caps centered head
  between a double rule and a hairline; the empty-state notice
  is an italic ruled panel (the dashed brutalist box is gone).
- **Back matter.** Contact is a directory: small-caps labels in
  a fixed column, dotted leader rules under each row. The
  colophon is centered under a double rule, italic. Foot nav
  in letterspaced small caps, centered.
- **Furniture follows.** Nav dock, kit top bar, hire pill and
  popups inherit the theme vars, so the whole page's chrome
  (teal active tab, serif brand) sits in the same register.

## Removed

Swiss-brutalist skin as rendered: white ground, Arial, black/red
palette, 3px black card borders, dither-dot card texture, black
LATEST bar, red entry chips, huge uppercase titles. (The rules
remain in pass2/pass3 under the new layer; nothing else used
them — t-textbook is study-only.)

## Verification

- Computed-style harness (headless Chromium, iframe probe of the
  real page): body bg rgb(247,241,227); body font PT Serif;
  title text-transform none at 56px with 0px bottom border;
  double-rule display block; scrap border-top 1px with
  background-image none; entry-no ::before content "No. " +
  counter; caption text-align center; subhead background
  transparent; stamp outline solid; no horizontal overflow
  (scrollWidth 1085 ≤ 1100 innerWidth).
- Screenshots at 1100px and 390px eyeballed: title page,
  margin numbers, stamps, plate + caption, LATEST apparatus,
  directory rows all render as designed; mobile stacks cleanly.
  (Shots carry the kit welcome popup's veil, a per-session kit
  element, same as the pre-reskin shots.)
- Contrast, computed from the palette: ink on cream 14.03,
  muted #655636 on cream 6.35 / on plate 7.02, teal on cream
  6.91, brick on cream 6.97, link blue on cream 7.80, white on
  teal (active nav) 7.78. All text pairs ≥ AA.
- Content visibility is default: the skin is pure CSS over the
  existing markup; no JS gates anything on this page.
- Live, Dec 2 14:02 ET: feature commit ec5bf8b is on origin/main;
  production `assets/study-scholastic.css` fetched from
  darekanderson.me is sha256-identical to the shipped file
  (a2ddfe9b…), and production study.html (200) carries the
  scholastic link, the new theme-color, and the updated colophon
  clause. Landing raced several concurrent lane merges to main;
  ancestry + hash checks above are the confirmation, not the
  push output.
