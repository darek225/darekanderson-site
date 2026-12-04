# POLISH BATCH 31 REPORT — passes 601–620

**Status: shipped and live-verified.** Code `d5dbf97`, log `31a941e`; main and polish-loop both at the report tip after this file lands (ls-remote confirmed at ship). Production `assets/polish-loop.css` sha256 `2bb45563…` byte-identical to the shipped file (Python requests, matched on the second poll ~35s after push; no re-trigger needed); home returns 200.

Implementation was CSS-only, in `assets/polish-loop.css`, plus 24 new checks in `polish-loop-harness.js`. No JS changes; no hero/tank/CD/WildClash contact. Copy and facts unchanged; content visible by default; transform/opacity-only channels untouched (this batch works in colour, shadow and tracking, as the program's recent batches have).

## The queue head: a closure, not a pass

**1. The medieval .btn press is declared rig-unprovable; the item closes.** diag31 ran the keyboard-activation diag, the item's last idea after diag29's control presses and diag30's 0/12 mouse record. The button is a real link (`A`, href `study.html`, tabIndex 0); focus() engages `:focus-visible` cleanly, but Space held 0/3 and Enter held 0/3 — `:active` never matched in any sample. Three dedicated diags, three mechanisms, zero engagements: no press pass was taken, and none will be on this evidence. One rig note: diag31's Enter series navigated the page (Enter fires an anchor's click on keydown), voiding that run's later sections; Q2–Q5 were re-run clean as diag31b. What the keyboard proved instead was a flat channel of its own — under `:focus-visible` the button read byte-identical to rest — taken as passes 619/620: the keyboard hand now gets the button's hover light (585) and label measure (586) on focus.

**2. The pip-sb name, discovered then treated (601/602).** The status bar is `.pip-statusbar`; census30 C15's `.pip-sb-row` selector never existed. With the structure known, diag31b and census31 D0 read the name whole: its shadow family is complete (7px/.5 bar hover, 11px/.7 bar press, via the device rules at 4405/5097) and its tracking held 1.5px in every state. 601 opens it to 1.85px at device hover, 602 to 2.2px at the device press — the shadow family's own step measure.

**3. The door, read whole via ITEMS (603–607).** diag31b, door press engagement-verified: h3's ink and fringe step through the door's states while its tracking read normal in all three — 603 (hover .3px) and 604 (press .65px). The body line's ink steps at hover and its stack gains a fourth layer at the press, but the bloom read byte-identical at hover and tracking read normal everywhere — 605 wakes the bloom at hover (4px/.32 → 6px/.45, fringe verbatim, the 4-layer press stack restated after it and re-proven in the same read), 606/607 take the tracking steps.

**4. The brutal cell figure (608).** The queue's judged-weakest item from batch 30, now proven: at the verified cell press the figure's colour and burn step while its tracking holds the -2px it has held since census30 C5. 608 opens it to -1.4px at the press; the clock restate writes the full clock (colour at 2900, shadow at 5592) plus letter-spacing, and the press burn was re-proven beside the new tracking.

## The bench (609–618, from census31)

- **609** readout name tracking at the row press (D4: the hover's 1.1px step held under the verified press; opens to 1.5px).
- **610/611** the reroll label's tracking pair (D5: .8px flat through rest/hover/press while ink, seat and ring all step). First implementation tied the header sheet's `.05em` at (0,4,1) and lost on load order (section-header:356 — pass 572's exact mechanism, caught in after31); rescoped through `.cta-row` at (0,5,1) and re-proven in after31b.
- **612** pip row name light at row hover (D7: tracking steps, shadow held none until the press), scoped `:hover:not(:active)` so 5110's press burn keeps the last word — re-proven in the same read.
- **613** pip row number tracking at the row press (D8: 1px in every state).
- **614/615** the XP card's copy and rule grounds at card hover (D3/D10: copy tracks to 1.95px and the line inks deeper, both in flat light — text-shadow none in every state). Built on the hover: the card press stayed unproven in census31 (pressRetry never engaged the card), and that goes to batch 32 as a dedicated diag.
- **616** scrap copy warmth at scrap hover (D15: the heading took this warmth in 598; the copy burned only at press), press burn restated after it and re-proven.
- **617/618** the STAT list well's glow pair at device hover/press (D16: every channel flat in both states, press verified — the device's deepest surface was its only silent one).

## Census kills and benches

Killed on evidence: brutal sec-title, news entry-no, source card badge, source card name (null — no such elements); teletext term span (colour, glow and tracking all step — the prompt's family, complete); the brutal cell's own channels (it inverts and sinks; its text channels are the b/span families'). Benched for batch 32 with cautions, not forced: the brutal counter-strip (every channel flat in D2, but its letter-spacing inherits into treated cell families — a diag must find its own text element or an inheritance-safe channel first) and the gloss CTA at band states (flat in D14; whether a button should answer its band is a judgment call for the next census).

## Evidence discipline

after31 ran 37/42 on the first read; all five failures were resolved by diagnosis, not by weakening a check: the 610/611 cascade tie (fixed by rescoping, above) and the 619/620 script-focus read (`focus()` after a mouse-heavy session read `:focus-visible` false, where diag31's fresh page had read it true — after31b's real-Tab walk, genuine keyboard modality, reached the button in 90 tabs, matched `:focus-visible` in-read, and proved both values). Final browser proof: after31 37/42 + after31b 7/7, every batch-31 value read settled on the edited tree with press engagement verified. One harness false start, self-caught: the cron clone's `clipv3/harness2.js` is a stale variant (187 checks, 20 fails against this tree); the worktree's own `clipv3/harness2.js` is the harness of record and reads 249/0.

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 977/0 |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 42/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

Reduced motion: three new clocks joined the kill list (door p, card p, pip-list); the rest ride standing entries. after31's RM section (emulated `prefers-reduced-motion`) proves the new clocks at 0s with the sb-name's device-hover tracking still applying instantly.

## Ledger (standing, unchanged)

Machines readout rows and medieval scraps still carry 0 focusable descendants — their focus families stay gated on owner markup (specs stand in the log). Pass 287 stays closed (`.ah-tagline` count 0, `TAGLINE_LINES` empty). Dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call. The medieval .btn press item is closed for good (see above) — it leaves the queue. The pre-existing unstaged `work95-captures/*.png` modifications were left untouched.

## Batch-32 queue (written into POLISH_LOG.md's continuation state)

Head: the brutal counter-strip diag (own-text discovery or an inheritance-safe channel; no blunt strip pass), the gloss CTA band-state judgment, and the XP card press diag (aim at the card's own ground, away from its links — or the card family stays hover-only and closes). Then the standing owner-gated items. Next pass: 621.
