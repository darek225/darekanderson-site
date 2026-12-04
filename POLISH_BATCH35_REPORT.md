# POLISH BATCH 35 REPORT — passes 681–700

**Status: shipped and live-verified.** Code and log commits on `polish-loop`, pushed to main (ls-remote confirmed at ship; SHAs and the production sha256 are recorded at the end of this report). Implementation was CSS-only, in `assets/polish-loop.css`, plus 22 new checks in `polish-loop-harness.js`. No JS changes; no hero/tank/CD/WildClash contact. Copy and facts unchanged; content visible by default; this batch works in tracking, colour and glow, as the program's recent batches have.

Method: dedicated diag first for every queue head (rig `~/workspace/.plprobe35`: diag35 for the three heads, census35 K1–K16 and census35b for the fresh bench and the reads census35 lost to a ground miss, diag35b for the fallout door/button DOM diagnosis the first AFTER run forced), then AFTER proof on the edited tree (after35 run 1: three failures and a crash, all diagnosed to mechanism and fixed at the mechanism — see Evidence discipline; run 2: 76/78, the two failures the pane-title controls run under the wrong pane, re-proven in after35c 5/5 under the right one), all in production computed styles, settled reads with frames pumped throughout, and every press proof retried on verified `:active` engagement, per batch 29's binding lesson and batch 32's remedy. Selector and channel discovery preceded every pass; no pass was taken on a guessed selector or an unproven mechanism. The medieval `.btn` press item was not reopened — it stays closed as rig-unprovable (batch 31).

## The queue heads

**1. Gloss stat labels at band states — the pair taken (681/682).** diag35 confirmed census34c J6's flat from the gloss right-edge ground (top element the band's own kicker; the stat's own `:hover`/`:active` false in-sample): the label held 1.75px tracking and its depth pair at band hover and the verified band press, while its own states re-proved beside it (hover 2.2px; press 2.6px with pass 572's blue burn as a third layer). The band takes the steps below the stat's own: 1.95px on band hover (681), 2.2px at the band press (682), guarded off the stat the hand is on, on pass 572's clock.

**2. The brutal cell box at the band press — a press channel exists; a single press step taken (683).** census34's H15 read was compromised: its band-centre aim landed ON a cell (idx 2 flashed pass 516's white while its siblings held the wash), so its "wash holds at press" was a cell press, not a strip press. diag35 found true strip ground — a point where `elementFromPoint` is the strip itself — and pressing it left all four cells at pass 128's .05 wash, flat, while the cell's own press control re-proved (flash white, sibling at wash). The channel is the wash's depth: at the strip press the unpressed cells deepen .05 → .09 (683), the pressed cell held out by the guard. after35 re-proved all four deepened from strip ground, and the pressed cell's flash with a sibling deepened beside it.

**3. The fallout pane title at band states — census34's kill LIFTED; the pair taken (684/685).** census34's H5 aim had landed on the device, so its "band" reads were device states and the kill rested on them. diag35 re-read from the sec-head ground, off the device (device `:hover`/`:active` false in-sample at both ground states): the visible title ("DOOR STATUS") sat flat in every channel at band hover and the verified band press — and its tracking held 4px through ALL states, its own included: no rule anywhere steps it. The title now opens in tracking alone — 4.3px on band hover (684), 4.6px at the band press (685) — colour and glow left to 502/461/368. The clock restate stands on pass 461's rule as the full union. Controls re-proven in after35c: its own hover wakes (502), and the device press wakes it (368) with the band press's 4.6px standing beside the wake.

## The bench (686–700, from census35/35b)

- **686/687** xp card rule at band states (flat; the clock at 7264 carries tracking) — pair to .2px/.25px, guarded off the hovered card, under 630's card-press .3px re-proven above it.
- **688/689** fallout door line at band states (flat; the clock at 6955 carries it) — pair to .15px/.3px, guarded; 606/607 (.2px/.45px) re-proven on the door once its pane was opened.
- **690/691** xp title bar at band states (resting .4px held; the clock at 7276 carries it) — pair to .55px/.7px, under 631/632 (.6px/.85px) re-proven above it.
- **692** stat source line at band hover — colour .55 → .68, midway to 655's press .8; scoped `band:not(:active)` so 655 keeps the last word at the press, re-proven sovereign in the same sample.
- **693** stat figure at band hover — the depth pair gains a faint blue burn (0 0 8px at .22), a step under 656's press burn (12px/.4), re-proven above it.
- **694/695** xp card badge at band states (resting .5px held) — pair to .65px/.8px; the clock restate stands on the 6357 rule.
- **696/697** xp quick-view at band states (flat; its own states never touch tracking) — pair to .25px/.45px; the clock restate stands on 381's rule as the full union; 381's own hover rise re-proven with letters at rest.
- **698/699** fallout door button at band states (the resting amber glow flat) — the outer bloom steps 12px/.25 → 16px/.32 → 20px/.4, inset restated, `!important` against pass3's line-841 lock (see Evidence discipline); a door-family shade re-proven on the button at door hover, not the band value.
- **700** teletext row labels at the band press (flat in every channel; the standing clock at 7348 already carries text-shadow, no restate) — a press-only single in pass 664's shape: the untouched rows' labels burn in their own cyan (0 0 9px at .55), guarded off the pressed row, whose own burn (574) re-proved above it. Band hover re-proven flat; the label's hover step is benched to batch 36 so the pair is taken together there.

## Census kills

Families proven complete, treated in channels the census did not first read, or carrying no safe channel, recorded in the log: news sec-title (K3 — 531/532 step colour and tracking at band states, and a batch-28 pass letterpresses it at the press), medieval scrap paragraph (K5 — tracking steps 1.5/1.7/1.95 at band states), news btn-ghost (K9 — tracking steps .5/.75/1), gloss CTA button and reroll (one band rule steps both .8/1.05/1.3), news btn-yellow (tracking steps .5/.75/1), stat box (K1 — flat in every channel, killed on the standing rule: its only channels are ground channels and the stats stay glassy by design; no invented ground, no panels), teletext row (K11 — its channels are its children's, already taken; no blunt inheritance into treated families), K7/K10/K12/K13/K14/K16 (exists=0, kills by absence). Benched for batch 36: the teletext label's band-hover step (700's pair partner), the doors' first paragraph (doorP0 — flat at band states, 12px at 1px from a skin sheet, its own-state family never read; a dedicated own-states read precedes any step), the tank wrap (census35b's aero right-edge point never engaged `.era-aero:active` in five press tries — a rig miss, not evidence; re-read with a working ground point).

## Evidence discipline

after35 run 1 failed three checks and crashed; every failure was diagnosed to mechanism before any fix, and no proof was weakened. (a) Passes 698/699 read flat at the band states while their sibling line rule (688) fired in the same sample: diag35b's rule census found pass3.css line 841 locking this button's `box-shadow` with `!important`, so the passes as written were dead rules. The fix follows the program's own precedent — passes 137 and 333–334 carry `!important` against this exact lock, named in their comments; 698/699 now hold the same terms, their comments amended to say so, and the two harness checks updated to the shipped strings (the checks were wrong together with the rules, not loosened). (b) The crash: the fallout doors live inside the Pip-Boy device's ITEMS pane at 0×0 until the pane opens (diag35b's ancestor chains), so the door aim returned null. The controls now open the ITEMS pane first; the door then aims and 606/607 re-proved on it. (c) Run 2's two failures were the pane-title controls run after that pane switch — 502/368 are scoped to the active pane's title, and idx 0's pane was hidden by then; after35c re-ran both under diag35's conditions (STAT pane, the default) at 5/5. Separately, census35's gloss triple was lost to a ground miss (the gloss band has no `.sec-head`) and was recovered in census35b rather than assumed.

## Suites (edited tree, worktree's own harness copies)

| suite | result |
|---|---|
| polish-loop | 1065/0 (1043 + 22 new) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

Reduced motion: no new kill-list entries were needed — every batch-35 clock was already in the list by its standing group entry, each verified present in the block (stat span, stat src, stat b, pane title, brutal cell, card line, door p, xp-name, badge, qv, door btn, term li b). after35's RM section (emulated `prefers-reduced-motion`) proves nine of the batch's clocks at 0s, the label's band-hover opening applying instantly, and the cells' strip-press wash deepening instantly.

## Ledger (standing, unchanged)

Machines readout rows and medieval scraps still carry 0 focusable descendants — their focus families stay gated on owner markup (specs stand in the log). Pass 287 stays closed (`.ah-tagline` count 0, `TAGLINE_LINES` empty). Dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call. The medieval `.btn` press item stays closed as rig-unprovable. The pre-existing unstaged `work95-captures/*.png` modifications were left untouched.

## Batch-36 queue (written into POLISH_LOG.md's continuation state)

Head: the teletext label at band hover (pass 700's pair partner, benched so the pair is taken together). Then: the doors' first paragraph (dedicated own-states read before any band step is written), the tank wrap re-read with a ground point that verifiably engages `.era-aero:active`, and the standing owner-gated items. Next pass: 701.

## Ship record

- Code: `778ba4d` (passes 681–700 + 22 harness checks), log: `bb6691e` (batch-35 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `bb6691e` before this report commit.
- Live proof: production `assets/polish-loop.css` returned sha256 `54a032e0…` on the second poll (~30s after push), byte-identical to the shipped file (the first poll still served batch 34's `88001689…`); home 200. No re-trigger needed. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.
