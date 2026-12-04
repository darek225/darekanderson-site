# Polish Batch 53 — Passes 1041–1060

Batch 53 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag53 the wide census (bench sweep across nine bands, navClear throughout, ground scans rejecting interactive points, rect-stability waits, held-press series), diag53b the fallout/gloss re-read plus CDP matched-styles probes for the candidate clocks, diag53c the DATA-pane fill census (pane opened by click(), aria-selected and rects witnessed), diag53d the last fill (news screed button, tank-hint CDP clock, gloss stat compounding control via the hero-sub centre point), diag53e the statusbar sel family, diag53f the XP filter tabs. Every candidate was priced against the full kill ledger (all past census kills in POLISH_LOG.md plus the harness's standing negative checks) before drafting — batch 52's lesson applied at intake, not at the harness gate. Then the design, then AFTER proof: after53's first run exposed two real defects in the draft (below), both diagnosed to mechanism and repaired before shipping; the second run on the final tree passed every section except a news/doors ground-scan flake, closed by after53b's focused 12/12 re-proof of those two bands on a fresh navigation. Mechanism evidence from file greps, computed reads and CDP matched styles; no cssRules walk was used. All rig scripts and outputs are kept in `~/workspace/polish-b53/`.

## Draft defects, diagnosed and repaired before shipping

1. **The tank-hint ground pair was dead writing.** As first drafted, 1057/1058 put a text-shadow ground on `.tank-hint`. Probe53: at the aero ground point the wrap stood unhovered, the band hovered, the hint's restated clock computed alive with text-shadow .3s and its breath stepped — yet the computed text-shadow held a transparent double stack. Probe53c: CDP named the new rule as the only matched text-shadow rule in-state, so the stack came from an animation, not a rule: `pl-hintshimmer` animates the hint's text-shadow, `polish-loop.js` adds `.pl-ripple` one second after load, and the animation's fill-both end state (`0 0 0 transparent`) owns the channel permanently after the shimmer. The pair was removed, the slot re-filled with the doors body lines' ground pair, and the hint ground joins the kill ledger with this mechanism. New standing method, written into the log: an animation with fill-both owns its channel permanently after it runs — grep an element's keyframe animations before pricing a channel.

2. **The filter-tab pair would have dimmed the chosen tab.** As first drafted, 1059/1060 covered all tabs. Diag53f's raw read (the flat/step summary hid the value) showed the chosen tab's rest filter is brightness(1.1) in every state; probe53b's CDP probe named the standing register (`.tab.pl-chosen{filter:brightness(1.1)}`). The pair now scopes to the unchosen tabs (`:not(.pl-chosen)` on both rungs — the unchosen shadow family's own split at 10781), and after53 proves the chosen tab holding 1.1 in every state as a control. New standing method, written into the log: a flat channel is not priced until its rest *value* is read, not just its flatness.

## Queue disposition

Queue item 1 (pip readout text filter pair) is taken at 1041/1042, priced in diag52c and re-proven in diag53b. Queue item 2 (pip-tab own-state filter) was treated as census/judgment only, per the queue: the tab is the device owner's element and its layering is the pass-366 call, ledgered — no pair written, none priced as a band pair. Items 3–13 carry forward unchanged; two closed items were re-proven (fallout door filter, tank-frame border — neither re-entered), and one new closed item is added (tank-hint text-shadow ground, item 13 of the batch-54 queue).

## Passes

All filter pairs on the leaf doctrine (brightness 1.06/1.1, clocks restated in full with the channel added, guards counted on both rungs before writing), except where noted:

- **1041/1042** — the pip readout text: flat in diag52c/diag53b while its colour (rgb 169→186→201) and tracking (.3/.55px) stepped on 8638/8645's shapes (device held out, one guard each); clock restated on 4761's union with filter .15s.
- **1043/1044** — the pip session rows: flat in diag53b while their green glow (.3/.48) and colour stepped; on the colour family's shapes (press adds the row's `:not(:active)`); clock restated on 4838's union with filter .15s.
- **1045/1046** — the pip entry lines: flat in diag53c on the DATA pane (click(), aria witnessed) while their colour stepped; on the colour family's shapes at 9610/9617, target `p:not(.pip-entry-cta)`; clock restated on 4875's union with filter .15s.
- **1047/1048** — the pip-detail door lines: flat in diag53c while their tracking opened (.15/.3px) on 7899/7905's shapes (door held out of hover, so nothing stacks with the door's own-state brightness(1.15) — the door's own filter item stays closed); clock per the 987 lesson, CDP/computed naming 4617's `.pip-detail` union as winner over 6955's, restated with filter .15s.
- **1049/1050** — the teletext term labels (`li b`): flat in diag53 while their cyan glow (.35/.55) and tracking (.6/.7px) stepped; on the tracking family's shapes; clock restated on 7348's union with filter .15s.
- **1051/1052** — the teletext term links (`li a`): flat in diag53 while their cyan glow (.3/.5) and tracking (.3/.5px) stepped; on the tracking family's shapes; clock per the 987 lesson, diag53b's CDP probe naming 9386's union as winner over 7532's, restated with filter .15s.
- **1053/1054** — the news screed body lines (`p:nth-of-type(2)`): flat in diag53 while their letterpress ground (.5/.75) and tracking (.3/.55px) stepped; on the tracking family's plain shapes; clock restated on 9234's union with filter .18s.
- **1055/1056** — the era-doors body lines (`p:last-of-type`): flat in diag53 while their tracking opened (.3/.5px) on 7743/7747's plain shapes; clock restated on 7742's union with filter .18s. Not the door cards' headings and not the `.no` bar — both stay closed territory while the sheen fix stands.
- **1057/1058** — the era-doors body lines' text-shadow ground pair (substituted slot, see defect 1): text-shadow none through both band states in diag53; dark ink on the silver door takes the news note's ground measure (940/941), 0 1px 0 rgba(255,255,255,.5) hover / .7 press on the family's plain shapes; clock restated again in full (1055's union plus text-shadow .18s) so the final computed union carries both new channels.
- **1059/1060** — the XP filter tabs, unchosen only (see defect 2): flat at band states in diag53f while their shadow families and tracking (.3/.45px) stepped; on guarded shapes mirroring 10763/10792's guard count. No clock restate: 10286's winning clock already carries filter .15s, computed-verified in after53.

## Census kills

Killed with mechanism: the tank-hint text-shadow ground (defect 1 — pl-hintshimmer's fill-both end state owns the channel); the gloss stat children filter (b/span/.src — diag53d proved the compounding in-sample: children flat while the stat's own breath stepped 1.05/1.08 as control; the batch-49 entry-no mechanism); the sb-sel children filter (sel-name/sel-no — diag53e proved it in-sample: flat while their parent `.pip-sb-sel`'s own pair stepped as control); the medieval scrap children filter (scrap p, scrap h3 — batch 49's entry-no kill governs: both sit under 953's scrap breath; re-priced against the full ledger and not taken); the brutal cell children filter (cell b, cell span — batch 49's span kill governs: both sit under the cell's saturate pair); the readout blink filter (batch 49's kill stands — its blink is its life; after53 re-proves it as a control, filter flat while its glow steps); the pip-entry container filter (compounding over the head/number/cta pairs; its inset shadow family already answers); the teletext li filter (its background family already answers; a filter there would compound over the new label/link pairs); the xp-btns i box-shadow (transparent at every state read — no ground owned, its inset stack is fixed furniture, the tank-glass judgment); the news screed `.btn` (no pair owed — every channel steps in diag53d; the button is complete); the xp `.xp-btns` container (flat in every channel in diag53c — no state family owns any channel, the teletext-strip judgment); the pip-tab own-state filter (device owner's item, census/judgment only per the queue). Batch-54 queue is written into POLISH_LOG.md's continuation state. Next pass: 1061.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 1587/0 (1551 + 36 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after53 run 1 (pre-repair draft) | 69 pass, 3 fail (the two defects above, as 3 checks) |
| after53 run 2 (final tree) | all sections pass except news/doors ground-scan flake |
| after53b (news + doors re-proof, fresh navigation) | 12/12 |

Reduced motion: no new kill-list entries — every touched or restated clock already dies by its standing entry (readout-text, session-row, entry p, door p, term li b, term li a, screed p, doors door p, xp .tab), each asserted by the batch's harness check. After53's RM section proves six of the touched clocks at none under emulation with 1041 applying instantly at band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed for the sheen/glow family while the sheen fix stands; the tank-frame border press rung and the fallout door filter both stay closed, each reopenable only on mechanism-overturning evidence; the tank-hint text-shadow ground joins the closed list (reopenable only if pl-hintshimmer stops filling its end state into the channel).

## Ship record

- Code + harness: `7f07149`; log + report: `6fc4be1` (branch polish-loop). Merge to main via a clean detached worktree under `~/workspace/polish-b53/merge-wt` (merge commit `57f5a44`); the main checkout's uncommitted files and the unstaged `work/wildclash.html` modification, and this worktree's pre-existing `work95-captures/*.png` modifications, were never touched. All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `104ea2cd…`, byte-identical to the shipped file; home 200. The deploy stalled: the first poll ran 20 cycles over ~16 minutes still serving batch 52's bytes (`854e8f57…`), including after one empty darek225 re-trigger commit (`7e816c9`); a second re-trigger (`f201511`) was pushed and the second poll matched on its cycle 2. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
