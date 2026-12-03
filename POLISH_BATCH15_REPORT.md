# POLISH BATCH 15 REPORT — passes 281–300

Status: SHIPPED TO MAIN (d7bc92a, plus re-trigger 77a20b6) and
LIVE-VERIFIED Dec 2, 20:30 ET — production serves both shipped
files byte-identically (see Live proof; the deploy lagged ~25
minutes behind the push, so earlier checks read pending).

## Recovered-state audit

The first batch-15 lane died in a runtime restart (~19:23 ET)
with no commits and no report. Disk audit of its worktree
(`darekanderson-site-wt/polishloop`, branch polish-loop) found
the batch nearly complete:

- All 20 passes (281–300) written in assets/polish-loop.css
  (+319 lines, each with embedded before/change/why comments).
- JS hook counter advanced 280→300 in assets/polish-loop.js.
- polish-loop-harness.js extended to 300 with batch-15 spot checks.
- Item 0 DONE in clipv3/harness2.js (see below).
- Missing: POLISH_LOG.md entries (file still ended at batch 14),
  commits, merge, verification, report.

The recovery lane kept the sound work, proved every pass
individually (below), found and fixed one structural death the
first lane missed (pass 293), appended the log, merged main
three times as lanes landed, and shipped.

## Item 0 — harness2 tagline checks (not a pass)

TAGLINE_LINES is empty by Darek's order (Dec 2, 18:43 ET). The 8
tagline checks in clipv3/harness2.js now assert the empty-list
contract honestly: the slot hides (display none, 0 children),
the bridge log records `tagline:hidden(empty)`, and the statics
assert the removed line stays absent and the list stays empty.
No line re-added; no other check weakened. harness2 is fully
green on the merged tree (235/0, five consecutive runs across
the two merged trees).

## The 20 passes, one line each

- 281 REPAIR — pass 89's stamp straighten renders: reading states retire alive-rock so rotate(0) lands.
- 282 REPAIR — pass 214's stamp press renders: press states retire the rock so scale(.94) lands.
- 283 — the pressed stat pill holds its sheen at 23% for the length of the press.
- 284 — machines readout rows wash at half strength (2.5%) while the band is worked (hover carries it; the band has no focusable descendant, :focus-within twin stated).
- 285 — the door's title takes the full navy bar while the door is pressed.
- 286 — the tray's first dot holds its lit frame on #work arrival (deterministic hold, not a pause).
- 287 — the hero dialog plate takes the menu plate's 30% rim for the hand.
- 288 — the news solid button lifts 1px and brightens for hand and tab; press stays sovereign.
- 289 — teletext row labels glow in their own Ceefax color on arrival.
- 290 — the hovered brutal cell's figure holds pass 70's signal red #ff3b30.
- 291 — the XP cards' OPEN link steps 2px for hand and tab (its .2s transform transition stood orphaned for fourteen batches).
- 292 — the Fallout chip's pulse pauses on door hover, completing its three held states.
- 293 — the tray's last dot holds at full opacity on arrival — plus a recovery repair (below) that also revived pass 63.
- 294 — the wax pin's shadow closes halfway (0 2px 4px / .45) on scrap hover/focus-within.
- 295 — the teletext row press deepens the Ceefax wash from .28 to .4.
- 296 — the Start pill pre-lights at brightness(1.15) as the hand enters the work band.
- 297 — the footer badges letter-open to .06em on term hover.
- 298 — the plain XP caption buttons dip to brightness(.9) on press (close button's settle untouched).
- 299 — the tank wrap takes the palette rim at half strength (13px / .25) while pressed.
- 300 CAPSTONE — the Start pill holds brightness(1.15) for the #work landing.

## Repair proofs

Pre-fix, on a pristine batch-14 tree, CDP-forced states with the
state asserted engaged in the same read:

- Pass 89 dead: scrap :hover → stamp animation `alive-rock`,
  transform a −1.52° matrix.
- Pass 214 dead: scrap :active → stamp alive-rock rotation,
  no .94 scale.

Post-fix, on the batch-15 tree:

- 281: :hover → animation **none**, identity matrix.
- 282: :active on both scraps (incl. hover+active, double-sampled)
  → animation **none**, `matrix(0.94,0,0,0.94)`.

## Per-pass live verdicts (local tree, forced states + matched styles)

- RENDER, computed-value proof (16): 281, 282, 284
  (rgba(255,102,0,0.024) mid-settle), 285 (navy bg / white text),
  286 (animation none / opacity 1 under #work), 287 (drop-shadow
  at 30% of --ah-edge), 288 (translateY(−1px) / brightness(1.04)),
  289 (text-shadow rgb(0,255,255) 0 0 7px), 290 (rgb(255,59,48)),
  291 (translateX(2px)), 292 (animation-play-state paused),
  293 post-fix (below), 295 (rgba(0,0,255,0.4)), 297 (exact:
  0.72px at 12px = .06em), 298 (brightness(0.9)), 300
  (brightness(1.15) under #work).
- RENDER, matched-styles proof (2): 296 and 299 — under the
  engaged state, each pass's rule is the SOLE declaration for its
  property in the element's cascade (the shell's computed reads
  were polluted by transition/state churn; matched styles are
  decisive for the cascade outcome).
- UNPROVEN in this harness (2): 283 and 294. Both selectors
  provably match under their forced states, but their values
  live on ::after pseudo-elements, and this headless shell's CDP
  pseudo matched-styles return element rules — the ::after
  cascade is uninspectable here. Neither is claimed dead or
  rendering; both are batch-16 queue item 1 for a full-browser
  confirmation. (The same shell cannot deliver real mouse state
  at all — elementFromPoint returns null — so every verdict in
  this batch rests on forced states, matches(), and matched
  styles.)
- Pass 293 REPAIR, proven: as written it was structurally dead —
  its `:last-child` selector matches nothing because
  polish-loop.js appends its `.pl-clock` span INTO `.xp-tray`,
  so the third dot is never the last child. The same defect had
  silently killed pass 63's breathe on that dot and its
  reduced-motion retirement. All three selectors now use
  `:last-of-type`. Post-fix proof: at rest the third dot runs
  `pl-traybreathe` (pass 63 revived); under #work it computes
  animation none / opacity 1 (293 renders).
- Suspected pass 262 death CLEARED during the audit: matched
  styles + computed color rgb(165,255,176) (#a5ffb0) under proven
  :focus-within on the batch-14 tree; an earlier rgb(125,255,138)
  reading was a probe artifact. Not a batch-16 item.

## Verification (merged tree)

- polish-loop harness: 596 passed, 0 failed.
- harness2: 235/0 on five consecutive runs (three on the first
  merged tree, two on the final tree).
- harness3: 39/0. tank: 11/11. bg: 61/61. home-polish: 29/29.
- The merges (bg-realism, hero-animated, tank-window, pipboy-ui,
  story-garage, study-psychedelia, section-header, search-aqua,
  notes-95, work-95, terminator, colophon lanes) produced no
  conflicts in polish files; polish-loop.css/.js hashes were
  unchanged by every merge.

## Live proof — CONFIRMED Dec 2, 20:30 ET

- Pushed: main at d7bc92a (batch), then 77a20b6 (empty re-trigger
  commit, tonight's own precedent after a missed webhook).
- Shipped hashes: polish-loop.css sha256
  `7cb00fcbf93f3c7ddc9c3baabb6231036ca19d51145c7b0b62d410b45df19a0e`,
  polish-loop.js sha256
  `6d0ca5eed45189c7390e2c191deca51277e45b07d0482828b3a49477914cca6f`.
- Production checks at 20:05–20:28 ET still served batch-14
  bytes (css `4ae92e00541f…`, js `f6d63ac24542…`) — the deploy
  lagged the push by ~25 minutes, with production several main
  commits behind across lanes, not just this batch.
- Confirmed at 20:30 ET: production polish-loop.css hashes to
  the shipped `7cb00fcb…` and contains the PASS 300 block;
  production polish-loop.js hashes to the shipped `6d0ca5ee…`.
  Batch 15 is live, byte-identical.
- Note for future lanes: the Vercel MCP connector cannot
  inspect deployment state — it returns a team-scope 403
  requiring `authorize_team_access` approval from Darek.
  Byte checks against production remain the working proof.

## Continuation

- Next pass: 301.
- Batch-16 queue (also appended to POLISH_LOG.md):
  1. Confirm passes 283 and 294 in a full browser (their
     ::after values are asserted by construction only).
  2. Pass 277's readout rim shares pass 284's construction —
     its :focus-within half can never fire in the machines
     band; restate or retire honestly.
  3. Sweep for other :last-child selectors standing downstream
     of JS-appended children (the 293/63 defect class).
  4. Confirm or repair pass 250's arrival rim — its :target
     read contradicted itself across probe rounds in this
     harness.
