# Polish Batch 28 Report — passes 541–560

Standing polish program, batch 28. Base: `02d862a` (origin/main at batch start — batch 27's tip; polish-loop fast-forwarded). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, colour/text-shadow/letter-spacing/box-shadow/transform states only.

Method: BEFORE census (rig `~/workspace/.plprobe28`, census28 + diag28 + diag28b + diag28c + diag28d), then AFTER proof on the edited tree (after28 38/41, with the three failures resolved as probe artifacts by after28d — 553 — and after28e — 555/556), all in production computed styles, settled reads throughout.

**Evidence discipline (four probe artifacts caught and corrected; one bench item deferred on a contradiction).** The queue's framing of the entry-no was itself an artifact: diag27c's scrap-press read caught passes 316/4977's transitions at progress ~0 (flat colour, a transparent 0px shadow); settled reads prove both land, and the family's one genuinely flat channel was the tracking — 541 takes it. census28's news band-press read showed pass 532 missing; diag28 re-proved 532 at three press points with the band's own `:active` asserted (census28's sec-head point had not held the press). diag28's news-button `:focus-visible` reads (fv:false) were a modality artifact — programmatic focus after mouse input; diag28b's real Tabs first read fv:true, byte-identical to rest, so 559/560 are real gaps. The pip entries live in the DATA pane (`.pip-log`), `display:none` until the DATA tab is clicked (diag28d): the DOM's first `.pip-entry` reads rect 0×0, census28's B18 reads were of that hidden instance, and after28e proved 555/556 on a visible entry. Deferred: the teletext fbadge press — pass 321 promises the dip to translateY(0) plus an inset shade, census28's settled press read held the hover lift with no shade; the probes contradict, so the fbadge takes no pass this batch and heads the batch-29 queue as a dedicated diag.

## Queue verdicts

**1. Medieval entry-no at the scrap press — DONE (541), narrowed.** Settled: colour #5f2413 (hover) → #7c2d12 (316), shadow → the rust glow (4977), tracking 1.5px flat in all three states. 541 steps the tracking to 2.3px at the press; the clock restate adds letter-spacing .2s to the number's pair.

**2. Fallout sec-title letter-spacing at the band press — DONE (542).** .5px in every state (census28) — the heading's last flat channel. → 1.15px at the press, 529's glow re-proven in the same read; the restate adds letter-spacing .22s to 528's clock.

**3. Bench — DONE.** Fallout note tracking (543, normal → .5px at the press), machines title glow + tracking at the press (544: 10px/.35 → 16px/.55; 545: .5px → .95px), machines note shadow channel (546, none → 9px/.4 at the press), news title letterpress (547 — the queue's probe-first item, decided yes: `0 1px 0 rgba(255,255,255,.55)` at the press, 532 re-proven), work title drop shadow (548, 1px 1px 2px/.85 → 1px 2px 4px/.95), study title tracking (549, .5px → 1.05px), hero-sub grounding (550 — flat in every state; at the band press it takes the kicker's register at body weight, rest re-proven clean), card idx on hover (551, 1.5px → 1.95px), card badge ink at the press (552, rgb(29,122,53) → #135c26), teletext prompt tracking at the terminal press (553, normal → .04em), stamp ring at the scrap press (554, inset .30/14px/.16 → .5/18px/.28), pip entry head/cta on hover (555/556), study/work note tracking at the press (557/558), news buttons at :focus-visible (559/560).

**4. Census kills** (already treated / not polish's): machines row name and val (glow + tracking step through hover and press), pip row name (tracking on hover, glow + tracking at press), pip readout name (glow on head hover, glow + tracking at head press), gloss stat label (tracking 1.75 → 2.2 → 2.6px through rest/hover/press), brutal cell (wash + ink on hover, wash step + dip at press), stamp hover family (89/201), pip entry-no (4472/4888/5342), teletext prompt flip at term hover (pass-17 family), doors h2 (closed territory; its press inversion is the owner's).

**5. Ledger checks (standing).** Machines readout rows: 0 focusable descendants; medieval scraps: 0 focusables (census28 L) — both focus families stay gated on owner markup. Pass 287 stays closed: `.ah-tagline` count 0, `TAGLINE_LINES` still empty by Darek's order. Doors h3 0 / h2 3 — dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call.

## Passes 541–560 (all PROVEN in computed styles, BEFORE → AFTER)

- **541** — entry-no at scrap press: letter-spacing 1.5px → 2.3px; 316's ink and the rust glow re-proven settled; clock restate adds letter-spacing .2s.
- **542** — fallout title at band press: letter-spacing .5px → 1.15px; 529's glow re-proven; clock restate adds letter-spacing .22s to 528's.
- **543** — fallout note at band press: letter-spacing normal → .5px; 527's ink re-proven; clock restate on 526's pair.
- **544** — machines title at band press: text-shadow 0 0 10px/.35 → 0 0 16px rgba(255,255,255,.55); 5720's clock carries it.
- **545** — machines title at band press: letter-spacing .5px → .95px; clock restate adds letter-spacing .18s.
- **546** — machines note at band press: text-shadow none → 0 0 9px rgba(255,255,255,.4); the #fff press ink re-proven; clock restate adds text-shadow.
- **547** — news title at band press: text-shadow none → 0 1px 0 rgba(255,255,255,.55); 532's ink + tracking re-proven under a verified press; clock restate adds text-shadow to 531's pair.
- **548** — work title at band press: text-shadow 1px 1px 2px rgba(0,20,80,.85) → 1px 2px 4px rgba(0,20,80,.95); 508's tracking re-proven; clock restate adds text-shadow to 507's.
- **549** — study title at band press: letter-spacing .5px → 1.05px; 510's halo re-proven; clock restate adds letter-spacing to 509's.
- **550** — hero-sub at band press: text-shadow none → 0 1px 3px rgba(3,12,26,.5), 0 0 16px rgba(140,210,255,.25); rest re-proven clean; fresh clock.
- **551** — card idx on card hover: letter-spacing 1.5px → 1.95px; 514's press glow re-proven; 514's clock carries it.
- **552** — card badge at card press: colour rgb(29,122,53) → #135c26; 515's press shadow re-proven; clock restate adds colour.
- **553** — teletext prompt at the terminal press: letter-spacing normal → .04em (0.56px at 14px; proven at the term's centre, diag28c/after28d); clock restate adds letter-spacing to 517's.
- **554** — stamp at scrap press: inset ring rgba(122,31,31,.30)/14px/.16 → .5/18px/.28; pass 1069's box-shadow clock carries it.
- **555** — pip entry head on entry hover: text-shadow none → 0 0 8px rgba(125,255,138,.55); fresh clock (visible DATA-pane entry, after28e).
- **556** — pip entry cta on entry hover: colour rgb(169,232,174) → #d0ffd6; fresh clock.
- **557** — study note at band press: letter-spacing normal → .35px; clock restate adds letter-spacing to 512's.
- **558** — work note at band press: letter-spacing normal → .3px; clock restate adds letter-spacing to 513's.
- **559** — news btn-yellow at :focus-visible: transform none → translateY(-1px); outer shadow 0 4px 14px/.18 → 0 6px 18px rgba(18,48,63,.28), inset line verbatim; text-shadow gains 0 0 14px rgba(255,190,60,.5) over its verbatim letterpress line; fresh clocks (diag28b).
- **560** — news btn-ghost at :focus-visible: box-shadow none → 0 0 0 2px rgba(18,48,63,.35), 0 0 14px rgba(18,48,63,.18); text-shadow gains 0 0 10px rgba(255,255,255,.5); fresh clocks.

Reduced motion: the batch's new clocks on elements without a standing entry (hero-sub, pip entry cta, the two news buttons) joined the RM transition kill list on one line; the entry head rides its standing entry and the rest ride theirs. Live RM-emulated reads prove the eight probed clocks at 0s while the hero-sub's press state still applies instantly (after28).

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 909/0 (888 + 21 new checks incl. RM entry) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `53afa65` (passes 541–560 + harness checks), log: `5bd40a2` (batch-28 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `5bd40a2` before this report's commit.
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `7889efaf…` byte-identical to the shipped file (matched on the second poll, ~25s after push; the first poll served batch 27's `e80d9334…`; no re-trigger needed); home returns 200. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.

## Continuation

Next pass: **561**. Batch-29 queue: (1) the teletext fbadge press contradiction — a dedicated diag (press each badge index, settled, verified point), then either a repair pass or the shadow channel as a fresh pass on a proven mechanism; (2) machines/scrap focus families — still owner-gated, ledgered specs stand; (3) pass 287 — tagline-gated; (4) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (5) study.html retag — the study lane's; (6) the era-doors `.no` bar and door-card headings stay closed territory while the sheen fix stands; (7) the Pip-Boy tab press layering (pass 366) — the device owner's call; (8) unprobed bench: the pip entry-no on a visible DATA-pane entry (its family was proven on hidden instances — a visible-instance re-proof is owed before any new pip pass), the fallout sec-head's own furniture at band states, the gloss stat's unclassed middle span (structural selector — judge carefully), the news screed's `.big` headline at band states; the burst stays dead while xmb-ui.css:136 stands. Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
