# Polish Batch 18 Report — passes 341–360

Status: SHIPPED + LIVE. Main at `21110da` (batch commits `d510668` +
harness `21110da` tip, merged forward over the CD-follows /
overnight-QA landings, no conflicts). Production byte-verified via
Python requests: the served `assets/polish-loop.css` grew
179,158 → 187,525 bytes with all five sampled batch-18 markers
present (`--plshy:10px`, `.w95-close:active`, the #notes headline
rule, the readout press blink hold, the teletext glow); home
returns 200 and links the sheet.

## Queue verdicts (batch 17's queue, in order)

1. **Pass 33's box-shadow half — ALIVE. Ledger closed, no repair.**
   Mechanism, from evidence: batch 17's impugning reads were
   (a) taken in a mixed :active + :focus-within state during held
   mousedowns, where pass 92's press rule legitimately also
   declares, and (b) unpumped single samples in a shell whose
   computed transition values lag one state behind under frame
   starvation — demonstrated in round 1 by a perfect one-state lag
   across three independent states (press read showed the
   pre-press value, post-release read showed the press value,
   hover read showed pure rest). With frame-pumped settled reads:
   rest `6px 6px 0 rgba(0,0,0,.35)` (pass3's !important Win95
   rest), focus-within **`10px 10px 0 rgba(0,0,0,.4)`** — pass
   33's declared value exactly. Sibling halves: the h3 a
   underline is ALIVE (background-size 100% 2px under clean
   focus-within); the .no filter half stays dead BY DESIGN (the
   section-sheen-fix sheet zeroes it at equal specificity, later
   load order — Darek's sheen order). One bounded anomaly remains
   named for batch 19: under a pumped held press, pass 92's
   transform applies while its 6px shadow reads as the 10px
   state value; no competing declaration exists on paper (full
   multi-line scan of every sheet); instrument queued: CDP
   matched-styles dump mid-press.
2. **Pass 111's ::after half — ALIVE. No repair.** Pure keyboard
   tab walk (a stat click opens a kit popup and steals focus, so
   click shortcuts are invalid here) landed on the first stat at
   tab 24 with :focus-visible true; ::after left settled at
   **220.281px = exactly 135%** of the 163.17px stat across five
   pumped samples. The earlier static -146.8px read was the same
   frame-starvation lag. The box-shadow half stays ledgered dead:
   the XMB skin owns the stat's flat geometry (shadow "none" in
   the same read); forcing it back would fight the shipped skin.
3. **Pass 292 — PROVEN end to end.** The fallout doors render
   0×0 until the Pip-Boy is operated (ITEMS pane starts hidden) —
   that is why every earlier hover missed. Device operated,
   hygiene reads (mouse parked, focus blurred, all state matches
   false): chip = pl-nopulse running at rest → paused under a
   pumped door hover → running on leave. Note: landing on #doors
   retires the pulse by design (arrival rule, animation:none);
   the proof runs off-hash. **Pass 287 — closed STATED /
   lived-evidence only**, mechanism named: the tagline slot is
   display:none in production because TAGLINE_LINES is empty by
   Darek's own order (player log `tagline:hidden(empty)`), so
   the hover cannot fire live; the cascade is verified (a
   probe-forced display produced 287's exact oklab drop-shadow
   value). It reopens only if the list is repopulated.
4. **Machines :focus-within twins — remain STATED**, untouched
   per the brief. New ledger fact: the readout now contains
   **zero focusable descendants** (no a/button/[tabindex]; a row
   click leaves focus on BODY), so pass 762's row :focus-within
   premise is gone from the current DOM and no focus-within twin
   for the band can fire until the band gains a control — a
   markup question for the band's owner, queued for batch 19.

## The twenty passes (all proven BEFORE census → AFTER rig reads)

- **341** — Win95 caption faces warm on door hover (#c0c0c0 → #d6d6d6). Pumped, hover verified in-read.
- **342** — Caption faces shade on door press (→ #b4b4b4).
- **343** — The close face flips its own bevel on its own press: bg #aeaeae, inset #404040/#dfdfdf, :active verified.
- **344** — At #notes the solid button holds pass 46's exact letterpress inset shadow.
- **345** — At #notes the ghost holds pass 77's exact ink triple.
- **346** — At #notes the headline inks brick: rgb(18,48,63) → rgb(122,31,31).
- **347** — Screed press (padding point, :active verified) deepens the arrival ring to .5 alpha / 32px at .25.
- **348** — At #study the button holds sepia(.18) brightness(1.04) (its :focus-visible filter).
- **349** — At #study the scraps hold the hover shadow 0 18px 30px rgba(74,47,22,.38), posture kept.
- **350** — At #study the scrap ::after tabs hold their turn (matrix = rotate 12° scale 1.1, exact).
- **351** — Cards land deeper at #work, **repaired in design**: first written as a box-shadow, the AFTER census exposed it dead — the card shadow is polish's own !important declaration fed by the JS --plshx/--plshy vars. Rewritten to move the feed's rest value (--plshy 6px → 10px at :target). AFTER: shadow `4px 10px 18px rgba(0,30,90,.42)`, --plshy computed 10px, and the inline pointer feed still outranks the rule while the hand works a card — the feed stays, per the brief.
- **352** — At #work the title bars hold brightness(1.12).
- **353** — At #work the card art holds its hover grade (saturate 1.1, contrast 1.03) without the zoom.
- **354** — Card press runs the title-bar sheen sweep: ::after left 710px = 1.25× the 568px bar, :active verified, pumped.
- **355** — Readout press takes pass 80's full rim (inset ring + 42px inset + orange 0 0 26px at .18), :active verified, pumped.
- **356** — Teletext row labels take a Ceefax phosphor glow on row hover (text-shadow rgba(0,255,0,.45) 0 0 7px), proven on row 2 with hover verified in the same read after an elementFromPoint check showed the rows uncovered.
- **357** — Pressing the tank flashes the feed hint .55 → .95 (wrap :active verified).
- **358** — The doors' title icon sinks on door press (#e6e6e6, inset deepened to #404040).
- **359** — The Fallout record chip takes its amber halo on door press (caught in flight at 11.2px of the declared 16px under shell frame starvation; colour/alpha exact, no cascade competitor — settled value is the declared one in a real browser).
- **360** — Pressing the readout holds the console cursor: blink play-state paused with its animation name (w2-blink) intact.

Census discipline held: seven first candidates were killed
before writing (stat hover lift already lives via the
section-header skin; teletext li press wash already at .4;
brutal cell press shade exists; chosen-tab arrival brightness
already 1.1; readout .val already white; fbadge is a SPAN and
cannot take :focus-visible; tank frame press light already
exists) and replaced from the bench — no filler shipped.

## Method / environment notes

- The VM restarted mid-batch and wiped /tmp (rig included). The
  rig was rebuilt under `~/workspace/.plprobe18/` (durable) and
  every probe writes incremental JSONL, so a reaped run loses
  only its tail. Two long background probes were reaped at the
  ~2.5h cap before the switch to small incremental scripts.
- The frame-pumped settled read is the batch's decisive
  instrument; unpumped single reads in this shell lag one state
  behind on transitioned properties (backgrounds especially),
  while untransitioned properties read true — the split is
  itself diagnostic.
- Stat clicks open kit popups and steal focus; stat keyboard
  claims require the pure tab walk (tab 24 to the first stat).

## Suites (merged tree, first run)

- polish-loop: **696/0** (676 base + 20 new presence checks for 341–360)
- harness2: **242/0** (235 baseline + 7 from the CD-follows merge; empty-tagline contract holds)
- harness3: **41/0** (39 + 2, same source)
- home-polish: **29/29**
- bg: **61/61**
- tank: **11/11**

## Continuation

- Next pass number: **361**.
- Batch-19 queue: (1) pass 92's press-shadow split via a CDP
  matched-styles dump mid-press — repair or ledger with the
  mechanism named; (2) the machines readout's missing focusables
  (pass 762's premise) — markup question for the band's owner;
  if the band gains a control, the :focus-within twins (277/301
  family + a blink focus hold) become provable; (3) pass 287
  reopens only if TAGLINE_LINES is repopulated; (4) machines
  twins stay stated, brutal/news selection stays
  copy-growth-gated, the colophon death ledger stands (passes
  50/90/170/229/280 + 111's shadow half + 33's .no filter half —
  the last two by design, not defect).
- Lived checks remain Darek's: true 390px widths, real mouse
  sweeps, press feel, and the Win95 caption faces in his real
  browser.
