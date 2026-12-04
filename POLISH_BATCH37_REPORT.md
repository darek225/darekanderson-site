# POLISH BATCH 37 REPORT — passes 721–740

Batch 37 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. Method: dedicated diags first for every queue head (rig `~/workspace/.plprobe37`: diag37 queue heads, diag37b the headline's verified press + the ghost's band states, diag37c the bench picks' clocks and own-state controls, census37 the bench slate), then AFTER proof on the edited tree (after37 63 pass / 5 fail, every failure diagnosed to mechanism and re-proven in after37b 13/1 and after37c 5/0), all in production computed styles with settled reads, frames pumped, every press retried on verified `:active` engagement, guard controls asserted in-sample.

A rig finding worth carrying: the diag rule-scan walk has been silently empty in every batch that used it — under CSS nesting support every style rule carries a truthy (empty) `cssRules` list, so a walk that recurses on `cssRules` first never checks a selector (proven: ruletest3 found 27 top-level hits for one needle where the walk found 0; diag36's scans were empty for the same reason). Batch 37's mechanism evidence came from file greps and computed reads. A future scan must test `selectorText` before recursing. State-based rule scans have a second blind spot: they cannot see `:hover`/`:active` rules at rest, which is why the screed button's tracking scan read empty while its rules stood in the file.

## The queue heads

1. **Teletext term headline band pair (721/722)** — the prompt line (14px) opens on band hover (.45px) and further at the band press (.75px), the term guarded out; its colour stays pass 110's palette cycle. Diag37's first press point (14,577) never engaged `:active` — a rig miss, named as such; diag37b verified the press at (14,686) with the term neither hovered nor active. The computed transition was all/0s, so the clock is stated (.18s).
2. **Fallout device band-hover partner (723)** — the device takes a halo whisper on band hover (.08 at 16px over the restated rest stack), under 324's own-hover halo (.1/14px), with 650's band press (.2/22px) and 325's landing spill (.16/22px) held out by the guards and proven sovereign as controls in after37, the landing read included.
3. **News screed-button press re-probe — closed as already treated, no pass taken.** Diag37 C proved at a verified band press (134,320, `:active` engaged) that the tracking ladder already stands: .5 rest → .75 band hover → 1px band press, from the `.btn-yellow` band rules at polish-loop.css:7367/7373 (the button's classes are `btn btn-yellow`). Census36's "press unproven" was its point never engaging. The batch's screed-button passes (724/725) went to the button's flat channel instead: its shadow lifts on band hover (18px at .22) and seats at the band press (7px at .26), the button guarded out, 46's press and the own-hover blue shadow proven sovereign.
4. **XP tray re-read (726/727, 740)** — diag37 D proved the tray flat in every state (rest, band hover, verified band press, own hover, own press); only its children had families. Taken as an inset band pair: the left light .35 → .55 on band hover → .7 at the band press with the lower inset deepening to .6, the tray guarded out, the computed filter-only transition restated as a union with box-shadow. The tray clock (740) burns at the band press only (9px at .55), on pass 716's press-only precedent; its computed transition was all/0s, so the clock is stated.

## The bench (728–739, from census37)

- **728/729** — the unworked brutal cells take a seat shadow at band states (3px/10px at .14 hover, 1px/4px at .22 press), the hovered/pressed cell guarded out; pass 16's inversion (a 999px inset) proven untouched on the worked cell.
- **730/731** — the unworked fallout doors' rims green up at band states (84,120,84 → 104,148,104), under the worked door's full phosphor border. Two repairs inside the pair: pass3 locks the border `!important` (pass3.css:455), so the steps carry `!important` on pass 323's precedent; and the clock — pass3's 1.6s border-color rule (pass3.css:844) never wins in this theme, the standing clock being polish's own at line 843 — so the union restates it with border-color added (after37b's record proved the channel uncovered without it; after37c proved it covered, both steps landing).
- **732/733** — the screed's shadow lifts at band states (6px/18px at .21 hover, 2px/8px at .25 press), under 326's own-hover lift (10px/26px at .26, proven as the control), the screed guarded out.
- **734/735** — the screed headline's tracking opens at band states (1px → 1.2px → 1.45px), beside 573's letterpress, proven still firing in the same press sample.
- **736/737** — the tank hint rises at band states (.82 → .9 → 1), the wrap guarded out; 577's wrap-hover full strength re-proven as the control.
- **738/739** — the Win95 door cards' hard shadow lifts a step at band states (8px/8px at .38 hover, 4px/4px at .42 press), under the card's own lift (10px/10px at .4) and seat (6px/6px at .4), both proven as controls. Closed-territory reasoning recorded in the pass comment and the log: the channel is the card's hard drop shadow (layout geometry), not the sheen/glow the sheen fix governs on these cards — batch 36's bar-pair precedent. Pass3 locks the rest shadow `!important` (pass3.css:385); the steps carry `!important` on 323's precedent.

## Census kills

News screed btn tracking (treated — the re-probe above), screed btn-ghost tracking (treated — the same ladder, diag37b G), source blink and value at band states (treated, steps proven in census37), brutal strip at band states (treated), doors body paragraph tracking at band states (treated, .3/.5 proven), medieval scrap block tracking (flat, not taken — a tracking step on a full text block is a blunt instrument), xp card border (skin-owned channel; the cards wear eleven skins), tank glass (killed again — batch 36's reasoning stands: the stack is the window lane's surface and its gradient channel jumps rather than dials).

Named as not evidence: census37's gloss reads — its ground points never engaged the band (hover assert false, no press point; the fixed kit nav covers the ground the scan finds, the same invalidity batch 36 named in census36). The gloss slate is re-queued to batch 38 as a re-read, not a kill.

## Evidence discipline

After37's five failures were each diagnosed to mechanism before any re-proof, and no proof was weakened. (a) 730/731 and (b) 738/739 were dead on pass3's `!important` locks (border at pass3.css:455, shadow at pass3.css:385) — the steps now carry `!important` on the standing 323/262 precedent, and after37b re-proved both pairs with their own-state controls sovereign. (c) The 728/729 control asserted `box-shadow: none` on the hovered cell; its inversion is a 999px inset (pass 16's mechanism), so the guard had in fact held — the control was corrected to assert the inset and the absence of the seat value, the same class of correction as batch 36's .18 rim control. (d) The 730 clock record then exposed the last gap: with the union rule briefly removed, the computed transition showed no border-color at all — pass3's 1.6s rule loses to polish's line-843 clock — so the union was restored and after37c proved the channel covered with both steps landing.

## Suites (edited tree, worktree's own harness copies)

| suite | result |
|---|---|
| polish-loop | 1108/0 (1087 + 21 new) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

Reduced motion: four new kill-list entries — the headline element, `.era-news.screed`, `.era-news.screed.big`, `.era-xp.xp-tray.pl-clock` (the batch's new clocks); every other clock the batch rides was already in the list by its standing group entry, each verified present. after37's RM section (emulated `prefers-reduced-motion`) proves eleven touched clocks at 0s, with 721 applying instantly at the band hover.

## Ledger (standing, unchanged)

Machines readout rows and medieval scraps still carry 0 focusable descendants — their focus families stay gated on owner markup (specs stand in the log). Pass 287 stays closed (`.ah-tagline` count 0, `TAGLINE_LINES` empty). Dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call. The medieval `.btn` press item stays closed as rig-unprovable. The era-doors `.no` bar and door headings stay closed territory for the sheen/glow family while the sheen fix stands; batch 37's shadow-only pair on the door cards is recorded in the log with its reasoning, on batch 36's bar-pair precedent. The pre-existing unstaged `work95-captures/*.png` modifications were left untouched.

## Batch-38 queue (written into POLISH_LOG.md's continuation state)

Head: the gloss band re-read with the mid-viewport ground method (census37's gloss ground never engaged; its reads are invalid, not evidence). Then: the teletext term-row wash pair, the fallout pip readout tracking pair, the screed btn-ghost shadow pair, the XP card shadow pair, the teletext fbadge border step, the medieval stamp shadow (identify its band-state tilt rule first), the tank frame border step. Standing items carry over unchanged.

## Ship record

- Code + harness: `0730189` (polish-loop). Log: `70201ca`. Report: this file (hash in the follow-up commit). Merge to main: `a3370a9`. All commits authored as darek225 <darek225@users.noreply.github.com>. `git ls-remote` confirms origin main at `a3370a9` and origin polish-loop at `70201ca` before the report commit.
- The merge was made in a clean detached worktree, not the main checkout: the main checkout currently sits on the hero lane's `clip-v3` branch with that lane's uncommitted files and the pre-existing unstaged `work/wildclash.html` modification in its tree. Nothing in that tree was moved, stashed, or touched; the pre-existing unstaged `work95-captures/*.png` modifications in the polish worktree were likewise left untouched.
- Live proof: production `assets/polish-loop.css` returned sha256 `fceefda1…` on the second poll (~45s after push), byte-identical to the shipped file (the first poll still served batch 36's `8aad94d9…`); home 200. No re-trigger needed. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
