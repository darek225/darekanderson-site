# HERO ANIMATED REPORT — hover reactions removed and shipped; the animated idle missed the bar in every generation, so the rest stays the photograph

Branch `hero-animated` (worktree `heroanim`). Direction: Darek,
Dec 2 18:43 ET — "just make me animated like the detroit become
human thing but remember the issues we had before and try to make
them as seamless as possible"; amended 18:58 ET (no hover
reactions, conscious idle, ambient family stays, pokes untouched,
reconcile the still-life layer); amended again 19:01 ET (an idle
FAMILY, not one loop — at least 3 variants, shuffled, seamless
idle-to-idle joins, variety from construction allowed).

**Outcome, plainly, in two halves:**

1. **The hover removal SHIPPED.** Every cursor-driven reaction is
   out of the player: the gaze-follow transform, the zone-entry
   look clips, the cursor screen-drift. Clicks and taps are the
   only pointer input that makes him react. The ambient family,
   the poke set, the reach flow, the glass sheen and the ambient
   light sampler are untouched in behaviour.
2. **The animated idle did NOT ship — no generation cleared the
   likeness bar, so the idle family has zero variants.** Four
   generations from the real-photo base have now been completed
   and graded across this lane and its predecessor (anim1, anim3,
   anim4 here; regen1 before), plus the shipped idle's own raw
   before them. Every one redraws his face at 2–3× the bar's
   ceiling. Construction cannot rescue them (sub-spans inherit
   the redraw — §5). The rest state remains the photograph +
   still-life layer, with the life layer reconciled to the gaze's
   retirement (its parallax is retired; its breathing stays).

## 1. The grader (unchanged from round 1)

The idle-likeness lane's exact face-MAD script was never
committed and its numbers do not reproduce under any variant
tried (sweeps in `heroanim-audit/sweep*.py`). This lane grades
with its own fixed metric (`heroanim-audit/grade.py`), calibrated
so both known failures fail and the re-encode control passes:
**G2** interior-face MAD (native res, no shift, every 10 frames;
bar mean ≤ 10, max ≤ 13; control 3.85, shipped-idle failure
15.52/22.04, regen1 failure 26.54/30.12) · **G3** eyes dark brown,
a visual gate (eye strips read against the photo's; numeric iris
samplers provably cannot separate iris colour at this
resolution) · **G4** hair patch warm (photo R−B = +33; bar ≥ 18)
· **G5** lid aperture flat except genuine blinks (non-blink
frames within [0.82, 1.18] × median; blink runs ≤ 8 frames) ·
**G1** built-head full-frame MAD ≤ 3.3 (advisory on raws).

## 2. Round 1 generations (reported at the time, still true)

- **anim1** (statue-still prompt): face MAD mean 22.88 / max
  26.81 — FAIL G2; lid range [0.78, 1.12] — FAIL G5; frames show
  the standard redraw (airbrushed skin, tighter curls, narrower
  face). Rejected.
- **anim2** (stricter prompt): refused by the generation tool's
  integrity check. Not retried, not reworded, not routed around.

## 3. Amendment 1 — the hover removal (shipped)

Darek: "hovering my mouse around shouldnt make me react only
clicks." Deleted from `assets/android-hero.js`:

- The **zone-entry look triggers**: the `#ah-window` pointermove
  listener that computed the hover zone, `evalZone()`, and the
  zone/cooldown state. Look clips (look-left/right) now play only
  when the ambient scheduler or the test surface asks.
- The **gaze-follow transform**: the `GAZE_*` constants, the
  lerped `gz` state, the stillness decay and dead zone, and the
  per-frame transform write on `#ah-gaze`. The wrapper is never
  transformed again; `__androidTest.gaze()` and the gaze fields
  on `__androidTest.calm()` are removed from the test surface.
- The **cursor screen-drift**: `#ah-screen`'s non-aim transform
  is now the static framing `scale(1.05)` only. The click-driven
  aim tween (reach-poke geometry) is untouched.

Untouched, as ordered: pointerdown pokes via `zoneOf` (the poke
set was "good as-is" — no clip rebuilt, nothing re-timed), menu
reach-poke, the ambient family on the calm schedule (75–150s,
never back-to-back, post-poke disarm, laugh rarest — the weights
table is byte-identical), the glass sheen (the smoothed cursor
state now feeds ONLY `--sheen-x/--sheen-y` — chrome, not him),
and the ambient light sampler (reads the scene, not the cursor).

**Still-life reconciliation (item 5):** the life stack's parallax
was driven by the same gaze state, so the parallax is retired
with it — `lifePar` stays {0,0}, the subject/backdrop transform
writes are gone, and the layers sit at zero offset, where the
composite IS the photograph. The stack's time-driven parts
(breathing 1.000→1.008 on 8s, the light drift) remain its rest
life while the photograph is the rest state, and its bridge
discipline is unchanged (every bridge still calls setLife(false)
first; harness2 still asserts amplitude < 0.1 while a spoke
plays). Had a video idle passed, the stack's rest role would
have ended entirely; in the photo-rest world that actually
shipped, breathing-only is the honest remainder. life-smoke's
assertions (breath transform moves; composite MAD < 0.6) are
unaffected — zero offset is its best case.

**Harness re-contract (enumerated, nothing weakened silently):**
- harness2: the three calm gaze-cap assertions → assertions that
  the gaze fields are retired from the calm surface; the life
  parallax bound (≤3px/2px) → parX/parY exactly 0 (retired); a
  new hover-inert block (pointer sweeps across every former zone
  start no spoke, rest undisturbed); the world-4 cheek scenario
  now stages its look via the test surface instead of hover (the
  buffer mechanism it proves is unchanged; labels updated); the
  life statics now assert the gaze machinery's absence from the
  source (`gz.`, `function evalZone`, `GAZE_ROT`, `zoneCand` all
  absent) and the retirement note's presence.
- harness3: the GAZE section (11 assertions: lerp bounds, caps,
  dead zone, stillness decay) and the ZONE ENTRY section (6
  assertions: entry fire, cooldown, re-entry) are replaced by a
  HOVER-INERT section (gaze hook retired; 40-point sweeps on both
  listener surfaces start nothing, transform nothing, error
  nothing; the sheen vars DO track — chrome) and a CLICK-ONLY
  section (entering the far-left zone fires nothing; the click
  at the same coords pokes). Net count 44 → 39: the delta is the
  retired sections' assertions, replaced one-for-one in intent
  (the old sections proved the gaze followed well; the new ones
  prove it cannot follow at all).

## 4. Amendment-round generations — conscious, then calm

- **anim3** (conscious prompt: breathing, blinks, small gaze
  shifts): the model performed. Face MAD mean 26.05 / max 29.08 —
  FAIL G2; full-frame MAD climbs 5.01 → 23.13 across the clip
  (the framing itself drifts away from the photo); lid series
  chaotic ([0.60, 1.57] × median, 47 sub-threshold frames with no
  clean blink runs) — FAIL G5. Frames (`anim3-face-f180.png`):
  a younger-looking redraw, freckle field multiplied, hard fade,
  mouth parted. Rejected.
- **anim4** (calm prompt: breathing, one blink, micro-drift
  only): face MAD mean 24.30 / max 29.66 — FAIL G2; hair greys
  at f80/f180 (R−B +16 < 18) — FAIL G4; lid range [0.75, 1.15],
  no blink at all — FAIL G5. Rejected.

**Every completed generation from the real-photo base, face MAD
mean under this lane's grader (bar ≤ 10):**

| generation | prompt register | face MAD mean | verdict |
|---|---|---|---|
| idle-real2 (shipped idle's raw, best span) | — | 15.52 | fail (its lane) |
| regen1 | pinned stillness | 26.54 | fail |
| anim1 | statue | 22.88 | fail |
| anim3 | conscious | 26.05 | fail |
| anim4 | calm | 24.30 | fail |

Prompt register moves the score by ±20%. The gap to the bar is
130%+. That is a structural property of the generator — it
re-renders the face from its own prior on every attempt — not a
wording problem, and per the standing failure-diagnosis rule
generation stopped there: **3 generations completed this lane,
1 refused, 2 of the budget unspent and closed.**

## 5. Amendment 2 — the idle family: zero variants, honestly

The family target (≥3 variants, shuffled, seamless joins) was
never reachable, because a variant is a trim of a PASSING raw
and no raw passes. Construction multiplies variety, not
likeness: every sub-span of every candidate inherits its raw's
redraw (anim1's best sampled frame is 18.89; anim4's is 18.60;
the bar is a span MEAN ≤ 10 with max ≤ 13). The least-bad
material in existence, the shipped idle's f140–f196 span,
measures 15.52 mean in this grader — it already failed its own
lane's bar and was retired for exactly that. Padding the family
with any of this would ship faces Darek has already rejected.
**Variants shipped: 0 of 3.** If a future generator holds a real
face under the bar, the family construction is ready to build:
distinct blink/gaze sub-spans, ping-pong + forward builds,
min-diff matched joins, shuffled chaining in the bridge
machinery — all of it downstream of one passing raw.

## 6. Verification (merged tree)

- `clipv3/harness3.js` **39 / 0** — fully green, including the
  new hover-inert and click-only contracts and the unchanged
  ambient weights/look-class/cooldown world.
- `clipv3/harness2.js` **230 PASS / 8 FAIL** — the 8 failures
  are the pre-existing stale tagline assertions, A/B-proven
  identical on a pristine origin/main worktree (225/8 there;
  the +5 delta here is this lane's net-new assertions, all
  passing). They belong to the tagline-removal lane's leftover
  contract (TAGLINE_LINES is empty at Darek's order; harness2
  still expects the removed seeded line) and are flagged for a
  follow-up, not absorbed here.
- `polish-loop-harness.js` **556 / 0** · `bg-harness.js`
  **61 / 0** · `tank-harness.js` **11 / 11**.
- The poke/ambient/reach behaviour contracts all pass unchanged
  (harness2 worlds 1–4: bridges, queue depth 1, buffered cheek
  click, reach preemption + contact gating, ghost rules).

## 7. What the visitor gets

A hero who ignores the mouse completely until it clicks: no
gaze tracking, no look on hover, no drift — the photograph,
breathing almost imperceptibly, under glass that still rakes
light with the cursor. Clicks poke where clicked; the menu
reach still lands the fingertip on the item; every 75–150s an
ambient move from the existing family plays and settles back.
The animated Detroit idle remains unshipped for the reason it
has failed four times: the generator will not hold his face,
and the bar — his bar — does not move.

## 8. Ship record

Lane commits `a4748d2` (round 1) and `0acd3ec` (amendment round),
authored as darek225, merged forward over the advancing
origin/main (XMB UI lane) and pushed to main as `4b47f94`
(round 1) and `fac6072` (amendment round). **Live verification,
Dec 2 2026, ~19:2x ET:** production `assets/android-hero.js`
sha256 `c02a3e4adc34cb9d…` is byte-identical to the shipped
merged tree — the gaze/zone/drift machinery is gone from the
served player (the served file contains no `function evalZone`,
no `GAZE_ROT`, and carries the `lifePar stays {0,0}` retirement
note) — and this report serves from production in its amended
form. One deploy note: the `fac6072` push produced no Vercel
build (the newest deployment stayed the pre-push one for ~15
minutes; files unique to the push 404'd); an empty darek225
commit (`0d948e7`) re-triggered the integration and the
deployment went Ready and live on the next check. Harness
numbers in §6 were re-run on the merged tree before the push
(harness2 230/8, harness3 39/0).
