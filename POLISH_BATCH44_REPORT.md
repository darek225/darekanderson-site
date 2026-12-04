# Polish Batch 44 — Passes 861–880

Batch 44 of the standing polish program: 20 passes on the home page, implementation only in `assets/polish-loop.css` (index.html only), copy and facts unchanged, no first-person text, AA holds, visible by default, reduced motion respected, transform/opacity-only animation. `polish-loop.js` untouched this batch.

Method: diag44 the census (the five queue heads plus a bench sweep, navClear throughout), then the design, then AFTER proof on the edited tree — after44 95/102, every failure diagnosed to mechanism before re-proof, after44b 25/25 closing them. Mechanism evidence came from file greps and computed reads; no cssRules walk was used. A service restart wiped /tmp mid-census: the first diag44 run's sections A–E are lost and are named in the log as superseded, not evidence; the rig was rebuilt from the standing pattern and the census re-run whole.

## Queue items, as ordered in batch 43's continuation

1. **Teletext fbadge tracking pair (861/862), tie check first.** Diag44 A read from footer ground outside the term (the hit element was the footer itself): tracking flat at web2's .5px through verified band hover and press, the border (747/768) and shadow (708/709) ladders stepping beside it as controls. The badges' own .06em family computes .72px at the proven 12px and stands on five carriers (own hover, term hover, term press, term focus-within, the landing); diag44's term-state reads prove .72px under both term states. The band steps therefore guard the term out (`:not(:hover)`/`:not(:active)`, `:not(:focus-within)`, band `:not(:target)`) and sit a rung under the family: .6px at band hover, .68px at the press. Pass 321's clock restated in full with letter-spacing. Sovereignty proven in after44: term hover and keyboard focus-within both hold .72px with 861 stood down.
2. **XP rubber tracking pair (863/864), tie check against 645 clean.** Tracking flat at web2's 1px through both band states while the ground ladder stepped beside it (645 at card hover, 7799/7806 at the band states, re-proven). 645 owns the shadow channel only and no other rule sets the stamps' tracking, so the pair rides 7799/7806's guard shape on unworked cards: 1.15px / 1.3px. Pass 645's clock restated with letter-spacing.
3. **Tank hint tracking pair (865/866), judgment taken in the open.** Flat at pass3's .4px through both band states at the proven 12.5px, its opacity (736/737) and ink (797/798) channels stepping beside it as controls. The taken steps (.55px/.7px) are the proportion the stat figures took in 859/860 — judged a pass, on 797/798's selector shapes; the hint's standing clock restated in full with letter-spacing.
4. **Hero-sub dedicated read → tracking pair (867/868).** The read the queue owed: gloss ground on the band element itself, the sub asserted unhovered — tracking flat at xmb-ui's .015em (.24px at the proven 16px) through both band states, its grounding ladder stepping beside it (6331/6332 as controls). No polish rule sets the sub's tracking. Steps at the 859 proportion (.4px/.55px) on the family's own plain shape (6609), the press stated after the hover on the 6613 precedent; pass 6331's clock restated with letter-spacing.
5. **Source readout row box-shadow judgment → pair in the row's own idiom (869/870).** Diag44 E censused the furniture: no ground of its own (transparent), 284's wash at the band states, the dotted leader, and exactly one box-shadow idiom — pass 68's inset phosphor bar, own hover only; the box channel read none at rest, band hover and band press. Judged PASS: the .term precedent cuts for stepping furniture an element owns, and the .line no-pass (batch 43) bars inventing a channel — this channel exists. Unworked rows take the bar at .3 (hover) / .5 (press) on 284's guards, under 68's full .9, proven sovereign in after44 by the row's own hover. Pass 68's 1.1s trail clock carries both steps; no clock is stated.

## Bench (871–880)

- **871** — the start word's hover rung (.55px over the flat .4px, its shadow stack byte-flat beside it); the press rung is benched to batch 45, the button's own press family uncensused. Clock union restated with letter-spacing.
- **872/873** — the medieval stamp's tracking pair: the ribbons' ladder (1.15px/1.3px) on the page's other stamp, same base (1px) and size (12px); clock union restated.
- **874–879** — the six sec-head hover rungs. Diag44 proves the batch-28 press ladders (545/593 source, 549/557 medieval, 542/543 fallout) never had hover rungs: titles flat .5px at hover, notes flat normal. Each rung now stands at its ladder's midpoint (.7/.15, .75/.18, .8/.25) under its press; all six clocks already carry letter-spacing from their press passes' restates.
- **880** — the headline's hover rung: 1.05px over xmb-ui's .01em (.84px at the proven 84px), the gloss band's largest type and its last flat channel. The press rung is benched to batch 45. No clock is stated: after44 reads the headline's standing transition at .18s, which carries the step.

## One real defect, caught by the proof and repaired before shipping

The six rungs as first written tied their batch-28 press rules at (0,4,1) and won on position, so after44's press controls read the hover values in all six heads. Batch 42's tie lesson — written for press restates then — governs hover rungs over an existing press rule too. The repair guards the band `:not(:active)` on all six rungs; harness strings and pass comments were updated to the shipped selectors, and after44b re-proves every ladder end to end (hover rung lands, press rule stands). A second failure was the proof's own: after44 paired rubber[2] with card[2] by index, but the rubber lives in card 6 — the guard was sound, the pairing was not. After44b proves the guard on the rubber's own card, found by `closest()`. Both lessons are written into the log's continuation state as standing method.

## Census kills and benches

Killed with mechanism: the tank frame's border press step (pass 750's recorded design — the frame's press register is its catch-light's, and 805/806's filter ladder re-proved stepping 1.05/1.1 in diag44 C), the rivets' box-shadow (a ring around the strip, blunt), the brutal cells' border colour (the era's register is the hard black edge), the counter-strip's tracking (no text of its own — the batch-32 rule), the kicker's box-shadow (text takes grounds; its ground is treated). Treated flats, no pass owed: idx tracking (.5/.75/1 steps), tray border, src tracking, blink tracking, prompt tracking (.45/.75 steps). Benched to batch 45: the term labels' (li b) tracking pair, the start press rung, the headline press rung, the XP tabs' tracking pair.

## Evidence

| Suite / run | Result |
|---|---|
| polish-loop harness | 1277/0 (1248 + 29 new) |
| harness2 | 249/0 |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |
| after44 (browser, full slate) | 95/102 — 6 rung-tie failures (defect above, repaired) + 1 proof pairing fault (re-proven) |
| after44b (targeted re-proofs) | 25/25 |

Reduced motion: no new kill-list entries were needed — every clock this batch touches or restates (fbadge, rubber, start, hint, hero-sub, h1, row, stamp, the six sec-heads) already dies by its standing entry, each asserted by the batch's harness checks. After44's RM section proves fourteen touched clocks at 0s under emulation, with 861 applying instantly at the band hover.

Standing ledger unchanged: machines rows + medieval scraps focus families owner-gated; pass 287 closed (tagline); dead-selector cleanup and the study retag are their owners'; pass-366 layering is the device owner's call; the medieval .btn press item stays closed; the doors territory stays closed while the sheen fix stands; the gloss `.stats` container no-pass (batch 34) stands.

Batch-45 queue is written into POLISH_LOG.md's continuation state (head: the teletext term labels' tracking pair on diag44's proven flat; then the start press rung, the headline press rung, the XP tabs' tracking pair), along with the two new standing proof methods. Next pass: 881.

## Ship record

- Code + harness: `6c1f710`; log: `0e27020`; report: `6bc2fc1` (branch polish-loop). Merge to main: `61a4c33`, made in a clean detached worktree; the main checkout (hero lane's clip-v3 branch, its uncommitted files, and the unstaged `work/wildclash.html` modification) and this worktree's pre-existing `work95-captures/*.png` modifications were never touched. `git ls-remote` confirms origin main `61a4c33`, origin polish-loop `6bc2fc1` (before this addendum). All commits authored darek225.
- Live proof: production `assets/polish-loop.css` returned sha256 `d4098886…` on the second poll (~30s after push), byte-identical to the shipped file; the first poll still served batch 43's `99eb5991…`. Home 200. No re-trigger needed. Deploy inspection from the VM remains unavailable (stored Vercel CLI token invalid); production bytes are the verification, per the standing rule.
