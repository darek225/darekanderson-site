# Polish Batch 73 — Passes 1441–1460

Batch 73 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag73, a fresh transform census on diag72's selectors plus the boxes the standard census never separated (xp tabs box, fallout statusbar/readout/entry, detail doors, tank wrap/frame, w95-b, the counter strip's ::after pseudo), then probe73b (own-state reads for the priced takes) and probe73c (own-state reads for the nested chips and controls), and after73. Every candidate was priced against the full kill ledger before drafting, pass comments included. Three after73 failures were diagnosed before any change: the readout and detail doors read flat in the first run because they live in hidden panes (readout in the STAT pane, hidden once DATA is clicked; detail doors in #pip-pane-items, rect height 0 at rest — dbg73/dbg73c ancestor walk), so the final proof phases per pane, each opened by click() and witnessed by rect height and the hidden flag (the batch-72 hidden-pane method) — the code was not at fault there. The door number's clock restate was the code's fault: the winning clock is 15986's pip-detail-scoped rule, which outranks 13419's fallout-wide shape on specificity, and the restate now lands on 15986's shape. A third rig fault: the entry phase's engagement assertion read the device-hover guard at the post-band (720,880) park, which lands on the device once the DATA pane expands the layout; it now asserts in-sample at the sec-head point. All rig scripts and outputs are kept in `~/workspace/polish-b73/`.

## Queue disposition

Queue item 1 (pip-tab own-state filter) stayed census/judgment only: after73's control holds the tab's filter at none through rest, hover and press on the device-unhovered read; batch 54's census stands, re-asserted batches 68–73; the pass-366 layering stays the device owner's call — no pair written, none priced.

Queue item 2 (the fallout device frame and tabs rule) stayed census/judgment only: after73's true-rest census records the device at 3px solid rgb(58,95,58) and the tabs' bottom rule at 2px solid rgb(58,95,58), constant — not priced and not closed without an owner ruling.

Queue item 3 (the fallout entry's transform) is taken at 1441/1442: diag73 held it flat through both band states, probe73b flat at its own states; its filter stands killed batch 71 (compounding) and its ground steps — the geometry channel prices on its own. Proven on the visible DATA-pane instance.

Queue item 4 (the xp tabs box's transform) is taken at 1451/1452: diag73 separated the .tabs box on the transform channel for the first time, flat through both band states while its frame and etched light step; the tabs inside keep their pressed-seat discipline.

Queue item 5 (the teletext term li rows' transform) CLOSES as a kill: the rows precedent is settled (session and source rows took tracking, not lifts) and the li is a leaf row whose owning box is the term, taken at 1425/1426.

Queue item 6 (the counter strip's ::after transform) CLOSES as a kill: the pseudo is the strip's own cursor glyph — the strip's lift at 1429/1430 already moves it, so a pseudo transform double-moves the glyph against its own strip; its ground already closed batch 70 as blink-owned.

Seven more census takes land, each priced on diag73's flat read: the statusbar's lift pair, the pip readout's lift pair (visible STAT-pane instance), the detail doors' lift pair and their .no chip's lift pair (visible ITEMS-pane instance; the chip is a leaf box, the badge precedent), the Start chip's lift pair (its own +3px press at line 1660 guarded out), the tank wrap's and tank frame's lift pairs (nested boxes at different scales, the strip/cells precedent; the wrap's box-shadow kill stands — a paint channel under a documented suppression), and the w95 bevel button's lift pair (a geometry pair, not the sheen/glow family — the doors closure stands untouched) — ten pairs in all.

## Passes

- **1441/1442** — the fallout entry's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 16618's shape.
- **1443/1444** — the statusbar's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 16892's shape.
- **1445/1446** — the pip readout's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 13838's shape.
- **1447/1448** — the detail doors' lift pair: translateY(-1px) / translateY(1px) (transform). No restate (13720's union carries transform).
- **1449/1450** — the detail door number's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 15986's winning shape.
- **1451/1452** — the xp tabs box's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 14151's shape.
- **1453/1454** — the Start chip's lift pair: translateY(-1px) / translateY(1px) (transform). No restate (its union carries transform).
- **1455/1456** — the tank wrap's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on line 651's shape.
- **1457/1458** — the tank frame's lift pair: translateY(-1px) / translateY(1px) (transform). No restate (its rest transition computes to all).
- **1459/1460** — the w95 bevel button's lift pair: translateY(-1px) / translateY(1px) (transform). Clock restated with transform on 3621's shape.

## Census kills and closures

Judgment kills: the term li rows' transform (leaf rows, rows precedent), the counter strip ::after's transform (double-move of the strip's own cursor glyph), the double-move children (session list, xp bar/btns, xp task, entry head, statusbar text cells, tank glass/rivets/hint, doors .no), the pip row's transform (rows precedent), the groundless containers' remaining transforms (pip-log, pip-detail box, gloss stats and cta-row boxes). Census-only records: the pip-tab filter, the device frame and tabs rule at true rest, the w95-ico inset shadow and white ground, the burst's transform (series flat, mechanism unproven against its spin/bob family — not priced), the medieval scrap's transform (rotation owned by the tilt family), the entry-no's transform (steps between states — owned). Three standing methods are recorded in the log: pane families are proven per owning pane in phases; a clock restate lands on the winning clock's shape (specificity settles which clock owns the computed union); an engagement assertion reads its guard in-sample at the ground point, never at a post-band park whose contents shift with the layout.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 2453/0 (2412 + 41 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| visual-fix | 27/0 |
| after73 (final tree) | 63/0 (interim runs at 52/8 and 62/1: the readout and detail doors read flat inside their hidden panes, the door-number clock restate landed on an outranked shape, and the entry engagement guard was read at a park point the DATA pane's layout had moved onto the device — all diagnosed with mechanism evidence, dbg73/dbg73b/dbg73c; the pane and park faults were the rig's, the clock-shape fault was the code's and is fixed) |

Reduced motion: no new RM entry was needed — all ten touched targets already sat on the kill list. after73's RM section asserts all ten read clocks (entry, statusbar, readout, detail door, door number, tabs box, start, wrap, frame, w95-b) read transition:none under emulation, each also asserted by the batch's harness checks.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners' (the `.colophon` rules still stand for the cleanup's owner); pass-366 layering is the device owner's call; the doors territory stays closed for the sheen/glow family while the sheen fix stands; the tank-frame border press rung, the fallout door filter, the tank-hint text-shadow ground, the hero h1 text-shadow hover rung, the door h3 text-shadow band rung, the door buttons' text-shadow band rung (both instances, batch 57 as settled batch 62), the tank-glass box-shadow and the source readout filter all stay closed. Batches 58–72's kills, closures and settlements stand; queue items 5 and 6's kills and the batch-73 double-move and groundless closures join the ledger this batch (the batch-74 queue is written into the batch-73 continuation state). Next pass: 1461.

## Ship record

- Batch commit: 6f8ee79 on polish-loop (authored as darek225 <darek225@users.noreply.github.com>), on top of 972c296 (batch 72 ship record). `git status` showed only the pre-existing unstaged work95-captures/*.png modifications, left untouched and never staged.
- Merge: fresh fetch of origin/main verified with `git ls-remote` at 1382b8a1c4d13aa5712dcbb43b9e23ced82b38ac (batch 72 ship). Clean detached worktree `~/workspace/polish-b73/merge-wt` built on that head; merge of polish-loop (6f8ee79) authored as darek225 produced merge commit 9d08ebc42b5c175907092a0cbba0a5c34c2928c9, pushed to origin main and confirmed with `git ls-remote` (9d08ebc42b5c175907092a0cbba0a5c34c2928c9).
- Live verification: polled https://www.darekanderson.me/assets/polish-loop.css via Python requests with cache-busting (script `~/workspace/polish-b73/poll73.py`, log `~/workspace/polish-b73/poll73.out`). Shipped file sha256 from the merged tree: 7152961ca19e0bdc23dcca5e8a2758784ecafaaa69639902dec6011a0b88ea4a. Cycle 1: old sha b96586cfde2bf07d (batch 72), home 200. Cycle 2: live sha byte-matched the shipped sha, home page 200. No re-trigger commits were needed.
- Harness re-run on the merged tree: polish-loop harness 2453/0, confirming the recorded evidence.
- This ship-record commit is merged and pushed to main the same way; final main hash is recorded by the report to the coordinator (the hash cannot be self-referenced inside this commit).
