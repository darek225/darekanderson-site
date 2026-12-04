# Polish Batch 50 — Passes 981–1000

Batch 50 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag50 the census (the six queue heads in depth plus a bench sweep across seven bands, navClear throughout, ground scans rejecting interactive points, rect-stability waits, held-press time-series), diag50b the follow-up (the fallout sec-title census, the tank-frame border depth), and a CDP matched-styles probe that caught this batch's one dead writing before the AFTER proof ran. Then the design, then AFTER proof on the edited tree — after50 86/86 in a single run, every pass proven in production computed styles with guard controls asserted in-sample. Mechanism evidence came from file greps and computed reads; no cssRules walk was used. All rig scripts and outputs are kept in `~/workspace/polish-b50/`.

## One rig lesson, diagnosed and retired

Pass 987's first clock writing was dead: stated on the plain `.entry-no` shape, it passed the static harness and changed nothing in computed styles. The mechanism, proven by CDP matched styles: the entry tab is a scrap *paragraph*, and the scrap-p clock at polish-loop.css:7098 (color .15s, text-shadow .2s, letter-spacing .18s) outranks every `.entry-no` clock on specificity (0,3,2 over 0,3,1) — diag50's computed union was the scrap-p union all along. The restate was rewritten on the `p.entry-no` shape at (0,4,2); after50's computed clock check is the proof. Standing from this batch: when a restated clock's computed read does not move, probe matched styles for the winning rule before rewriting; an element's own-class rules are not necessarily its clock's owner. A second phantom was retired the same week: a border *colour* read with style none / width 0 is not evidence — the XP tray's top and the tank-glass both read colours for borders that are never painted.

## Queue items, as ordered in batch 49's continuation

1. **Source sec-note filter census → brightness pair (981/982).** Flat in diag49b (readout exclusion lifted) and re-confirmed in diag50, while its ink family stepped. Priced against the readout wash kill: a leaf line outside the readout is the pane title's posture (959), the 969 note's exact shape. Brightness 1.06/1.1; clock restated with filter.
2. **Gloss kicker filter census → brightness pair (983/984).** Flat in diag49 and diag50 while colour, tracking and glow stepped. A leaf line; its `::after` block cursor is its only child surface and owns no filter family, so nothing compounds — the cursor lifts with the line it terminates. Brightness 1.06/1.1; clock restated with filter.
3. **Hero-sub filter census → KILLED with mechanism.** Flat in diag50 while its text-shadow pair stepped (control). The hero-sub is a multi-line text *block*, not a leaf line: text blocks take grounds, its band gesture is already owned by its stepping shadow pair, and a brightness wash over the hero's text stack is the h1 hesitation's shape. The hesitation stands.
4. **Pip-entry box-shadow census → shadow pair (985/986).** None at band states in diag49 and diag50, the ITEMS pane opened by click() with aria-selected witnessed. The filter channel is its cta child's (killed batch 49); shadow is a separate question, and the row owns its ground: an inset phosphor bloom, .08 at band hover / .14 at the press. No clock restate — the winning clock at 7329 already carries box-shadow .2s (computed-verified). Its own hover/press own the background family, a different channel, so no guard.
5. **Medieval entry-no box-shadow census → shadow pair (987/988).** None at band states in diag49 and diag50. Shadow is not the filter channel batch 49 killed. The tab is a physical chip (paper surface, hairline border, rounded top corners, main-v20:337) — a box that owns its ground: warm paper shadow 0 2px 6px rgba(59,36,18,.28) at band hover, 0 3px 9px at .38 on the press. Clock restated on the winning scrap-p shape (the rig lesson above).
6. **White-max border press rungs → split verdict.** *Doors half → pass 989:* the door's border read in depth (2px outset, every side rgb(255,255,255) at rest, hover and held press) — no brighten rung exists, so the press-only seat steps the bezel colour down to the face silver #c0c0c0 while the hand is down; the outset shading derives from the one colour, so the whole bezel flattens toward the face. Stated `!important` over pass3's `!important` lock at higher specificity; clock restated with border-color. *Tray half → KILLED as priced, retargeted as pass 990:* diag50 read the tray's four sides in depth — border-top style none, width 0px at every band state; the white colour is a phantom channel. Its one painted border is the left hairline at rgba(0,30,90,.5), not white-max. The white-max edge lives one element up, the taskbar's inset top light (pass3:781, rgba(255,255,255,.35), flat at band states): pass 990 dims it to .1 alpha at the band press, the bar's lit edge flattening in the channel that actually paints it. New clock stated; the taskbar joins the RM kill list this batch.

## Bench (991–1000)

All filter pairs on the leaf doctrine (brightness 1.06/1.1, clocks restated with filter, guards counted on both rungs before writing):

- **991/992** — the news sec-note: flat in diag50, the 969/981 note posture in the broadsheet register.
- **993/994** — the medieval sec-note: flat in diag50, band-mate to the headline paired at 967/968.
- **995/996** — the XP sec-title: flat in diag50; its static window-chrome shadow is a different channel and holds.
- **997/998** — the XP sec-note: flat in diag50, under the headline paired at 995/996.
- **999/1000** — the fallout sec-title: flat in diag50b; alive-crt animates its opacity (alive.css:15), a separate channel, named in the pass on the exact precedent of the medieval title at 967. Pass 1000 closes the leaf filter census batches 48–50 ran band by band: every leaf heading and note line on the page now breathes with its band.

## Census kills

Killed with mechanism: the hero-sub filter (queue item 3 above); the XP tray border press rung (queue item 6 tray half — phantom channel, no border painted; retargeted to the taskbar's inset lit edge at 990); the tank-glass border pair (bench candidate — diag50's depth read: border width 0px, style none on every side, the rgb(18,48,63) colour the same phantom; the band's border family belongs to the tank-frame, whose border press rung heads the batch-51 queue). Batch-51 queue is written into POLISH_LOG.md's continuation state (head: the tank-frame border press rung — its border steps rgb(10,15,28) → rgb(43,58,88) at band hover on 805's guard shape and held at the hover value through diag50's held press). Next pass: 1001.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 1483/0 (1445 + 38 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after50 (browser, full slate) | 86/86 in a single run |

Reduced motion: one new kill-list entry — the taskbar (pass 990's new clock); every other touched or restated clock already dies by its standing entry, each asserted by the batch's harness check. After50's RM section proves the taskbar and source-note clocks at none under emulation with 981 applying instantly at band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed for the sheen/glow family while the sheen fix stands (989's bezel rung is a band-press border seat, a different family); the gloss `.stats` container no-pass (batch 34) stands.

## Ship record

- Code + harness: `5c5545f`; log + report: `3bb78e5` (branch polish-loop). Merge to main via a clean detached worktree (merge commit `38dfe00`); the main checkout's uncommitted files and the unstaged `work/wildclash.html` modification, and this worktree's pre-existing `work95-captures/*.png` modifications, were never touched. All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `d7c12407…`, byte-identical to the shipped file; home 200. No deploy stall this batch: the poll matched on its first cycle after the merge push. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
