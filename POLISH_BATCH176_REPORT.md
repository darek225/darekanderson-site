# Polish Batch 176 — Standing Re-Verification (no passes)

Batch 176 of the standing polish program ships **zero passes**, plainly stated: its queue was a standing re-verification queue only. Items 1/2/4/6 stayed census-only, the teletext text-decoration HOLD was re-verified once and carried unforced at item 3, and item 5's drift counts were the batch's only re-opening trigger. **No drift count moved.** Nothing was re-priced, no closed channel was re-opened, no pair was drafted. Per the program's standing pattern, the re-verification itself is the batch's record (log + report). No pass number is consumed; the next pass stays **1841**. `assets/polish-loop.css` and `assets/polish-loop.js` are unchanged, and no code artifact is added this batch — the batch-95 closure checks in `polish-loop-harness.js` stand as the controls and were re-run green. Copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected (no clocks created or restated, so no RM entries owed).

**The home page's priced surface remains evidence-complete**, exactly as batch 95 closed it and batches 96–176 re-verified it. Batch 176's queue is a standing re-verification queue again, on the same terms.

Method: probe176 (11/0) ran the queue censuses (items 1/2/4/6), the HOLD's re-verification, and the full drift census on the polish worktree's own served tree, reusing the batch-175 rig (`~/workspace/polish-b176/rig.js`, the b175 rig as-is) and the b175 probe/after scripts renamed for this batch, with the settled rig treatment carried forward: the probe/after fixed-chrome reads tolerate an absent `.cmdk-trigger` seat and record it as removed-by-1d95ca5 (see the cmdk section below); on the worktree tree the seat is present, so the reads behaved exactly as in prior batches. after176 (13/0) asserts the census controls and drift counts on the live page. The batch-176 census (`~/workspace/polish-b176/census176.json`) differs from batch 175's only in `p3-inview` scroll-timing class strings (the #work and #notes band seats carrying the class in batch 175's sample, where this batch's sample lacked them on those seats) — transient sampling variance, explicitly uncounted; no counted field differs. The full harness suite was re-run on the current tree as the batch's regression proof (each suite run individually; harness3 run twenty times — see the harness note below).

## CMDK-trigger census treatment (sibling commit 1d95ca5, carried from batches 167–175)

- Which tree each read ran on: probe176 and after176 ran on the **polish worktree tree** (branch polish-loop), which does NOT contain sibling commit 1d95ca5 — its `assets/cmd-k.js` still carries the `addTrigger()` injection (grep count 2). Both reads therefore read `.cmdk-trigger` **present** at rest: 38×33, transform/translate/rotate/scale all none, no animation — identical to batches 96–175. That is the honest worktree census and it is what census176.json's underlying page carried.
- The **merged tree** (built on current main at ship time) does NOT contain the trigger: 1d95ca5 deleted `addTrigger()` from cmd-k.js, the palette stays keyboard-only, and the element was never static markup. The b176 probe/after fixed-chrome reads tolerate the absent seat (absent = recorded as removed-by-1d95ca5, not a failure).
- The absence on the merged tree is a **sibling-lane content change cited to 1d95ca5, NOT a drift re-opener**: no standing drift count involves that seat (not a marker, ellipsis, blend, column, underline, or era-band seat; form controls read 0 either way), and fixed-chrome item 4 is census/judgment only. No seat was priced on it.
- The polish-loop harness on the merged tree is reported in the ship record below.

## Sibling-lane inspection during batch 176

- At batch start, origin/main was 73519f136460a424ba3af3f3f6f0f19e85a66815 (batch 175's final main, verified by `git ls-remote`), and it had not moved when the census and harness runs completed — no sibling movement to inspect before the ship. Any movement during the ship is recorded in the ship record below.

## Queue disposition

Queue item 1 (pip-tab own-state filter) stayed census/judgment only: probe176 and after176 read the tab's filter at none at rest with the band unhovered asserted in-sample; batch 54's census stands, re-asserted batches 68–176; the pass-366 layering stays the device owner's call — no pair written, none priced.

Queue item 2 (the fallout device frame and tabs rule colour) stayed census/judgment only: probe176 and after176's true-rest census record the device at 3px solid rgb(58,95,58) and the tabs' bottom rule at 2px solid rgb(58,95,58), constant — not priced, not closed, no owner ruling.

Queue item 4 (the fixed chrome's own-state geometry) stayed census/judgment only: on the worktree tree the hire-pill, to-top, p3-orbit and cmdk-trigger read transform/translate/rotate/scale all none at rest, no animation; on the merged tree the cmdk-trigger seat reads absent (removed-by-1d95ca5, per the cmdk section) and is recorded as such, not as a failure. No band seat names itself for any of the four.

Queue item 6 (the w95-ico's inset box-shadow and white background) stayed census only under the doors closure: the inset shadow (rgb(154,154,154) −1px −1px inset) and white ground read constant at rest.

Items 7–11 (machines rows + medieval scraps focus families — zero focusable descendants, markup is the band owners' spec; pass 287 closed — tagline, TAGLINE_LINES stays EMPTY by Darek's order, never re-add; dead-selector cleanup in pass3.css:390/391 + section-sheen-fix.css:43 and the study retag — their owners'; pass-366 Pip-Boy tab press wash layering + pip-tab own-state filter + fallout device frame/tabs rule — device owner's call; doors sheen territory closed while the sheen fix stands; medieval .btn press stays CLOSED) were re-asserted only, never priced — standing ledger unchanged.

## Item 5 — drift counts

| Count | Standing record (batch 95, re-verified batches 96–175) | Batch 176 | Status |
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

The HOLD is re-verified once and **carried**, not settled, not killed, not forced. probe176 section E repeats the batch-94/95 witness read exactly: all five teletext links rest offset auto / thickness auto, and the combined absolute injection (offset 3px + thickness 2px together, transition:none) steps the computed values exactly and moves no geometry witness — link rect, li rect, sibling li rect and first-line Range rect all byte-identical. The rig was re-checked: rig.js exports rect, Range and computed-style proof methods only — no pixel or screenshot witness for underline geometry exists in the rig, and no owner ruling was supplied this batch (the batch cannot supply one). The HOLD carries to batch 176 on the same two named exits; no negative check beyond the scoped absence-of-draft record.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 3284/0 |
| harness2 | 249/0 on its first run; no flake observed this batch |
| harness3 | Twenty runs: all twenty at 41/0 — FAIL 0 in all twenty runs; modal 41/0 is the evidence, standing record stays 41/0 modal |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 on its first run this batch (profile dir /tmp/chr-w95h ensured present before the run) |
| visual-fix | 27/0 |
| probe176 | 11/0 |
| after176 (current tree) | 13/0 |

Reduced motion: no clocks created or restated this batch; no RM entries owed.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the doors territory stays closed for the sheen/glow family while the sheen fix stands; batches 58–176's kills, closures and settlements stand; batch 95 completed the surface enumeration, batches 96–176 re-verified it with all drift counts unmoved, and the teletext text-decoration HOLD carries. Next pass: 1841. Batch 177's queue is a standing re-verification queue only, on the same terms as batch 176's — with the cmdk census note carried forward: the fixed-chrome census records the worktree tree (trigger present, 38×33, all-none) and the merged tree (trigger absent, cited to 1d95ca5) separately, and the probe/after fixed-chrome read tolerates the absent seat on merged trees.


## Ship record

- Batch commit: d19d72d on polish-loop (authored as darek225 <darek225@users.noreply.github.com>), on top of 9231967 (batch 175 ship-record commit). Changes: POLISH_LOG.md (batch-176 section + batch-177 queue), POLISH_BATCH176_REPORT.md (new). No CSS/JS change, no harness change. `git status` in the polish worktree showed only the pre-existing unstaged work95-captures/*.png modifications, left untouched and never staged; the main checkout's unstaged work/wildclash.html modification was likewise untouched.
- Sibling-lane movement during the ship: origin/main moved from 73519f136460a424ba3af3f3f6f0f19e85a66815 (batch 175's final main) at batch start to 42fe1bbb32475f13187290183ca0833b88d81143 before the merge. Inspected: 780dec4 "Re-trigger deploy for bg-faithful-4 (webhook missed merge cabf186)" (an empty darek225 re-trigger commit) and its merge 42fe1bb "Merge origin/main into bg-real3 (re-trigger)"; the tree diff 73519f1..42fe1bb is empty (0 files), so there is no sibling content delta to attribute and no polish surface is affected. No non-fast-forward rejection occurred; the merge was built on the fresh 42fe1bb.
- Merge base: 42fe1bbb32475f13187290183ca0833b88d81143. Merge of polish-loop (d19d72d) in a fresh detached worktree (`~/workspace/polish-b176/merge-wt`) authored as darek225 produced merge commit 73d1edc143c018deb9d92cb09171db924a6ac44e.
- Harness re-run on the shipped merged tree before push: polish-loop harness 3284/0 — the cmdk-trigger removal on the merged tree (merged-tree `assets/cmd-k.js` carries no `addTrigger`, grep count 0) breaks no polish-loop check. Merged-tree `assets/polish-loop.css` sha256 confirmed e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b. Push clean — main confirmed at 73d1edc via `git ls-remote`. No force-push.
- Live verification: fetched https://www.darekanderson.me/ and https://www.darekanderson.me/assets/polish-loop.css via Python requests with cache-busting. Merged-tree file sha256: e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b — byte-identical to batches 93–175's shipped file, as expected since this batch changes no CSS. Cycle 1: home 200, live CSS sha byte-matched the shipped sha — no deploy stall, no re-trigger commit needed.
- This ship-record commit is merged and pushed to main the same way; final main hash is recorded by the report to the coordinator (the hash cannot be self-referenced inside this commit).
