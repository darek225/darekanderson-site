# POLISH BATCH 38 REPORT — passes 741–760

Batch 38 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. Method: dedicated diags first (diag38 the queue heads, diag38b the bench unknowns, census38 the fresh slate — all band states taken from true ground with the mid-viewport method: ground points restricted to y in [150,850], band `:hover` asserted in-sample before any read, presses retried until band `:active` verifies), then AFTER proof on the edited tree (after38 83 pass / 1 fail, the failure diagnosed to mechanism and re-proven in after38b 6/0), all in production computed styles with settled reads and guard controls asserted in-sample. Mechanism evidence came from file greps and computed reads; no cssRules walk was used (batch 37's finding stands).

## The queue head: the gloss re-read

Batch 37 named census37's gloss reads not-evidence: its ground points never engaged the band under the fixed kit nav. The re-read with the mid-viewport method (diag38 §1, band hover and press both asserted in-sample) resolves the slate:

- **Mostly treated.** The stat figure's glow steps at band states (.22/8px hover, .4/12px press), the src brightens (.55 → .68 → .8), the span's tracking steps (1.75 → 1.95 → 2.2px), the reroll's tracking steps (.8 → 1.05 → 1.3px), and the cta-row's buttons carry passes 624–627's ladder.
- **The cta-row container: killed.** Its children are treated; a container-level step would only echo their ladders through inheritance.
- **The stat box: killed with mechanism.** Its shadow reads `none` in every state, its own hover and press included. The section-header lane's XMB-row restyle sets `box-shadow:none` on the stat at (0,4,1) from a later sheet, tying and outlasting passes 6/155 — the pill shadow family is dead by that deliberate flat-row design, and the row's living channels all step at band states. No pass taken on either candidate; the re-read was the deliverable, as queued.

## The queue pairs and steps

- **741/742 — teletext term-row wash pair.** Rows held a transparent ground through both band states; they now wash in the band's green (.08 hover, .14 press), each row guarded out. Pass 79's blue wash (.28) and its press deepening (.4) re-proven sovereign as controls.
- **743/744 — fallout pip readout tracking pair.** The readout box's tracking held `normal` at band states (device and readout asserted untouched in-sample); it now mirrors the source value's ladder (.3px hover, .55px press, from 7690/7694), guarded through the device so 486–489 keep the readout under device hover. Clock union restates 4509's box-shadow clock with letter-spacing added. Pass 417's rim light re-proven as the own-hover control.
- **745/746 — XP card shadow pair.** The card shadow held its tilt fallback (4px 6px 18px at .42) through both band states; the unworked cards now lift (6px 9px 22px at .5) and seat (2px 3px 12px at .56), hovered/pressed card guarded out. Pass 7 locks the rest shadow `!important`, so the steps carry `!important` on pass 323's precedent.
- **747 — teletext fbadge border step.** Both badges' borders held (156,200,228) through both band states; on band hover the unworked badges step to (190,224,246), the hovered badge's Ceefax colour (the sibling's control read black over magenta) kept sovereign by the guard. Single step, as queued.
- **748/749 — medieval stamp shadow pair.** The queue's precondition was met first: the stamp's tilt rule is **identified** as alive.css's `alive-rock` idle (rotate −1.6°→1.2°, 4s ease-in-out infinite alternate-reverse) — diag38's rest time series sweeps the whole range and the computed animation name reads `alive-rock`. It is an always-on animation, not a band rule; census37's rest/hover tilt reads were its phases. The stamp's shadow, none in every state, now seats in the band's brown ink (0 5px 12px at .3 hover, 0 2px 6px at .42 press), its text-shadow family (7723/7729) re-proven firing beside it.
- **750 — tank frame border step.** The frame's border held rgb(10,15,28) through both band states and the wrap-hover control; it now steps to rgb(43,58,88) on band hover, guarded off the wrap, with 704/705's catch-light steps re-proven firing beside it (.22/.5 in-sample). Clock union restates 704's box-shadow clock with border-color added. Single step, as designed in batch 37.
- **751/752 — readout text colour pair** (census38): the text held its dim ink (#a9e8ae) at band states; it now takes the halfway ink (#baf1c0) at band hover and the full lit ink (#c9f5cd — 488's value by the band's road, on 737's precedent) at band press, guarded through the device.
- **753/754 — readout head glow pair** (diag38b): the amber head line held every channel flat at band states; it now glows (7px at .35 hover, 10px at .5 press), guarded through the device.
- **755 — brutal cell caption hover rung, with repair.** The captions had a press step (7420: 9px at .3) but no hover glow; the rung (7px at .18) completes the ladder. after38's press read caught the rung swallowing the step — appended after 7420 at equal specificity, the hover rule won the press state (batch 29's 578 mechanism). Repaired on batch 29's precedent: 7420's rule restated verbatim after 755; after38b re-proved the ladder end to end. One false record named: after38b's first run died in a service restart, and its partial live file showed a hover that never engaged; the clean re-run (6/0) supersedes it.
- **756/757 — news ghost border pair.** The queue's shadow pair closed as **already treated**: diag38 proved passes 724/725's `.btn` rules reach the ghost (it wears the `.btn` class) — its band shadow reads .22/18px and .26/7px. Diag37b's "none in every band state" was read on the batch-36 tree, before 724/725 existed. The pair went to the ghost's flat channel instead: its border, sky (156,200,228) at every band state, now inks toward its brick (hover rgb(139,115,129), the midpoint; press rgb(131,73,80)), pass 77's brick border re-proven as the own-hover control.
- **758/759 — XP tray clock tracking pair.** The digits' tracking held .4px at band states (740's glow is press-only); they now open (.55px hover, .7px press), guarded through the tray, beside 740's burn re-proven in the same press read. Clock union restates 740's text-shadow clock with letter-spacing added.
- **760 — XP card bar step.** The cards' title bars held no shadow in any state (diag38b's card-hover control included); the unworked cards' bars now cast a soft seat onto the card body at band hover (0 3px 8px at .28). Single step on the 747/750 precedent, its press register queued as batch 39's question; the clock is stated (.18s — the bar's computed transition was all/0s).

## Census kills

Gloss cta-row container (children treated), gloss stat box (killed with mechanism, above), teletext colophon (absent from the DOM), news stamp (absent), doors `.btn` (absent), aero rivets (decorative background layer, no honest channel), fallout pip tab at band states (flat, but device owner's furniture), source val colour (flat grey; its register is its treated glow/tracking), and the already-treated set proven stepping in census38: medieval scrap p tracking, brutal cell b glow, teletext row b glow, fallout door p tracking, source row name tracking, source readout box rim, news screed p tracking, xp card open tracking, gloss kicker and stat figure.

## Suites (edited tree, worktree's own harness copies)

| suite | result |
|---|---|
| polish-loop | 1130/0 (1108 + 22 new) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

Reduced motion: one new kill-list entry — `.era-xp .card .xp-bar` (760's stated clock); every other clock the batch rides was already in the list by its standing entry, each verified present. after38's RM section (emulated `prefers-reduced-motion`) proves twelve touched clocks at 0s, with 741 applying instantly at the band hover.

## Ledger (standing, unchanged)

Machines readout rows and medieval scraps still carry 0 focusable descendants — their focus families stay gated on owner markup (specs stand in the log). Pass 287 stays closed (`.ah-tagline` count 0, `TAGLINE_LINES` empty). Dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call. The medieval `.btn` press item stays closed as rig-unprovable. The era-doors `.no` bar and door headings stay closed territory for the sheen/glow family while the sheen fix stands; batch 38 took no door pass. The pre-existing unstaged `work95-captures/*.png` modifications were left untouched.

## Batch-39 queue (written into POLISH_LOG.md's continuation state)

Head: the XP tray dot idx1 band pair (flat in every state read, siblings animated; design its channel and read its computed transition first). Then: the XP card bar press step (760's open question), the fallout readout-no band pair, the gloss stat span re-check (header-sheet family; census before any step), the teletext fbadge press re-check (multi-badge verified press diag first). Standing items carry over unchanged.

## Ship record

- Code + harness: `61911de` (polish-loop). Log: `baac4d3`. Report: this file (hash in the follow-up commit). Merge to main: `807e18f`. All commits authored as darek225 <darek225@users.noreply.github.com>. `git ls-remote` confirms origin main at `807e18f` and origin polish-loop at `baac4d3` before the report commit.
- The merge was made in a clean detached worktree, not the main checkout: the main checkout still sits on the hero lane's `clip-v3` branch with that lane's untracked files and the pre-existing unstaged `work/wildclash.html` modification in its tree. Nothing in that tree was moved, stashed, or touched; the pre-existing unstaged `work95-captures/*.png` modifications in the polish worktree were likewise left untouched.
- Live proof: production `assets/polish-loop.css` returned sha256 `1d638b6d…` on the first poll, byte-identical to the shipped file; home 200. No re-trigger needed. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
