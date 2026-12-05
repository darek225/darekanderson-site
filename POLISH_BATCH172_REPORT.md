# Polish Batch 172 — Standing Re-Verification (no passes)

Batch 172 of the standing polish program ships **zero passes**, plainly stated: its queue was a standing re-verification queue only. Items 1/2/4/6 stayed census-only, the teletext text-decoration HOLD was re-verified once and carried unforced at item 3, and item 5's drift counts were the batch's only re-opening trigger. **No drift count moved.** Nothing was re-priced, no closed channel was re-opened, no pair was drafted. Per the program's standing pattern, the re-verification itself is the batch's record (log + report). No pass number is consumed; the next pass stays **1841**. `assets/polish-loop.css` and `assets/polish-loop.js` are unchanged, and no code artifact is added this batch — the batch-95 closure checks in `polish-loop-harness.js` stand as the controls and were re-run green. Copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected (no clocks created or restated, so no RM entries owed).

**The home page's priced surface remains evidence-complete**, exactly as batch 95 closed it and batches 96–172 re-verified it. Batch 173's queue is a standing re-verification queue again, on the same terms.

Method: probe172 (11/0) ran the queue censuses (items 1/2/4/6), the HOLD's re-verification, and the full drift census on the polish worktree's own served tree, reusing the batch-171 rig (`~/workspace/polish-b172/rig.js`, the b171 rig as-is) and the b171 probe/after scripts renamed for this batch, with the settled rig treatment carried forward: the probe/after fixed-chrome reads tolerate an absent `.cmdk-trigger` seat and record it as removed-by-1d95ca5 (see the cmdk section below); on the worktree tree the seat is present, so the reads behaved exactly as in prior batches. after172 (13/0) asserts the census controls and drift counts on the live page. The batch-172 census (`~/workspace/polish-b172/census172.json`) differs from batch 171's only in three `p3-inview` scroll-timing class strings (the hero band and xp band seats trading the class between samples) — transient sampling variance, explicitly uncounted; no counted field differs. The full harness suite was re-run on the current tree as the batch's regression proof (each suite run individually; harness3 run twenty times — see the harness note below).

## CMDK-trigger census treatment (sibling commit 1d95ca5, carried from batches 167–171)

- Which tree each read ran on: probe172 and after172 ran on the **polish worktree tree** (branch polish-loop), which does NOT contain sibling commit 1d95ca5 — its `assets/cmd-k.js` still carries the `addTrigger()` injection. Both reads therefore read `.cmdk-trigger` **present** at rest: 38×33, transform/translate/rotate/scale all none, no animation — identical to batches 96–171. That is the honest worktree census and it is what census172.json's underlying page carried.
- The **merged tree** (built on current main at ship time) does NOT contain the trigger: 1d95ca5 deleted `addTrigger()` from cmd-k.js, the palette stays keyboard-only, and the element was never static markup. The b172 probe/after fixed-chrome reads tolerate the absent seat (absent = recorded as removed-by-1d95ca5, not a failure).
- The absence on the merged tree is a **sibling-lane content change cited to 1d95ca5, NOT a drift re-opener**: no standing drift count involves that seat (not a marker, ellipsis, blend, column, underline, or era-band seat; form controls read 0 either way), and fixed-chrome item 4 is census/judgment only. No seat was priced on it.
- The polish-loop harness on the merged tree is reported in the ship record below.

## Sibling-lane inspection during batch 172

- At batch start, origin/main was ec3695d17c1df0bd8e16971ad3c73cf6a854590a (batch 171's final main, verified by `git ls-remote`). No sibling movement landed during the verification phase; any movement during the ship is recorded in the ship record below.

## Queue disposition

Queue item 1 (pip-tab own-state filter) stayed census/judgment only: probe172 and after172 read the tab's filter at none at rest with the band unhovered asserted in-sample; batch 54's census stands, re-asserted batches 68–171; the pass-366 layering stays the device owner's call — no pair written, none priced.

Queue item 2 (the fallout device frame and tabs rule colour) stayed census/judgment only: probe172 and after172's true-rest census record the device at 3px solid rgb(58,95,58) and the tabs' bottom rule at 2px solid rgb(58,95,58), constant — not priced, not closed, no owner ruling.

Queue item 4 (the fixed chrome's own-state geometry) stayed census/judgment only: on the worktree tree the hire-pill, to-top, p3-orbit and cmdk-trigger read transform/translate/rotate/scale all none at rest, no animation; on the merged tree the cmdk-trigger seat reads absent (removed-by-1d95ca5, per the cmdk section) and is recorded as such, not as a failure. No band seat names itself for any of the four.

Queue item 6 (the w95-ico's inset box-shadow and white background) stayed census only under the doors closure: the inset shadow (rgb(154,154,154) −1px −1px inset) and white ground read constant at rest.

Items 7–11 (machines rows + medieval scraps focus families — zero focusable descendants, markup is the band owners' spec; pass 287 closed — tagline, TAGLINE_LINES stays EMPTY by Darek's order, never re-add; dead-selector cleanup in pass3.css:390/391 + section-sheen-fix.css:43 and the study retag — their owners'; pass-366 Pip-Boy tab press wash layering + pip-tab own-state filter + fallout device frame/tabs rule — device owner's call; doors sheen territory closed while the sheen fix stands; medieval .btn press stays CLOSED) were re-asserted only, never priced — standing ledger unchanged.

## Item 5 — drift counts

| Count | Standing record (batch 95, re-verified batches 96–171) | Batch 172 | Status |
|---|---|---|---|
| Marker seats (visible list-items / painted) | 5 / 0 | 5 / 0 | UNMOVED |
| Ellipsis seats / actually clipping | 12 / 0 | 12 / 0 | UNMOVED |
| Blend non-normal rests | 1 (screen) | 1 (screen) | UNMOVED |
| Column seats | 2 (screed + readout) | 2 (screed + readout) | UNMOVED |
| Underline seats | 12 (doors 3 + art 4 + teletext 5) | 12 (doors 3 + art 4 + teletext 5) | UNMOVED |
| Era bands | 9 | 9 | UNMOVED |
| Form controls | 0 | 0 | UNMOVED |

No count moved, so no surface re-opens and nothing was priced. Had a count moved, only the newly-surfaced seat would have been enumerated and priced on the full standing methods; that path was not taken because its trigger did not fire.

## The teletext text-decoration HOLD

The HOLD is re-verified once and **carried**, not settled, not killed, not forced. probe172 section E repeats the batch-94/95 witness read exactly: all five teletext links rest offset auto / thickness auto, and the combined absolute injection (offset 3px + thickness 2px together, transition:none) steps the computed values exactly and moves no geometry witness — link rect, li rect, sibling li rect and first-line Range rect all byte-identical. The rig was re-checked: rig.js exports rect, Range and computed-style proof methods only — no pixel or screenshot witness for underline geometry exists in the rig, and no owner ruling was supplied this batch (the batch cannot supply one). The HOLD carries to batch 172 on the same two named exits; no negative check beyond the scoped absence-of-draft record.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 3284/0 |
| harness2 | 249/0 on its first run; no flake observed this batch |
| harness3 | Twenty runs: sixteen at 41/0, three at 42/0, one at 40/1 — FAIL 0 in nineteen of twenty runs; the single 40/1 is the known ambient random-pick back-to-back flake on an unmodified harness; totals 41 and 42 are both within the harness's sampling range; modal 41/0 is the evidence, standing record stays 41/0 modal |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 on its first run this batch (profile dir /tmp/chr-w95h ensured present before the run) |
| visual-fix | 27/0 |
| probe172 | 11/0 |
| after172 (current tree) | 13/0 |

Reduced motion: no clocks created or restated this batch; no RM entries owed.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the doors territory stays closed for the sheen/glow family while the sheen fix stands; batches 58–171's kills, closures and settlements stand; batch 95 completed the surface enumeration, batches 96–172 re-verified it with all drift counts unmoved, and the teletext text-decoration HOLD carries. Next pass: 1841. Batch 173's queue is a standing re-verification queue only, on the same terms as batch 172's — with the cmdk census note carried forward: the fixed-chrome census records the worktree tree (trigger present, 38×33, all-none) and the merged tree (trigger absent, cited to 1d95ca5) separately, and the probe/after fixed-chrome read tolerates the absent seat on merged trees.


## Ship record

- Batch commit: 8e958d8 on polish-loop (authored as darek225 <darek225@users.noreply.github.com>), on top of 9708652 (batch 171 ship-record commit). Changes: POLISH_LOG.md (batch-172 section + batch-173 queue), POLISH_BATCH172_REPORT.md (new). No CSS/JS change, no harness change. `git status` in the polish worktree showed only the pre-existing unstaged work95-captures/*.png modifications, left untouched and never staged; the main checkout's unstaged work/wildclash.html modification was likewise untouched.
- Sibling-lane movement during the ship: origin/main moved from ec3695d17c1df0bd8e16971ad3c73cf6a854590a (batch 171's final main, the batch-start base) to a261fe569a9f7a6a9d885d04688a41260283e42a before the merge. Inspected: merge 0e075ae of branch 'study-layout' (17b24cb, study page layout fixes — STUDY_LAYOUT_REPORT.md, assets/study-fallout.css, assets/study-fallout.js, study-layout captures/probes only) plus a261fe5, an empty darek225 deploy re-trigger. Diff stat ec3695d..a261fe5: 54 files, study-lane only; **no index.html delta and no assets/polish-loop.css / polish-loop.js delta**, so no sibling change touches the home page's priced surface and nothing in the census is attributable to it.
- Merge base: a261fe569a9f7a6a9d885d04688a41260283e42a (verified by `git ls-remote` before the merge). The shipped merge was built in a fresh detached worktree (`~/workspace/polish-b172/merge-wt`) on a261fe5: merge of polish-loop (8e958d8) authored as darek225 produced merge commit 48c305c0c82277d16324bb279d7ab55cb275f9df. No push was rejected; no force-push.
- Harness re-run on the shipped merged tree before push: polish-loop harness 3284/0 — the sibling lanes' changes, including the cmdk-trigger removal (merged-tree `assets/cmd-k.js` carries no `addTrigger`, grep count 0), break no polish-loop check. Merged-tree `assets/polish-loop.css` sha256 confirmed e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b. Push clean — main confirmed at 48c305c via `git ls-remote`.
- Live verification: fetched https://www.darekanderson.me/ and https://www.darekanderson.me/assets/polish-loop.css via Python requests with cache-busting. Merged-tree file sha256: e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b — byte-identical to batches 93–171's shipped file, as expected since this batch changes no CSS. Cycle 1: home 200, live CSS sha byte-matched the shipped sha — no deploy stall, no re-trigger commit needed.
- This ship-record commit is merged and pushed to main the same way; final main hash is recorded by the report to the coordinator (the hash cannot be self-referenced inside this commit).

## Ship addendum

- After the ship-record commit (07bec24) was written and before its merge, origin/main moved again: 48c305c -> 1acee633a551f28e50b5e2300b76ff9a4249254c. Inspected: merge 1acee63 of branch 'tank-width' (a6a5e6f, tank window runs edge to edge, Darek Dec 5 side-space fix) — assets/tank-section.css, TANK_WIDTH report/captures only; **no index.html delta and no assets/polish-loop.css / polish-loop.js delta**, so nothing in the census is attributable to it. Per the batch-170 precedent this landing is recorded here in a ship addendum commit.
- The ship-record merge was redone in a SECOND fresh detached worktree (`~/workspace/polish-b172/merge-wt2`) built on 1acee63: merge of polish-loop (07bec24) authored as darek225 produced merge commit 6eeb634113db5565440a744bb570bf754aa3daaf. Polish-loop harness on that merged tree: 3284/0. Merged-tree `assets/polish-loop.css` sha256 e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b. Push clean — main confirmed at 6eeb634 via `git ls-remote`. Live verification cycle 1 again: home 200, live CSS sha byte-matched the shipped sha.
- This addendum commit is merged and pushed to main the same way (third fresh detached worktree); final main hash is recorded by the report to the coordinator.
