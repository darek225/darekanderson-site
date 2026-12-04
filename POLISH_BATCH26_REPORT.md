# Polish Batch 26 Report — passes 501–520

Standing polish program, batch 26. Base: `af3371a` (origin/main at batch start — batch 25's tip; polish-loop fast-forwarded). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` only (no JS this batch) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, colour/text-shadow/letter-spacing/box-shadow/filter states only.

Method: BEFORE census (rig `~/workspace/.plprobe26`, census26 + diag26 + diag26b + diag26c), then AFTER proof on the edited tree (after26 30/34, with the four press reads superseded by after26b 8/8 on poll-until-settled reads), all in production computed styles.

**Evidence discipline (two contaminations caught, three redesigns, one re-aim, one probe artifact named).** census26's B3 read (readout head at device hover) was contaminated by B2's own press: the STAT pane held `:focus-within`, so the head read pass 403's keyboard glow as its rest; diag26's clean session proved true rest is shadow-none and device hover still none. census26's B4 box press never made the box `:active` (the session title is the box's sibling — batch 25's lesson again); diag26b seeded a 3-entry pip-trail and pressed a row to get the family's true read. Passes 516/517 were redesigned on failed AFTER reads (cascade losses to passes 128 and 376, both (0,5,1) — rescoped to tie-and-win / outrank). Pass 520 was re-aimed: pass 357 already owns the hint's ground at the wrap press (the queue's "flat" premise was 357's transition mid-flight); the pass took the one flat channel left, the glow, and its shadow landed in the first AFTER read even while its background line lost. Pass 519's first AFTER "failure" was a probe artifact: diag26c's poll shows the term's shadow reaching the `:active` value and holding — headless frames trickle, so a single +300ms read can catch a transition at progress ~0; after26b's settled reads are the proof of record for all four.

## Queue verdicts

**1. Deck art at deck press — DONE (501).** The deck's last flat press channel (census B1: hover's 1.09 + shadow read back at the press). It now steps to brightness 1.17 with the shadow deepened to 0 6px 18px/.55, completing the deck's press family beside 481–485.

**2. Pane title at its own hover — DONE (502).** Flat rest under its own hand with the pane's `:focus-within` proven false (census B2). It takes pass 368's wake values on `:hover`; 461's press re-proven above it, and the session title's own hover (443) declares the same values, so the shared class stays in one register.

**3. Readout head block at device hover — DONE (503).** The head's spans were treated in 486–488; the block itself read shadow-none under `.pip-device:hover` with the readout proven unhovered (diag D1). It now takes 0 0 6px rgba(255,176,0,.4) behind a `:not(:hover)` guard; 401's readout-hover burn re-proven above it, and the ID-scoped 403/434 stay above both.

**4. Session rows' ink at the box's press, as a family — DONE (504).** On a seeded 3-row trail, pressing row 0 left siblings at flat rest ink with the box proven `:active` (diag26b). Unpressed rows now brighten to 441's hover ink (#c9f5cd) without the pressed row's glow; 442 re-proven beside them.

**5. New families from the fresh sweep.** Section titles were flat in every state in all three probed bands, and section notes were flat at band hover in three bands (diag D4). Titles: machines in pass 437's white glow (**505/506**), XP caption by tracking steps (**507/508**), medieval by its amber halo deepening (**509/510**). Notes: news deepens toward the screed register (**511**), medieval takes the halo family (**512**), XP gains a white halo behind its structural offset (**513**).

**6. Bench.** Card index at the card press (**514** — it tracked on hover but never lit; the clock re-state preserves the owner's tracking clock verbatim), card badge at the press (**515**), brutal cell at the press (**516**, redesigned), teletext prompt at the press (**517**, redesigned), teletext terminal shadow at hover + press (**518/519**), tank hint glow at the wrap press (**520**, re-aimed).

**7. Census kills** (already treated / not polish's): the log entry's number at press (diag26 proved pass 446 live at 11px/.8; census26's flat read was a sequencing artifact), the fallout entry CTA wrapper (its child `.btn` carries the full state family), the XP tabs (the work95 sheet owns the inactive hover; the active tab's flatness is its selected state), the burst (palette-driven filter — a transform-channel pass is batch 27's candidate), the doors `.no` bar (closed territory), the machines row name / OPEN line / medieval entry-no / stamp (treated channels).

**8. Ledger checks (standing).** Machines readout rows: 0 focusable descendants; medieval scraps: 0 focusables (DOM counts, census26) — both focus families stay gated on owner markup. Pass 287 stays closed: `.ah-tagline` count 0, `TAGLINE_LINES` still empty by Darek's order. Doors h3 0 / h2 3 — dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call.

## Passes 501–520 (all PROVEN in computed styles, BEFORE → AFTER)

- **501** — deck art at deck press: filter brightness(1.09) → 1.17; box-shadow 0 4px 14px/.45 → 0 6px 18px rgba(0,0,0,.55); 392's hover re-proven.
- **502** — pane title at own hover: #63d573/none → #7dff8a + 0 0 6px rgba(125,255,138,.45); 461's press (11px/.65) re-proven.
- **503** — readout head at device hover (readout unhovered): none → 0 0 6px rgba(255,176,0,.4); 401's burn (8px/.55) re-proven on the readout itself.
- **504** — session sibling rows at the box's press: #a9e8ae → #c9f5cd, no shadow (siblings' `:hover`/`:active` proven false); 442's pressed-row values re-proven.
- **505** — machines title on band hover: none → 0 0 10px rgba(255,255,255,.35); fresh shadow clock.
- **506** — machines title at band press: → 0 0 15px rgba(255,255,255,.55).
- **507** — work title on band hover: letter-spacing .5px → .95px; fresh tracking clock.
- **508** — work title at band press: → 1.3px.
- **509** — study title on band hover: halo 0 0 14px/.45 → 0 0 18px rgba(255,170,40,.65); fresh shadow clock.
- **510** — study title at band press: → 0 0 22px rgba(255,170,40,.85).
- **511** — news note on band hover: #526d7d → #3d5569; fresh colour clock mirroring 456's.
- **512** — study note on band hover: none → 0 0 10px rgba(255,170,40,.35); fresh shadow clock.
- **513** — work note on band hover: navy offset shadow gains 0 0 12px rgba(255,255,255,.35), resting layer re-stated verbatim; fresh shadow clock.
- **514** — card index at card press: none → 0 0 7px rgba(37,107,30,.5); hover tracking (1.5px) re-proven; clock re-state preserves the owner's.
- **515** — card badge at card press: 0 4px 8px/.45 → 0 7px 14px rgba(0,16,64,.55); hover lift re-proven.
- **516** — brutal cell at press (redesigned, scoped through the strip's hover): pass 128's wash → inset 0 0 0 999px rgba(255,255,255,.1); 128 re-proven at hover (after26b).
- **517** — teletext prompt at press (redesigned, scoped through the term): 376's 7px/.45 → 0 0 11px rgba(0,255,0,.7); 376 re-proven (after26b).
- **518** — teletext terminal on hover: 0 4px 14px/.18 → 0 6px 20px rgba(18,48,63,.32); fresh shadow clock.
- **519** — teletext terminal at press: → 0 8px 26px rgba(18,48,63,.45) (settled reads; diag26c poll shows the value reached and held).
- **520** — tank hint glow at wrap press (re-aimed): 22px/.5 → 0 0 30px rgba(64,171,216,.65); 357's ground flash (.95) re-proven in the same read.

Reduced motion: the batch's nine new clocks (three sec-titles, three sec-notes, the card index, the teletext term and prompt) joined the RM transition kill list, and two standing clocks the batch rides (the card badge, the brutal cell) were added beside them — they were missing from every kill list. Live RM-emulated reads prove all eleven at 0s while 505's glow still applies instantly (after26).

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 867/0 (846 + 21 new checks incl. RM entry) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `50cbbfc` (passes 501–520 + harness checks), log: `f3d5f52` (batch-26 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `f3d5f52` before this report's commit.
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `8ef3e021…` byte-identical to the shipped file (matched on the second poll, ~30s after push; no re-trigger needed); home returns 200. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.

## Continuation

Next pass: **521**. Batch-27 queue: (1) machines/scrap focus families — still owner-gated, ledgered specs stand; (2) pass 287 — tagline-gated; (3) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (4) study.html retag — the study lane's; (5) the era-doors `.no` bar and door-card headings stay closed territory while the sheen fix stands; (6) the Pip-Boy tab press layering (pass 366) — the device owner's call; (7) unprobed bench: the gloss kicker at band hover (flat in census26), the burst on the transform channel (its filter is palette-driven), the gloss band's buttons at `:focus-visible`, the source readout's `.blink` at the row press, the fallout band's own sec-note at band hover, the doors band's door body text at door press. Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, the swap flash's feel on a real click, live deck behaviour.
