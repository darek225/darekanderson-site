# Polish Batch 21 Report — passes 401–420

Standing polish program, batch 21. Base: `854c28d` (batch 20 tip == origin/main at batch start; the fetch + merge was a no-op). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. All implementation inside `assets/polish-loop.css` (plus the batch's checks in `polish-loop-harness.js`). Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, transform/opacity/filter-only state animation (this batch: text-shadow, colour, letter-spacing, background, box-shadow states).

Method: two-part BEFORE census against the current home page (rig `~/workspace/.plprobe21`, census21 a+b) with pumped, settled, topmost-verified sampling throughout — the batch-18/19/20 lesson applied batch-wide. The batch's territory is the queue's item 1: the Pip-Boy STAT pane's `data-readout` surface, which the census proved flat in every state (head amber, text-shadow none at rest / on text hover / on row hover / after a swap; paragraph at #a9e8ae in all three). The device around it — rows, tabs, status bar, session log, DATA entries — was censused with it and took the rest of the batch. Census kills (already treated, BEFORE reads on file): brutal cell span hover (colour + tracking already move), doors door-p hover tracking, screed p hover ink, gloss stat hover lift; the scrap p first-child read is the treated entry-no.

## Queue verdicts

**1. STAT pane census — DONE, and it carried the batch.**
The readout paragraphs were the untested surface; censused (see above) and treated as passes 401–404 + 407. The pane's list rows, the status bar cells and the DATA/session surfaces were censused in the same runs and took 405–406, 408–420.

**2. Readout/scrap focus families — LEDGER-CHECK ONLY, still gated.**
Fresh probe counts on this tree: machines readout focusables **0**, scrap focusables **0**. No polish-side fix exists; the 277/301 twins and the scraps' `:focus-within` families stay STATED, and the batch-19 markup specs (row anchors/tabindex; a focusable per scrap) stand for the bands' owners. No passes claimed against them.

**3. Pass 287 — stays closed.**
The tagline element reads empty; TAGLINE_LINES is empty by Darek's order.

**4. Dead selectors + study retag — LEDGER-CHECK ONLY, one re-confirmation.**
Probe counts: `.era-doors .door h3` = **0**, `.era-doors .door h3 a` = **0** → pass3.css:390/391 (+ :964's premise) and section-sheen-fix.css:43 stay confirmed dead for their owners' coordinated cleanup — no polish file touched them. `.doors .door h3` = **3**: `web2.css:451` is **ALIVE** (it styles the three fallout door headings) and stays explicitly excluded from any cleanup list. The study.html heading retag remains the study lane's.

## Proof-phase finding (diagnosed before repair, per standing rule)

- **407's first design was a dead premise.** The pass was drafted as a lit ground for a *non-selected* row at `:focus-visible`; the first AFTER run read fv:false and a transparent ground. Diagnosis from the owner's code, not a retry: `pipboy.js` moves focus and selection together (`selectDoor(j, list)` on arrow keys; click selects), so a focused row is always the selected one — and the selected row's keyboard state is already fully the owner's (outline + inset ring, census B reads on file). The slot was re-aimed at the readout text under pane `:focus-within` (census B BEFORE: #a9e8ae flat) and re-proven 4/4, with 403 regression-checked in the same state and the rest state restored after blur.

## Passes 401–420 (all PROVEN in computed styles, BEFORE → AFTER)

- **401** — readout head on readout hover: text-shadow none → 0 0 8px rgba(255,176,0,.55).
- **402** — readout text on readout hover: colour #a9e8ae → #c9f5cd.
- **403** — readout head under STAT pane `:focus-within`: text-shadow → the 401 glow.
- **404** — readout number on row hover (`.pip-list:has(.pip-row:hover) ~ .pip-readout`): text-shadow none → 0 0 7px rgba(255,176,0,.6).
- **405** — row number on row hover: text-shadow none → 0 0 7px rgba(255,176,0,.55).
- **406** — row name on row hover: letter-spacing .5px → 1.1px.
- **407** — readout text under STAT pane `:focus-within`: colour #a9e8ae → #c9f5cd (re-aimed; see finding).
- **408** — status name on device hover: text-shadow none → 0 0 7px rgba(255,176,0,.5).
- **409** — status count on device hover: letter-spacing 1.5px → 2.1px.
- **410** — session row hover: background transparent → rgba(125,255,138,.08).
- **411** — session row press: background → rgba(125,255,138,.16).
- **412** — DATA entry hover: background transparent → rgba(125,255,138,.05).
- **413** — entry text on entry hover: colour #a9e8ae → #c9f5cd (CTA paragraph excluded; its buttons keep passes 389–391).
- **414** — entry number on entry hover: text-shadow none → 0 0 7px rgba(255,176,0,.55).
- **415** — tab hover: text-shadow none → 0 0 8px rgba(125,255,138,.5).
- **416** — tab `:focus-visible` (real arrow-key focus move off a click, fv true): text-shadow → the 415 glow.
- **417** — readout box on hover: box-shadow gains the outer rim 0 0 14px rgba(125,255,138,.14) over the exactly restated inset well.
- **418** — XP tray hover: filter none → brightness(1.07).
- **419** — status clock on device hover: text-shadow none → 0 0 7px rgba(125,255,138,.45).
- **420** — tab press: text-shadow → 0 0 10px rgba(125,255,138,.7).

Regressions re-proven in the AFTER runs: row press wash still .2 (pass 367), entry head still amber on entry hover (pass 371), rest states byte-identical to the census BEFORE reads after every blur/release. Proof runs: after21 24/25 (the one FAIL was the diagnosed 407 premise), after21b 4/4 for the re-aimed 407.

Reduced motion: the batch's fifteen new transitioned selectors (`.pip-readout`, `-head`, `-text`, `-no`, `.pip-row-no`, `.pip-row-name`, `.pip-tab`, `.pip-sb-name`, `.pip-sb-count`, `.pip-sb-clock`, `.pip-session-row`, `.pip-entry`, `.pip-entry p`, `.pip-entry-no`, `.xp-tray`) were added to the RM block's transition kill list. No new animations were introduced this batch — every pass is a state treatment on an existing clock or a new clock that the RM block kills.

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 759/0 (738 + 21 new checks incl. the RM entry) |
| harness2 | 242/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `922e3e9` (passes 401–420 + harness checks), log: batch-21 section appended to POLISH_LOG.md, pushed to main (tip `25b2bec` before this report).
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `b2c23855…` byte-identical to the shipped file (matched on the second poll; the first poll still served the previous build).

## Continuation

Next pass: **421**. Batch-22 queue: (1) machines readout twins (277/301 + blink focus hold) and the scraps' `:focus-within` families — still gated on owner markup (row anchors/tabindex; a focusable per scrap); check the DOMs first, ledgered specs stand; (2) pass 287 reopens only if the tagline list is repopulated; (3) dead-selector coordinated cleanup in pass3/section-sheen-fix with those sheets' owners — web2.css:451 is alive and must not be swept; (4) study.html heading retag belongs to the study lane (plan ledgered in batch 19); (5) Pip-Boy ITEMS pane census: the detail doors' secondary text and the STAT/ITEMS row no/name press reads (only the row ground took the press, pass 367) — census before treating; (6) the readout swap flash is a JS-side design question (a polish-loop.js class on the readout when its hidden set changes) — the first JS candidate in several batches, to be designed against the guard rails (no hero/fishtank contact, no copy). Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, live deck behaviour.
