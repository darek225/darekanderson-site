# POLISH BATCH 5 REPORT — passes 81–100, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
batch 2: passes 21–40, batch 3: passes 41–60, batch 4: passes
61–80). **This batch reaches pass 100.** Batch 5 ran in the
existing worktree `~/workspace/darekanderson-site-wt/polishloop`
(branch `polish-loop`), same rules: copy/facts unchanged, no
first-person text, AA holds, content visible by default,
reduced-motion respected, transform/opacity-led animation,
home-scoped via `assets/polish-loop.css` / `assets/polish-loop.js`
(loaded only by index.html). Full per-pass before/change/why:
`POLISH_LOG.md`.

Shipped to main as `722136c` (four commits: log `084ad65`, CSS
`dabd872`, JS `76c068f`, harness `722136c`; darek225 identity).
origin/main had not advanced past batch 4, so the push was a
clean fast-forward, no merge needed. No changes to index.html —
batch 5 is entirely CSS/JS inside the polish files.
`android-hero.js` behavior/clips, `fishtank.js` internals, CD
pages and WildClash untouched (guard-rail assertions in the
harness).

## The 20 passes, one line each

81. Stat figures go tabular: the gloss band's numbers take
    tabular-nums — the last proportional figures on the page.
82. Door body text takes a hanging indent: on Win95 door
    hover/focus-within the wrapped lines indent .95em while
    the first line stays — a file card pulled from a drawer.
83. The tray clock's colon blinks on the second: pass 10's
    clock rebuilt as three spans (hour / colon / rest), the
    colon riding pl-blink at 1s steps; composed text unchanged.
84. Caustic pools take the room's light: both pools (18/47)
    re-stated as a color-mix of warm white with the live
    --plx-* hue — warmest at the palette's amber phase.
85. The scroll cue joins the tick clock: a text-shadow tick
    on the plates' 12s cycle, offset -4s, so tagline plate,
    cue and menu plate fire in turn.
86. The masthead rule is inked in on entry: a brick ::before
    draws across the news masthead's 6px rule, holds, fades;
    pre-entry/no-JS states render the shipped border untouched.
87. Fallout button labels letterspace open: .02em → .14em on
    hover, transition re-stated to keep pass 73's amber press.
88. Machines rows answer the anchor and the keyboard:
    :focus-within twins of passes 12/58 plus a one-shot warm
    rim sweep when the section is the :target (the SCROLL
    cue's path — the live one; rows hold no focusables today).
89. Study stamps straighten under the hand: stamps rotate to
    0 on scrap hover/focus-within, even-scrap twin stated for
    pass 30's specificity.
90. The colophon block cycles the badge palette: pass 50's
    flat blue becomes hard 1.5s steps through blue / magenta /
    green / yellow, text flipping in pass 74's pairs.
91. Stat pills count up once: pass 36's reveal on the gloss
    band's own figures — suffixes ride, final frame
    byte-identical, tabular figures (81) hold the widths.
92. Win95 doors press into the desk: on :active the door
    steps 2px toward its hard shadow and the shadow closes
    10px → 6px.
93. XP caption buttons answer individually: each .xp-b
    brightens on its own hover; the close button takes its
    red glow solo.
94. The machines slug draws in: gated on pass3's .p3-inview
    flag, the orange slug under ON THE MACHINES draws 0 →
    its shipped 38% width.
95. Study scraps take ledger ruling: a faint 24px ledger
    line over the shipped parchment — ruled paper for
    catalog entries.
96. Anchored titles flash once on arrival: a :target band's
    section title blooms once in its own color (1.5s
    text-shadow), confirming the landing.
97. Fallout doors dip when pressed: the panel itself dips
    2px on :active — the switchgear housing has give.
98. XP tabs light under the pointer: unchosen tabs take a
    7% brightness lift on pass 34's filter transition.
99. The kicker takes a cursor: a block cursor in the band's
    azure blinks after "// EST. 2026" — the page is typing
    from its first line.
100. The page takes the wave's light, once: on arrival one
    fixed screen-blend pool in the live --plx-* hue swells
    and dies over ~2.8s, then removes itself. Every palette
    pass, gathered into one gesture.

## Verification (final tree, pre-push)

- polish-loop-harness.js: **219/219 PASS** (extended this
  batch: CSS blocks 1–100, batch-5 keyframes defined —
  pl-cuepulse, pl-ruledraw, pl-machlift, pl-colopal,
  pl-slugdraw, pl-targetflash, pl-pagelight — reduced-motion
  coverage for every new animation, stub-DOM tests for the
  split-node clock (3 spans, colon span, composed text equals
  the clock string), graceful-unwired assertions for the
  masthead and stat count-up hooks, and the pass-100 page
  light's build + presence in the body).
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: 27/29 on the batch-5 tree; the only
  failures are the two D3 hero-sub contrast checks, the
  live-canvas sampling flake documented in batches 1–4.
  A/B this batch (same session): pristine origin/main
  (`11200b0`, fresh worktree) failed the same two D3 checks
  (worst 4.08 vs 1.88 on the batch-5 tree) — the check samples
  `#bg-canvas` pixels (wave phase + transient bubble
  speculars), a surface batch 5 does not touch. D1/D2 passed
  in every run. Per standing instruction the flake was not
  chased; this paragraph is the recorded A/B evidence.
- Real-engine smoke: headless Chromium (headless shell)
  rendered the shipped page; the dumped DOM shows the
  split-node tray clock live —
  `<span class="pl-clock"><span>9</span><span class="pl-colon">:</span><span>30 PM</span></span>`
  — and no `pl-pagelight` node, as designed: under the 6s
  virtual-time budget its 2.8s animation had already
  finished and the element had removed itself (its build is
  asserted by the stub harness). No JS errors surfaced.

## Live verification

2026-12-02 16:32–16:33 ET (21:32–21:33 UTC), after push
`722136c` (first fetch still served the batch-4 CSS; second
fetch, ~60s later, confirmed the deploy — the same
propagation lag batch 4 recorded):

- `https://www.darekanderson.me/assets/polish-loop.css`
  sha256 `1af70c00…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js`
  sha256 `e1784464…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **101** — the program continues past 100
  per Darek's "and then just keep adding."
- Batch 6 candidate queue (ranked, recorded in POLISH_LOG.md):
  1. Gloss band: CTA buttons take a --plx-* rim on hover.
  2. Machines band: hovered row grows an orange ">" caret
     before its name (DOS prompt idiom).
  3. Doors band: door title links take the Win95 title-bar
     navy on hover.
  4. XP band: the taskbar's task button takes a pressed
     inset while a non-ALL filter is chosen.
  5. News band: the boxed drop cap (pass 13) fills its box
     with ink on screed hover.
  6. Study band: entry numbers take the brick color on
     scrap hover.
  7. Fallout band: door titles grow a phosphor underline
     draw on hover.
  8. Brutal band: counter labels letterspace open on cell
     hover.
  9. Tank band: the hint pill's text shimmers once when its
     entry ripple (pass 27) fires.
  10. Footer: the term's prompt line joins pass 90's
      palette cycle on term hover.
