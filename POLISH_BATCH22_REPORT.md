# Polish Batch 22 Report — passes 421–440

Standing polish program, batch 22. Base: `b4f5421` (batch 21 tip == origin/main at batch start; the fetch + merge was a no-op). Worktree `~/workspace/darekanderson-site-wt/polishloop`, branch polish-loop. Implementation inside `assets/polish-loop.css` + `assets/polish-loop.js` (passes 421/422) plus the batch's checks in `polish-loop-harness.js`. Copy/facts unchanged, no first-person text, AA holds, visible by default, reduced-motion respected, transform/opacity/filter-only animation (this batch: text-shadow, colour, letter-spacing, background, box-shadow states + the swap's brightness/opacity keyframes).

Method: three-part BEFORE census (rig `~/workspace/.plprobe22`, census22 a/b/c/c2). Census A's first run was contaminated and is not evidence: the site's smooth scroll was still in flight when coordinates were sampled, so the ITEMS tab click landed at stale coordinates, the pane never woke, and hover reads came back flat while press reads (taken after the scroll settled) were true. Census B re-took every read with the scroll slept out, the rect re-read, and `elementFromPoint` verifying the cursor before any value was trusted — and its sanity reads reproduced passes 367/401/402/405/406/412/417 exactly. Census C/C2 filled the remaining gaps (door h3 at press, transition bases, session-row ink).

## Queue verdicts

**1. ITEMS-pane census — DONE, and it carried the batch.**
The pane was woken by a verified tab click (door 636×348, batch 20's figure). Proven flat before treating: the door record's paragraphs (#a9e8ae at rest, hover and press), the door `.no` (resting fringe composite in all states), the door ground at press (pass 15's hover composite unchanged), the row number/name at press in **both** panes (hover values read back at press), the DATA entry at press (pass 412's .05 wash unchanged). These took passes 423–431, 434–436, 439, 440.

**2. Readout swap flash — DESIGNED AND SHIPPED (passes 421/422).**
BEFORE sample across a live `select(1)`: opacity 1, filter none, animation none, box shadow static, identical at +130ms — the swap was measurably invisible. Design: `polish-loop.js` observes the `hidden` flags of `.pip-readout-text` (the exact signal pipboy.js toggles; pipboy.js itself untouched) and lands `.pl-swap` on the readout box only when the visible paragraph actually changes. The first observed change is pipboy's init `selectDoor(0)` and is seeded silently — no flash at load. Re-selecting the standing door changes no flag and cannot flash (proven). The box runs `pl-swapflash` (brightness 1.25 → 1, .45s) and the incoming paragraph + head run `pl-swapsettle` (opacity .25 / brightness 1.6 → rest); sampled mid-swap opacity hit exactly .25, the keyframe's from-value. Under reduced motion the hook is never wired (JS guard, proven in an RM-emulated run) and the RM block kills the animations regardless.

**3. Owner-gated / other-owner items — LEDGER-CHECK ONLY.**
Machines readout twins (277/301) and the scraps' `:focus-within` families stay gated on owner markup (batch-19 specs stand). Pass 287 stays closed (tagline list empty by Darek's order). Dead-selector cleanup and the study retag stay with their owners; `web2.css:451` is alive and excluded.

**Census kills** (already treated, BEFORE reads on file): news ghost-button hover, brutal cell figure on cell hover, medieval stamp on scrap hover, teletext fbadge hover, era-doors door press, pane title at press (its press read is pass 368's focus-within state — mousedown focuses the pane), machines value colour at row press (owner's white).

## Proof-phase findings (diagnosed before repair)

- **425/439 answered a lock.** First proofs read the door ink back at rest: `pass3.css:459` holds `color:#a9e8ae!important` on `.era-fallout .door p`. Repaired by answering the lock in kind (`!important` at higher specificity, the pass-384 precedent); re-proven, rest state restored after blur.
- **434 was masked by 403's ID.** First proof read the readout head at press as 8px/.55 — pass 403's keyboard glow is scoped through `#pip-pane-stat`, and an ID-level rule masks a class-level press rule whenever the pane holds focus. Repaired by scoping 434 through the same ID (its `:active` outranks `:focus-within` there); re-proven with the pane deliberately focused, and on release the head settles back to 403's glow.

## Passes 421–440 (all PROVEN in computed styles, BEFORE → AFTER)

- **421** — swap flash on the readout screen: `.pl-swap` lands on real selection changes only; box animation `pl-swapflash`; class gone after the settle; no flash at load, on re-select, or under RM.
- **422** — swapped-in text settle: `pl-swapsettle` on the visible paragraph + head; opacity dips to .25 mid-swap.
- **423** — row number at press (both panes): text-shadow 7px/.55 → 0 0 10px rgba(255,176,0,.8).
- **424** — row name at press (both panes): letter-spacing 1.1px → 1.5px.
- **425** — door record text on door hover: colour #a9e8ae → #c9f5cd (!important vs the pass3 lock).
- **426** — door record text at press: pass3 fringe restated + 0 0 9px rgba(125,255,138,.5) appended.
- **427** — door `.no` on door hover: fringe restated, glow layer → 0 0 11px rgba(255,176,0,.9).
- **428** — door `.no` at press: glow layer → 0 0 14px rgba(255,176,0,.95).
- **429** — door ground at press: pass 15's composite restated, outer rim .22 → .4 (!important answering !important).
- **430** — DATA entry at press: background .05 → rgba(125,255,138,.13).
- **431** — entry head at press: text-shadow none → 0 0 7px rgba(255,176,0,.55).
- **432** — status selection on device hover (focus outside the device): text-shadow none → 0 0 6px rgba(255,176,0,.5); both spans inherit it (read on the `.no` span).
- **433** — selection name on device hover: letter-spacing 1.5px → 2.1px (pass 409's step).
- **434** — readout head at press: 8px/.55 → 0 0 11px rgba(255,176,0,.75), ID-scoped past 403.
- **435** — readout box at press: pass 417's composite restated, rim .14 → rgba(125,255,138,.26) at 18px.
- **436** — readout text at press: text-shadow none → 0 0 6px rgba(125,255,138,.45).
- **437** — machines value on row hover: text-shadow none → 0 0 7px rgba(255,255,255,.45).
- **438** — XP OPEN line on hover: colour #256b1e → #1c5417 (pass 400's ink for the hand too).
- **439** — door record text under door `:focus-within`: colour → #c9f5cd (!important); rest restored after blur.
- **440** — door heading at press: 387's fringe composite restated, glow layers → 0 0 12px rgba(125,255,138,1) + 0 0 30px rgba(125,255,138,.75).

Regressions re-proven in the AFTER runs: pass 367 row press ground (.2), 405/406 hover values, 412 entry hover wash, 371 entry head amber, 403's glow holding the head after 434's press releases, door ink at rest after blur, swap class absent at load.

Reduced motion: swap hook never wired (JS guard) + `.pip-readout.pl-swap` family added to the RM animation kill list; the batch's five new transition clocks (`.pip-detail .door p`, `.pip-detail .door .no`, `.pip-sb-sel`, `.pip-sb-sel-name`, `.pip-entry-head`) added to the RM transition kill list.

## Suites (merged tree)

| suite | result |
|---|---|
| polish-loop | 783/0 (759 + 24 new checks incl. RM entries + stub-DOM swap grace) |
| harness2 | 242/0 (empty-tagline contract holds) |
| harness3 | 41/0 |
| home-polish | 29/29 |
| bg | 61/61 |
| tank | 11/11 |
| work95 | 29/0 |

## Ship

- Code: `4a45bfe` (passes 421–440 + harness checks), log: `a1d4bbe` (batch-22 section appended to POLISH_LOG.md), pushed to main.
- Live proof: production `assets/polish-loop.css` fetched via Python requests — sha256 `b54d0e43…` byte-identical to the shipped file (matched on the first poll); `polish-loop.js` serves the swap markers; home returns 200.

## Continuation

Next pass: **441**. Batch-23 queue: (1) session-row ink brighten — censused flat #a9e8ae in all states (census C2), ready to treat, its clock re-state preserving the owner's background steps clock; (2) machines/scrap focus families — still owner-gated, ledgered specs stand; (3) pass 287 — tagline-gated; (4) dead-selector cleanup with the sheets' owners (web2:451 excluded — alive); (5) study.html retag — the study lane's; (6) readout head no/name spans at press + status-bar selection spans at device press — census before treating. Lived checks remain Darek's: the swap flash's feel on a real click, true 390px widths, real mouse sweeps, press feel.
