# Polish Batch 158 — Standing Re-Verification (no passes)

Batch 158 of the standing polish program ships **zero passes**, plainly stated: its queue was a standing re-verification queue only. Items 1/2/4/6 stayed census-only, the teletext text-decoration HOLD was re-verified once and carried unforced at item 3, and item 5's drift counts were the batch's only re-opening trigger. **No drift count moved.** Nothing was re-priced, no closed channel was re-opened, no pair was drafted. Per the program's standing pattern, the re-verification itself is the batch's record (log + report). No pass number is consumed; the next pass stays **1841**. `assets/polish-loop.css` and `assets/polish-loop.js` are unchanged, and no code artifact is added this batch — the batch-95 closure checks in `polish-loop-harness.js` stand as the controls and were re-run green. Copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected (no clocks created or restated, so no RM entries owed).

**The home page's priced surface remains evidence-complete**, exactly as batch 95 closed it and batches 96–157 re-verified it. Batch 159's queue is a standing re-verification queue again, on the same terms.

Method: probe158 (11/0) ran the queue censuses (items 1/2/4/6), the HOLD's re-verification, and the full drift census on the current tree, reusing the batch-157 rig (`~/workspace/polish-b158/rig.js`, the b157 rig as-is) and the b157 probe/after scripts renamed for this batch; after158 (13/0) asserts the census controls and drift counts on the live page. The batch-158 census (`~/workspace/polish-b158/census158.json`) matches batch 157's on **every counted field**; the raw diff shows only two differing lines, both transient sampling variance — the p3-inview scroll-timing class on the era-xp (#work) section (present in batch 158's sample where batch 157's lacked it, in both the top-level and section inventories) — not a counted field. The full harness suite was re-run on the current tree as the batch's regression proof (each suite run individually; harness3 run twenty times — see the harness note below).

## Queue disposition

Queue item 1 (pip-tab own-state filter) stayed census/judgment only: probe158 and after158 read the tab's filter at none at rest with the band unhovered asserted in-sample; batch 54's census stands, re-asserted batches 68–158; the pass-366 layering stays the device owner's call — no pair written, none priced.

Queue item 2 (the fallout device frame and tabs rule colour) stayed census/judgment only: probe158 and after158's true-rest census record the device at 3px solid rgb(58,95,58) and the tabs' bottom rule at 2px solid rgb(58,95,58), constant — not priced, not closed, no owner ruling.

Queue item 4 (the fixed chrome's own-state geometry) stayed census/judgment only: the hire-pill, to-top, p3-orbit and cmdk-trigger read transform/translate/rotate/scale all none at rest, no animation; no band seat names itself for any of the four.

Queue item 6 (the w95-ico's inset box-shadow and white background) stayed census only under the doors closure: the inset shadow (rgb(154,154,154) −1px −1px inset) and white ground read constant at rest.

Items 7–11 (machines rows + medieval scraps focus families; pass 287; dead-selector cleanup + study retag; pass-366 layering; doors sheen territory) were re-asserted only, never priced — standing ledger unchanged.

## Item 5 — drift counts

| Count | Standing record (batch 95, re-verified batches 96–157) | Batch 158 | Status |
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

The HOLD is re-verified once and **carried**, not settled, not killed, not forced. probe158 section E repeats the batch-94/95 witness read exactly: all five teletext links rest offset auto / thickness auto, and the combined absolute injection (offset 3px + thickness 2px together, transition:none) steps the computed values exactly and moves no geometry witness — link rect, li rect, sibling li rect and first-line Range rect all byte-identical. The rig was re-checked: rig.js exports rect, Range and computed-style proof methods only — no pixel or screenshot witness for underline geometry exists in the rig, and no owner ruling was supplied this batch (the batch cannot supply one). The HOLD carries to batch 159 on the same two named exits; no negative check beyond the scoped absence-of-draft record.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 3284/0 |
| harness2 | 249/0 on its first run; no flake observed this batch |
| harness3 | FAIL 0 in all twenty runs: seventeen runs at 41/0 and three runs at 42/0; no ambient flake observed this batch; modal 41/0 is the evidence, standing record stays 41/0 modal |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 on its second run; the first run truncated after its three static checks because the sandbox Chromium profile dir was missing (browser never attached, silent exit) — a rig environment miss, recorded honestly, not a page result |
| visual-fix | 27/0 |
| probe158 | 11/0 |
| after158 (current tree) | 13/0 |

Reduced motion: no clocks created or restated this batch; no RM entries owed.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the doors territory stays closed for the sheen/glow family while the sheen fix stands; batches 58–157's kills, closures and settlements stand; batch 95 completed the surface enumeration, batches 96–158 re-verified it with all drift counts unmoved, and the teletext text-decoration HOLD carries. Next pass: 1841. Batch 159's queue is a standing re-verification queue only, on the same terms as batch 158's.

## Ship record

- Batch commit: a0c3f8cbb5c582ff9a8b36e036251b0cb8d937c0 on polish-loop (authored as darek225 <darek225@users.noreply.github.com>), on top of 47f9603 (batch 157 ship-record commit). Changes: POLISH_LOG.md (batch-158 section + batch-159 queue), POLISH_BATCH158_REPORT.md (new). No CSS/JS change, no harness change. `git status` in the polish worktree showed only the pre-existing unstaged work95-captures/*.png modifications, left untouched and never staged; the other lane's unstaged work/wildclash.html modification sits in the main checkout and was likewise untouched.
- Merge: fresh fetch of origin/main verified with `git ls-remote` at 2c05ba46fc9fedf91d691554e3199ad257f87bdb (batch 157 final main). Fresh detached worktree `~/workspace/polish-b158/merge-wt` built on that head; merge of polish-loop (a0c3f8cbb5c582ff9a8b36e036251b0cb8d937c0) authored as darek225 produced merge commit ce95b5cc6071946fdd821dd2fffab5df38110008. Harness re-run on the merged tree before push: polish-loop harness 3284/0. Merged-tree `assets/polish-loop.css` sha256 confirmed e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b. Push clean on the first attempt — main confirmed at ce95b5c via `git ls-remote`. No force-push.
- Live verification: fetched https://www.darekanderson.me/ and https://www.darekanderson.me/assets/polish-loop.css via Python requests with cache-busting. Merged-tree file sha256: e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b — byte-identical to batches 93–157's shipped file, as expected since this batch changes no CSS. Cycle 1: home 200, live CSS sha byte-matched the shipped sha — no deploy stall, no re-trigger commit needed.
- This ship-record commit is merged and pushed to main the same way; final main hash is recorded by the report to the coordinator (the hash cannot be self-referenced inside this commit).
