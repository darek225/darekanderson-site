# Polish Batch 49 — Passes 961–980

Batch 49 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag49 the census (the four queue heads in depth plus a bench sweep across nine bands, navClear throughout, ground scans rejecting interactive points, rect-stability waits, held-press time-series). diag49b ran the follow-up own-state reads: centre-point reads for targets that are themselves interactive, the source band re-read with its readout ground exclusion lifted, and the fallout door's dedicated method. Then the design, then AFTER proof on the edited tree — after49 79/79 in a single run, every pass proven in production computed styles with guard controls asserted in-sample. Mechanism evidence came from file greps and computed reads; no cssRules walk was used. All rig scripts and outputs are kept in `~/workspace/polish-b49/`.

## One rig lesson, diagnosed and retired

The ground scan rejects interactive points, so inside a target that is itself a button the scan finds nothing: diag49's stat own-state read came back MISSING. The corrected read is the centre point (the target's own centre, engagement asserted in-sample), which diag49b used for the stat, RE-ROLL, the badges and the hint. Standing from this batch: interactive targets take centre-point own-state reads; cycling targets are read by sampling the channel in question in a held series with the cycle itself named as the control.

## Queue items, as ordered in batch 48's continuation

1. **btn-ghost filter census → saturate pair (961/962).** Filter none at band states in diag49. Its own states own brightness (instant-scroll reads: hover brightness(1.04) via pass 46's screed `.btn` road; press brightness(.95) saturate(.9) via the `.btn:active` road at polish-loop.css line 400), so the band road takes the other register on 957/958's shape: saturate 1.15 at band hover, 1.3 at the press, the hovered button guarded out and the pressed button stood down by one guard more — by construction on a proven channel, named in the pass. No clock restate: the winning clock already carries filter .16s (computed-verified).
2. **The gloss .stat filter judgment → brightness pair (963/964).** The batch-34 no-pass judged the strip; the individual pill owns its ground: no child owns a filter family (grep-verified — colour, text-shadow, letter-spacing only), its own hover and press held filter none (diag49b centre-point read), so nothing compounds — the scrap doctrine (953) applied to glass. Brightness 1.05/1.08; clock restated with filter.
3. **Fallout door filter re-read → KILLED with mechanism.** The dedicated method: filter held none at rest across ten samples while the door's opacity swung .55–.99 on its alive-glow cycle (the cycle named as the control), and none at band states on both doors. Two owners bar the channel: the door's own hover owns brightness(1.15) (pass3:845, read alive in the own-hover series), and its `.btn` child owns a filter family, so a band filter compounds over a treated child — the pip-device doctrine from batch 48.
4. **News sec-title filter census → brightness pair (965/966).** Flat in diag49. Priced against the h1 hesitation: the hero headline's wash stays killed (treated, animated), but this title is a leaf heading — no children, no animation on the title itself — the pane title's exact posture (959). Brightness 1.06/1.1; clock restated with filter.

## Bench (967–980)

All filter pairs on the leaf doctrine (brightness 1.06/1.1, clocks restated with filter, guards counted on both rungs before writing):

- **967/968** — the medieval sec-title: flat in diag49; alive-flick owns its opacity, a separate channel, named in the pass.
- **969/970** — the fallout sec-note: flat in diag49, the pane title's band-mate.
- **971/972** — the teletext prompt: filter and shadow both flat in diag49.
- **973/974** — the tank hint: flat in diag49 while the glass stepped (916/917 controls); clock restated on its own plain shape.
- **975/976** — the foot badges: flat at band states and at their own hover (diag49b); the hovered badge guarded out; its own press unlatched in diag49b, stand-down by construction as at 958.
- **977/978** — RE-ROLL saturate: flat at band states and at its own hover and press (diag49b) — the channel is unowned, so the band road takes saturate 1.15/1.3 on the 946/957 idiom.
- **979/980** — the source sec-title: flat in diag49b (ground found with the readout exclusion lifted), the pane title's posture in the console register.

## Census kills

Killed with mechanism: the fallout door filter (queue item 3 above); the screed filter (compounding over its buttons' filter families — 961's ghost and 957's yellow own them); the XP tray filter (its start and task children own band filter pairs, read stepping in diag49); the era-doors door filter (its `.no` child owns filter); the pip-entry filter (its cta `.btn` owns a filter family, with its own band pair already standing); the entry-no filter (compounds under 953's scrap breath); the brutal cell span filter (compounds under the cell's own saturate pair); the hero h1 filter (the hesitation stands — a wash over the treated, animated headline); the readout blink filter (its blink is its life; a wash is the wrong register). Batch-50 queue is written into POLISH_LOG.md's continuation state (head: the source sec-note filter census, then the gloss kicker, the hero-sub, the pip-entry box-shadow, the entry-no box-shadow, the white-max border press rungs). Next pass: 981.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 1445/0 (1407 + 38 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after49 (browser, full slate) | 79/79 in a single run |

Reduced motion: no new kill-list entries — every touched or restated clock already dies by its standing entry, each asserted by the batch's harness check. After49's RM section proves the stat clock at none under emulation with 963 applying instantly at band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed while the sheen fix stands; the gloss `.stats` container no-pass (batch 34) stands — batch 49's stat pair is the individual pill, judged separately in the log.

## Ship record

- Code + harness: `b06b47d`; log: `a678e0a` (branch polish-loop). Merge to main via a clean detached worktree; the main checkout's uncommitted files and the unstaged `work/wildclash.html` modification, and this worktree's pre-existing `work95-captures/*.png` modifications, were never touched. All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `71b5f99b…`, byte-identical to the shipped file; home 200. No deploy stall this batch: the poll matched on its first cycle after the merge push (merge commit `56fa2bd`, which also folded in origin/main's batch-48 ship commits that landed concurrently; two earlier push attempts were rejected non-fast-forward while that lane's merge was in flight, then the push fast-forwarded cleanly). Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
