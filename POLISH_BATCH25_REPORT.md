# Polish Batch 25 Report — passes 481–500

Standing polish program, batch 25. Base: `ae98706` (origin/main at batch start — batch 24's tip; polish-loop fast-forwarded). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, colour/text-shadow/letter-spacing/box-shadow/background states only.

Method: five-part BEFORE census (rig `~/workspace/.plprobe25`, census25 / 25b / 25c / 25d / 25e), then AFTER proof on the edited tree (after25 30/34 with three reads superseded by diag25 + after25c 4/4, after25b 12/13 with the one FAIL a check-expression miss), all in production computed styles.

**Evidence discipline (two discards, one redesign, one supersession).** census25's session section pressed a point elementFromPoint proved was the BODY (the session box lives in the hidden DATA pane and read a zero rect) — discarded; census25b's aim failed the same way. census25c activated the DATA pane first and produced the first valid session reads, but its title-at-press read was itself contaminated (the press point ended over the title as the smooth scroll settled, reading pass 443's own hover). census25e pressed a session ROW with the title's `:hover` proven false and the box's `:active` proven true: the title still read 368's wake values — the press lands focus inside the pane and 368 fires. Pass 493 was then redesigned mid-batch on a failed AFTER read: as first written (`.pip-session:active .pip-session-title`) it could never match, because the title is the box's SIBLING in the markup; diag25 proved the pane-scoped replacement by `matches()` during a live row press (pane form true, box form false). after25's three sequenced press regressions (447/448/424) read hover-only values and are superseded by diag25 + after25c's immediate-press reads (447: 14px/.95; 448: 1.6px; 424: 1.5px + 6px/.45). after25b's REG 337 "FAIL" was the check's string test; its recorded transform (matrix ty = −3) proves the lift landed.

## Queue verdicts

**1. The deck's `.cdf-state` word — DONE (481/482).** Flat in every state (accent ink, no shadow at rest, deck hover and deck press, census A). It now glows on deck hover (7px/.5 in its own azure) and burns at the press (11px/.8), on a fresh shadow clock. The deck's press family completed beside it: the time line (**483**, .8 → .95), the artist line (**484**, .88 → full ink), the progress fill (**485**, 8px/.65 → 12px/.85; width deliberately left out of the clock).

**2. Readout head spans at device hover — DONE (486/487), plus two.** Under `.pip-device:hover` with the readout proven unhovered (aim held on a tab), the number and name read rest and the readout text read its dim ink. The number takes its sibling-hover burn (**486**, 7px/.6) and the name a tracking step (**487**, 1px → 1.3px), both behind a `:not(:hover)` guard so the head's own hover burn (434's inheritance) keeps the last word on the readout itself — guard reads proven. The text brightens to the lit ink (**488**), and the status count, which read no shadow under device hover, glows a step under its press (**489**, 6px/.45 behind a `:not(:active)` guard; 449's 7px/.5 re-proven above it).

**3. Stat figure at focus-visible — a diagnosis, not a gap-fill (490/491/492).** Passes 111/118/221's keyboard family has been silently dead since the section-header lane restyled the pills into XMB rows: that sheet loads after polish-loop.css and its `.stats`-carrying rules tie each polish rule's specificity exactly, so the later sheet wins. Census V's settled `:focus-visible` reads equal rest on the figure, the label and the pill's box-shadow, while a mid-flight read caught the figure's transition losing to the row sheet. All three are restored on `.stats` selectors that outrank the row sheet: the figure (**490**, 221's own 8px/.45), the label (**491**, at the hover's 2.2px — 118's 1.6px predates the row sheet's 1.75px rest and would now contract), the pill (**492**, 111's composite verbatim). `:not(:active)` guards keep 470/471's press values the last word during a keyboard activation; 275/458/470/471 mouse states and 337's lift all re-proven.

**4. Bench.** Session title at the box's press (**493**, redesigned — it deepens past 368's wake to 10px/.65, ID-scoped to the pane), stamp grain `::after` at press (**494**, .13 → .22, past the tab's .19, matching 474's bleed ruling), scrap body at press (**495**, → #040c13), machines note at band press (**496**, → full white), counter figure hover + press (**497/498** — the figure recoloured on hover but had never lit in any state), screed headline tracking on hover (**499**, 1.3px under the press's 1.6px), row name tracking on hover (**500**, 1.3px under the press's 1.5px).

**5. Ledger checks (standing).** Machines readout rows: 0 focusable descendants; medieval scraps: 0 focusables (DOM counts, census25) — both focus families stay gated on owner markup. Pass 287 stays closed: `.ah-tagline` count 0, `TAGLINE_LINES` still empty by Darek's order. Doors h3 0 / h2 3 — dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call.

**Census kills** (already treated / not polish's): deck title at press (flat by design, batch 23), deck play button (brightness 1.1 → 1.18 hover/press), deck close button (469 re-proven), scrap heading on hover (own colour step; 473 holds the press), machines name on hover (standing 9px/.75; 472 holds the press), stat src at focus-visible (full azure, settled), XP OPEN line at focus-visible (438's ink, for hand and keyboard alike).

## Passes 481–500 (all PROVEN in computed styles, BEFORE → AFTER)

- **481** — deck state word on deck hover: text-shadow none → 0 0 7px rgba(11,118,196,.5); fresh clock stated.
- **482** — state word at deck press: → 0 0 11px rgba(11,118,196,.8).
- **483** — deck time line at press: colour rgba(238,241,246,.8) → .95.
- **484** — deck artist line at press: .88 → full rgb(238,241,246).
- **485** — deck progress fill at press: halo 8px/.65 → 0 0 12px rgba(11,118,196,.85).
- **486** — readout number on device hover (readout unhovered): none → 0 0 7px rgba(255,176,0,.6); guard re-proven (readout hover reads the inherited 8px/.55).
- **487** — readout name on device hover: letter-spacing 1px → 1.3px; guard re-proven (1px on readout hover).
- **488** — readout text on device hover: colour #a9e8ae → #c9f5cd.
- **489** — status count on device hover: none → 0 0 6px rgba(125,255,138,.45); 449's press re-proven above it.
- **490** — stat figure at :focus-visible, settled: flat XMB shadow → 0 0 8px rgba(11,118,196,.45) (pass 221 restored).
- **491** — stat label at :focus-visible, settled: 1.75px → 2.2px (pass 118 restored at the hover's step).
- **492** — stat pill at :focus-visible, settled: box-shadow none → pass 111's full composite (inset gloss, white ring, 18px palette glow); 337's lift re-proven.
- **493** — session title at the pane's press (redesigned): 368's wake 6px/.45 → 0 0 10px rgba(125,255,138,.65), title `:hover` proven false, pane `:active` proven true.
- **494** — stamp grain at press: ::after hatch alpha .13 → .22; 126's hover grain and 474's press bleed re-proven.
- **495** — scrap body at press: colour #081a26 → #040c13.
- **496** — machines note at band press: #e8e8e8 → #fff; 456's hover re-proven beneath it.
- **497** — counter figure on cell hover: text-shadow none → 0 0 6px rgba(255,59,48,.35); fresh clock stated.
- **498** — counter figure at press: → 0 0 10px rgba(255,59,48,.55); 475/476's label press re-proven.
- **499** — screed headline on screed hover: letter-spacing 1px → 1.3px, its red (335) re-proven beside it; 478's press (1.6px) re-proven above it.
- **500** — row name on row hover: letter-spacing 1.1px → 1.3px; 424's press (1.5px) re-proven in after25c.

Reduced motion: the batch's two new clocks (`.cdf-state`, `.era-brutal .cell b`) joined the RM transition kill list; the rest ride standing entries. Live RM-emulated reads prove both new clocks at 0s while the state word's hover glow and the cell figure's hover glow still apply instantly (after25b).

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 846/0 (825 + 21 new checks incl. RM entry) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `f44ecb0` (passes 481–500 + harness checks), log: `e7b69f9` (batch-25 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `e7b69f9` before this report's commit.
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `1e94eb55…` byte-identical to the shipped file (matched on the second poll, ~30s after push; no re-trigger needed); home returns 200. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.

## Continuation

Next pass: **501**. Batch-26 queue: (1) machines/scrap focus families — still owner-gated, ledgered specs stand; (2) pass 287 — tagline-gated (reopens only if Darek repopulates TAGLINE_LINES); (3) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (4) study.html retag — the study lane's; (5) the era-doors `.no` bar and door-card headings stay closed territory while the sheen fix stands; (6) the Pip-Boy tab press layering (pass 366 vs pipboy.css) — the device owner's call; (7) unprobed bench: the deck's art at deck press (flat at the hover's brightness 1.09, census25b — the deck's last flat press channel), the pane title at its own hover (461 took its press; its hover read flat in census B), the readout head block at device hover (its spans are 486–488; the head's own shadow read rest in census B), the session rows' ink at the box's press read as a family (441/442 hold the rows' own states). Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
