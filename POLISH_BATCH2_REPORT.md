# POLISH BATCH 2 REPORT — passes 21–40, shipped

Continuation of the standing polish program (batch 1: passes 1–20,
`POLISH_BATCH1_REPORT.md`). Batch 2 ran in the existing worktree
`~/workspace/darekanderson-site-wt/polishloop` (branch `polish-loop`),
same rules: copy/facts unchanged, no first-person text, AA holds,
content visible by default, reduced-motion respected,
transform/opacity-led animation, home-scoped via
`assets/polish-loop.css` / `assets/polish-loop.js` (loaded only by
index.html). Full per-pass before/change/why: `POLISH_LOG.md`.

Shipped to main as `4d7073e` (batch) merged forward over the arcade
and CD-framing landings; final main push `fe1cd29` (2026-12-02).
Commits under the darek225 identity. No changes to index.html were
needed — batch 2 is entirely CSS/JS inside the polish files.
`android-hero.js` behavior/clips, `fishtank.js` internals, CD pages
and WildClash untouched (guard-rail assertions in the harness).

## The 20 passes, one line each

21. Bubble rim light breathes with the wave: polish JS samples the bg's own `paletteXmbAt` on the rAF clock and publishes `--plx-*` vars; toy bubble rims/glows melt with the room's hue.
22. XP windows open when the filter re-flows: tab clicks pulse a grid class; cards rise/settle with a per-position stagger (independent translate/scale, never fights the tilt).
23. Fallout rivets glint in sequence: a gradient-clipped ::after twin of the rivet row sweeps a glint across the dots, staggered 2.3s per door.
24. News ornament diamond: a 9px paper/ink diamond straddles the screed headline's bottom rule at the column join.
25. Footer badges marquee at ≥1600px only: JS gathers + clones the badges into a seamless slow track with edge fades; hover pauses; static below 1600px / reduced motion.
26. Machines readout types on: first entry types each value character-by-character with a riding block cursor; the blink-span value is skipped; text ends byte-identical.
27. Tank hint ripple, once: 1s after first entry the feed hint grows a single expanding water ring; never repeats.
28. Hero menu ticks travel: a whisper text-shadow pulse walks the 01–08 numbers (9.6s cycle); hover slides a number toward its label. Plates only.
29. Brutal counters: tabular figures + a 27px hairline baseline grid ruled behind the cells.
30. Study stamps hand-stamped: −3°/+2.4° alternating rotation, irregular hand-cut radii, faint diagonal scratch grain over the ink.
31. The wave palette reaches the gloss chrome: burst badge aura, stat hover glow, and scrollbar light stop all re-mix toward the live palette hue (decoration only, no text color moves).
32. Anchor jumps glide: smooth scroll for the home document + 16px scroll-margin on anchored bands; reduced motion restores instant jumps.
33. Win95 doors wake for keyboards: pass 11's hover treatments mirrored under `:focus-within`.
34. The chosen XP tab rises: `[aria-pressed="true"]` lifts 1px with a brightness step.
35. Machines readout dotted leaders: a flexible dotted run stretches between name and value; gone in the stacked mobile layout.
36. Brutal counters count up, once: figures tally 0→shipped value over 850ms ease-out, suffixes carried, final frame byte-identical.
37. XP title bars take a sheen sweep: the skewed gloss band crosses each window's Luna bar on card hover.
38. Footer terminal light sweep: one 1.7s glass sweep crosses the term on first entry, once.
39. Hero vignette breathes: opacity .94↔1 on a 9s alternate — metabolic, not animated. Plate overlay only.
40. Selection speaks each band's language: per-band ::selection (Win95 navy, console orange, Luna blue, brick, study brown, phosphor green, Swiss red, Ceefax blue/yellow), all AA.

## Verification (final merged tree, pre-push)

- polish-loop-harness.js: **96/96 PASS** (extended this batch:
  CSS blocks 1–40, batch-2 keyframes, reduced-motion coverage for
  the new animations, palette-feed stub test against a fake
  `__bgTest` (vars land with correct units), tab-hook pulse test,
  count-helper suffix tests, and a truer copy guard — no innerHTML
  and no hardcoded page-copy strings, replacing batch 1's
  textContent count now that passes 26/36 legitimately reveal
  existing text).
- clipv3/harness2.js: **204/204 PASS**
- clipv3/harness3.js: **44/44 PASS**
- tank-harness.js: **11/11 PASS**
- bg-harness.js: **56/56 PASS**
- home-polish-harness.js: all checks pass except D3 (hero-sub
  contrast vs the live canvas backdrop), which is the flake
  documented in batch 1's report. A/B evidence this batch: the
  identical tree with batch 2 stashed went PASS (5.08) / FAIL
  (2.07) / FAIL (3.86) across three runs, and pristine origin/main
  went FAIL (3.85) / PASS (5.29) — D3 samples only `#bg-canvas`
  pixels (wave phase + bubble speculars at sample time), a surface
  batch 2 does not touch. D1/D2 chrome-guard checks passed in
  every run, which also smoke-renders the merged page in Chromium
  with the new CSS in place.

## Live verification

2026-12-02 16:01 ET (21:01 UTC), after push `fe1cd29`:

- `https://www.darekanderson.me/assets/polish-loop.css` sha256
  `3bef8270…` — byte-identical to the shipped file.
- `https://www.darekanderson.me/assets/polish-loop.js` sha256
  `d1508873…` — byte-identical to the shipped file.
- Production `index.html` serves both polish-loop references (2).

## Continuation state (from POLISH_LOG.md)

- Next pass number: **41**
- Batch 3 candidate queue (ranked, recorded in POLISH_LOG.md):
  1. Gloss band: burst badge reflection ellipse under the badge,
     following the pass-31 palette aura.
  2. Hero plates: tagline plate edge light pulses once per
     ambient cycle (pass-28 treatment in miniature).
  3. XP band: taskbar Start pill dips when filter "ALL" is chosen.
  4. Win95 doors: "SECTION n" numbers get the pass-23 glint sweep.
  5. Machines band: the console "::after" report line types on
     too (pass-26 engine, pseudo-element edition).
  6. News band: screed buttons get letterpress press physics.
  7. Tank band: pass-18 caustic pool drifts via a crossfading
     second pool.
  8. Study band: scrap entry numbers settle in letterspaced
     small caps on first entry.
  9. Fallout band: focused door gains targeting-reticle corner
     brackets.
  10. Footer: colophon highlights as one teletext block when the
      term is hovered.
