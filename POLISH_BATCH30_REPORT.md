# Polish Batch 30 Report — passes 581–600

Standing polish program, batch 30. Base: `e6240b6` (origin/main at batch start — batch 29's tip; polish-loop fast-forwarded). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, opacity/colour/text-shadow/letter-spacing/box-shadow states only.

Method: dedicated diags first for every queue head (rig `~/workspace/.plprobe30`: diag30 for the door btn / fbadge wiggle / medieval btn / pip entry / div-stat, diag30b re-aiming the door btn with the pip ITEMS pane live), then a fresh twenty-probe bench (census30 C1–C20), then AFTER proof on the edited tree (after30 31/33, both failures resolved — one real cascade tie fixed by rescoping and re-proven, one mid-flight read re-proven at true settle in after30b 4/4), all in production computed styles, settled reads throughout, and every press proof retried on verified `:active` engagement (pressRetry), per batch 29's binding lesson. No pass was taken on an unproven mechanism.

**Evidence discipline (two queue items closed with NO pass; one census lead was a wrong selector; one after failure was real).** The fbadge wiggle lead is dead: twenty multi-sample wiggle presses held `:active` with the full press state in 20/20 samples, including samples where a text selection demonstrably started — selection does not drop the press, and diag29's single contrary sample is best explained by the rig's non-engagement artifact. The medieval `.btn` press stays unproven: diag30's dedicated diag verified its hover completely but `:active` never engaged in 4 attempts × 3 samples (0/12, beyond the ~1-in-4 artifact rate; the same button failed diag29's control presses) — no press pass was taken; its provable hover took the two ink passes instead. after30's 597 failure was a real cascade tie (section-header:408 sets the src line's tracking at equal specificity and loads later — pass 572's exact mechanism), fixed by rescoping through `.stats`; its 599 failure was a mid-flight read (12.84px/.643 on a .2s clock), re-proven at true settle.

## Queue verdicts

**1. Fallout door `.btn` — DIAG DONE (diag30b), ONE PASS (600).** Diag30's first aim failed structurally: the doors live in the pip ITEMS pane with only the selected door unhidden, so the aim probed display:none instances (pass 387's proof note records the same trap). With ITEMS live and door 0 visible (636×348), the btn's own states are fully alive (tracking .26→1.82px, shadow and sink stepping at hover and the verified press) over the richest rest on the page. The one flat channel was the chromatic stack's amber bloom at the door's states — taken as 600, one pass, judged honestly per the queue.

**2. Fbadge wiggle/selection lead — DIAG DONE, LEAD DEAD, NO PASS.** Twenty wiggle samples, mechanism disproven (above). Pass 321's family untouched; the lead is closed, not re-queued.

**3. Medieval `.btn` press — DIAG DONE, NO PRESS PASS.** Engagement never verified (above). Hover channels proven as a set and taken: text-shadow (585) and letter-spacing (586), both flat at hover before. The press goes to batch 31 with one remaining idea (keyboard activation) or closure as rig-unprovable.

**4. Pip entry head/cta at entry press — DONE (581–584).** The entry press engaged first try via pressRetry (diag28 could not engage it at all). Head held its hover values under the press (581 glow step, 582 tracking); cta held hover ink with no shadow and flat tracking (583 glow, 584 tracking).

**5. Div-stat (idx 3) label under 572 — CONFIRMED, NO PASS OWED.** Diag30 Q5 pressed the div stat with engagement verified: its label gains 572's blue burn and the 2.6px press tracking. The one-read confirmation the queue asked for.

**6. Census kills** (already treated / not polish's): brutal cell span (colour, tracking, shadow all step — C6), news screed p (573's family complete — C12), machines sec-title (544/545 complete — C20), gloss src colour/glow (537's family; its tracking is 597), pip tab colour/fill/glow (C11; its tracking is 594), xp tab and start own presses (complete; their flat channels were the hovers — 589/590), teletext colophon (reads null in the DOM — C16, no element to treat), pip-sb name (C15's state selector was a wrong guess — batch 31, selector discovery first).

**7. Ledger checks (standing).** Markup untouched this batch, so the census counts stand: machines readout rows 0 focusable descendants; medieval scraps 0 focusables — both focus families stay gated on owner markup. Pass 287 stays closed: `.ah-tagline` count 0, `TAGLINE_LINES` empty, harness2's tagline contract green. Dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call (594 took a new channel only and does not touch the question).

## Passes 581–600 (all PROVEN in computed styles, BEFORE → AFTER)

- **581** — pip entry head at entry press: text-shadow 0 0 8px rgba(125,255,138,.55) → 0 0 12px rgba(125,255,138,.8); 555's clock carries it.
- **582** — pip entry head at entry press: letter-spacing 1px → 1.7px; clock restate adds letter-spacing to 555's.
- **583** — pip entry cta at entry press: text-shadow none → 0 0 8px rgba(125,255,138,.45); clock restate adds text-shadow + letter-spacing to 556's.
- **584** — pip entry cta at entry press: letter-spacing normal → .5px; 583's clock carries it.
- **585** — medieval `.btn` on hover: text-shadow none → 0 0 8px rgba(255,176,0,.45); clock restate adds text-shadow + letter-spacing to pass 4155's.
- **586** — medieval `.btn` on hover: letter-spacing .5px → .9px; 585's clock carries it.
- **587** — readout blink on band hover: text-shadow none → 0 0 9px rgba(255,255,255,.5); the pass at 5993's clock carries it.
- **588** — readout blink at band press: 0 0 14px rgba(255,255,255,.75).
- **589** — xp tab on hover: box-shadow 0 3px 7px rgba(0,25,70,.35) → 0 4px 9px rgba(0,25,70,.45); the pass at 1468's clock carries it.
- **590** — xp start on hover: rest shadow stack restated verbatim + 0 0 16px rgba(110,255,150,.4); clock restate adds box-shadow.
- **591** — gloss kicker on band hover: grounding pair + 0 0 14px rgba(140,210,255,.25); 522's press shadow restated after it and re-proven (the 578 tie idiom).
- **592** — teletext prompt at term press: text-shadow 0 0 7px rgba(0,255,0,.45) → 0 0 12px rgba(0,255,0,.7); the pass at 6374's clock carries it.
- **593** — machines sec-note at band press: letter-spacing normal → .3px (the 557/558 family's missing third); clock restate adds letter-spacing to the pass at 6275's pair.
- **594** — pip tab at its press: letter-spacing 3px → 3.6px; clock restate adds letter-spacing to pass 4485's pair.
- **595** — xp card idx at card press: colour rgb(37,107,30) → #1c5417; clock restate adds colour to the pass at 5829's pair.
- **596** — xp card badge on card hover: box-shadow 0 4px 8px rgba(0,16,64,.45) → 0 6px 12px rgba(0,16,64,.5); the pass at 6357's clocks carry it.
- **597** — gloss stat src at stat press: letter-spacing 1.89px → 2.35px; scoped through `.stats` (the after30 tie fix); clock restate adds letter-spacing to the pass at 1558's pair.
- **598** — medieval scrap h3 on scrap hover: text-shadow none → 0 0 9px rgba(146,64,14,.45); clock restate adds text-shadow to the pass at 1274's pair.
- **599** — medieval scrap h3 at scrap press: 0 0 13px rgba(146,64,14,.65) (after30b's settled read).
- **600** — fallout door `.btn` on door hover: the chromatic stack's amber layers deepen (0 0 8px/.55 → 0 0 11px/.7, 0 0 20px/.3 → 0 0 24px/.4), fringe offsets verbatim; clock restate adds text-shadow to pass 4124's pair.

Reduced motion: no new RM entries — every batch-30 clock rides an element already on the kill list (pip-entry head/cta, medieval `.btn`, readout `.blink`, xp `.tab`, xp-start, gloss `.kicker`, teletext `.prompt`, source `.sec-note`, pip-tab, card `.idx`/`.badge`, stat `.src`, scrap h3, door `.btn`). Live RM-emulated reads prove the restated clocks at 0s (after30: pip-tab, medBtn, doorBtn, head, cta, src, note).

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 953/0 (931 + 22 new checks) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `b07f7ff` (passes 581–600 + harness checks), log: `937c3ef` (batch-30 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `937c3ef`.
- Live proof: production `assets/polish-loop.css` returned sha256 `2e90a0ca…` on the first poll, byte-identical to the shipped file; home 200. No deploy stall this batch. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.

## Continuation

Next pass: **601**. Batch-31 queue (full text in POLISH_LOG.md): (1) the medieval `.btn` press — one remaining engagement idea (keyboard activation); if that cannot prove it either, the item closes as rig-unprovable, no pass ever taken on it; (2) the pip-sb name at its row's states, selector discovery first (census30 C15's guess failed); (3) the fallout door h3's tracking at door states (ITEMS method); (4) the fallout door p at door states (ITEMS method); (5) the brutal cell b tracking at the cell press (census30 C5's flat channel, cut from batch 30 for 600); plus the standing owner-gated items (machines/scrap focus families, pass 287, dead-selector cleanup, study retag, era-doors closed territory, pass-366 layering, the burst). Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
