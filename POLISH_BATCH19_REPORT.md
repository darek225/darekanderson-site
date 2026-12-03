# Polish Batch 19 Report — passes 361–380

Standing polish program, batch 19. Base: `4890628` (batch 18 tip == origin/main at batch start, overnight lanes already merged). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. All implementation inside `assets/polish-loop.css` (+ the SEO retag's one line in `index.html`, see below). Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, transform/opacity-only animation.

Method: five-part BEFORE census against the post-overnight home page (rig `~/workspace/.plprobe19`, census19 a–e) killed candidates before any CSS was written; every shipped pass carries a BEFORE read (untreated state) and an AFTER read (declared value in production computed styles). Census kills (already treated, BEFORE reads on file): gloss re-roll in all three states, stat `b` on hover, card rubber stamp (rides the tilt), scrap entry-no, screed ghost press, hero scroll cue hover, door icon hover, XP task hover, screed headline press, scrap h3 press, fallout door-btn hover, three band-button `:focus-visible` states, card art `:focus-within`, XP caption press, pip row number/name hover, selected row + device at #doors, medieval btn hover (on paper), pip-tab `:focus-visible`.

## Queue verdicts

**1. Pass 92 press-shadow split — DIAGNOSED, REPAIRED, PROVEN.**
CDP matched-styles dump mid-press names pass 92's own `:active` 6px declaration as the cascade winner — the cascade was never wrong. Wall-clock sampling under a held press: transform settles at (2,2) by t=501ms while box-shadow is still mid-flight at 6.506px, settling at 6px at t=616ms. Mechanism: pass 92's own mismatched transition clocks (box-shadow .2s vs transform .12s) desynchronize under frame-starved sampling; batch 18's "10px state value" was a sample caught inside that window. Repair (inside the pass 92 block): the `:active` rule now carries `transition:box-shadow .12s ease,transform .12s ease` so press-in lands as one gesture; release still runs the base clocks (shadow reopens over .2s). Post-repair series: no split sample exists — both properties land in the same sample (t=1293: shadow 6px + transform (2,2)). Evidence: `.plprobe19/diag92.jsonl`, `diag92b.jsonl`, `diag92c.jsonl`.

**2. Machines readout focusables — LEDGER ONLY (no polish-side fix).**
Re-verified on the new tree: `.era-source .readout` is six `<p class="row">` (span.name + span.val) with zero focusable descendants, so no `:focus-within` inside it can ever fire. Precise markup need for the band's owner: give each row a focusable descendant. Recommended: wrap each row's contents in an anchor to that system's own existing case page — WILDCLASH ARENA → `work/wildclash.html`, DEAL SNIPERS → `work/deal-snipers.html`, ANDOLA → `work/andola.html`, CONTINUOUS AI → `work/continuous-ai.html`, MUSE PC → `work/muse-pc.html`, FIELD NOTES → `notes.html`. Minimal alternative: `tabindex="0"` on each `p.row`. Row links change click behavior (rows are inert today), so the choice is the owner's. Until the markup lands, the `:focus-within` twins (277/301 family + any blink focus hold) stay STATED and batch 18's "pass 762" premise stays void.

**3. Pass 287 — stays CLOSED.** `TAGLINE_LINES` is still empty by Darek's order. Not reopened.

## SEO heading retag (index doors) — DONE inside polish ownership, proven identical

The three era-doors headings in `index.html` are now `h2` (News / Project Updates / Businesses; the fallout pip-detail door `h3`s stay — they sit under the h2 THREE DOORS). 14 polish selector lines moved `h3 a` → `h2 a`. A replication block in `polish-loop.css` re-states the four declarations the headings/anchors used to get from element selectors in unowned sheets (web2 door heading block, pass3 Tahoma family + anchor color/underline + dotted focus outline, sheen-fix `:active` filter kill placed after pass 193's rule so the tie still goes to the kill). Proof: before/after census of ~45 computed properties × rest/hover/focus-visible/active × 3 headings + 3 anchors — identical except 3 diffs, all explained (probe hover artifact re-proven clean by a verified-`:hover` spot read: #fff on #000080, underline 100% 2px; one probe state flag; one transition mid-flight sample). Fallout tooling updated: polish-loop-harness strings, work95-harness selector, sheen-capture selectors.

Ledgered, untouched (other owners): dead `h3` selectors at `web2.css:451`, `pass3.css:390/391/964`, `section-sheen-fix.css:43` — they match nothing on index.html now; coordinated cleanup is theirs. The `study.html` h1→h3 skip is not home-scoped: plan ledgered (retag entry titles in study.html + move element selectors in that page's own sheets; study lane's ownership).

## Passes 361–380 (all PROVEN in computed styles, BEFORE → AFTER)

- **361** — stat hover: the "TAP FOR SOURCE" caption lights to the link blue, rgba(255,255,255,.55) → #0b76c4. Selector carries `.stats` — the section-header skin re-states the caption at equal weight from a later sheet.
- **362** — stat `:focus-visible` (real tab walk): caption to #0b76c4. Lands the declaration the shadowed pass at line 1132 always aimed at `:focus-visible`.
- **363** — XP card hover + `:focus-within`: the EXP index slug tracks out, letter-spacing .5px → 1.5px.
- **364** — card hover + `:focus-within`: the corner badge lifts translateY(-2px) with a 0 4px 8px rgba(0,16,64,.45) shadow.
- **365** — card hover + `:focus-within`: the Luna title name gains a white bloom (0 0 7px rgba(255,255,255,.4)), navy drop kept.
- **366** — Pip-Boy tab press: `:active` takes the selected wash rgba(125,255,138,.14) + lit color + bloom. BEFORE: press read identical to hover.
- **367** — Pip-Boy row press: wash deepens rgba(125,255,138,.08) → .2.
- **368** — pane `:focus-within`: pane title #63d573 → #7dff8a + bloom.
- **369** — device `:focus-within`: status-bar selection cell gains the amber bloom rgba(255,176,0,.5) 0 0 6px.
- **370** — device `:focus-within`: status-bar clock #63d573 → #7dff8a.
- **371** — DATA log entry hover: entry head #7dff8a → amber #ffb000.
- **372** — Pip-Boy session entries (the real site trail) step in on open: `pl-sessionstep` .32s steps(3,end); killed under reduced motion (RM block entry, harness-asserted).
- **373** — fresh #doors arrival: the status-bar selection cell holds the amber bloom. (Replaced before shipping: the first design, selected-tab arrival, rested on a contaminated census read — the census had clicked ITEMS first; a fresh-arrival probe shows pipboy.css:48 already lands the selected tab lit.)
- **374** — brutal cell press: figure inks red #ff3b30. BEFORE: press read identical to hover.
- **375** — brutal cell press: translateY(1px) step; base re-state carries line 1098's box-shadow clock forward alongside the colour + transform clocks.
- **376** — contact terminal hover: the prompt takes the phosphor glow rgba(0,255,0,.45) 0 0 7px (pass 356's label value).
- **377** — #contact arrival: the prompt holds that glow.
- **378** — terminal line hover: the anchor lights with its label (same glow). BEFORE: label glowed, anchor flat.
- **379** — #contact arrival: the anchors hold the glow.
- **380** — CD-follows mini-deck on home: buttons press translateY(1px) + brightness(1.18) over hover's 1.1. Proven against a seeded `cdf-state-v1` deck.

Probe-artifact note: pass 361's first AFTER read failed because the stats sit below the fold at load and the mouse aimed off-viewport; scroll-first, the read is clean with `:hover` verified in the same read. Ledgered anomaly for batch 20: the medieval `.btn` hover read `filter:none` in census19e despite the line-969 hover rule (its `:focus-visible` twin read correctly) — suspect probe overlap; verify with a hygiene read before treating it as a defect.

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 717/0 (696 + 21 new checks incl. 372's RM kill) |
| harness2 | 242/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Continuation

Next pass: **381**. Batch-20 queue: (1) machines readout twins (277/301 + blink focus hold) become provable only if the band's owner lands the ledgered markup — check the DOM first; (2) medieval `.btn` hover anomaly hygiene re-read; (3) pass 287 reopens only if the tagline list is repopulated; (4) dead-selector coordinated cleanup in web2/pass3/section-sheen-fix with those sheets' owners; (5) study.html heading retag belongs to the study lane (plan ledgered above). Lived checks remain Darek's: true 390px widths, real mouse sweeps, press feel, live deck behavior.
