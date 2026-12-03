# Polish Batch 23 Report — passes 441–460

Standing polish program, batch 23. Base: `609d3e5` (batch 22 tip == origin/main at batch start; the fetch + merge was a no-op). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, transform/opacity/filter-only animation (this batch: colour, text-shadow, letter-spacing, border-color, box-shadow states).

Method: three-part BEFORE census (rig `~/workspace/.plprobe23`, census23 / 23b / 23c), then AFTER proof on the edited tree (after23 35/35 + after23b reduced-motion 5/5, all in production computed styles).

**Contamination disclosure.** One delivery of census23b's output arrived as a complete second dataset whose values exist nowhere in the shipped sheets (a six-stop doors-bar gradient, a `#ff5f45` cell ink, a cell label that tracked on hover). It was discarded on that evidence; only the on-disk live JSON, verified consistent with the CSS on file, was used for every BEFORE value below. Two bench passes designed against the phantom dataset were withdrawn before shipping (see queue verdict 4).

## Queue verdicts

**1. Session-row ink brighten — DONE (passes 441/442).**
Censused flat `#a9e8ae` at rest, hover and press in batch 22 (C2) and re-verified on this tree. 441 brightens the ink to `#c9f5cd` on hover, its clock re-state preserving pass 410's `background-color .12s steps(2,end)` verbatim and adding the colour clock. 442 holds the brighten at the press and adds the phosphor glow (`0 0 7px rgba(125,255,138,.5)`); 410/411's ground values re-proven beneath both, rest ink returns on release.

**2. Readout head spans at press — DONE (passes 447/448).**
Census A: both spans simply inherit pass 434's block burn (identical 11px/.75 reads); their own channels were flat — the number's colour constant, the name's letter-spacing 1px in every state. 447 gives the number its own hotter burn at the press (`0 0 14px rgba(255,176,0,.95)`, the ITEMS door-number step); 448 tracks the name out (1px → 1.6px). The status-bar selection spans at device press were censused in the same phase and took 450/451 (inherited 6px/.5 → own 10px/.8; tracking 2.1px → 2.5px), and the count — the one status cell with no shadow in any state — took 449.

**3. Owner-gated / other-owner items — LEDGER-CHECK ONLY.**
Machines readout rows: 0 focusable descendants (DOM count, census23c). Medieval scraps: 0 focusables. Both focus families stay gated on owner markup; the batch-19 specs stand. Pass 287 stays closed — the tagline dialog reads `display:none` with empty text; `TAGLINE_LINES` is still empty by Darek's order. Dead selectors re-verified: `.era-doors .door h3` counts 0 in the DOM (h2 counts 3 after the batch-19 retag) while pass3.css:390/391 and section-sheen-fix.css:43 still carry the h3 rules — the owners' cleanup. `web2.css:451` (`.door h3`) is ALIVE on the three fallout headings and remains explicitly excluded. The study.html retag stays the study lane's.

**4. Doors-bar candidates — WITHDRAWN, territory closed.**
The era-doors `.no` bar read flat in every channel, and two passes were sketched against it. They were killed before shipping: the flatness is `section-sheen-fix.css` doing its job. That sheet (Darek's Dec-2 order, loaded after polish-loop.css) strips sheen/glow from the three Win95 door cards and zeroes passes 11/33's filter bloom, 180/271's text glow and 215's press glow by name. Re-lighting the bar from polish files, at any state, would fight a standing order. The bar is ledgered as closed territory in the log; batch 24's queue carries the note. (For the record: pass 123's hover tracking is a computed no-op today — the resting tracking already reads its .22em.)

**Census kills** (already treated, BEFORE reads on file): the ITEMS detail door's `.btn` (shadows move at rest/hover/press — the 389-391 + 386 families), the pane titles at all three panes (368's focus-within wake), the scrap number's press colour (deepens on its own rule), the status clock at device press (colour steps to `#7dff8a`). Left flat by design: the doors body text (`#111`, pass3-locked, no headroom) and the deck title (lit white in every state).

## Passes 441–460 (all PROVEN in computed styles, BEFORE → AFTER)

- **441** — session row ink on hover: colour #a9e8ae → #c9f5cd (clock re-state preserves the background steps clock).
- **442** — session row ink at press: the brighten holds + text-shadow 0 0 7px rgba(125,255,138,.5).
- **443** — session title under the hand: colour #63d573 → #7dff8a + 0 0 6px rgba(125,255,138,.45) (the pane titles' wake values).
- **444** — session box rim on hover: border #3a5f3a → #4c7a4c + box-shadow 0 0 14px rgba(125,255,138,.12).
- **445** — entry text at press: text-shadow none → 0 0 6px rgba(125,255,138,.45) (CTA line excluded, as in 413).
- **446** — entry number at press: text-shadow 7px/.55 → 0 0 11px rgba(255,176,0,.8).
- **447** — readout number at press: inherited 11px/.75 → its own 0 0 14px rgba(255,176,0,.95).
- **448** — readout name at press: letter-spacing 1px → 1.6px; releases back to 1px.
- **449** — status count at device press: text-shadow none → 0 0 7px rgba(125,255,138,.5) (409's tracking clock preserved).
- **450** — status selection number at device press: inherited 6px/.5 → its own 0 0 10px rgba(255,176,0,.8).
- **451** — status selection name at device press: letter-spacing 2.1px → 2.5px; releases back to the hover 2.1px.
- **452** — scrap body ink on scrap hover: colour #12303f → #081a26.
- **453** — scrap number at press: text-shadow none → 0 0 10px rgba(146,64,14,.6) (its colour clock preserved; the press colour deepen re-proven).
- **454** — cell label on cell hover: letter-spacing 1.68px → 2.4px.
- **455** — cell label on cell hover: colour #526d7d → #9db8c9 (the spacing clock preserved in the re-state).
- **456** — machines note on band hover: colour #aaa → #e8e8e8.
- **457** — machines readout at press: rim composite restated, outer orange .18 → .32 at 30px, insets untouched.
- **458** — stat label on stat hover: letter-spacing 1.75px → 2.2px; releases back to 1.75px.
- **459** — deck secondary line on deck hover: artist alpha .72 → .88, time alpha .6 → .8.
- **460** — screed body ink on screed hover: colour #12303f → #081a26 (twin to 452 in the same base ink; the drop cap's pseudo rules keep its fill).

Regressions re-proven in the AFTER runs: 408 (sb-name hover glow), 434 (head block burn), 432 (selection cell glow), 410/411 (row wash/ground), 413 (entry ink), 430 (entry ground), 437 (machines value glow), 393 (deck wake), the scrap number's press colour, and the release states for 441/442/448/451/458.

Reduced motion: the batch's ten new transition clocks joined the RM kill list; live RM-emulated reads prove the session row, session title, selection number and cell label clocks read 0s while the ink state itself still applies instantly (after23b 5/5). Note: after23's main run was cut by the runner's 280s cap after recording 35/35; the RM phase was re-run separately as after23b rather than left unproven.

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 804/0 (783 + 21 new checks incl. RM entries) |
| harness2 | 242/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `e7a204e` (passes 441–460 + harness checks), log: `3c6a759` (batch-23 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main at `3c6a759`.
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `ed512076…` byte-identical to the shipped file (matched on the first poll); home returns 200.

## Continuation

Next pass: **461**. Batch-24 queue: (1) machines/scrap focus families — still owner-gated, ledgered specs stand; (2) pass 287 — tagline-gated; (3) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (4) study.html retag — the study lane's; (5) the era-doors `.no` bar is closed territory while the sheen fix stands (batch-23 withdrawal) — do not re-census it for glow/brightness passes; (6) unprobed bench: the pane titles' own pointer press (their wake is focus-within), the session box at press (444 took hover), the entry head at focus-within (431 took press), the deck's progress fill (never read), the stat label at press (458 took hover). Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
