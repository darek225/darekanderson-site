# Polish Batch 46 — Passes 901–920

Batch 46 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag46 the census (the four queue heads in depth plus a bench sweep across eight bands, navClear throughout), diag46b the re-reads the first run's scroll timing invalidated (rect-stability waits before every scan and aim), diag46c the bench fillers and own-state controls, diag46d the computed clock unions, diag46e the XP tab census. Then the design, then AFTER proof on the edited tree — after46 23/28, after46b 30/33, after46c 7/7, every failure diagnosed to mechanism before re-proof and two of them real defects in the new rules, repaired in the writing below. Mechanism evidence came from file greps and computed reads; no cssRules walk was used.

## Queue items, as ordered in batch 45's continuation

1. **News screed `.big` text-shadow hover rung (901).** Diag46b verified the flat: the headline held its letterpress alone (`0 1px 0` white .85) at rest and the verified band hover, its tracking stepping beside it (880), the brick halo landing only at the band press (573: 14px at .35). The rung is the halo's midpoint — 8px at .2, the letterpress line kept verbatim — with the band guarded `:not(:active)` so 573 keeps the press. Proven in after46b: hover reads the midpoint stack, the press reads 573's full halo.
2. **Gloss reroll text-shadow dedicated read → pair 902/903, and the family it opened (904–909).** Diag46b (ground on the kicker, engagement verified): the reroll's shadow held the grounding pair (`0 1px 3px` at .65, `0 0 16px` at .3) through rest, band hover and the verified band press, while its tracking stepped (646/647) and its own hover adds the white third layer at .55 (section-header:361, proven in-sample on the green button). The band road wakes the same layer at .28 (hover) and .42 (press), the pair kept verbatim under it, the label guarded out so its own hover and keyboard focus keep the full .55. The same census carried the two CTA buttons — identical flat pair, identical own-hover layer — taken as href-scoped pairs on 624/626's idiom (904/905 green, 906/907 yellow) — and the stat source line, whose pair was equally flat: 908/909 wake a sky layer (8px at .25 / 12px at .4) under 6154's own-press blue burn, the pressed stat stood down by guard. Sovereignty proven in after46b: reroll and green own hovers keep the .55 layer with the band rules stood down; the stat's own press keeps 6154's burn.
3. **Fallout door h3 dedicated read — KILLED with mechanism, no pass taken.** Diag46 (ITEMS pane opened by `click()`, witnessed by rects): the chromatic stack is byte-identical at rest, band hover and band press, and its fringe layers (−.7px red .45, +.7px cyan .36) are constant even at the door's own hover and press, where only the phosphor glow layers deepen (7px/.75 → 9px/.95 → 12px/1.0). The fringe is the register the heading is built on; the glow already has a complete own-state ladder. A band step would either double-drive the door family's glow channel or shift the aberration balance — both fight the register. 712/713's band tracking re-proven as controls (polled). The door line's band shadow dies by the same register.
4. **Tank glass dedicated read → filter pair 916/917; the vignette killed.** Diag46 (band states verified from section ground): the sheen ladder stands (777/778, re-proven as controls in after46b), and the vignette stack held byte-identical in every state — the window lane's static pane, priced in batch 39 and left to its owner. The channel no state had read was the glass's filter: none at rest, band hover, band press and wrap hover. The pane now clears a breath on the band road (brightness 1.05 / 1.09) on 777/778's exact guard shape, sheen and vignette lifted together; the filter clock is stated (the computed union was `all` at 0s, diag46d) and the reduced-motion kill list gains the glass.

## Bench (910–915, 918–920)

- **910/911** — the screed ghost's letterpress pair: the cream line (`0 1px 0` at .45) flat through every band state in diag46/46b while shadow, border and tracking stepped around it (724/725, 756/757, 641/642); deepens to .65 at band hover and seats at .8 with a low cream halo at the press, the worked button stood down. No clock restate — the computed union already carries text-shadow .2s (diag46d). Its own-press control proven in after46b (pass 46's base line stands, the guard down) behind a one-shot click swallow, the ghost being an external X link.
- **912/913** — the teletext footer badges' seat-shadow pair: text-shadow none in every band state (diag46) while tracking, border and seat stepped (861/862, 747/768, 708/709). A ground, not a glow: `0 1px 2px` in the band's slate at .35/.5, the press adding a low sky sheen. Clock restated with text-shadow.
- **914/915** — the medieval stamp's filter pair: filter none in every state including its own hover and press (diag46c, engaged in-sample), while its shadow, ground and tracking ladders stepped (748/749, 872/873). Brightness 1.06 / 1.12 on the band road; clock restated with filter; the rock keeps transform. The hovered stamp's own inset-ring family re-proven sovereign (filter none under the guard).
- **918/919** — the news yellow's letterpress pair: 910's partner in its own register — the line deepens to .55/.65 and a warm halo (rgba(255,244,214)) wakes behind it, on diag46c's proven flat.
- **920** — the chosen XP tab's lift, hover rung only: diag46e showed only `.pl-chosen` carries the drop (`0 3px 7px` at .35); the unchosen tabs wear an inset top light alone, so the lift is scoped to the chosen tab (0 4px 9px at .42) and a uniform rule was refused as inventing a drop. The press rung is benched to batch 47, as the pass comment records; the unchosen tab's unchanged inset light is proven as the in-sample control.

## Two real defects, caught by the proof and repaired before shipping

The static harness passed both first writings (its position checks cannot see a lost cascade); the browser proof caught both, on the batch-42 tie lesson, generalised once more: count the guards on BOTH rungs before writing a pair.

1. **915** as first written was unguarded (`(0,4,1)`-class) and lost on specificity to 914's guarded hover rung — after46's press read held brightness(1.06) with the band's `:active` asserted in-sample. The repair carries 914's `:not(:hover)` guard, tying specificity so position decides; re-proven in after46b (1.12 at the press, band `:active` asserted).
2. **903/905/907** as first written carried one guard fewer than their hover rungs (the `:not(:focus-visible)` the hover rungs carry against section-header's focus rule), so the hover rungs outranked them: after46b's press reads held the .28 layer through the full 6s poll, while 909 — whose press rung carries the extra guard (`.stat:not(:active)`) — fired in the same press. The three press rungs now carry the full guard shape; after46c re-proves all three at .42 with the hover rung re-checked standing before the press.

## Rig lessons, standing from this batch

- The ground scan must reject interactive points: a press+release is a click, and diag46c's first run clicked through its medieval ground and navigated away mid-census. The scan in this batch's rig rejects any point inside a link, button or tab.
- Own-press controls on links need a one-shot click swallow (capture-phase, `:active` unaffected): the screed ghost is an external X link whose click left the page; the stat opens a kit pop on click.
- Rect-stability waits precede scans and aims: diag46's first gloss and news reads were taken over a still-scrolling page (smooth scroll plus late layout) and are named superseded by diag46b.
- A held-press time-series outranks a single press read: diag46c's single read of the status bar held .12 and suggested pass 816 was dead; after46's 12-sample held-press series caught the .2 glow firing. The single read was a starved-frame capture; 816 stands, no defect.

## Census kills and benches

Killed with mechanism: the fallout door h3 and door line band text-shadow (the chromatic register, item 3 above); the tank glass vignette (the window lane's static pane); the source readout row's text channels (letter-spacing there inherits into the treated name/val — the counter-strip rule); the XP card art filter (steps at band states — treated by the card family); the scrap box press seat (649 stands; diag46c's flat press read was mid-transition); the pip statusbar (815/816 stand, proven above); the hero-sub box-shadow (none in every state and no honest channel — text on hero ground); the brutal slate (border — batch 44's kill stands; the sec-note selector is absent from the band). Benched to batch 47: the XP tab press rung (920's pair partner), the unchosen tabs' inset light, the source `.blink` band read (rig first — the source band would not engage from ground outside the readout across three methods in this batch's censuses; recorded as not-evidence, not a kill), the XP card `.open` census, the news screed box border census.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 1339/0 (1307 + 32 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after46 (browser, full slate) | 23/28 — two ground engagements (rig, re-proven in after46b), the 915 tie (repaired), the 712 unpolled read (re-proven polled), one aero ground (re-proven) |
| after46b (re-proofs + gloss press) | 30/33 — the three failures the 903/905/907 tie, repaired above |
| after46c (repair proof) | 7/7 |

Reduced motion: one new kill-list entry (the tank glass's filter clock, pass 916); every other clock this batch touches or restates (buttons, reroll, src, ghost, news yellow, fbadge, stamp, screed .big, tab) already dies by its standing entry, each asserted by the batch's harness checks. After46's RM section proves four touched clocks at 0s under emulation, with 916 applying instantly at the band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed while the sheen fix stands; the gloss `.stats` container no-pass (batch 34) stands.

Batch-47 queue is written into POLISH_LOG.md's continuation state (head: the XP tab press rung, 920's benched half; then the unchosen tabs' inset light, the source .blink rig-and-census, the XP card .open census, the news screed box border census). Next pass: 921.

## Ship record

- Code + harness: `f345985`; log: `1f25a35`; report: `452f0ca` (branch polish-loop). Merge to main: `139d404`, made in a clean detached worktree; the main checkout (hero lane's clip-v3 branch, its uncommitted files, and the unstaged `work/wildclash.html` modification) and this worktree's pre-existing `work95-captures/*.png` modifications were never touched. All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `625f8e9c…`, byte-identical to the shipped file; home 200. The deploy stalled on the batch-45 pattern: the merge push and a first empty re-trigger (`470669d`) went unbuilt through a full 40-poll file-backed round (~23 minutes, every poll serving batch 45's `9280a47d…`); a second re-trigger (`771cebc`) was pushed and the second poll round matched on its second cycle. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
