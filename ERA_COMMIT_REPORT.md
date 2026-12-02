# ERA COMMIT REPORT — 2026-12-02

Three pages finished committing to one aesthetic each, per
AESTHETICS_MAP.md recommendations #1, #4, #5 (approved by Darek
2026-12-02 13:46 ET). Feature commit `b4d2537`, merged to main as
`c46c619`. Facts and copy unchanged on all three pages; the only HTML
changes are dead font loads and theme-color values.

Method note: the site runs web2.css → pass2.css → pass3.css, and pass2
is the live skin for all three pages. The leaks lived in the dead web2
theme blocks (specificity wins / unopposed rules) plus two alive.js
ornament injections. Fix pattern per page: delete the dead web2 block
(a pointer comment marks the grave so the next editor is not misled),
re-state the handful of values it still supplied (page width, ghost
word, kit-chrome button vars) in pass2 in the committed era's terms,
and square the remaining chrome in pass2.

## 1. Frontier (work/frontier.html) — pure Pip-Boy CRT
Map citation: rec #1 / conflict A ("vertical calligraphy text on the
opener, red seal stamp, gold/red colophon vars… Fix is deletion").

Removed:
- web2.css `body.t-imperial` Chinese imperial block, entire: red/gold
  vars, cross-hatch gold background, cream chapter title, red gradient
  nav, cream/gold nav links with red active state.
- The opener vertical calligraphy: `.opener::after` with
  `writing-mode:vertical-rl` in 'Ma Shan Zheng' — the map's named
  remnant #1.
- The red seal stamp: `.project-stamp .stamp` (#c8102e background,
  white Ma Shan Zheng text). It out-specified pass2's amber stamp, so
  the "IN DEVELOPMENT" stamp was rendering as a red seal live. It now
  renders with pass2's amber-on-dark Pip-Boy stamp.
- Gold colophon/foot-nav/case-nav text (#d8bd85 / #f7ead0) and the
  dark-red `.kit-marquee` (#57070b): both were unopposed web2 rules.
  They now fall to the generic var-driven rules in phosphor green.
- frontier.html: the Noto Serif SC + Ma Shan Zheng Google Fonts load
  (nothing on the page references either family anymore) and
  theme-color #6d0a0e (imperial red) → #0a120a (the CRT background).
Cleanup in pass2 §13: --pagew:960px, --ghost:"MAP", and the hard
shadow re-stated; kit-chrome button vars changed from gold/red to
Pip-Boy dark green (btn1/btn3) and amber (btn2); .nav-link squared to
the page's --rad:2px. Ash-fall particles, scanlines, riveted panels,
and the Pip-Boy toy in toys.js were already era-correct and untouched.

## 2. Continuous AI (work/continuous-ai.html) — NeXTSTEP finished
Map citation: rec #4 / conflict C ("pill buttons (18px radius, inset
gloss shadows), pinstripe panel texture").

Removed:
- web2.css `body.t-aqua` Aqua block, entire: pinstripe body gradient,
  blue-glow chapter-title shadow, silver-gloss site-nav gradient.
- The pill buttons: `.btn{border-radius:18px; box-shadow:inset gloss}`
  — the map's named leak. Also `.stamp{border-radius:12px}` and
  `.photo-frame{border-radius:12px; soft shadow}`.
- The pinstripe panel texture: `.tab-panel/.index-card`
  repeating-linear-gradient background (pass3's dither grain stays;
  it is a print texture, not Aqua pinstripe).
- alive.js "traffic-lights" injection: macOS red/yellow/green window
  dots appended to the opener — an Aqua window-chrome ornament on a
  NeXT page. Injection and its orphaned .alive-lights CSS removed.
- alive.css `.t-aqua .opener::after`: animated white pinstripe crawl
  over the opener. Removed with its animation entry. (The monochrome
  striped index-card-head bar stays: black/white, NeXT-disciplined.)
- continuous-ai.html: theme-color #dde3e6 (Aqua) → #555555 (the NeXT
  concrete background).
Added in pass2 §10 (NeXT idiom: beveled gray, sharp corners, black/
white discipline): --pagew:980px, --ghost:"TICK", monochrome kit vars
(#666→#333); .btn/.tab-btn/.nav-link/.cta-btn squared to radius 0 with
outset bevels and hard offset shadows; gloss sweep (.btn::after)
disabled; selected tab and active nav go black with white text, inset
bevel; stamp and photo frame squared; site-nav flat #bbb with a black
rule; chapter-title text-shadow removed (flat black Helvetica).

## 3. Backseat (work/backseat.html) — Mac OS 9 Platinum committed
Map citation: rec #5 / conflict B ("pill radii, frosted panels,
saturated photos… commit to Platinum — square the radii, drop the
backdrop blur, desaturate photos").

Removed:
- web2.css `body.t-y2k` Y2K block, entire: chrome-liquid chapter
  title (already dead under pass2), purple/cyan button vars,
  translucent panel vars.
- Pill radii: `.btn,.tab-btn,.nav-link{border-radius:20px}`.
- Frosted panels: `.tab-panel,.index-card,.job-card{backdrop-filter:
  blur(3px)}`.
- Oversaturated photos: `.photo-frame img{filter:saturate(1.25)
  contrast(1.05)}` — photos now render unfiltered.
- The gradient pill stamp (14px radius, blue-white gradient).
- alive.js "cd-disc" injection: a spinning rainbow conic-gradient CD
  in the opener — Y2K chrome ornament. Injection and .alive-cd CSS
  removed, plus the now-orphaned @keyframes alive-drift.
- alive.css frost/glow leaks: the white radial glow blob on
  .index-card::after and the blue glow text-shadow + glow animation
  on .chapter-title (pass2's flat black title with white offset now
  stands alone).
- backseat.html: the Archivo Black + Orbitron font load (only the
  dead Y2K vars referenced them; live type is Charcoal/Work Sans/
  Geneva) and theme-color #dfeaff → #dddddd (Platinum gray).
Added in pass2 §7 (Platinum rules: flat platinum gray, pinstriped
title bars, square corners): --pagew:1020px, --ghost:"BRIDGE",
Platinum-gray kit vars; .btn/.tab-btn/.nav-link squared, flat #ddd
with 2px outset bevels and hard shadows, gloss sweep disabled;
selected tab / active nav in Platinum accent #339 with inset bevel;
stamp squared, flat #eee; .case-label and .index-card-head given the
Platinum pinstripe title-bar treatment (repeating light-gray
pinstripes, 1px #999 border, black Charcoal type). The pass3 brushed-
metal tab-panel texture stays — it reads as Platinum sheen.

## Verification
- Local renders (headless Chromium, this worktree served directly;
  byte-check confirmed the server was this checkout after two port
  collisions with sibling lanes): Frontier is uniformly phosphor
  green/amber with no calligraphy and no red seal; Continuous AI has
  no traffic lights, no blue glow, square beveled dock tabs;
  Backseat has square outset buttons, pinstriped index-card and
  section bars, no CD disc, no frost.
- Contrast (computed, WCAG ratios): all text pairs on the three
  pages ≥ 5.49:1 (worst: Backseat muted-on-gray 5.49; Frontier
  muted-on-CRT 6.89; Continuous AI colophon-on-concrete 6.08).
  Selected-tab white-on-#339 = 10.12; white-on-black NeXT tabs = 21.
- CSS brace/paren balance: 0 net in web2.css, pass2.css, alive.css.
- Content visible by default: no visibility gating touched; all
  deletions are decorative rules or JS ornament injections.
- Orphan sweep: no remaining references to alive-cd, alive-lights,
  or alive-drift; the three deleted web2 blocks carry pointer
  comments naming the live pass2 section and the rec that killed
  them; notes post-templates (macos9/nextstep/imperial) are an
  independent system and untouched.

## Live verification
2026-12-02 14:04 ET, after the main push (c46c619) deployed:
production bytes are sha256-identical to the shipped files for all
seven touched files — assets/web2.css, assets/pass2.css,
assets/alive.css, assets/alive.js, work/frontier.html,
work/backseat.html, work/continuous-ai.html — fetched from
https://www.darekanderson.me/.
