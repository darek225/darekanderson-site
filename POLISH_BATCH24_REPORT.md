# Polish Batch 24 Report — passes 461–480

Standing polish program, batch 24. Base: `5e5a9b4` (origin/main at batch start — the hero-straight rebuild, study-bugs, bg-real2 and hero-3D research had landed since batch 23; the merge into polish-loop was a fast-forward). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, colour/text-shadow/letter-spacing/border-color/box-shadow/background states only.

Method: five-part BEFORE census (rig `~/workspace/.plprobe24`, census24 / 24b / 24d / 24e), then AFTER proof on the edited tree (after24 19/19 + after24c 13/14 with the one timing read settled by after24e + after24b reduced-motion 8/8, all in production computed styles).

**Evidence discipline (two discards, one casualty).** census24c's simplified-aim hover reads were discarded where they contradicted shipped rules (its cell-label hover read rest values against passes 454/455; census24d's verified-aim re-read governs). after24d's stale-point cell read (hover colour present, tracking absent) was likewise superseded by after24e's verified-aim settled read: 2.4px + `#9db8c9`, PASS. Casualty: census24's first run ended when a full click on a gloss stat fired its `data-pop` and navigated the probe page — every press after that released off-element.

## Queue verdicts

**1. The five-item unprobed bench — ALL DONE.**
- Pane titles' own press → **461**: the press borrowed pass 368's focus-within wake unchanged (6px/.45); the title now burns past it on its own declaration (11px/.65) on a selector that outranks the wake's, so the burn lands whether or not focus followed the hand. 368's wake re-proven under plain focus-within.
- Session box at press → **464**: rim #4c7a4c → #5c8a5c, halo 14px/.12 → 20px/.2 (444's hover re-proven beneath).
- Entry head at focus-within → **465**, and the bench item completed a family: the entry's ground (**466**, transparent → .08 wash) and number (**480**, the hover's 7px/.55 burn) now answer the keyboard the way they answer the hand (371/hover rules mirrored).
- Deck progress fill → **467** (first read of the fill in the program's history: flat accent, no shadow in any state; now an accent halo on deck hover, width deliberately left out of the clock — the player's track time owns it), with its track **468** (.14 → .24).
- Stat label at press → **470** (2.2px → 2.6px), with the figure **471** (8px/.22 → 13px/.45 in the band's aero blue).

**2. Press-flat sweep (fresh census).** Treated: status name at device press (**462** — batch 23 took the count and selection spans; the name still read its hover), Pip-Boy row name (**463** — tracked at press without lighting; now blooms), session box (464 above), machines row name (**472**) and value (**477**) at press, scrap heading (**473**, to the entry number's press brown), brutal cell label (**475** tracking 2.4 → 2.8px, **476** its first glow), screed headline tracking (**478**, 1px → 1.6px), OPEN line (**479**, #1c5417 → #0f380c), deck close button (**469**, wash .1 → .2).

**3. Pass 474 — redesigned mid-batch on a failed AFTER read.** As designed (stamp colour/border deepening on scrap hover) it failed its AFTER proof: pass3.css:447 holds the stamp's ink at `#7a1f1f !important` — the same wall pass 126 documented and routed around via the ink-bleed shadow. 474 was rewritten onto that free channel at the state 126 never took: at `:active` the bleed deepens (ring .30 → .45, pool 14px/.16 → 18px/.24). The colour rule was removed, not forced; 126's hover bleed re-proven as a regression.

**4. Hero verification (straight-base rebuild).** No polish rule fights the rebuilt hero: harness2 249/0 and harness3 42/0 (both re-contracted by the hero-straight lane) pass on the merged tree with polish files aboard, and the AFTER runs exercised the page end to end. One candidate was killed on the evidence: a hero-menu press pass. xmb-ui.css loads *after* polish-loop.css and skins the menu (its `body.t-gloss .ah-menu a` outranks polish's early `:active` text-shadow rule), and the press feedback itself is the hero JS's `.ah-pressed` class. The early polish hero rules (the 1716/1717 and 2628 lines) are shadowed by that skin by design — ledgered in the log, no action from polish files.

**5. Ledger checks (standing).** Machines readout rows: 0 focusable descendants; medieval scraps: 0 focusables (DOM counts, census24) — both focus families stay gated on owner markup, batch-19 specs stand. Pass 287 stays closed: the rebuilt hero carries no `.ah-tagline` element at all; `TAGLINE_LINES` remains empty by Darek's order. Dead-selector cleanup and the study.html retag remain their owners'.

**Census kills** (already treated / not polish's): deck play button at press (brightness 1.1 → 1.18), deck title (flat by design, batch 23), stat src line at press (own blue glow), kit nav at press (glow pulse mid-flight), tank hint at press (tank lane's furniture, not a control), era-doors h2 (flat black in every state — the sheen-fix lane's cards, left alone). **Observation ledgered for the device owner:** pass 366's Pip-Boy tab press wash did not appear in census24e's computed read (pressed tab read its pipboy.css hover values); pipboy.css loads after polish-loop.css — the layering is the device owner's call, not polish's to fight.

## Passes 461–480 (all PROVEN in computed styles, BEFORE → AFTER)

- **461** — pane title at its own press: borrowed wake 6px/.45 → own burn 0 0 11px rgba(125,255,138,.65).
- **462** — status name at device press: 7px/.5 → 0 0 11px rgba(255,176,0,.7).
- **463** — row name at press: text-shadow none → 0 0 6px rgba(125,255,138,.45) (press tracking 1.5px re-proven).
- **464** — session box at press: border #4c7a4c → #5c8a5c, shadow 14px/.12 → 0 0 20px rgba(125,255,138,.2).
- **465** — entry head under focus-within: colour #7dff8a → #ffb000.
- **466** — entry ground under focus-within: transparent → rgba(125,255,138,.08).
- **467** — deck progress fill on deck hover: box-shadow none → 0 0 8px rgba(11,118,196,.65).
- **468** — deck progress track on deck hover: background .14 → rgba(255,255,255,.24).
- **469** — deck close button at press: background rgba(255,255,255,.1) → .2.
- **470** — stat label at press: letter-spacing 2.2px → 2.6px.
- **471** — stat figure at press: text-shadow 8px/.22 → 0 0 13px rgba(11,118,196,.45).
- **472** — machines row name at press: 9px/.75 → 0 0 13px rgba(255,102,0,.9).
- **473** — scrap heading at press: colour #7c2d12 → #5f2108.
- **474** — scrap stamp at press (redesigned): ink-bleed ring .30 → .45, pool 14px/.16 → 18px/.24.
- **475** — cell label at press: letter-spacing 2.4px → 2.8px.
- **476** — cell label at press: text-shadow none → 0 0 9px rgba(157,184,201,.55).
- **477** — machines value at press: 7px/.45 → 0 0 11px rgba(255,255,255,.65).
- **478** — screed headline at the screed's press: letter-spacing 1px → 1.6px.
- **479** — OPEN line at press: colour #1c5417 → #0f380c.
- **480** — entry number under focus-within: text-shadow none → 0 0 7px rgba(255,176,0,.55).

Regressions re-proven in the AFTER runs: 368 (pane wake), 444 (session rim hover), 437 (value hover), 126 (stamp hover bleed), 452 (scrap body ink), 454/455 (cell label hover, settled read), 458 (stat label hover + release path), 459 (deck sub alpha), 460 (screed body ink), 438 (OPEN hover), 463's standing press tracking.

Reduced motion: the batch's new clocks (.pip-pane-title, .cdf-prog, .cdf-prog-fill) joined the RM transition kill list; the rest ride standing entries (.cdf-btn covers the close button; .era-medieval .stamp covers 474's bleed). Live RM-emulated reads prove six clocks at 0s while the pane title's press burn and the fill's hover glow still apply instantly (after24b 8/8; the first RM run's three null reads were a deck mount-timing artifact, fixed by a wait-for-deck loop and re-proven).

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 825/0 (804 + 21 new checks incl. RM entry) |
| harness2 | 249/0 (hero-straight re-contract; empty-tagline contract holds) |
| harness3 | 42/0 (hero-straight re-contract) |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `f4da840` (passes 461–480 + harness checks), log: `36b1559` (batch-24 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `36b1559` before this report's commit.
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `9ee6e6ef…` byte-identical to the shipped file (matched on the second poll, ~30s after push; no re-trigger needed); home returns 200. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.

## Continuation

Next pass: **481**. Batch-25 queue: (1) machines/scrap focus families — still owner-gated, ledgered specs stand; (2) pass 287 — tagline-gated (the rebuilt hero has no tagline element; reopens only if Darek repopulates TAGLINE_LINES and the slot returns); (3) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (4) study.html retag — the study lane's; (5) the era-doors `.no` bar and door-card headings stay closed territory while the sheen fix stands; (6) the Pip-Boy tab press layering (pass 366 vs pipboy.css) — the device owner's call; (7) unprobed bench: the deck's state word (.cdf-state, flat in every state per census24e), the readout head spans at device hover (press is 447/448; hover inheritance never treated as its own channel), the session title at the session box's press, the stat figure at focus-visible, the stamp's grain ::after at press. Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
