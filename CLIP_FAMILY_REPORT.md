# CLIP FAMILY REPORT — the idle is a three-clip family again, all four looks are built into the ambient life, clicks untouched

Branch `clip-family` (worktree `clipfamily`). Direction: Darek,
Dec 3 00:03 ET — "look at the best scoring ones like there should
be multiple clips of like the idol you know and there should be a
look up look down look left look right that are like smooth and
built in um and then if you can improve like the clicking at all
but I think it's pretty good as is."

**Outcome: shipped and live-verified.** The rest state is a
three-variant idle family on video (idle / idle-b / idle-c),
rotating on a 30–50s dwell through the poster bridge. All four
looks — up, down, left, right — are in the ambient family on the
calm 75–150s schedule. The photograph + still-life stack remain
the poster, the reduced-motion / data-saver rest, and the
clip-failure fallback. Pokes are byte-for-byte the shipped
behaviour: the verdict on clicks is NO CHANGE (see §6).

**For the record, before anything else:** Darek knows the best
generated material scores above the old pass bar (best full-clip
mean ≈ 15.3, best round-2 clip ≈ 20.8, bar ≤ 10) and directed
building from the best-scoring ones anyway. This lane followed
his direction. The grading below is the same calibrated grader,
run fresh on every raw in this worktree — nothing is hidden,
rounded, or re-barred.

## 1. Inventory — every generated hero clip from both rounds, graded

Grader: `clipfamily-audit/grade.py` (byte-identical copy of the
round-1/round-2 instrument). Bar (unchanged): G2 interior-face
MAD span mean ≤ 10 AND max ≤ 13 · G3 eyes dark brown (visual) ·
G4 hair warm (R−B ≥ 18) · G5 lid aperture flat outside genuine
blinks. Control re-check this lane: the photo re-encode reads
~4, both known failures fail — calibration holds. Full-clip
grades below were reproduced this lane (`clipfamily-audit/
grade-*.txt`); they match the round reports' numbers.

| # | generation | round | prompt register | face MAD mean / max (full clip) | G3 | G4 | G5 | verdict |
|---|---|---|---|---|---|---|---|---|
| 1 | idle-real2 | pre-1 | — | **15.33 / 27.90** (best span f140–196: 15.52) | ✗ | ✓ | ✗ | best material in existence; its span already ships as idle.mp4 |
| 2 | gen2 | 2 | cinemagraph | **20.80 / 26.48** | ✗ | ✗ | ✗ | family source (idle-b) |
| 3 | gen1 | 2 | identity-lock maximal | **21.75 / 32.66** | ✗ | ✓ | ✗ | family source (idle-c) |
| 4 | anim1 | 1 | statue | 22.93 / 27.12 | ✓ | ✓ | ✗ | — |
| 5 | anim4 | 1 | calm | 24.04 / 29.66 | ✓ | ✗ | ✗ | — |
| 6 | anim3 | 1 | conscious | 26.28 / 29.08 | ✗ | ✓ | ✗ | — |
| 7 | regen1 | pre-1 | pinned stillness | 26.79 / 31.60 | ✓ | ✗ | ✗ | — |
| 8 | gen4 | 2 | environment-led | 40.53 / 54.29 | ✗ | ✗ | ✗ | worst of either round |

Refused by the generation tool (no grade exists): anim2
(round 1), gen3 / gen5 / gen6 / gen7 (round 2) — and this lane's
look-up attempt (§3). Eight completed generations across both
rounds, zero passes of the old bar, best mean 15.33 against a bar
of 10 — the round-1/round-2 diagnosis stands on the record; the
family below is built from the top of this table because Darek
ordered exactly that.

Already-shipped look clips, graded at their boundaries (a look
clip's mid-gesture frames measure the gesture, not drift — the
decision numbers are the head/tail frames that meet the poster):

| clip | base | f0 face MAD / full MAD | last-frame face MAD | note |
|---|---|---|---|---|
| look-left-pp | real photo | 4.62 / 3.52 | 5.24 | cleanest boundaries in the set |
| look-right-pp | real photo | 8.94 / 3.22 | 8.90 | good |
| look-down | real photo | 11.90 / 3.53 | 11.93 | full-frame boundary in the spoke class (3.5); face box reads higher on framing |
| look-up | **wide2 (drifted)** | 46.76 / 31.88 | 46.42 | measured against the real-photo poster; it bridges through the per-base still system (its own base still), see §3 |

## 2. The family as shipped

All three are ping-pong builds (both loop joins frame-identical),
slowed to 0.85×, 5.58s each, encoded like the shipped idle
(crf 20). Construction: `clipv3/build_family.py`; the existing
idle.mp4 (build_calm.py) is untouched.

| slot | source | span | construction | built grade (face MAD mean / max) | gates |
|---|---|---|---|---|---|
| idle | real2 raw | f140–196 | existing build (hero-calm) | 15.59 / 22.10 | G3 ✓ G4 ✓ |
| idle-b | gen2 (cinemagraph) | f128–184 | + alignment K=0.98, OX=8, OY=0 | 17.28 / 25.65 | G3 ✓ (G4 ✗: gen2's known hair cooling; 1 genuine blink frame in span, blink_ok) |
| idle-c | gen1 (identity-lock) | f168–224 | unaligned | 16.87 / 17.59 | **G3 ✓ G4 ✓ G5 ✓** — the only family build whose lid series is flat |

Span selection (`clipfamily-audit/span_pick.py`): idle-b's span
is the ONLY fully eyes-open 57-frame window in gen2 (its
sustained closure sits at f36–f53), full-frame drift 0.51.
idle-c's span has zero blink-flagged frames and drift 0.10; its
lid tops at 1.23× median (mildly wide — the reason its raw G5
failed; the built ping-pong grades G5-clean at [0.84, 1.02]).

Alignment was A/B-graded per clip, not applied by habit: the
fitted composite improved idle-b (19.24 → 17.28 mean) and
degraded idle-c's face box (16.87 → 22.44), so idle-b ships
aligned and idle-c ships unaligned. Evidence in the grade logs.

## 3. Generation this lane — one attempt, refused; the look-up slot flagged

Budget was 6 successful generations. **One attempt was made: a
real-base look-up** (identity-lock register — the register that
completed in round 2 — with the brief's motion spec: from rest,
eyes+head tilt smoothly up, brief hold, smooth return to centre,
locked camera). **The generation tool refused it on its
integrity check.** Per the standing practice from both prior
rounds (refusals are not retried or reworded) and the refusal
protocol, no second attempt was made; the remaining budget
closes unspent. A reworded retry is a new decision, not this
lane's call.

The other three looks needed no generation: look-down was
regenerated from the real-photo base in hero-regen, and
look-left-pp / look-right-pp were re-anchored to the real-photo
base in hero-cuts. Their boundary grades are in §1.

**Consequence, flagged plainly: the look-up slot ships with the
best existing attempt — the wide2-base look-up.mp4.** It plays
through the per-base bridge (the still swaps to the wide2 base
under the 900ms cross-base dip), so it is mechanically smooth,
but it is the family's weakest slot: a different, drifted
rendering of him for ~3s in the middle of a family built from
the real photograph. If a future session re-asks the tool for a
real-base look-up and it completes, swapping the file (and
adding "look-up.mp4" to NEW_FILES) is a two-line change.

## 4. Player integration (`assets/android-hero.js`)

- **Family rest.** `REST_SEQ = ["idle","idle-b","idle-c"]`.
  `bridgeTo("idle")` now plays the current segment when the
  family is enabled: the segment loops natively (ping-pong joins
  are frame-identical, so the loop point is invisible) and a
  rotation timer (30–50s, randomised) advances `restIdx` to a
  different variant — never the same twice in a row — through
  the existing poster bridge. No "ended" handler and no stall
  watchdog on hub segments (a loop cannot stall; the timer is
  the advancer). Leaving the hub for any spoke clears the
  rotation; a segment start re-arms it.
- **Fallback.** If a family clip errors (checked at segment
  start and via an error listener on the playing element),
  `hubClipFailed()` parks both videos, restores the photograph
  + still-life stack, and disables the family for the session —
  the idle-likeness rest, intact. Reduced-motion / data-saver
  never enable the family (the tap-poke branch is unchanged).
- **One structural move:** the bridge state vars (`bridging`,
  `bridgeNext`, `bridgeGen`, `watchdogTimer`) are declared above
  the init branch now — the init branch calls `bridgeTo("idle")`
  to start the family, and a later `var` assignment would have
  reset the bridge mid-flight (the same trap the file already
  documents at AMBIENT_MIN_MS).
- **Looks as ambient life.** `AMBIENT` gains look-left and
  look-right at weight 3 (everyday class, same as up/down);
  `LOOK_CLASS` is all four looks, and the once-per-window rule
  is unchanged: after any look, the next pick excludes the whole
  class. Schedule unchanged (75–150s, post-poke disarm, 5s
  post-spoke cooldown). Looks never fire during a poke or reach
  (the state-machine gate is untouched) and never back-to-back
  (last-pick exclusion is untouched). The test surface's
  `look()` now also maps "up"/"down" (it was left/right only).
- **Still-life.** Unchanged mechanism; its role is the brief's:
  poster, reduced-motion rest, fallback. While a family clip
  plays the stack is down and its amplitude freezes out
  (bridges still call setLife(false) first).

## 5. Harness re-contracts (enumerated; nothing weakened silently)

Baseline on the pristine tree this lane: harness2 **235/0**,
harness3 **39/0**.

**harness2 → 242/0** (12 consecutive clean runs after the drain
hardening below). Replaced, one-for-one in intent:
- calm seq: single segment → the three family segments (names
  asserted exactly).
- Rest-after-preload block: photograph-up / nothing-playing /
  both-dark → still bridged out / a family clip playing /
  exactly one video on / the playing file is a family file.
- Life block: stack-on-at-rest → stack down + amplitude frozen
  while the family plays (its at-rest behaviour moved to
  life-smoke's fallback phase, §below); breath-range and
  zero-parallax assertions unchanged.
- Hover block: stack-undisturbed (on) → stack stays down.
- Spoke-exit block: "stack returns with the photograph" →
  "stack stays down; a family clip is playing again".
- Post-ambient rest block + world-4 replay block: hub segment /
  index / still assertions → family membership, valid rotation
  index, and before/after equality for the stray-"ended" checks
  (a stray ended must not move the family — stronger than the
  old pinned-at-0 form, since the index is now allowed to move
  by rotation).
- Ambient pick pool: + look-left / look-right.
- Statics: REST_SEQ literal; clip file list + idle-b/idle-c;
  family files exempted from the 3.55s spoke cap and given a
  sane-duration check (3–6.5s) of their own.
- **Drain hardening (a real flake, caught in this lane):** the
  ambient blocks could race a timer-fired ambient whose bridge
  was still in flight at the drain check (the rotation adds
  in-flight bridges at rest). Both blocks now settle any
  in-flight bridge before and after draining. Before the fix:
  1 failure in ~4 runs (ambient pick null). After: 12/12 clean.

**harness3 → 41/0** (5 consecutive clean runs): the look-class
list in the weights section is all four looks; look-left /
look-right join the "commoner than laugh" set (weight 3 vs 1 —
verified over 4000 picks); the world-2 ambient block gets the
same bridge-settle loop. Stress, hover-inert, click-only, and
glitch sections are untouched and pass as before.

**life-smoke → re-contracted, 13/13 pass.** The smoke now runs
two phases in a real browser: **Phase A** asserts the family
rest (a family file playing, stack down, no page errors);
**Phase B** aborts the three family clips at the network layer
and runs the ORIGINAL still-life checks unchanged in the
fallback world (stack up, amp ~1, breath moves, trough
composite MAD 0.352 < 0.6, poke drops/restores the stack, no
page errors). Phase B also proves the fallback itself engages.

## 6. Clicks — the explicit no-change verdict

Pokes were not touched: no clip rebuilt, nothing re-timed, no
aim/contact change. The poke, buffer (queue depth 1), reach,
and ghost contracts in harness2/harness3 pass byte-identical,
and the browser sampling (§7) re-proved the one behaviour
worth watching — a poke fired mid-look buffers and plays the
moment the look ends, interrupting nothing. Darek's "pretty
good as is" stands as the shipped state; there was no clear
win on the table that justified risking it.

## 7. Frame sampling (real browser, `clipfamily-audit/family-sample.js`) — 8/8

- Rest: family playing (idle.mp4) — `sample-rest-1.png`.
- look-up plays through the bridge (mid-gesture frame:
  `sample-look-up.png` — head tilted up, gesture clean) and
  returns to the family.
- Poke fired during look-left: buffers (`queued: poke-nose`,
  look uninterrupted), plays when the look ends, family resumes.
- Rotation advanced on its own dwell with no input:
  idle → idle-c — `sample-rest-2.png`.
- No page errors anywhere.

## 8. Ship record

- Lane commits: `bc180db` (family build + player + harnesses +
  audit), merge `62130ef` (origin/main merged forward —
  the arcade bubble-removal lane landed during this lane).
  Authored as darek225. Suites re-run green on the merged tree
  before the push (harness2 242/0, harness3 41/0).
- Push: `git push origin HEAD:main` — `03a9919..62130ef`;
  `git ls-remote` confirms main at `62130ef`.
- **Live verification (Python requests, first poll after the
  push): production serves byte-identical files** —
  `assets/android-hero.js` sha256 `6bc1f442…`,
  `assets/video/hero-clips/idle-b.mp4` sha256 `5700c46e…`,
  `assets/video/hero-clips/idle-c.mp4` sha256 `13377993…`.
- Evidence on disk in this worktree: `clipfamily-audit/`
  (grader + span tools, all 8 raws in `gens/`, per-clip grade
  logs, family-sample.js + its screenshots), plus
  `clipv3/build_family.py`.

## 9. What the visitor gets

He sits at rest actually moving now: three near-neutral idle
clips of the best material the generator ever produced from his
photograph, rotating quietly every half-minute or so. Every
75–150s he may glance up, down, left, or right and settle back —
all four directions, built in, at most one look per window.
Clicks poke exactly as before. If a clip ever fails to load, he
doesn't break — the photograph and its breathing take over for
the session, as they did before this lane. The one honest
blemish is look-up: still the old wide2 rendering behind its
per-base bridge, because the tool refused to generate a
real-base replacement and refusals aren't routed around.
