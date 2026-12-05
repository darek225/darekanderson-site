# Polish Batch 167 — Standing Re-Verification (no passes)

Batch 167 of the standing polish program ships **zero passes**, plainly stated: its queue was a standing re-verification queue only. Items 1/2/4/6 stayed census-only, the teletext text-decoration HOLD was re-verified once and carried unforced at item 3, and item 5's drift counts were the batch's only re-opening trigger. **No drift count moved.** Nothing was re-priced, no closed channel was re-opened, no pair was drafted. Per the program's standing pattern, the re-verification itself is the batch's record (log + report). No pass number is consumed; the next pass stays **1841**. `assets/polish-loop.css` and `assets/polish-loop.js` are unchanged, and no code artifact is added this batch — the batch-95 closure checks in `polish-loop-harness.js` stand as the controls and were re-run green. Copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected (no clocks created or restated, so no RM entries owed).

**The home page's priced surface remains evidence-complete**, exactly as batch 95 closed it and batches 96–166 re-verified it. Batch 168's queue is a standing re-verification queue again, on the same terms.

Method: probe167 (11/0) ran the queue censuses (items 1/2/4/6), the HOLD's re-verification, and the full drift census on the polish worktree's own served tree, reusing the batch-166 rig (`~/workspace/polish-b167/rig.js`, the b166 rig as-is) and the b166 probe/after scripts renamed for this batch; after167 (13/0) asserts the census controls and drift counts on the live page. The batch-167 census (`~/workspace/polish-b167/census167.json`) matches batch 166's on **every counted field**; the raw diff carries only transient sampling variance — the `p3-inview` scroll-timing classes on the era-xp and era-news sections, uncounted. The full harness suite was re-run on the current tree as the batch's regression proof (each suite run individually; harness3 run twenty times — see the harness note below).

## Sibling-lane census impact (cmdk-button lane, commit 1d95ca5)

After batch 166 shipped, a sibling lane (cmdk-button) merged into main. Inspected before the census, per the batch brief:

- `git show 1d95ca5 --stat`: the commit "Remove visible Cmd+K trigger button; palette stays keyboard-only" touches exactly four files — `CMDK_BUTTON_REPORT.md` (new), `assets/cmd-k.css` (−19 lines: the `.cmdk-trigger` / `button.cmdk-foot-btn` trigger-only rules), `assets/cmd-k.js` (the `addTrigger()` injection and its `init()` call deleted; header comment updated), and `cmd-k-smoke.js` (its trigger assertions updated by that lane). **It does not touch index.html** — there is no index.html diff in the commit.
- Mechanism: the `.cmdk-trigger` element was never static markup. It was a `<button>` injected at runtime by `cmd-k.js`'s `addTrigger()` into the shared nav (with a home-footer variant from the same injection). Removing the injection removes the element; the Cmd+K / Ctrl+K keyboard palette itself is untouched by that commit.
- Census impact on this batch: **none on the worktree census, pending on the merged tree.** The polish worktree's checkout is on the polish-loop branch, whose tree does NOT contain the sibling change — its `assets/cmd-k.js` still carries `addTrigger()` (line 297, called at line 341). probe167/after167 therefore ran against the pre-removal tree, exactly as in every prior batch, and read `.cmdk-trigger` present at rest (38×33, transform/translate/rotate/scale all none, no animation), identical to batch 166. The census records that value for the worktree tree and records the merged-tree value as **pending until the branches converge at this batch's merge**: on the merged tree the element will be absent, and the fixed-chrome census seat will read absent from batch 168 onward.
- That future absence is a **factual census update cited to sibling commit 1d95ca5**, a sibling-lane content change — it is **not** a polish drift re-opener. None of the seven standing drift counts involves the trigger seat (it is not a marker, ellipsis, blend, column, underline, or era-band seat, and the form-controls count reads 0 with or without it), and the fixed-chrome item 4 is census/judgment only. No seat was priced on it.
- Second sibling move of main: the brief expected origin/main at 9c59a8deb75555195faaa454dce9cc78ae12ffa1 (the cmdk-button head, batch 166's b9d6b1f as ancestor — verified in the fetched history). By ship time main had moved once more, to 0299a2cc829e36fcc34a580bd2c4bc9b2fcd2a99, via a merge of the buyout-remove lane (commit 92d50aa, "Remove 'Bought out my partner' note and all references"). That commit touches notes.html, businesses.html, story.html, work/andola.html, notes.xml, assets/project-posts.json and assets/search-index.json — no index.html and no home-page surface — so it has no home census impact. This batch merged onto the actual current main (0299a2c) and notes the move here.

## Queue disposition

Queue item 1 (pip-tab own-state filter) stayed census/judgment only: probe167 and after167 read the tab's filter at none at rest with the band unhovered asserted in-sample; batch 54's census stands, re-asserted batches 68–167; the pass-366 layering stays the device owner's call — no pair written, none priced.

Queue item 2 (the fallout device frame and tabs rule colour) stayed census/judgment only: probe167 and after167's true-rest census record the device at 3px solid rgb(58,95,58) and the tabs' bottom rule at 2px solid rgb(58,95,58), constant — not priced, not closed, no owner ruling.

Queue item 4 (the fixed chrome's own-state geometry) stayed census/judgment only: on the worktree tree the hire-pill, to-top, p3-orbit and cmdk-trigger read transform/translate/rotate/scale all none at rest, no animation; no band seat names itself for any of the four. The cmdk-trigger seat's merged-tree future is recorded in the sibling-lane section above (absent after convergence, cited to 1d95ca5, not a re-opener).

Queue item 6 (the w95-ico's inset box-shadow and white background) stayed census only under the doors closure: the inset shadow (rgb(154,154,154) −1px −1px inset) and white ground read constant at rest.

Items 7–11 (machines rows + medieval scraps focus families; pass 287; dead-selector cleanup + study retag; pass-366 layering; doors sheen territory) were re-asserted only, never priced — standing ledger unchanged.

## Item 5 — drift counts

| Count | Standing record (batch 95, re-verified batches 96–166) | Batch 167 | Status |
|---|---|---|---|
| Marker seats (visible list-items / painted) | 5 / 0 | 5 / 0 | UNMOVED |
| Ellipsis seats / actually clipping | 12 / 0 | 12 / 0 | UNMOVED |
| Blend non-normal rests | 1 (screen) | 1 (screen) | UNMOVED |
| Column seats | 2 (screed + readout) | 2 (screed + readout) | UNMOVED |
| Underline seats | 12 (doors 3 + art 4 + teletext 5) | 12 (doors 3 + art 4 + teletext 5) | UNMOVED |
| Era bands | 9 | 9 | UNMOVED |
| Form controls | 0 | 0 | UNMOVED |

No count moved, so no surface re-opens and nothing was priced. Had a count moved, only the newly-surfaced seat would have been enumerated and priced on the full standing methods; that path was not taken because its trigger did not fire. The sibling cmdk-button change moved none of these counts (see the sibling-lane section).

## The teletext text-decoration HOLD

The HOLD is re-verified once and **carried**, not settled, not killed, not forced. probe167 section E repeats the batch-94/95 witness read exactly: all five teletext links rest offset auto / thickness auto, and the combined absolute injection (offset 3px + thickness 2px together, transition:none) steps the computed values exactly and moves no geometry witness — link rect, li rect, sibling li rect and first-line Range rect all byte-identical. The rig was re-checked: rig.js exports rect, Range and computed-style proof methods only — no pixel or screenshot witness for underline geometry exists in the rig, and no owner ruling was supplied this batch (the batch cannot supply one). The HOLD carries to batch 168 on the same two named exits; no negative check beyond the scoped absence-of-draft record.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 3284/0 |
| harness2 | 249/0 on its first run; no flake observed this batch |
| harness3 | Twenty runs: seventeen at 41/0, three at 40/1 — all three 40/1 runs are the known ambient random-pick back-to-back flake on an unmodified harness (each failed on the same ambient check: never the same clip back-to-back, p2 null; clips look-left ×2, look-up ×1); FAIL 0 in seventeen of twenty runs; modal 41/0 is the evidence, standing record stays 41/0 modal |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 on its first run this batch (profile dir /tmp/chr-w95h ensured present before the run) |
| visual-fix | 27/0 |
| probe167 | 11/0 |
| after167 (current tree) | 13/0 |

Reduced motion: no clocks created or restated this batch; no RM entries owed.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the doors territory stays closed for the sheen/glow family while the sheen fix stands; batches 58–166's kills, closures and settlements stand; batch 95 completed the surface enumeration, batches 96–167 re-verified it with all drift counts unmoved, and the teletext text-decoration HOLD carries. Next pass: 1841. Batch 168's queue is a standing re-verification queue only, on the same terms as batch 167's — with one census note carried forward: from batch 168 the fixed-chrome census reads the merged tree's reality for cmdk-trigger (absent, per sibling commit 1d95ca5), and the probe/after fixed-chrome read must tolerate the absent seat and record it as absent rather than failing on it.

## Ship record

- Batch commit: 0e60ec47e2b0f209cba955886cb9ecf413d4130c on polish-loop (authored as darek225 <darek225@users.noreply.github.com>), on top of 9d5737b (batch 166 ship-record commit). Changes: POLISH_LOG.md (batch-167 section + batch-168 queue), POLISH_BATCH167_REPORT.md (new). No CSS/JS change, no harness change. `git status` in the polish worktree showed only the pre-existing unstaged work95-captures/*.png modifications, left untouched and never staged; the other lane's unstaged work/wildclash.html modification sits in the main checkout and was likewise untouched.
- Merge base movement: the brief expected origin/main at 9c59a8deb75555195faaa454dce9cc78ae12ffa1 (cmdk-button head; verified in the fetched history, batch 166's b9d6b1f is its ancestor). Main then moved repeatedly under sibling lanes while this batch shipped, each wave inspected before proceeding: 0299a2c (buyout-remove merge, 92d50aa — no home surface), 39ab419 (a multi-lane merge wave incl. the content cull df151c6 and ticker/edu/contact lanes — its index.html delta is copy-only: shortened `<title>`, three "found empirically" phrase removals; no structural or census impact), d1c4c12 (search-rain-fix merge, 12c7b26 — search-page assets only, no index.html delta), and 4213fa1 (how-i-work merge, 1252923 — index.html meta-description copy and one added pip-readout sentence; copy-only, no census impact). Two push attempts were rejected non-fast-forward as main advanced (merge commits 4584aa5 on 39ab419 and 7ece7ee on d1c4c12, both harness-verified 3284/0 on their merged trees, then superseded — never force-pushed). The shipped merge was built in a third fresh detached worktree (`~/workspace/polish-b167/merge-wt3`) on the then-current main 4213fa1: merge of polish-loop (0e60ec4) authored as darek225 produced merge commit bf7b3fa25b41ad9e5375e5aeb2e0309030e3e245.
- Harness re-run on the shipped merged tree before push: polish-loop harness 3284/0 (also 3284/0 on both superseded merged trees — the sibling lanes' changes, including the cmdk-trigger removal, break no polish-loop check). Merged-tree `assets/polish-loop.css` sha256 confirmed e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b. Push clean — main confirmed at bf7b3fa via `git ls-remote`. No force-push.
- Live verification: fetched https://www.darekanderson.me/ and https://www.darekanderson.me/assets/polish-loop.css via Python requests with cache-busting. Merged-tree file sha256: e08e131d3e9834f12337505b2f287d9dcd37291d649a3c9f75a851f59516dc1b — byte-identical to batches 93–166's shipped file, as expected since this batch changes no CSS. Cycle 1: home 200, live CSS sha byte-matched the shipped sha — no deploy stall, no re-trigger commit needed.
- This ship-record commit is merged and pushed to main the same way; final main hash is recorded by the report to the coordinator (the hash cannot be self-referenced inside this commit).
