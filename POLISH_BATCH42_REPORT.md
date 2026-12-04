# Polish Batch 42 — Passes 821–840

Batch 42 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag42 the wide census (the four queue heads plus a bench hunt, veil protocol throughout), diag42b the verified-state re-reads (band hover/press polled until the state verifies in-sample, long pumped settles), then the design, then AFTER proof on the edited tree in five runs — after42 the full slate, after42b the value-poll re-proofs, diag42c/diag42d the two mechanism hunts, after42c the repaired re-proofs, after42e the entry family on its true pane. Mechanism evidence came from file greps and computed reads; no cssRules walk was used.

## Queue items, as ordered in batch 41's continuation

1. **Brutal cell caption tracking census → pair 821/822.** Proven flat first: the captions held their resting 2px through the verified band hover and the verified band press (diag42b, cells 0 and 1) while their glow ladder stepped beside them (755's hover rung, 7420's press step, both re-proven as controls). The pair opens them to 2.3px / 2.6px on 755's guard shape, a step under the cell's own hover (454: 2.4px), which the guard control re-proved sovereign. The 807/808 saturation multiplies colour only; tracking is geometric and carries no compounding price — priced in the pass comment.
2. **Pip readout text tracking → NO PASS, already treated, road named.** The text's letterSpacing steps .3px / .55px at the band states because passes 743/744 set it on the `.pip-readout` container and the text inherits. The harness carries the negative check (no band letter-spacing rule on the text itself). Re-proven as a control in after42.
3. **Tank frame border colour → NO PASS, census closes it.** 750's recorded single step fires at band hover (rgb(43,58,88)) and holds through the band press — the frame's press register is its catch-light's, as designed in batch 37. The 806 control re-proved at brightness(1.1) under a long pumped settle. The harness counts exactly one band border-color rule on the frame.
4. **Source readout row name tracking → VERIFIED, no pass.** The road is passes 669/670 (.55px at band hover, .7px at band press). Diag41's ambiguous read was the starved frame clock (below); diag42b and after42's D section both read .55px at hover with the band's `:hover` asserted in-sample.

## Bench passes (823–840)

All from the diag42/42b census flats, each proven in production computed styles with guard controls in-sample:

- **823/824** — entry numerals' band glow pair (amber 5px/.3 hover, 8px/.48 press), under their own family (4473: 7px/.55; 4888: 11px/.8), device- and entry-guarded.
- **825/826** — entry heads' band glow pair (green 6px/.3, 9px/.45), under 6403/6647. The head's shadow inherits into the numeral inside it; 823/824 give the numeral its own shadow at the same states, so each keeps its rung.
- **827/828** — entry bodies' band colour pair, 751's readout ladder read across (#baf1c0 hover, #c9f5cd press).
- **829/830** — entry buttons' band filter pair (brightness 1.06 / 1.1), under 4169/4176. The CTA paragraph's own colour is invisible (it wraps only the button, which styles its own text), so the pair rides the button's filter, its own family's channel.
- **831** — kicker band-hover tracking single (4.08 → 4.35px), guarded off `:active` so 522's 4.7px keeps the press outright. The kicker's contrast floor remains the owner's open question; this pass does not touch it.
- **832/833** — stat sources' band tracking pair (2.05px / 2.2px), under the stat's own press (6855: 2.35px). See the repair below.
- **834/835** — cell figures' band tracking pair (−2 → −1.8px / −1.6px), opening toward 608's cell-press measure (−1.4px) without reaching it.
- **836/837** — XP badges' band glow pair (their green, 5px/.25 / 8px/.4); the badge clock restated in full with text-shadow added.
- **838/839** — readout head's band tracking pair (1.2px / 1.4px), a breath over the name's 810/811 ladder as the senior line; its clock restated in full with letter-spacing added.
- **840** — entry numerals' band-press tracking single (1.3px), under their own entry-press step (6525: 1.7px); no hover rung taken.

## One real defect, found by the proof and repaired before shipping

Pass 832 as first written carried no stat guard on its hover rule and tied the stat's own press (6855: 2.35px) at specificity (0,6,1), winning on position: after42b's trajectory read 1.89px → 2.05px with the stat's `:active` asserted in-sample throughout — the new band rule stood the sovereign down during a stat press. Repair: 832's rule now carries the stat's `:not(:active)` guard, as 833's press rung already did. After42c re-proves both roads (band hover 2.05px; the stat's own press 2.35px). The lesson generalises batch 41's 809 repair: a new or restated rule must be checked against every sovereign it can tie, hover rules included, not only press restates. Harness check and pass comment updated to the shipped mechanism.

## Two rig findings, now standing method

- **The starved frame clock can hold a rest value for seconds.** Diag42c's trajectory for 821: 2px, 2.00001px, 2.3px, hold — the transition sat at its rest value through the early samples, crept, then completed. A settle criterion of "two equal reads" can therefore certify the pre-transition value. Proof standard from this batch: value-polling at a 200ms cadence until the expected value arrives, or a ~6s timeout names it dead. After42's first-run failures on 821, the 669 control, and the 750 control were this artifact and nothing else; each was re-proven under value-polling (after42b D/E sections, diag42c, after42c).
- **The Pip-Boy entries live in the DATA pane, and its tabs don't answer CDP mouse clicks here.** After42d's dump: the ITEMS pane open at 409px while the entry rect stayed 0 — the entries are `#pip-pane-data` articles. Separately (diag42d), a full CDP click on the ITEMS tab left `aria-selected` unmoved with elementFromPoint on the button, while the tab's own `click()` switched instantly. Pane setup therefore runs by `click()`, and the open state is witnessed by rects (entry height > 0, sibling panes at 0) before any entry proof. After42e ran the whole entry family on the witnessed-visible DATA pane: 12/12 band proofs, the entry's own hover asserted in-sample, and 4473/4462/6403/4169 all sovereign. (One stale assertion string from the ITEMS draft of that script still reads "items>0" and fails against its own dump, which shows the DATA pane open and the ITEMS pane correctly shut; the dump is the evidence and is quoted in the log.)

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 1221/0 (1196 + 25 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after42 (browser, full slate) | 78/87 — failures all diagnosed: settle races (821, 669/750 controls), the 832 tie (real defect, repaired), the pane mixup (guards) |
| after42b (value-poll re-proofs) | D/E census controls green; A/C/B failures diagnosed to mechanism (frame clock; 832 tie; wrong pane) |
| diag42c / diag42d (mechanism hunts) | 821's transition trajectory captured; tab-click mechanism named |
| after42c (post-repair) | brutal + gloss sections green incl. 6855 sovereignty; entry band proofs green |
| after42e (entry family, witnessed DATA pane) | 18/19 — the one failure is the stale ITEMS assertion string against its own dump (above); all proofs and guards green |

Reduced motion: no new kill-list entries were needed — every clock this batch touches or restates (cell span, cell b, entry no/head/p/btn, kicker, src via `.stats .stat span`, badge, readout head) already dies by its standing entry, each verified present and asserted by the batch's harness checks. After42's RM section proves seven touched clocks at 0s under emulation, with 821 applying instantly at the band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed while the sheen fix stands; the gloss `.stats` container no-pass (batch 34) stands.

Batch-43 queue is written into POLISH_LOG.md's continuation state (head: the DATA-pane session rows census — the pane method is now known; then the XP card .line shadow census, the teletext .term container judgment, the gloss stat figure tracking census), along with the two new standing proof methods. Next pass: 841.

## Ship record

- Code + harness: `128357b`; log: `46e4b29`; report: `67c8cd4` (branch polish-loop). Merge to main: `91c0275`, made in a clean detached worktree; the main checkout (hero lane's clip-v3 branch, its uncommitted files, and the unstaged `work/wildclash.html` modification) and this worktree's pre-existing `work95-captures/*.png` modifications were never touched. `git ls-remote` confirms origin main `91c0275`, origin polish-loop `67c8cd4` (before this addendum). All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `0a004598…` on the second poll (~30s after push), byte-identical to the shipped file; the first poll still served batch 41's `da8f451b…`. Home 200. No re-trigger needed. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
