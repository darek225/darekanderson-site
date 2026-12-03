# IDLE GEN2 REPORT — round 2 by Darek's direct order: three more generations graded, all fail the likeness bar, four more attempts refused by the tool; nothing shipped

Branch `idle-gen2` (worktree `idlegen2`). Direction: Darek,
Dec 2 23:15 ET — "my idle needs to be real animation like I said
before" → options presented → "Run more generations anyway."
This lane ran that order with round 1's calibrated grader
(`idlegen2-audit/grade.py`, copied unchanged from
`heroanim-audit/grade.py`), round 1's bar, and round 1's base:
the locked real photo `assets/photos/android-base-real.webp`.
The drifted `wide2` base was not touched. No real side-profile
photos were fed as identity refs (that path failed the tool's
integrity checks twice in earlier lanes and was excluded by the
brief).

**Outcome, plainly: the animated idle did NOT ship, again.**
Three generations completed and were graded; every one redraws
his face at roughly 2–4× the bar, and a per-frame best-span scan
proves no trim of any of them can pass either. Four further
attempts, each in a different prompt register, were refused by
the generation tool's integrity check and were not retried or
reworded. The hero's rest state is unchanged: the photograph +
the strengthened still-life layer shipped by the hero-life lane.
Budget: 3 of the 6 permitted successful generations used; the
remaining 3 close unspent because the tool refused every attempt
after gen4 — firing more attempts at a tool in that state is not
a strategy, and the three completed grades already answer the
question the round was asked to test.

## 1. The bar (unchanged from round 1)

PASS requires ALL of: **G2** interior-face MAD (native res, no
shift, every 10 frames) span mean ≤ 10 AND max ≤ 13 · **G3**
eyes dark brown, visual gate (eye strips read against the
photo's) · **G4** hair patch warm, R−B ≥ 18 · **G5** lid
aperture flat within [0.82, 1.18] × median outside genuine
blinks (runs ≤ 8 frames). Calibration re-checked in this
worktree before any generation: the re-encode control
(`android-neutral.jpg`) reads face MAD 4.22 and passes all gates
(round 1 read 3.85 — same instrument, same calibration).

## 2. Round 2 attempts

Motion brief held constant across attempts, per the brief:
locked camera, seated, looking at camera, subtle breathing, at
most one slow natural blink, micro head movement only. No gaze
following, no looking around. What varied was prompt strategy.

- **gen1 — identity-lock maximal.** Long explicit preservation
  wording: exact same person, exact same photograph, skin,
  freckles, hair colour, eye colour, no beautification, no
  reshaping. **face MAD mean 21.75 / max 32.66 — FAIL G2.**
  Frame 0 already reads 26.14: the redraw is present from the
  first frame, before any motion. G3 FAIL (numeric proxy fails
  at f20–f110; visual read of the f120 eye strip: irises read
  grey-green and lifted against the photo's dark brown, skin
  airbrushed, freckle field softened). G4 PASS (R−B +20…+40).
  G5 FAIL (non-blink lid range [0.61, 1.23] × median).
- **gen2 — cinemagraph / living-photograph register.** "The
  image itself does not change; only one subtle motion is
  added," negative-constraint heavy. **face MAD mean 20.80 /
  max 26.48 — FAIL G2.** G3 FAIL (f120 strip: eyes fully closed
  mid-clip in a sustained closure, not a blink; the redraw
  applies where open). G4 FAIL (hair cools across the clip,
  R−B +25 → +15 at f230, under the 18 floor). G5 FAIL (40
  sub-threshold lid frames, no clean blink runs, blink_ok
  false). The best single generation score of the round and
  still 2× the bar.
- **gen3 — raw webcam-footage register.** Refused by the
  generation tool's integrity check. Not retried, not reworded,
  not routed around.
- **gen4 — environment-led motion.** The scene's light carries
  the life; the man statue-still apart from one breath cycle
  and one blink. **face MAD mean 40.53 / max 54.29 — FAIL G2,
  the worst grade in either round.** The shifting-light
  instruction made the generator re-light and re-render the
  whole scene: full-frame MAD climbs from 4.86 at f0 to 68.91
  by f230, hair greys to R−B +2, lids chaotic (102
  sub-threshold frames). G3/G4/G5 all FAIL (f120 strip: eyes
  closed under a heavy orange re-light).
- **gen5 — flat-photograph-object register.** Refused by the
  tool's integrity check. Not retried or reworded.
- **gen6 — android character-select register** (the hero's own
  fiction). Refused by the tool's integrity check. Not retried
  or reworded.
- **gen7 — minimal prompt** ("breathes gently and blinks once;
  everything else stays perfectly still"). Refused by the
  tool's integrity check. Not retried or reworded.

## 3. The span scan — construction cannot rescue these either

Per-frame face MAD for every frame of every completed
generation (`idlegen2-audit/span_scan.py`), best contiguous
windows:

| candidate | best 48f span (mean / max) | best 96f span | best single frame |
|---|---|---|---|
| gen1 | 16.85 / 17.48 (f189–f236) | 17.14 | 16.37 (f193) |
| gen2 | 18.00 / 22.47 (f104–f151) | 19.04 | 13.01 (f138) |
| gen4 | 31.13 / 49.18 (f0–f47) | 38.43 | 19.15 (f0) |

The bar is span mean ≤ 10 with max ≤ 13. The best span in the
round is 16.85; the best single frame in the round, 13.01,
exceeds the max gate by itself. There is no trim, sub-span, or
family construction from this material that passes — the same
conclusion round 1 reached, now re-proven on fresh material.

## 4. Every generation from the real-photo base, both rounds

| generation | round | prompt register | face MAD mean | verdict |
|---|---|---|---|---|
| idle-real2 (retired shipped idle's raw, best span) | pre-1 | — | 15.52 | fail |
| regen1 | pre-1 | pinned stillness | 26.54 | fail |
| anim1 | 1 | statue | 22.88 | fail |
| anim2 | 1 | stricter | — | refused by tool |
| anim3 | 1 | conscious | 26.05 | fail |
| anim4 | 1 | calm | 24.30 | fail |
| gen1 | 2 | identity-lock maximal | 21.75 | fail |
| gen2 | 2 | cinemagraph | 20.80 | fail |
| gen3 | 2 | raw webcam | — | refused by tool |
| gen4 | 2 | environment-led | 40.53 | fail |
| gen5 | 2 | flat photograph | — | refused by tool |
| gen6 | 2 | character-select | — | refused by tool |
| gen7 | 2 | minimal | — | refused by tool |

Eight completed generations, zero passes, best mean 15.52
against a bar of 10. Prompt register moves the score; nothing
moves it across the bar. Round 2 confirms round 1's diagnosis
on independent material: the generator re-renders the face from
its own prior — frame 0 of gen1 is already 26.14 away from the
photograph — and that is a property of the tool, not of the
wording. The bar — Darek's bar — does not move.

## 5. What shipped

Nothing. No player code, clip, or asset changed in this lane;
`assets/android-hero.js` and the hero clips on main are exactly
as the hero-life lane left them, so the harness suite state is
unchanged from that lane's verified run (harness2 235/0,
harness3 39/0, life-smoke 9/9 on the merged tree). The rest
state remains the photograph with the strengthened breathing +
light layer (face displacement ≈5.6 px across the cycle,
production-measured by the hero-life lane).

The standing alternative from round 1 is unchanged and is now
the only route with any evidence behind it: a few seconds of
real footage of Darek sitting still looking at the camera, shot
like the photo, looped as the rest idle. The generator has now
failed this exact test eight times and refused five more.

## 6. Evidence on disk

- Generations (durable, in this worktree):
  `idlegen2-audit/gens/gen1.mp4`, `gen2.mp4`, `gen4.mp4`
  (plus the tool's original `media-generation-*` filenames
  alongside them).
- Full grader logs: `idlegen2-audit/grade-gen1.txt`,
  `grade-gen2.txt`, `grade-gen4.txt`.
- Grader + span scan: `idlegen2-audit/grade.py`,
  `idlegen2-audit/span_scan.py`.
- G3 eye strips: `idlegen2-audit/eyes-photo.png`,
  `eyes-gen{1,2,4}-f{0,120,230}.png`.
