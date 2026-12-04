# Polish Batch 27 Report — passes 521–540

Standing polish program, batch 27. Base: `fa69467` (origin/main at batch start — batch 26's tip; polish-loop fast-forwarded). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, colour/text-shadow/letter-spacing/box-shadow/transform states only.

Method: BEFORE census (rig `~/workspace/.plprobe27`, census27 + diag27 + diag27b + diag27c), then AFTER proof on the edited tree (after27 33/41, with the eight failures superseded by after27b 15/15 on verified band points and settled reads), all in production computed styles.

**Evidence discipline (three contaminations/artifacts caught, one queue item killed by an owner's deliberate design, one pass redesigned).** The burst queue item is killed, not filled: the badge is `display:none` under t-gloss (xmb-ui.css:136, the XMB lane's deliberate call — "the rotating starburst badge has no XMB analogue: negative space wins"); its rect reads 0×0 and passes 31/41's filter family is inert under this theme, so a transform pass would be a phantom — the slots went to the stat figure (536) and the card line (538/539). census27's blink "rest" sample (0/paused ×6) was an off-screen artifact (the readout had never been scrolled into view, so w2-blink had not started; diag27's in-view samples alternate 1/0 running) — the family's real gap was only the inherited flare at the row press, which 525 fills. diag27's stat reads were taken with focus held in the gloss band (the reroll focus was never blurred), so the figure's and source line's "rest" glows were the :focus-within states (passes 243/246); after27's blurred plain-hover reads are the clean ones, 536/537 are commented against the corrected mechanism, and after27b re-proved 246 under a deliberate focus-within. after27's unverified band point failed 505/496/527/529 (pass 32's smooth scroll drifts a mid-flight rect); after27b's verified point (rect polled stable, hit-tested inside the band, the band's own :hover/:active asserted) passes all of them — the CSS was never wrong. 523's first read was the batch-26 artifact (single read at transition progress ~0, a transparent 0px third layer); settled reads pass. Pass 540 was redesigned on its first AFTER read: the standing hover ink is `!important` (it answers pass3's locked resting ink), so the press colour carries `!important` too.

## Queue verdicts

**1. Gloss kicker at band hover — DONE (521/522).** Flat in all four states in census27 A (white .8, the XMB grounding pair, 4.08px tracking). Hover takes the ink to full white; the press adds a pale-blue burn behind the restated grounding pair and a tracking step.

**2. Burst on the transform channel — KILLED.** Owner's `display:none` (above). The transform channel is technically free (pl-burstpool animates filter only) and permanently unreachable under this theme.

**3. Gloss buttons at :focus-visible — DONE (523/524).** The diagnosis deepened the item: since the section-header restyle the CTAs are XMB rows, and that sheet's base rule (0,4,1, loaded later) killed pass 101's rim shadow and pass 5's box-shadow family on order at a tie — the buttons' live hand states are the XMB colour + text-glow, with pass 5's transform surviving alone. The passes work in the live register: at :focus-visible each button takes pass 5's lift plus a text-glow stepped past the hover's (16px/.55 → 22px/.75, grounding pair restated verbatim), scoped through the owner's own href selectors (green `href="#doors"`, yellow `href^="mailto:"`) at (0,6,2); a clock restate adds text-shadow to pass 5's pair on the cta-row buttons.

**4. Source .blink at the row press — DONE (525).** Holds solid for hover (336), landing (331) and readout press (360/396); at its own row's press it now takes the console's orange directly (#ffa040 + 9px/.85) over the inherited .val flare, with 336's hold re-proven in the same read.

**5. Fallout sec-note at band hover — DONE (526/527).** Ink #5cc46e → #7dff8a on hover, → #a9ffc0 at the press; the CRT fringes restated verbatim while the green glow steps 5px/.4 → 8px/.55 → 12px/.7.

**6. Doors body text at door press — DONE (530).** Pass 82's hanging indent deepens under :active (13.3px → 18.2px, 1.3em), riding 82's clock.

**7. Bench.** Fallout sec-title (528/529 — the five-layer CRT stack flat in every state; the three glow layers step on hover and again at the press, fringes verbatim), news sec-title (531/532 — flat #191713 takes the screed's brick on hover, deepens + tracks at the press), the news/study/work sec-notes at band press (533/534/535 — each read its hover value back under :active in census H; the machines note's press was already pass 496, re-proven), the stat figure under the hand (536, scoped `:hover:not(:active):not(:focus-visible)` so the press burn and keyboard glow stay above it — the press re-proven in the same session), the stat source line at the press (537, outranking pass 246's borrowed quarter at a tie on order), the card body line (538/539 — flat in every state in diag27c), the card title at the press (540, redesigned as above).

**8. Census kills** (already treated / not polish's): the Win95 door block at the press (shadow steps back + translate(2,2) dip, diag27b), the door title at the door press (inverts, diag27b), the machines row name at the press (glow 9/.75 → 13/.9, diag27b), the teletext fbadge at the press (lift returns to 0, colours hold, diag27c), the brutal cell label at the press (glow + further tracking, diag27c), the machines sec-note at band press (pass 496).

**9. Ledger checks (standing).** Machines readout rows: 0 focusable descendants; medieval scraps: 0 focusables (census27 L) — both focus families stay gated on owner markup. Pass 287 stays closed: `.ah-tagline` count 0, `TAGLINE_LINES` still empty by Darek's order. Doors h3 0 / h2 3 — dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call.

## Passes 521–540 (all PROVEN in computed styles, BEFORE → AFTER)

- **521** — gloss kicker on band hover: rgba(255,255,255,.8) → #fff; fresh clocks (colour .18s, shadow .2s, tracking .22s).
- **522** — kicker at band press: letter-spacing 4.08px → 4.7px; grounding pair restated verbatim + 0 0 22px rgba(140,210,255,.45).
- **523** — btn-green at :focus-visible: transform none → translateY(-1px); glow layer 16px/.55 → 22px/.75 (grounding pair verbatim); clock restate adds text-shadow .2s to pass 5's pair (settled reads, after27b).
- **524** — btn-yellow at :focus-visible: the same lift and glow step, mailto-scoped (settled reads, after27b).
- **525** — blink at its row's press: inherited #e8e8e8 → own #ffa040, shadow none → 0 0 9px rgba(255,102,0,.85); 336's hold re-proven (opacity 1 while pressed); fresh ink clock on the block.
- **526** — fallout note on band hover: #5cc46e → #7dff8a; fringes verbatim, glow 5px/.4 → 8px/.55; fresh clocks.
- **527** — fallout note at band press: → #a9ffc0, glow → 12px/.7 (verified band point, after27b).
- **528** — fallout title on band hover: glow layers 8/.85, 22/.5, 48/.3 → 10/.9, 26/.6, 56/.38; fringes verbatim; fresh shadow clock.
- **529** — fallout title at band press: glow layers → 12/1, 32/.7, 64/.45; fringes verbatim (verified band point, after27b).
- **530** — door body at door press: pass 82's indent 13.3px → 18.2px (1.3em / −1.3em); 82's hover re-proven; 82's clock carries it.
- **531** — news title on band hover: #191713 → #7a1f1f; fresh clocks (colour .18s, tracking .2s).
- **532** — news title at band press: → #5d1616, letter-spacing .5px → .85px.
- **533** — news note at band press: #3d5569 (511's hover) → #2f4356; 511 re-proven; 511's clock carries it.
- **534** — study note at band press: halo 10px/.35 (512's hover) → 15px/.55; 512 re-proven; 512's clock carries it.
- **535** — work note at band press: halo 12px/.35 (513's hover) → 17px/.5, navy offset layer restated verbatim; 513 re-proven; 513's clock carries it.
- **536** — stat figure under the hand: shadow → 0 0 11px rgba(11,118,196,.38) behind `:not(:active):not(:focus-visible)` guards; the press burn (13px/.45) re-proven above it; pass 221's clock carries it.
- **537** — stat source line at the press: shadow → 0 0 10px rgba(11,118,196,.45), outranking 246's borrowed quarter at a tie on order; the plain-hover read (XMB pair) and 246's focus-within read both re-proven (after27b); pass 182's clock carries it.
- **538** — card line on card hover: #12303f → #0b2531; fresh colour clock.
- **539** — card line at card press: → #061a24.
- **540** — card title at card press (redesigned): #0b76c4 → #0a5fa8 !important, shadow none → 0 0 6px rgba(11,118,196,.35); clock restate adds text-shadow to the standing colour clock; hover ink re-proven.

Reduced motion: the batch's six new clocks (gloss kicker, readout blink, fallout title, fallout note, news title, card line) joined the RM transition kill list on one line; the rest ride standing entries (cta-row buttons under `.btn`, stat figure and source line under theirs, card title under its own, the three note presses under 511/512/513's, the door body under pass 82's). Live RM-emulated reads prove all six at 0s while the fallout note's hover state still applies instantly (after27).

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 888/0 (867 + 21 new checks incl. RM entry) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `efbbcc9` (passes 521–540 + harness checks), log: `e544b30` (batch-27 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `e544b30` before this report's commit.
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `e80d9334…` byte-identical to the shipped file (matched on the third poll, ~40s after push; the first two polls served batch 26's `8ef3e021…`; no re-trigger needed); home returns 200. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.

## Continuation

Next pass: **541**. Batch-28 queue: (1) machines/scrap focus families — still owner-gated, ledgered specs stand; (2) pass 287 — tagline-gated; (3) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (4) study.html retag — the study lane's; (5) the era-doors `.no` bar and door-card headings stay closed territory while the sheen fix stands; (6) the Pip-Boy tab press layering (pass 366) — the device owner's call; (7) unprobed bench: the medieval entry-no at the scrap press (flat beyond hover in diag27c), the fallout title's letter-spacing at the band press (.5px in every state — the heading's last flat channel), the news title's shadow channel (none in every state — probe before deciding whether a print register wants a letterpress step), the gloss hero-sub at band states (probe only if a register suggests itself); the burst stays dead while xmb-ui.css:136 stands. Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
