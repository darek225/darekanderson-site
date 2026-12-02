# POLISH BATCH 6 REPORT — passes 101–120, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
batch 2: passes 21–40, batch 3: passes 41–60, batch 4: passes
61–80, batch 5: passes 81–100). **The program continues past 100**,
per Darek's "try to do like a hundred passes of that and then just
keep adding." Batch 6 ran in the existing worktree
`~/workspace/darekanderson-site-wt/polishloop` (branch
`polish-loop`), same rules: copy/facts unchanged, no first-person
text, AA holds, content visible by default, reduced-motion
respected, transform/opacity-led animation, home-scoped via
`assets/polish-loop.css` / `assets/polish-loop.js` (loaded only by
index.html). Full per-pass before/change/why: `POLISH_LOG.md`.

Shipped to main as `c02f5ff` (batch commits: log `37799c8`, CSS
`07c9f00`, JS `04e104d`, harness `b40ee97`; darek225 identity).
origin/main advanced mid-flight — the minesweeper lane landed
(`e3bc8a0`) — so the batch merged forward (`c02f5ff`) with no
conflicts: the polish files are home-scoped and the merge touched
none of that lane's work. No changes to index.html — batch 6 is
entirely CSS/JS inside the polish files. `android-hero.js`
behavior/clips, `fishtank.js` internals, CD pages and WildClash
untouched (guard-rail assertions in the harness).

## The 20 passes, one line each

101. The gloss CTAs take the wave's rim: the hero buttons'
    hover/focus shadow restated with a 2px rim and glow in
    the live --plx-* hue — the palette reaches the primary
    actions.
102. The machines caret wakes: pass3's static orange ▸
    before every readout name now steps 2px toward its
    value, warms and flares on row hover/focus-within.
103. Door titles wear the title bar: the Win95 doors' title
    links (already navy text via pass3) invert into the
    bar itself on hover/focus — navy ground, white type.
104. The task button presses while a filter is chosen: JS
    hook sinks the XP task button with an inset shadow
    for any non-ALL filter; ALL releases it.
105. The drop cap fills with ink: pass 13's boxed initial
    fills to 92% brick with a cream letter on screed
    hover (~7:1).
106. Study entry numbers take the brick: THE BOOK / ESSAYS
    take #8f341d on scrap hover/focus-within, the band's
    own accent.
107. Fallout titles draw a phosphor underline: pass 11's
    draw in currentColor — the h3's #7dff8a — under each
    door title on hover/focus-within.
108. Brutal labels letterspace open: counter labels open
    to .14em on cell hover; tabular figures hold the grid.
109. The tank hint shimmers as its ripple fires: one 1.4s
    text-shadow shimmer under pass 27's .pl-ripple class,
    synced to the ring, ending exactly at rest.
110. The prompt line joins the palette cycle: the term's
    first line runs pass 90's pl-colopal on term
    hover/focus-within; cursor and .prompt span inherit
    the flipping color so the whole terminal steps
    together.
111. Stat pills answer the keyboard: :focus-visible twins
    of passes 6/31 — gloss sweep plus the full glow,
    palette ring included (three pills are real buttons).
112. XP tabs rise for the keyboard: :focus-visible takes
    pass 34's rise and pass 98's brightness on pass 34's
    own transition.
113. The study's button warms on hover: a sepia step and
    4% lift on pass 76's filter transition, before the
    wax press.
114. The news ornament turns: pass 24's diamond takes a
    quarter-turn (45° → 135°) on screed hover, centering
    translate kept.
115. The tank hint brightens as you lean in: the pill's
    ground rises 55% → 85% white on wrap hover; its text
    never moves.
116. The CD RACK entry warms on hover: a hover-only amber
    text-shadow in the nav — neon for the arcade (pass
    52), warm tubes for the rack.
117. The tank band takes a selection color: deep teal
    #0d6e63 with pale foam text (~5.3:1) — pass 40's
    per-band selection set is complete.
118. Stat labels letterspace open: the gloss labels (not
    the .src hint) open .5px → 1.6px on hover/focus;
    tabular figures hold the pill widths.
119. Teletext row labels whiten on the read line: pass
    60's Ceefax colors at rest, white under pass 79's
    blue wash so the lit line stays readable.
120. The tagline plate's link glows: the rotator's linked
    lines take an --ah-edge text-shadow glow on
    hover/focus. Plates only; the player untouched.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **243/243 PASS** (extended this
  batch: CSS blocks 1–120, batch-6 keyframe pl-hintshimmer
  defined, reduced-motion coverage for both new animations
  — the hint shimmer and the prompt palette cycle — the
  test hook reporting 120 passes, and a graceful-unwired
  assertion for the pass-104 task pressed-inset hook).
  Re-run after the merge onto the minesweeper landing:
  still 243/243.
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: 27/29 on the batch-6 tree; the
  only failures are the two D3 hero-sub contrast checks,
  the live-canvas sampling flake documented in batches
  1–5. A/B this batch (same session): pristine origin/main
  (`9eb2307`, fresh worktree) failed the same two D3
  checks, worse on both measures (worst contrast 1.73 vs
  3.74 on the batch-6 tree; sub-AA residue 0.0804 vs
  0.0172). The check samples `#bg-canvas` pixels (wave
  phase + transient bubble speculars), a surface batch 6
  does not touch. Per standing instruction the flake was
  not chased; this paragraph is the recorded A/B evidence.

## Live verification

2026-12-02 16:45 ET (21:45 UTC), after push `c02f5ff` —
byte-identical on the first fetch, no propagation lag this
batch:

- `https://www.darekanderson.me/assets/polish-loop.css`
  sha256 `91e5c87d…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js`
  sha256 `4602eeeb…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **121** — the program keeps going.
- Batch 7 candidate queue (ranked, recorded in POLISH_LOG.md):
  1. Machines band: the caret (pass 102) blinks while its
     row is hovered — the DOS cursor idiom completed.
  2. Hero plates: menu item numbers (.ah-mi) take the full
     --ah-edge color on link hover.
  3. Doors band: the .no title bar's letters letterspace
     open on door hover.
  4. News band: the drop cap's box border thickens 2px →
     3px as its ink fills (pass 105's twin).
  5. Tank band: the caustic pools brighten a step on wrap
     hover, leaning in with passes 75/115.
  6. Study band: the stamps' ink deepens to full brick on
     scrap hover, as they straighten (pass 89's twin).
  7. Fallout band: the reticle corners (pass 49) take the
     .no chip's amber on door :active.
  8. Brutal band: the counter strip's ruled ground (pass
     29) darkens a step while the strip is hovered.
  9. Nav: the SEARCH entry takes a gloss azure glow on
     hover — pass 116's sibling.
  10. Gloss band: the CTA rim (pass 101) fires on :active
      as well as hover.
