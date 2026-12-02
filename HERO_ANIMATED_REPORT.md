# HERO ANIMATED REPORT — generation missed the bar again; nothing shipped

Branch `hero-animated` (worktree `heroanim`), built on origin/main
`e4d2a5c`. Direction: Darek, Dec 2 18:43 ET — "just make me animated
like the detroit become human thing but remember the issues we had
before and try to make them as seamless as possible."

**Outcome, plainly: no candidate cleared the likeness bar, so per
the ship rule nothing shipped.** One generation completed and was
rejected on the numbers and the frames (§2). The next attempt was
refused by the generation tool itself; it was not retried, not
reworded, and not routed around (§3). The rest state is unchanged:
the photograph + the still-life layer, exactly as shipped by the
idle-likeness and still-life lanes. No player file was touched —
this lane's diff is the report, the audit evidence, and the
preserved raw, nothing else.

## 1. The grader — calibrated, with one honest caveat

The idle-likeness lane's exact face-MAD script was never committed,
and its published numbers (control 2.96 / shipped idle f0 32.14 /
regen1 29.9–40.9) do not reproduce under any single crop/resample/
shift variant I tried (sweeps preserved in `heroanim-audit/
sweep.py`, `sweep2.py`, `sweep3.py` — thirteen variants; the
ordering always matched, the magnitudes never did). So this lane
graded with its own fixed metric, calibrated against the same three
knowns, thresholds set so both known failures fail and the control
passes with room. Grader: `heroanim-audit/grade.py`. All measures
in 1248×704 space against `android-base-real.webp`:

- **G2 face MAD** — interior-face crop (0.44, 0.28, 0.575, 0.52),
  native res, no shift (framing error counts), every 10 frames.
  Bar: mean ≤ 10, max ≤ 13. Calibration: control 3.85 · shipped
  idle (failure) mean 15.52 / max 22.04 · regen1 (failure) mean
  26.54 / max 30.12 · shipped spoke poke-nose f0 4.98 (the site's
  boundary class).
- **G3 eyes dark brown** — a visual gate, deliberately: numeric
  iris samplers do not separate iris colour at this resolution
  (pupil/lash/sclera swamp every patch mean I tried; probes in the
  lane record). Eye strips (x .42–.60, y .30–.40, 4× NEAREST) are
  read against the photo's strip. The photo reads dark brown;
  regen1 reads pale blue-grey — unmistakable side by side
  (`heroanim-audit/eyes-photo.png` vs `eyes-regen1.png`).
- **G4 warm grade / hair** — hair patch (0.41, 0.14, 0.47, 0.22):
  photo (99, 77, 66), R−B = +33. Bar: R−B ≥ 18 on sampled frames.
  Regen1 reads ≈ 0 (achromatic) → fail; shipped idle ≈ +37 → pass.
- **G5 lid aperture flat except genuine blinks** — iris-dark
  fraction series (band x .435–.565, y .325–.385, gray < 80).
  Non-blink frames must sit within [0.82, 1.18] × median; blink
  runs (series < 0.60 × median) ≤ 8 frames. Shipped idle: range
  [0.74, 1.05] → fail (the slow lid swing Darek saw). Regen1:
  [0.66, 1.18] → fail. Control: flat → pass.
- **G1 first frame ≈ photo** — full-frame MAD (156×88 gray) of the
  built clip's head ≤ 3.3 (the shipped spoke class, 2.84–3.28
  after alignment). Applies to a build; on raws it is reported
  only (raws read 7.4–8.9 before the k≈0.96 alignment step).

Calibration verdict: control passes all gates; both known failures
fail G2 + G5, and regen1 also fails G4. The gates discriminate the
way the bar intends.

## 2. Candidate 1 — completed, graded, rejected

`assets/video/clips-real/media-generation-idle-anim1-0-c796693f-*.mp4`
(1248×704, 24fps, 240 frames), generated from
`android-base-real.webp` with the brief's prompt discipline
(Detroit android at rest, breathing + blinks only, dark brown eyes,
warm grade, locked-off camera, nothing on the face).

| gate | result | evidence |
|---|---|---|
| G2 face MAD | **FAIL** — mean 22.88, max 26.81 (bar ≤10 / ≤13) | every sampled frame 18.9–26.8; no span of this generation is close |
| G3 eyes | pass at the reads taken | f0 strip: dark irises under heavy lids (`anim1-eyes-f0` series) |
| G4 hair | pass, marginally | R−B +19…+32, but f0 hair reads lighter/greyer than the photo: (112, 98, 93) vs (99, 77, 66) |
| G5 lid | **FAIL** — non-blink range [0.78, 1.12] × median | aperture wanders; an eye closure sits mid-clip (f100 strip: eyes fully closed, `anim1-eyes-f100.png`) |
| G1 (raw, advisory) | fullMAD f0 7.38 | in the raw family range; alignment was never the blocker |

Frames first, per the standing method: the f0 face crop
(`heroanim-audit/anim1-contact.png`, photo left / candidate right)
shows the same redraw as every generation before it — skin
airbrushed smooth, curls tighter and more sculpted, the face
narrower, the brow heavier. It is a similar man, not him. **Rejected
— not a span problem; no cut of this raw clears G2, so no loop was
built and no boundary work was done.**

## 3. Candidate 2 — refused by the tool; generation stopped

The second attempt (a stricter stillness/identity-preservation
prompt, same base photo) was refused by the generation tool's
integrity check. Per the standing rule from the idle-likeness lane —
his real photo into this generator has hit this before — the
refusal was not retried, not reworded, and not routed around.
Budget accounting: 6 generations authorized; 1 completed, 1
refused, 4 unspent and now closed. The pattern across four
independent attempts today and earlier (idle-real2, regen1, anim1,
plus two refusals) is consistent: this generator redraws his face
at ~2–7× the bar's face-MAD ceiling, and no prompt variation tried
has changed that.

## 4. What shipped

Nothing. `index.html`, `assets/android-hero.js`, `assets/pass3.css`
and every clip are byte-identical to origin/main — the merge adds
only this report, `heroanim-audit/` (grader, sweeps, frame
evidence), and the preserved candidate raw + its tool sidecars in
`assets/video/clips-real/` (the regen1 precedent: failed raws are
kept as evidence). The resting face on darekanderson.me remains
the photograph with the still-life layer over it; spokes, pokes,
ambient spacing (75–150s), and the bridge machinery are untouched.
Loop/boundary work is moot — there was no passing candidate to
build a loop from.

## 5. Verification

- `clipv3/harness3.js` **44 / 0** · `polish-loop-harness.js`
  **556 / 0** · `bg-harness.js` **61 / 0** · `tank-harness.js`
  **11 / 11** — all green on this tree.
- `clipv3/harness2.js` **225 PASS / 8 FAIL** — and A/B-proven
  pre-existing: a pristine origin/main worktree in the same
  session produced the identical 225/8. All 8 failures are the
  tagline assertions left stale by the tagline-removal lane
  (harness2 still expects the seeded "They're deploying armed
  robot dogs in Haiti" line + href that Darek had removed;
  TAGLINE_LINES is now empty and the slot correctly hides). This
  lane did not touch the tagline or the harness contract; the
  honest fix (re-contract those assertions to the empty-list
  behaviour) belongs to a follow-up and is flagged here, not
  silently absorbed.
- Live verification: see the ship record below — production
  `assets/android-hero.js` and `index.html` hashes match the
  pre-lane main exactly (they are unchanged files), and this
  report serves from production.

## 6. The standing conclusion, updated

Four generations from the real-photo base have now been graded
against the bar (idle-real2, regen1, anim1, and the shipped idle
built from idle-real2): all redraw the face well past the ceiling,
and two further attempts were refused by the tool outright. The
bar has not moved and should not — it is the difference between
him and a similar man. Until a generator can hold a real face at
low-teens face MAD with flat lids, the photograph is the rest
state, and it cannot drift. If Darek wants motion at rest again,
the honest remaining routes are the ones from the idle-likeness
report: a different generator, or accepting a redrawn face —
his call, not a grading change.
