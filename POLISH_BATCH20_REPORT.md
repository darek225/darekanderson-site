# Polish Batch 20 Report — passes 381–400

Standing polish program, batch 20. Base: `6453588` (batch 19 tip == origin/main at batch start; the fetch + merge was a no-op). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. All implementation inside `assets/polish-loop.css` (plus the batch's checks in `polish-loop-harness.js`). Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, transform/opacity/filter-only state animation.

Method: five-part BEFORE census against the current home page (rig `~/workspace/.plprobe20`, census20 a–e) with pumped, settled sampling throughout — rAF×3 plus a transition wait after every input, the batch-18 lesson applied batch-wide. Census kills (already treated, BEFORE reads on file): readout row hover family, screed ghost in all states, XP tab press, fallout door press (pass at 844), scrap hover/press, brutal cell hover, news buttons (pass 46 family), pip device hover glow, screed block hover, card art focus, XP caption presses, card `.open` press, term link `:focus-visible` (pass at 156), doors `:focus-within` family, gloss `.btn` hover (census A's flat read was an unscrolled artifact — topmost-verified alive in census B).

## Queue verdicts

**1. Machines readout markup — UNCHANGED, stays ledgered.**
Re-verified on this tree: `.era-source .readout` still holds six `<p class="row">` (span.name + span.val) with **zero focusable descendants** (probe count: 0 focusables across 6 rows). No polish-side fix exists; pass 762's premise stays void and the 277/301 twins stay STATED. The markup spec ledgered in batch 19 stands for the band's owner (anchor per row to its case page — `work/wildclash.html`, `work/deal-snipers.html`, `work/andola.html`, `work/continuous-ai.html`, `work/muse-pc.html`, `notes.html` — or `tabindex="0"` per row). Not re-proven as a pass.

**2. Medieval `.btn` hover anomaly — PROBE ARTIFACT; pass 113 is alive, no repair.**
Hygiene re-read exactly as ordered (mouse parked, element topmost at its centre point, pumped + settled): hover reads `sepia(0.18) brightness(1.04)` with `:hover` true, **3/3 tries**. Batch 19's `filter:none` census read was an unpumped sample. The mechanism is named (unsampled transition state), so no repair was made or needed. The press state behind the hover *was* untreated — that became pass 388.

**3. Dead h3 selectors — ledger check only, one correction.**
Probe counts on the home page: `.era-doors .door h3` = **0**, `.era-doors .door h3 a` = **0** → `pass3.css:390`, `pass3.css:391` (and :964's premise) and `section-sheen-fix.css:43` confirmed **dead** since the doors retag. **Correction to batch 19's ledger:** `web2.css:451` (`.door h3`, generic) is **not dead** — `.doors .door h3` counts **3**: it styles the three fallout door headings, whose doors share the `.door` class. No file was edited; cleanup stays with those sheets' owners, and any future sweep must not take web2:451 with the dead ones. The `study.html` h1→h3 skip re-ledgered for the study lane (h1 at line 67; next headings are h3 at 87/159/177).

**New ledger note:** the medieval scraps' `:focus-within` families (stamp, h3) share the machines void — census counts zero links/focusables inside `.scrap`, so those twins can never fire. Recorded in POLISH_LOG.md; the markup choice is the study band owner's.

## Proof-phase findings (diagnosed before repair, per standing rule)

- **384/385 colour lock:** the underline landed but the ink never moved — `pass3.css:417` locks `.era-xp .card .body h3 a` at `#0b3fa0 !important`. Both colour declarations now carry `!important` at higher specificity (batch-17 precedent vs pass3's !important locks); re-proven.
- **386/387 hidden instances:** the fallout doors live in the ITEMS pane (`display:none` until the tab wakes), so the census *and* the first AFTER probe read 0×0 hidden doors — `elementFromPoint` returned BODY and `:hover`/`:active` never engaged. Diagnosed via geometry probe (rects 0×0, scroll stuck at 0), then re-proven on the visible door: ITEMS tab live, door at 636×348, rest reads taken first (btn filter `none`; h3 bloom 7px/.75 + 19px/.42), then state reads.
- **396 keyframe override:** `animation-play-state:paused` landed but the held frame read opacity 0 — a paused animation's current keyframe outranks a plain `opacity` declaration. The declaration now carries `!important`; re-proven paused at opacity 1 (dedicated probe: rest `running`, hover `paused`/`1`).
- **381–383 assertion strings:** the first AFTER run's got-values were correct but three assertions compared against translate strings while computed transform reports a matrix; assertions fixed to the matrix components and re-proven in the same run set.

## Passes 381–400 (all PROVEN in computed styles, BEFORE → AFTER)

- **381** — QV button hover: transform none → translateY(-1px), filter → brightness(1.05), shadow → 0 4px 10px rgba(10,50,90,.25). (web2's colour/border hover untouched.)
- **382** — QV press: translateY(1px), brightness(.96), shadow none.
- **383** — QV `:focus-visible` (fv true): the hover's rise + brightening over the generic ring.
- **384** — card title (h3 a) on card hover + `:focus-within`: #0b3fa0 → #0b76c4 (!important vs pass3:417) + 2px underline.
- **385** — card title press: → #08306b (!important).
- **386** — fallout door `.btn` press (visible door): filter none → brightness(1.16).
- **387** — fallout door h3 on door hover: bloom green pair 7px/.75 + 19px/.42 → 9px/.95 + 24px/.6, chromatic fringe identical.
- **388** — medieval `.btn` press: sepia(.18) brightness(1.04) → sepia(.38) brightness(.97).
- **389** — Pip-Boy entry CTA hover (DATA pane live): filter none → brightness(1.13).
- **390** — CTA press: → brightness(1.22).
- **391** — CTA `:focus-visible` (fv true): brightness(1.13).
- **392** — deck hover, `.cdf-art`: brightness(1.09) + 0 4px 14px rgba(0,0,0,.45) shadow.
- **393** — `.cdf-deck` hover + `:focus-within`: brightness(1.05).
- **394** — `.cdf-close` hover: colour rgba(238,241,246,.65) → rgb(238,241,246).
- **395** — readout row hover, `.name` letter-spacing .4px → 1.1px. (Its `:focus-within` twin stays STATED — queue item 1.)
- **396** — readout hover, `.blink`: animation-play-state running → paused, held at opacity 1 (!important vs the keyframes).
- **397** — gloss `.btn` press: filter none → brightness(.9), topmost-verified element; pass 5's step untouched.
- **398** — door h2 a press: background-size 100% 2px → 100% 3px on the existing clock.
- **399** — `.cdf-btn` `:focus-visible` (fv true): filter none → brightness(1.16).
- **400** — card `.open` `:focus-visible` (fv true): colour #256b1e → #1c5417 (darker on the card's white — contrast rises).

Reduced motion: the batch's new transitioned selectors (`.qv`, `.cdf-art`, `.cdf-deck`, `.cdf-btn`, `.pip-entry-cta .btn`, card `h3 a`, card `.open`) were added to the RM block's transition kill list; 387's h3 and 395's name were already listed. Pass 396 introduces no animation — it pauses one.

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 738/0 (717 + 21 new checks incl. the RM entry) |
| harness2 | 242/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Continuation

Next pass: **401**. Batch-21 queue: (1) machines readout twins (277/301 + blink focus hold) and the scraps' `:focus-within` families — all gated on owner markup (row anchors/tabindex; a focusable per scrap); check the DOMs first, ledgered specs stand; (2) pass 287 reopens only if the tagline list is repopulated; (3) dead-selector coordinated cleanup in pass3/section-sheen-fix with those sheets' owners — web2.css:451 is alive and must not be swept; (4) study.html heading retag belongs to the study lane (plan ledgered in batch 19); (5) the STAT pane's `data-readout` paragraphs are an untested surface — census before treating. Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, live deck behaviour.
