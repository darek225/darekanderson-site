# Polish Batch 29 Report — passes 561–580

Standing polish program, batch 29. Base: `e76df31` (origin/main at batch start — batch 28's tip; polish-loop fast-forwarded). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, opacity/colour/text-shadow/letter-spacing/box-shadow states only.

Method: dedicated DIAG first for the queue head (rig `~/workspace/.plprobe29`, diag29 + diag29b), then BEFORE census (census29), then AFTER proof on the edited tree (after29 32/35, with the three failures resolved — two probe artifacts re-proven in after29b, one real cascade tie fixed and re-proven, one real regression this batch introduced caught and fixed by restating pass 550 — final after29b/c 4/4 on the re-proofs), all in production computed styles, settled reads throughout, and press proofs now retry on verified `:active` engagement (pressRetry) instead of reading a dead press as a state.

**Evidence discipline (the queue head closed with NO pass; two census reads were artifacts; two after failures were real).** The fbadge contradiction is resolved: pass 321 is not broken. diag29 pressed each badge index with the point verified inside the badge and sampled the press as a time series — badges 1/2/3 at their centres and badge 0 at its quarter point all engage `:active` and settle to translateY(0) with the full inset shade. census28's contrary read was the rig's intermittent `:active` non-engagement (element `_act:false` while BODY reads `:active`), seen in diag29 on badge 0's centre press (5/5 samples) and on the medieval `.btn` control in two sessions, roughly 1 in 4 presses. The wiggle/selection lead stays unproven: diag29b's before/after user-select test was contaminated (its BEFORE aim failed; its badge-0 AFTER died on the engagement artifact), so no user-select pass was taken. census29's B6 flat row-no read was an aim artifact — the family is complete in the sheet (4361/4589) — and B5's door-btn hover read was the mouse parked elsewhere: unprobed, not flat, re-queued. after29's 572 failure was a real cascade tie (section-header.css:404 at equal specificity, later load) fixed by rescoping through `.stats`; its 578 press failure was a real regression this batch introduced (578's hover ties 550's press at (0,4,1) and sits later) fixed by restating 550 verbatim after it.

## Queue verdicts

**1. Teletext fbadge press — DIAG DONE, NO PASS.** Pass 321 stands as shipped; the shadow channel the queue offered as the fallback pass already exists (it is 321's own shade). Detail in the log.

**2. Pip entry-no visible re-proof — DONE (census29 Q2).** All three DATA-pane entries visible (w 1055); the 4472 family lands on a visible instance (hover 7px/.55, press 11px/.8). The re-proof unlocked the family's one flat channel — its tracking — taken as 571.

**3. Fallout sec-head furniture — DONE, generalised.** The pass-53 rule (`::after`) read flat in all five sec-head bands (opacity .55, shadow none at rest/hover/press). 561–570 give every band's rule a hover light and a press burn in its own colour.

**4. Gloss stat middle span — DONE, judged.** Its tracking already steps with the stat (its own rules at 999/5037/5203, not inheritance); its shadow held the grounding pair in every state. 572 takes the shadow channel only, structurally scoped as `span:not(.src)` and outranking the header sheet.

**5. News screed `.big` — DONE, narrowed.** Ink and tracking already step through the band states (brick at hover, 1/1.3/1.6px); the letterpress was the flat channel. 573.

**6. Census kills** (already treated / not polish's): pip row-no (4361 hover, 4589 press — B6's flat read was an artifact), source readout row name (glow + tracking through hover and press), readout val's colour and glow (its tracking is 576), term label's hover flip/glow and term link's hover glow (their press channels are 574/575), xp qv's own-state life (381/382/383; its flat colour is 579), open link's arrow steps (57/1672/2912; its flat ink is 580), stat figure and source line (536/537, re-proven in Q4), medieval `.btn` hover lift (its press stays unproven — the engagement artifact's other victim; no press pass taken on it).

**7. Ledger checks (standing).** Markup untouched this batch, so the census counts stand: machines readout rows 0 focusable descendants; medieval scraps 0 focusables — both focus families stay gated on owner markup. Pass 287 stays closed: `.ah-tagline` count 0, `TAGLINE_LINES` empty (android-hero.js:518-519), harness2's tagline contract green. Dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call.

## Passes 561–580 (all PROVEN in computed styles, BEFORE → AFTER)

- **561** — fallout head rule on band hover: opacity .55 → .82, box-shadow none → 0 0 6px rgba(125,255,138,.45); the shared `::after` clock stated (opacity + box-shadow .2s; transform stays the scroll var's, untransitioned).
- **562** — fallout head rule at band press: opacity 1, shadow 0 0 11px rgba(125,255,138,.7).
- **563** — machines head rule on band hover: .82, 0 0 6px rgba(255,102,0,.45).
- **564** — machines head rule at band press: 1, 0 0 11px rgba(255,102,0,.7).
- **565** — work head rule on band hover: .82, 0 0 6px rgba(29,78,158,.5).
- **566** — work head rule at band press: 1, 0 0 11px rgba(29,78,158,.78).
- **567** — news head rule on band hover: .82, 0 0 6px rgba(122,31,31,.45).
- **568** — news head rule at band press: 1, 0 0 11px rgba(122,31,31,.7).
- **569** — study head rule on band hover: .82, 0 0 6px rgba(143,52,29,.45).
- **570** — study head rule at band press: 1, 0 0 11px rgba(143,52,29,.7).
- **571** — pip entry-no at entry press: letter-spacing 1px → 1.7px; 4472's hover glow and 4888's press glow re-proven on the visible entry in the same reads; clock restate adds letter-spacing .18s.
- **572** — stat label at stat press: text-shadow gains 0 0 10px rgba(11,118,196,.4) over the grounding pair restated verbatim; scoped through `.stats` to outrank section-header:404; clock restate adds text-shadow .2s to 5037's.
- **573** — screed `.big` at band press: letterpress line verbatim + 0 0 14px rgba(122,31,31,.35); clock restate adds text-shadow .18s to 5315's pair.
- **574** — term label at row press: text-shadow 0 0 7px rgba(0,255,0,.45) → 0 0 12px rgba(0,255,0,.7); 356's clock carries it.
- **575** — term link at row press: letter-spacing normal → .05em; clock restate adds letter-spacing .15s.
- **576** — readout val at row press: letter-spacing normal → .5px; clock restate adds letter-spacing .18s to 1407's pair.
- **577** — tank hint at wrap hover: opacity .82 → 1; clock restate adds opacity .3s. Wrap chrome only; fishtank.js untouched.
- **578** — hero-sub on band hover: text-shadow none → 0 1px 2px rgba(3,12,26,.35) + 0 0 10px rgba(140,210,255,.18); 550's press restated verbatim after it and re-proven (the tie fix); 550's clock carries it.
- **579** — qv at its own press: colour rgb(18,48,63) → #0a5fa8; 381's colour clock carries it.
- **580** — open link at card press: colour rgb(37,107,30) → #1c5417; 4303's colour clock carries it.

Reduced motion: the batch's two new clocks on elements without a standing entry (the sec-head `::after`, the term li a) joined the RM transition kill list on the closing lines; every other pass rides a standing entry (entry-no, the stat span, the screed p via `.screed p`, the val, the tank-hint, the hero-sub, the qv, the open). Live RM-emulated reads prove the rule and li-a clocks at 0s (after29).

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 931/0 (909 + 22 new checks incl. RM entry) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `6181f14` (passes 561–580 + harness checks), log: `df718b6` (batch-29 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `df718b6` before the re-trigger.
- Live proof: **PENDING — not claimed.** Production `assets/polish-loop.css` still serves batch 28's bytes (sha256 `7889efaf…` vs the shipped `04155ffa…`) after ~55 minutes of polling following the push, an empty-commit re-trigger (`a1001b4`), and cache-busted fetches (`?v=batch29`, the apex, and the vercel.app alias all return the old file under one etag — the production deployment itself predates this batch; it is not an edge-cache artefact). Deployment inspection is blocked from here: the Vercel API answers `invalidToken` for the stored CLI credential and the CLI hangs headless, so whether the deploys are erroring or the git integration has stalled cannot be read without Darek's Vercel re-login. The batch is complete and proven on the merged tree (all suites below; computed-style proofs in after29/after29b); only the production byte-match is outstanding, and it closes the moment a deploy lands — a five-minute re-poll of the CSS hash against `04155ffa…` settles it. Home returns 200 throughout. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.
- **Addendum — live verification CLOSED (same session):** the report commit's own push (`650699e`) was followed within ~30 seconds by the deploy landing: production `assets/polish-loop.css` now returns sha256 `04155ffa…`, byte-identical to the shipped file, home 200. Total stall from the batch's first push to live bytes was roughly one hour — the longest this program has recorded; the credential note above stands for future deployment inspection (the stored Vercel CLI token is invalid and re-login is Darek's step), but no deploy action is outstanding.

## Continuation

Next pass: **581**. Batch-30 queue (full text in POLISH_LOG.md): (1) the fallout door `.btn` at door states — census29 B5 never probed it (aim failure), dedicated aim first, its rich rest state judged honestly; (2) the fbadge wiggle/selection lead, only as a multi-sample diag (five wiggle presses per badge, clean aims) — the user-select pass if the mechanism proves, the lead dies in the log if not; (3) the medieval `.btn` press — a dedicated engagement-verified diag before any press pass, its hover channels (colour, tracking, text-shadow) separately provable; (4) machines/scrap focus families — still owner-gated, ledgered specs stand; (5) pass 287 — tagline-gated; (6) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (7) study.html retag — the study lane's; (8) the era-doors `.no` bar and door-card headings stay closed territory while the sheen fix stands; (9) the Pip-Boy tab press layering (pass 366) — the device owner's call; (10) unprobed bench: the pip entry head/cta at entry press on the visible entries (555/556 built the hover only; pressRetry now exists), the div-stat (idx 3) label under 572 (one-read confirmation); the burst stays dead while xmb-ui.css:136 stands. Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
