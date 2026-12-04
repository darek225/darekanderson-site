# POLISH BATCH 32 REPORT — passes 621–640

**Status: shipped and live-verified.** Code and log commits on `polish-loop`, pushed to main (ls-remote confirmed at ship; SHAs and the production sha256 are recorded at the end of this report). Implementation was CSS-only, in `assets/polish-loop.css`, plus 22 new checks in `polish-loop-harness.js`. No JS changes; no hero/tank/CD/WildClash contact. Copy and facts unchanged; content visible by default; this batch works in shadow and tracking, as the program's recent batches have.

Method: dedicated diags first for every queue head (rig `~/workspace/.plprobe32`: diag32 for the strip / CTA / card, diag32b for the unprobed btn-ghost, diag32c for the after-failure diagnosis), then a fresh seventeen-probe bench (census32 E1–E17), then AFTER proof on the edited tree (after32 43/45, both failures diagnosed as rig frame-starvation and re-proven in after32b 4/4 under pumped polling), all in production computed styles, settled reads throughout, and every press proof retried on verified `:active` engagement, per batch 29's binding lesson. Selector discovery preceded every pass; no pass was taken on a guessed selector or an unproven mechanism. The medieval `.btn` press item was not reopened — it stays closed as rig-unprovable (batch 31).

## The queue heads

**1. The brutal counter-strip — diag first, as ordered; no blunt pass exists.** diag32's DOM discovery proved the queue's caution literally: the strip holds no text of its own (four cells and whitespace), so a letter-spacing pass on it would be pure inheritance into the cells' treated `b`/`span` families. The strip's own FULL channels read flat at band hover and the verified band press. Passes were taken only on channels that cannot inherit: the strip's frame shadow deepens at band hover (621: slate 4px/14px/.18 → 7px/22px/.3) and settles at the band press (622: 3px/10px/.38), and its block cursor (alive's `::after`, the strip's only own furniture) takes a slate halo at band hover (623). No cursor press step: its opacity read 0 in the press sample (the `alive-blink` animation), so a press glow cannot be proven visible. The inheritance guard was proven, not assumed: under the band press the cell figure still reads −2px and the cell label 2px, and the harness now carries a negative check that no letter-spacing rule targets the strip or its cursor.

**2. The gloss CTA at band states — judged yes, one channel.** diag32 read both buttons byte-identical at band rest, band hover and the verified band press in every channel, while the kicker (521/522/591) and hero-sub (550/578) answer the band around them. The hero's action row was its only silent furniture; it now opens its label at band hover and further at the band press, at the reroll's measures (610/611: 1.05px / 1.3px), href-scoped at (0,6,2) per pass 523's outrank idiom, on a clock restate that adds letter-spacing to 523's triple (624–627).

**3. The XP card press — proven; the family does not stay hover-only.** diag32's point scan (24×32 grid over the card's face) found zero points where the card itself is the hit target: its children tile it completely, so the "card's own ground" the queue asked to aim at does not exist. The press was engaged through the index line instead (pass 595's method; the card's `:active` verified in-read). Under that press: the index's tracking held its hover step while its colour and shadow stepped → 628 (1.95px → 2.2px); the rule's ground held 615's hover value → 629 (7px/.35 → 8px/.5) and its tracking read normal → 630 (.3px, clock restated). census32 E1 added the title bar: tracking flat at .4px in every state while its halo steps at hover → 631/632 (.6px / .85px).

## The bench (633–640, from census32)

- **633** status count tracking at the device press (E3: hover steps glow + tracking to 2.1px; the verified press stepped only the glow, 449) → 2.45px, beside the name's 2.2px.
- **634/635** status clock tracking pair (E4: 1.5px flat in every state, glow stepping at hover only) → the sb-name's own measures, 1.85px / 2.2px; the whole status bar now breathes in one register.
- **636/637** pip-entry well glow (E10: the entry's ground wash steps at hover/press over a box-shadow that held none) → an inset phosphor breath in the list well's register (617/618) at a step under its depth.
- **638** terminal label tracking at the row press (E15: colour and glow step through 574; tracking held .5px everywhere) → .85px, 574's burn re-proven beside it.
- **639/640** news btn-yellow at band states (E17: byte-identical flat at band hover and the verified press) → the 624 judgment applied to the news band, one channel (.75px / 1px). Its ghost sibling probed equally flat (diag32b) and is benched for batch 33 — pair symmetry owed, probed not guessed.

## Census kills

Families proven complete or channel-less, recorded in the log: teletext term own (shadow steps at hover and press), news screed `.big`, source readout `.val`, medieval stamp own, source readout own (orange outer layer steps at both band states), medieval scrap own, brutal cell at band states (128/516's wash is the whole read), xp art img (scale + filter step), gloss stat own (no safe channel: a box-shadow would draw a rectangle around a transparent text block; letter-spacing would inherit into treated children).

## Evidence discipline

after32 ran 43/45 on the first read. Both failures were the strip's hover reads, and both were the rig: `settled()` accepted two equal pre-transition reads at rest (the frame clock starved in the headless browser), and the cursor read caught the transition's transparent-zero flight start. diag32c's time series — the diagnosis before any retry — showed both values landing within one 300ms sample and holding for eleven straight samples; after32b re-proved 621/622/623 with frames pumped between polls, 4/4. No check was weakened; the fix is methodological and is written into the log for future batches (batch 26's frame-starvation note, now with its remedy named).

## Suites (edited tree, worktree's own harness copies)

| suite | result |
|---|---|
| polish-loop | 999/0 (977 + 22 new) |
| harness2 | 249/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

Reduced motion: four selectors joined the kill list's transition group (`counter-strip`, `counter-strip::after`, card `.xp-name`, term `li b`); the batch's other clocks ride standing entries (cta-row `.btn` under the `.btn` entry, sb-count, sb-clock, pip-entry, card idx/`.line`, news btn-yellow). after32's RM section (emulated `prefers-reduced-motion`) proves the new clocks at 0s with the strip's band-hover shadow still applying instantly.

## Ledger (standing, unchanged)

Machines readout rows and medieval scraps still carry 0 focusable descendants — their focus families stay gated on owner markup (specs stand in the log). Pass 287 stays closed (`.ah-tagline` count 0, `TAGLINE_LINES` empty). Dead-selector cleanup and the study retag remain their owners'; the pass-366 tab-press layering remains the device owner's call. The medieval `.btn` press item stays closed as rig-unprovable. The pre-existing unstaged `work95-captures/*.png` modifications were left untouched.

## Batch-33 queue (written into POLISH_LOG.md's continuation state)

Head: the news btn-ghost band pair (probed flat in diag32b; pair symmetry with 639/640 owed, its own clock restated). Then: the xp rubber at card hover (one dedicated read — hover-only ground or closure; its press stays unproven), the gloss `.stats` strip container judgment (E11's full flat: an inset edge in the pip-list register vs the no-pass call), and a re-probe of the brutal cell span at band press now that 621/622 own the strip's band gesture. Then the standing owner-gated items. Next pass: 641.

## Ship record

- Code: `4a44b5d` (passes 621–640 + 22 harness checks), log: `0ff192d` (batch-32 section appended to POLISH_LOG.md), pushed to main; `git ls-remote` confirms main and polish-loop both at `0ff192d` before this report commit.
- Live proof: production `assets/polish-loop.css` returned sha256 `f8382623…` on the second poll (~25s after push), byte-identical to the shipped file (the first poll still served batch 31's `2bb45563…`); home 200. No re-trigger needed. The pre-existing unstaged `work95-captures/*.png` modifications in the worktree were left untouched, as in prior batches.
