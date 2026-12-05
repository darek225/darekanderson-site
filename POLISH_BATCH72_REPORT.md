# Polish Batch 72 — Passes 1421–1440

Batch 72 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag72, a fresh full census on diag71's selectors (166 lines; the band census and every queue-relevant read completed — a late batch-64 extras section errored on a navigation during the badge family read, after the census proper, the same failure shape as batch 71), then probe72b (transform/filter reads on the readout, counter cell, term paragraph, scraps, idx, gloss stat), probe72c (the stat's own-state reads and the term paragraph's pricing read), probe72d (a transform/background-size sweep on the boxes the standard census never separated, run on after71's scanGround method after probe72c's bare groundPoint returned NONE for every band past its stat block — the method swap is recorded in the log, not silently absorbed), and after72. Every candidate was priced against the full kill ledger before drafting, pass comments included. Two after72 failures were diagnosed before any change and both were the rig's fault, recorded in the log: the session block read flat inside its hidden DATA pane (a non-rendered subtree returns initial computed values for a matching rule — proven on the visible instance, pane opened by click() and witnessed by rect height and the hidden flag), and the stat's "rest" read came back as the lift matrix because the (2,2) park point sits inside the gloss band (the rest read now parks at the viewport's bottom edge with the gloss asserted unhovered in-sample). All rig scripts and outputs are kept in `~/workspace/polish-b72/`.

## Queue disposition

Queue item 1 (pip-tab own-state filter) stayed census/judgment only: after72's control holds the tab's filter at none through rest, hover and press on the device-unhovered read; batch 54's census stands, re-asserted batches 68–72; the pass-366 layering stays the device owner's call — no pair written, none priced.

Queue item 2 (the fallout device frame and tabs rule) stayed census/judgment only: after72's true-rest census records the device at 3px solid rgb(58,95,58) and the tabs' bottom rule at 2px solid rgb(58,95,58), constant — not priced and not closed without an owner ruling.

Queue item 3 (the gloss stat's transform) is taken at 1421/1422. The owed reads landed: probe72b held the transform at none through the hero band states, and probe72c read the own states in-sample — the own hover lifts -3px (web2.css:393), the own press settles +1px (line 1328) — both guarded out on the band rungs, which take the quiet 1px on the filter pair's shape (11354). No clock restate (the union already carries transform).

Queue item 4 (the teletext term paragraph's filter) CLOSES as a kill: probe72c's pricing read puts the paragraph's ink at rgb(255,255,255) with its prompt child at rgb(11,118,196) on the term's black ground, the prompt being the dominant ink — and the prompt already owns the filter pair (passes 971/972), so a parent filter would compound over a stepping child filter (the entry mechanism, batch 71); the white remainder clips at 1.0 (the xp-tab mechanism, batch 71).

Queue item 5 (the screed big line's transform) CLOSES as a kill on the leaf-geometry discipline: the big line is a leaf text line (its box-shadow closed batch 71 the same way), so its geometry belongs to the box that owns it — the screed, taken at 1423/1424. Its own band transform read is an unexplained identity matrix against none at rest, with no transform rule in any sheet: channel ownership unproven, and no pass stands on an unproven mechanism.

Queue item 6 (the xp idx's transform) CLOSES as a kill on the same discipline: a leaf text line inside the card; its geometry belongs to the card, taken at 1427/1428.

Nine more census takes land, each priced on probe72d's flat read: the screed's lift pair, the terminal's lift pair, the card's lift pair, the counter strip's lift pair, the session block's lift pair (proven on the visible DATA-pane instance), the record list's lift pair, the selection cell's lift pair, the taskbar's lift pair, and the door cards' lift pair (their own press owns translate(2px,2px) at line 816, guarded out; a geometry pair, not the sheen/glow family — the doors closure stands untouched) — ten pairs in all with queue item 3's.

## Passes

- **1421/1422** — the gloss stat's lift pair: translateY(-1px) / translateY(1px) (transform). No restate (its union carries transform).
- **1423/1424** — the screed's lift pair: translateY(-1px) / translateY(1px) (transform). No restate (13678's union carries transform).
- **1425/1426** — the terminal's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 13906's shape.
- **1427/1428** — the card's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 11131's shape.
- **1429/1430** — the counter strip's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 17269's shape.
- **1431/1432** — the session block's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 13525's shape.
- **1433/1434** — the record list's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 16412's shape.
- **1435/1436** — the selection cell's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 15611's shape.
- **1437/1438** — the taskbar's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 11753's shape.
- **1439/1440** — the door cards' lift pair: translateY(-1px) / translateY(1px) (transform). No restate (13655's union carries transform).

## Census kills and closures

Judgment kills: the term paragraph's filter (compounding over the prompt's own filter pair at 971/972; the white remainder clips at 1.0), the screed big line's transform and the xp idx's transform (leaf-geometry discipline — a leaf text line's geometry belongs to its owning box, taken at 1423/1424 and 1427/1428; the big line's band read is an unexplained identity matrix, ownership unproven), the card body's transform and the tray's transform (double-move under their parents' lifts), the groundless containers' transforms (doorsBox, the medieval scraps box, the xp grid — the batch-61 groundless family), the sec-heads' transform (the batch-69 transparent flex bars). Census-only records: the pip-tab filter, the device frame and tabs rule at true rest, the w95-ico inset shadow and white ground, the stamp's transform (its rotation steps between the band states in probe72d — the channel is owned by the stamp's own tilt family, not flat, not priced). Three standing methods are recorded in the log: hidden-pane families are proven on visible instances before any code change is considered (a non-rendered subtree returns initial computed values for a matching rule); a rest read asserts its park point sits outside every band that owns the target; a leaf text line's geometry belongs to the box that owns it.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 2412/0 (2371 + 41 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| visual-fix | 27/0 |
| after72 (final tree) | 56/0 (one interim run at 53/3: the session lift read flat inside the hidden DATA pane and the stat rest read fired early from the (2,2) park inside the gloss band — both diagnosed as rig faults with mechanism evidence, dbg72/dbg72b, and the proof fixed; no code changed between runs) |

Reduced motion: no new RM entry was needed — all ten touched targets already sat on the kill list. after72's RM section asserts all ten read clocks (stat, screed, term, card, strip, session, list, sb-sel, taskbar, door) read transition:none under emulation, each also asserted by the batch's harness checks.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners' (the `.colophon` rules still stand for the cleanup's owner); pass-366 layering is the device owner's call; the doors territory stays closed for the sheen/glow family while the sheen fix stands; the tank-frame border press rung, the fallout door filter, the tank-hint text-shadow ground, the hero h1 text-shadow hover rung, the door h3 text-shadow band rung, the door buttons' text-shadow band rung (both instances, batch 57 as settled batch 62), the tank-glass box-shadow and the source readout filter all stay closed. Batches 58–71's kills, closures and settlements stand; queue items 4, 5 and 6's kills, the body/tray double-move kills, the groundless-container and sec-head transform closures join the ledger this batch (continuation items in the log's batch-71 continuation state are settled by them, and the batch-73 queue is written into the batch-72 continuation state). Next pass: 1441.

## Ship record

- Batch commit: e032177 on polish-loop (authored as darek225 <darek225@users.noreply.github.com>), on top of 13e5f27 (batch 71 ship record). `git status` showed only the pre-existing unstaged work95-captures/*.png modifications, left untouched and never staged.
- Merge: fresh fetch of origin/main verified with `git ls-remote` at 562cd68217f29ddb37c10a9cb431c586b19b1940 (batch 71 ship). Clean detached worktree `~/workspace/polish-b72/merge-wt` built on that head; merge of polish-loop (e032177) authored as darek225 produced merge commit 561b9323d5d9f9fc552983513924e866c166ed18, pushed to origin main and confirmed with `git ls-remote` (561b9323d5d9f9fc552983513924e866c166ed18).
- Live verification: polled https://www.darekanderson.me/assets/polish-loop.css via Python requests with cache-busting (script `~/workspace/polish-b72/poll72.py`, log `~/workspace/polish-b72/poll72.out`). Shipped file sha256 from the merged tree: b96586cfde2bf07df464434b5c0732f19597fe5887340760d89b1acf68139bc8. Cycle 1: old sha 40285993642bf5bc (batch 71), home 200. Cycle 2: live sha byte-matched the shipped sha, home page 200. No re-trigger commits were needed.
- Harness re-run on the committed tree: polish-loop harness 2412/0, confirming the recorded evidence.
- This ship-record commit is merged and pushed to main the same way; final main hash is recorded by the report to the coordinator (the hash cannot be self-referenced inside this commit).
