# Polish Batch 41 — Passes 801–820

Batch 41 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation.

**This was a recovery batch.** The first batch-41 agent ended without a final answer and left the batch uncommitted in the worktree: `assets/polish-loop.css` +282 lines, `polish-loop-harness.js` +40 lines, nothing logged, reported, committed, merged, or live-verified. The recovery audited the diff first: all 20 passes (801–820) were present in queue order (sb-count pair at the head), and the 23 new harness checks matched the shipped rules one for one, including the tray-filter negative check and the reduced-motion entries. The work was sound and was kept. What the recovery added: the full after-proof (which caught one real defect, repaired below), the log section, this report, the commits, the merge, and the live verification. No pass was committed unproven.

Method: the first agent's diags stand as the design evidence (diag41 the queue heads + census, diag41b the verified re-reads, diag41c the status-bar read, diag41d the fallout census 2; every pass comment in the sheet cites its diag), then AFTER proof on the edited tree in three runs — after41 the full slate, after41b the targeted re-proofs with in-sample state assertions, after41d the fallout section under the veil protocol — all in production computed styles with pumped settling and guard controls asserted in-sample. Mechanism evidence came from file greps and computed reads; no cssRules walk was used.

## The veil (new standing hazard for every later batch)

kit.js opens a WELCOME popup on the home page once per session, 1100ms after it runs. The popup's `.pop-veil` is a fixed, full-viewport overlay (pass3.css:310, z-index 200) that intercepts every hit test while it stands. It poisoned the fallout hover reads in after41, after41b, and after41c: ground points hit the veil, the band never hovered during the read window, and the whole fallout band family read at rest — while the presses appeared to pass, because a press landing on the veil dismisses the popup (veil click = closePop), so pressAt's retries reached the band underneath. Diag41e caught it directly: `elementFromPoint` returning `DIV.pop-veil` over band ground, band `:hover` false at every sample over 6 seconds. Protocol, now written into the log: after each navigation, poll for `.pop-veil` and dismiss it by the site's own Escape path, asserting its absence before any read. After41d ran the fallout section under the protocol: 16/16, from device-free ground, with the device's `:not(:hover)` asserted in-sample at hover and at press.

## One real defect, found by the proof and repaired before shipping

Pass 809 as first written restated the terminal links' standing press rule verbatim after the new hover rung. The rung carries a `:not(:hover)` point the press rule lacks, so the rung stands at (0,5,3) over the restate's (0,4,3) — and position cannot cure a specificity deficit. After41's band-press read held the hover value (6px at .3) where the press's 8px at .5 belonged: a regression of the standing press, caught by the browser proof, not by the static harness (whose position check passed on the losing rule). Repair: the restated press rule now carries the rung's own guard, tying the two at (0,5,3) so position gives the press the held state; a press on the link itself still lands on the standing unguarded rule at line 7533. After41b proves both roads (band press 8px/.5; own-press control, link `:hover` asserted in-sample, 8px/.5 by the standing rule). The harness check was updated to assert the guarded restate and its position, and the pass comment in the sheet records the repair.

## Rig misses named (not evidence against the work)

- after41's 814 guard read: the button's own `:hover` was never asserted; after41b asserts it in-sample immediately before the read and the guard holds (seat at its rest .18/4px/14px under the button's own hover).
- The tray-dot control: after41's XP ground point sat on the tray, whose `:not(:hover)` guard correctly stood pass 761 down; after41b's tray-avoiding ground proves the dot at brightness(1.3) with the tray's own filter at none.
- 807's first-run timing miss: after41b's longer pumped poll, with cell-1 `:not(:hover)` asserted in-sample, proves 807/808.
- After41b's first fallout attempt: its ground sat on the device, so device states (7px at .5) read where band states were sought — the guarded family standing down exactly as designed; superseded by after41d.

## Passes

- **801/802 — pip sb-count band shadow pair** (queue head; its last flat channel). Shadow none through both band states (diag40 §2, diag41) while tracking stepped (783/784) and the device family burned above (489: 6px/.45; 449: 7px/.5, re-proven diag41b). Now 5px at .3 on band hover, 6px at .4 at the band press, in the count's green, guarded through the device. Clock: the count's standing union.
- **803/804 — source readout row name glow pair** (queue item 2, the ordered census). Names flat in shadow at rest, band hover, and verified band press; now the band's orange at the low rung, 5px at .3 / 8px at .48, worked and pressed rows held out, under the row hover's 9px at .75 (pass 12) and mirroring the values' ladder (781/782).
- **805/806 — tank frame filter pair** (queue item 3). Filter none through all band states (diag41) while the catch-light stepped (704/705 controls). Brightness 1.05 on band hover, 1.1 at the band press, guarded through the wrap. Compounding priced in the open: the rivets' own ladder (719/720: 1.1/1.24) multiplies to 1.155/1.364, order and spacing kept. Clock restate adds filter .4s to 750's union.
- **807/808 — brutal cell filter pair** (queue item 4). Filter flat on the verified re-read (diag41b) while 728/729 own the shadow road. Brightness clips on the white ground, so the lift runs on saturation: 1.15 on band hover, 1.3 at the band press, per-cell guards holding out the worked cell; the captions' glow (755) saturates with its cell, priced in the comment. Clock restate adds filter .18s to the union at 3998.
- **Queue item 5 — XP tray filter: no pass, killed with mechanism.** The dots' and tray clock's own filter families ride inside the tray (761/762, 758/759, 218); a tray-level step compounds over them — the double-step price the queue named as the kill condition. The harness carries the negative check. The task label, a leaf, took the pair instead (819/820).
- **809 — terminal link hover rung** (6px at .3 in the row's cyan, worked row held out) under the standing press — see the defect/repair above. Clock restate adds text-shadow .15s to the link's union at 154.
- **810/811 — pip readout name band tracking pair** (1.15px / 1.3px, device-guarded; the band press reaches the device hover's measure, under the readout press's 1.6px).
- **812/813 — STAT row name band tracking pair** (.8px / 1px, device-guarded, under the row hover's 1.1px).
- **814 — medieval button band-hover lift (single).** Seat lifts to 0 6px 18px at .24 on band hover, its own hover (585/586) held out by the guard. No band-press rung and no `:active` rule added: the button's own press stays closed as rig-unprovable (batch 31); the harness counts the standing `.btn:active` rules at exactly two.
- **815/816 — pip status bar under-glow pair** (inset green .12 / .2, device-guarded). A bordered strip of the device's own furniture; no ground invented. Its clock is stated here (box-shadow .2s) and joins the reduced-motion kill list with this batch.
- **817/818 — XP card index glow pair** (5px at .25 / 8px at .4 in its own green, card-guarded; its tracking already stepped by the band road, read as the control).
- **819/820 — XP task label filter pair** (brightness 1.08 / 1.16, its own states held out; a quieter sibling to the start pill's band step, 296).

## Evidence

| Suite | Result |
|---|---|
| polish-loop harness | 1196/0 (1173 + 23 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after41 (browser, full slate) | 52/63 — failures all diagnosed: fallout hover set + controls (veil), 807 (timing), 809 press (real defect, repaired), 814 guard + tray control (rig aim) |
| after41b (targeted re-proofs) | 807/808, 809 post-repair (band + own-press roads), 814 guard, tray control — all green |
| after41d (fallout, veil protocol) | 16/16 |

Reduced motion: one new kill-list entry (the status bar, 815's stated clock), added in the sheet and asserted by harness; every other touched clock was already listed by its standing entry (count, source name, frame, cell, term link, readout name, row name, card idx, task), each verified present and asserted by the batch's harness checks. After41's RM section proves ten touched clocks at 0s under emulation, with 801 and 815 applying instantly at the band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed while the sheen fix stands.

Batch-42 queue is written into POLISH_LOG.md's continuation state (head: brutal cell caption tracking census; then pip readout text tracking census, tank frame border-color census, source readout row name tracking verification), along with the veil protocol as standing proof method. Next pass: 821.

## Ship record

- Code + harness: `1f604c3`; log: `b2275be`; report: `41c8eaa` (branch polish-loop). Merge to main: `1fdb58c`, made in a clean detached worktree; the main checkout (hero lane's clip-v3 branch, its uncommitted files, and the unstaged `work/wildclash.html` modification) and this worktree's pre-existing `work95-captures/*.png` modifications were never touched. `git ls-remote` confirms origin main `1fdb58c`, origin polish-loop `41c8eaa`. All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `da8f451b…` on the second poll (~30s after push), byte-identical to the shipped file; the first poll still served batch 40's `cf908a7d…`. Home 200. No re-trigger needed. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
