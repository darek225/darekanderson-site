# NOTES 95 — NEXT LEVEL (Dec 2, 2026)

Darek: the notes section is good, he likes the 90s / Windows 95 look, the
post textures are good, "the stars in the background could be improved",
and: how do you take it next level with that same look. This lane did
exactly two things: rebuilt the starfield, and deepened the notes INDEX
chrome into true Win95 furniture. Note cards and the 31 post templates
were not touched (scope guard). Kit nav unchanged. Shipped in c05b6de,
merged c291c24, live-verified on production bytes (below).

## 1) The starfield (assets/interactive-bg.js, starfield mode only)

Same engine, same caps (150 desktop / 80 mobile), same reduced-motion
static frame, same click warp burst, same `__bgTest` hook. What changed
is the construction: one flat layer became three depth classes.

- **Classes at spawn.** Each star rolls a layer: far 55%, mid 32%, near
  13%. Far stars are pinpoints (size capped 1.3px, alpha ceiling .55,
  spawn z .55–1, tints shifted cool: white / #dfe9f5 / #cfe8ff). Mid
  stars cap at 2.1px, alpha ceiling .82, z .30–.85. Near stars run the
  full size curve (~3px), alpha ceiling 1, z .10–.55, and keep the warm
  tints (#ffe9a8, #ffc7ec) in the palette.
- **Layered motion.** Approach speed is per layer (far .10×, mid .30×,
  near .70× of the base rate, which itself was calmed from 0.0016 to
  0.00055), so the field separates like the period screensaver's
  fly-through instead of sliding as one sheet. Pointer parallax is
  per layer too (.012 / .03 / .06): near stars drift against the cursor
  roughly 5× more than far ones. Warp streaks on click now draw only
  for mid + near stars, so a burst reads as depth, not uniform lines.
- **Twinkle discipline.** Only the bright classes twinkle: far stars
  never twinkle (rate 0); mid stars twinkle at 40% (slow, .004–.010);
  near stars always (slow, .006–.014, replacing the old every-star
  fast .09 flicker). 18% of near stars carry a sparkle flag: at the
  twinkle peak (sin > .90) they draw a 1px cross flare, arm length
  3.4× the star size, alpha ramping in — rare, brief, period-correct.
- **Readability, measured.** Captures sample the rendered canvas behind
  the H1 and behind body text (notes95-capture.js FACTS). Across runs,
  the p99.9 background luminance behind the title measured 0/255:
  yellow title vs starfield = **19.56:1**, white note text = **21:1**.
  The only sub-AA number is against a single brightest pixel (255,
  one 3px star directly under a glyph: 1.07:1 for that pixel) — stars
  are ≤3px and sparse (150 over the full viewport), so no glyph ever
  sits on a field of them; the percentile figure is the honest one and
  it passes AA by 4×.

## 2) Next level, same look (notes.html + new assets/notes95.css + assets/notes95.js)

notes95.css loads after alive.css on notes.html only; every rule is
scoped to `body.t-forum`. notes95.js is progressive enhancement only.

- **True 2px bevels.** The classic four-line stack (outer dark #0a0a0a /
  white, inner #808080 / #dfdfdf on #c0c0c0 silver), used for raised
  surfaces; the pressed state is the exact inverse plus the 2px
  checker dither (repeating-conic-gradient at 2px) real Win95 used on
  sunken buttons.
- **Filter group box.** The tag filter now sits in a raised silver
  window panel with a "FILTER BY TAG" legend chip breaking its top
  edge. Buttons are raised bevels with desktop-icon language: a yellow
  folder SVG per tag, a sheet-of-paper icon for "All notes". The active
  filter goes sunken + dithered (computed box-shadow verified in
  captures). The count badge's accent-yellow (web2) is overridden to
  #333 on silver. Filtering itself is untouched: #ai still shows
  16/37 with the same status line (capture-verified).
- **Taskbar.** Fixed bottom bar, silver, era top highlight: Start
  button (four-pane window glyph, bold VT323) | divider | sunken
  "Field Notes" task button (dithered, like an active task) | sunken
  tray field with a **live visitor-local clock** (h:mm AM/PM, 10s
  tick; captures show it running). Start opens a raised Start menu
  with the blue gradient "Darek95" banner and the six site
  destinations (Home / Work / Notes / Study / Story / Contact): open
  focuses the first link, Esc closes and refocuses the button,
  click-outside closes, aria-expanded maintained. It decorates around
  the existing nav; it replaces nothing.
  - **One deliberate deviation:** the tray is NOT far-right. The kit's
    fixed HIRE ME pill owns the bottom-right corner and would cover a
    period-correct far-right tray, so the tray sits inboard, after the
    task button. Noted here rather than hidden.
  - The pass3 orbit badge (fixed bottom-left) would straddle the bar;
    on this page only it is lifted to bottom:46px (60px mobile), the
    same clearance idea pass3 uses for its long-text eras. The Start
    menu's z-index is 200 because the badge's computed z-index is 180
    (measured, not guessed — notes95-probe.js).
  - Two cascade fights worth recording: pass2.css pins every body
    child with `body>*:not(#bg-canvas)` at ID-level specificity (the
    :not argument), so the taskbar/menu `position:fixed` and z-index
    carry `!important` with a comment saying why.
- **Period scrollbars.** 16px silver: raised bevel thumb, checker
  track (webkit) + `scrollbar-color` for Firefox. Page-scoped in
  effect because the stylesheet loads only on notes.html.
- **Dotted-rect focus.** `:focus-visible` gets the era dotted
  rectangle: white dots on the dark page, black dots offset inside
  silver chrome; Start-menu items take the navy selection instead.
- **Type.** VT323 (already loaded) for all chrome labels; content
  faces untouched.
- **No-JS / visibility.** Content is fully visible by default; with no
  JS the Start menu simply stays shut, the clock stays blank, and
  every menu destination also lives in the header nav. Nothing is
  gated on animation or script.

## Verification

- Suites, worktree, before vs after identical: bg-harness 61/0,
  polish-loop 556/0, home-polish 29/0, tank 11/11, clipv3 harness2
  230 pass / 8 fail (all 8 are the pre-existing killed-tagline checks,
  listed in the run output; none added), harness3 39/0. One bg-harness
  run in five intermittently reported 60/1 and passed on immediate
  re-run (twice, including on the merged tree) — a flake in a
  timing-sensitive check, not a regression from this change (the
  starfield branch is not what that harness times).
- Captures (notes95-captures/, before + after): desktop, stars region,
  filter group, filtered state (#ai, 16/37), Start menu open, 390px.
  After facts: taskbar 34px desktop / 48px mobile, clock live, menu
  opens with 6 items, mobile overflowX 0, filter button computed
  silver/black with the full bevel stack, silver contrast (black on
  #c0c0c0) **11.54:1**.
- Known capture artifact: the after-profile renders the post-template
  editor labels on cards (TEMPLATE: …) — that is post-templates.js
  state in a fresh headless profile, not a change from this lane; the
  templates themselves are byte-untouched.
- Live: pushed c291c24 to main; production notes.html contains the
  notes95.css link, FILTER BY TAG legend, and taskbar markup;
  assets/notes95.css and assets/notes95.js return 200; production
  interactive-bg.js contains the layered starfield code.

## Files

- `assets/interactive-bg.js` — starfield mode: layered spawn + tick.
- `assets/notes95.css` — new, notes-page Win95 chrome.
- `assets/notes95.js` — new, tray clock + Start menu behaviour.
- `notes.html` — stylesheet link, group-box wrap, taskbar/menu markup.
- `notes95-capture.js`, `notes95-probe.js`, `notes95-captures/` —
  evidence tooling and before/after captures.
