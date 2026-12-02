# POLISH BATCH 3 REPORT — passes 41–60, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
batch 2: passes 21–40). Batch 3 ran in the existing worktree
`~/workspace/darekanderson-site-wt/polishloop` (branch `polish-loop`),
same rules: copy/facts unchanged, no first-person text, AA holds,
content visible by default, reduced-motion respected,
transform/opacity-led animation, home-scoped via
`assets/polish-loop.css` / `assets/polish-loop.js` (loaded only by
index.html). Full per-pass before/change/why: `POLISH_LOG.md`.

Shipped to main as `4e547c1` (four commits: log `07db6f7`, CSS
`fae7b19`, JS `b4e4461`, harness `4e547c1`; darek225 identity).
origin/main had not advanced past batch 2, so no merge was needed.
No changes to index.html — batch 3 is entirely CSS/JS inside the
polish files. `android-hero.js` behavior/clips, `fishtank.js`
internals, CD pages and WildClash untouched (guard-rail assertions
in the harness).

## The 20 passes, one line each

41. Burst badge pools its light: the star's filter stack gains a downward palette pool breathing on its 3s bob cadence (a child reflection would orbit the spinning badge).
42. Tagline plate edge light pulses: the .ah-dialog tick strip breathes to full brightness once per 12s cycle; plate chrome only.
43. Start pill dips when ALL is chosen: polish JS hooks the filter tabs; the taskbar's Start pill takes a 2px press for the strip's own reset.
44. Win95 title bars get the glint sweep: a skewed light band crosses each SECTION bar on an 8s cycle, staggered 2.6s per door (pass 23 translated).
45. Console report line types on: the readout's ::after footer reveals in 26 clip steps when pass 26 fires; its content string is never touched.
46. News buttons press like letterpress: paper highlight at rest, ink-brown inset + desaturation on :active — paper physics, not glass.
47. Caustic pool drifts: a second offset pool on the tank band crossfades against pass 18's over 11s; light wanders the water.
48. Study entry numbers settle: letterspacing relaxes from .3em as each scrap's number fades/rises in on first entry.
49. Fallout targeting-reticle corners: four phosphor brackets on the door's .no/.btn pseudos lock in on hover and :focus-within.
50. Colophon takes the teletext block: hovering/focusing the term throws the colophon into a blue-ground/yellow-type Ceefax block.
51. The wave's light rims the gloss band: the hero band's top edge takes an inset rim + wash mixed from the live --plx-* palette.
52. Arcade entry wears neon in the home nav: magenta/cyan chromatic fringe + slow swell on the ARCADE link, text-shadow only (color/contrast unmoved).
53. Scroll-depth rules under the section heads: per-band --plprog (rAF-throttled) fills a 2px rule in each band's accent; static full rules under reduced motion.
54. A skip link for the keyboard journey: JS-built gloss pill, parked off-viewport, revealed on :focus-visible, jumping to THE WORK.
55. Focus rings speak each band's language: per-band :focus-visible outline colors (navy, orange, brick, brown, phosphor, Ceefax yellow).
56. The XP tray has a hard-drive light: the first tray dot blinks in irregular clusters on a 3.7s loop.
57. XP windows answer the keyboard: passes 8/9/37's hover life (art zoom, caption glow, title sheen) mirrored under :focus-within.
58. Machines leaders light when read: row hover deepens the dotted leader to full orange and lifts the value to white.
59. OPEN THE FILE steps toward the click: each card's open link steps 4px toward its >> on hover/focus-within.
60. Footer rows get Ceefax label colors: EMAIL/LINKEDIN/GITHUB/X/RSS labels take cyan/yellow/magenta/green/white, all AA on black.

## Verification (final tree, pre-push)

- polish-loop-harness.js: **142/142 PASS** (extended this batch:
  CSS blocks 1–60, batch-3 keyframes defined, reduced-motion
  coverage for every new animation, stub-DOM tests for the skip
  link (built, first child of body, href #work), the scroll-depth
  helper's clamp/fraction math, and graceful-unwired assertions
  for the dip/settle/progress hooks).
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: 27–29 of 29 across runs; the only
  failures are the D3 hero-sub contrast check, the live-canvas
  sampling flake documented in batches 1–2. A/B this batch: the
  batch-3 tree failed D3 twice (worst 1.79, 2.87) and pristine
  origin/main failed it twice in the same session (worst 3.87,
  2.81) after passing once (29/29) — the check samples `#bg-canvas`
  pixels (wave phase + transient bubble speculars), a surface
  batch 3 does not touch. D1/D2 passed in every run, which also
  smoke-renders the home page in Chromium with the new CSS live.

## Live verification

2026-12-02 16:12 ET (21:12 UTC), after push `4e547c1`:

- `https://www.darekanderson.me/assets/polish-loop.css` sha256
  `a703765f…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js` sha256
  `cf686a8b…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references.

## Continuation state (from POLISH_LOG.md)

- Next pass number: **61**
- Batch 4 candidate queue (ranked, recorded in POLISH_LOG.md):
  1. Gloss band: RE-ROLL's shadow deepens while the pass-4 grid cascade runs.
  2. Tank band: hint pill grows a soft sonar ring when the wrap itself is hovered.
  3. XP band: the taskbar's task button types its text on at first entry.
  4. News band: screed headline letterspacing settles on first entry.
  5. Fallout band: door number chips (.no) take a pass-28-style amber tick pulse.
  6. Footer: the marquee's edge fades tint toward the live palette vars.
  7. Study band: scrap titles grow the pass-11 underline draw on hover.
  8. Machines band: the hovered row's left border trails a fading glow on pointer-leave.
  9. Hero plates: the menu plate's bottom edge takes the pass-42 tick pulse.
  10. Brutal band: counter labels tick-flash once as their count-up completes.
