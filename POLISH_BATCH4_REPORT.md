# POLISH BATCH 4 REPORT — passes 61–80, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
batch 2: passes 21–40, batch 3: passes 41–60). Batch 4 ran in the
existing worktree `~/workspace/darekanderson-site-wt/polishloop`
(branch `polish-loop`), same rules: copy/facts unchanged, no
first-person text, AA holds, content visible by default,
reduced-motion respected, transform/opacity-led animation,
home-scoped via `assets/polish-loop.css` / `assets/polish-loop.js`
(loaded only by index.html). Full per-pass before/change/why:
`POLISH_LOG.md`.

Shipped to main as `de4edaf` (four commits: log `8563bc6`, CSS
`fa5d4fa`, JS `576e626`, harness `de4edaf`; darek225 identity).
origin/main had not advanced past batch 3, so the push was a
clean fast-forward, no merge needed. No changes to index.html —
batch 4 is entirely CSS/JS inside the polish files.
`android-hero.js` behavior/clips, `fishtank.js` internals, CD
pages and WildClash untouched (guard-rail assertions in the
harness).

## The 20 passes, one line each

61. RE-ROLL's shadow deepens while the cascade runs: JS adds .pl-casting for the cascade's life; pass 5's transition smooths the deepen and release.
62. Tank hint sonar ring on wrap hover: pass 27's ring repeats as a 2.6s sonar pulse while the pointer is over the water.
63. Taskbar task button types on: the taskbar's task text types itself with a block caret on first entry (pass 26 engine, tray edition); final frame byte-identical.
64. News headline settles: LINES OPEN relaxes from .14em letterspacing as it fades/rises in on first entry.
65. Fallout .no chips take an amber tick pulse: one soft amber box-shadow bloom per chip per 9.6s cycle, staggered 3.2s apart.
66. Marquee edge fades tint toward the palette: still --plx-* washes inside the 1600px gate lay the live hue over pass 25's mask fades.
67. Study scrap titles draw their underline: pass 11's background-draw under each scrap h3 on hover/focus-within, in brick currentColor.
68. Machines row left-edge afterglow: the row's inset orange bar lights in .12s on hover and releases over 1.1s on leave.
69. Menu plate's bottom edge takes the tick pulse: a ::before twin of the top tick strip breathes on the 12s cycle, half a phase behind the tagline plate.
70. Brutal labels tick-flash as their count lands: JS flags the cell on the completion frame; the label flashes signal red once.
71. Nav links draw an underline: a currentColor rule grows under the hovered/focused kit-top link; pass3's lift transition re-stated so it survives.
72. Start pill answers the pointer: 15% brightness lift on hover, on pass 43's filter transition.
73. Fallout door buttons press in amber: :active sinks the button 2px into a dark amber-lit inset.
74. Footer badges take Ceefax blocks on hover: full teletext blocks cycling blue/magenta/green/yellow by 4n position (marquee clones included).
75. Tank glass edge lights on hover: a top glass highlight and shallow inner glow fade in over the wrap.
76. The study's button presses like wax on paper: OPEN THE STUDY sinks into a warm brown inset with a sepia step.
77. News ghost button inks in on hover: FOLLOW ON X takes the brick ink — border, wash and type — at AA on the newsprint cream.
78. The XP tray's second light breathes: the last tray dot breathes .45↔1 on a 2.8s cycle beside pass 56's hard-drive flicker.
79. Teletext rows wash blue under the pointer: the whole term row takes a Ceefax-blue wash under pass 17's solid link block.
80. Machines console glows at its edges on hover: pass 12's insets gain a warm orange outer rim on a .3s fade.

## Verification (final tree, pre-push)

- polish-loop-harness.js: **177/177 PASS** (extended this batch:
  CSS blocks 1–80, batch-4 keyframes defined — pl-sonar,
  pl-hsettle, pl-nopulse, pl-menupulse, pl-tickflash,
  pl-traybreathe — reduced-motion coverage for every new
  animation, stub-DOM tests for the pass-61 casting class and
  graceful-unwired assertions for the task type-on and
  headline-settle hooks).
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: 27/29 on the batch-4 tree; the only
  failures are the two D3 hero-sub contrast checks, the
  live-canvas sampling flake documented in batches 1–3.
  A/B this batch (same session): pristine origin/main
  (`f0caef2`, fresh worktree) failed the same two D3 checks
  (worst 3.39 vs 1.63 on the batch-4 tree) — the check samples
  `#bg-canvas` pixels (wave phase + transient bubble
  speculars), a surface batch 4 does not touch. D1/D2 passed
  in every run. Per standing instruction the flake was not
  chased; this paragraph is the recorded A/B evidence.

## Live verification

2026-12-02 16:22 ET (21:22 UTC), after push `de4edaf` (first
fetch still served the batch-3 bytes; second fetch, ~45s
later, confirmed the deploy):

- `https://www.darekanderson.me/assets/polish-loop.css` sha256
  `67f6f40a…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js` sha256
  `d6a3d030…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **81**
- Batch 5 candidate queue (ranked, recorded in POLISH_LOG.md):
  1. Gloss band: stat pills take pass 29's tabular figures.
  2. Doors band: door body text takes a hanging indent on hover.
  3. XP band: the tray clock's colon blinks on the second.
  4. Tank band: caustic pools warm toward --plx-* at the amber phase.
  5. Hero plates: the scroll cue's label joins the tick-pulse clock.
  6. News band: the screed's rule above the headline draws in on entry.
  7. Fallout band: door .btn labels letterspace open on hover.
  8. Machines band: row names take the white lift on focus-within too.
  9. Study band: stamps straighten on scrap hover.
  10. Footer: the colophon's Ceefax block gains the badge palette.
