# HERO CALM REPORT — the resting state is a person, not a playlist

Branch `hero-calm` → main. Direction: Darek, Dec 2 15:14 ET — "my guy
still is really glitched, too animated, always moving around like
crazy — not calm like Detroit: Become Human"; reinforced 15:17 ET:
"It shouldn't read like a video loop of me that keeps changing, it
should just be like me chilling for the most part." Acceptance test,
in his terms: a visitor watching for 30 seconds should think "he's
just sitting there, alive."

No new video generations (budget 0). Everything below is player
behavior + one clip rebuilt from the existing real-base idle raw
(`assets/video/clips-real/media-generation-idle-real2-*.mp4`,
1248×704, 24fps, 240 frames). Build script: `clipv3/build_calm.py`.

## 1. The resting state — what the raw actually contains

Frame-by-frame MAD analysis (156×88 gray; full-frame and face-region)
plus stills eyeballed at 20+ frame points. The idle raw is NOT one
calm take; it is three acts:

| Frames | Content | Verdict |
|---|---|---|
| f0–f23 | gentle sway out and back, eyes open | clean, but 1s |
| f24–f100 | eyes close, chin dips (face MAD vs f0 peaks 15.3), slow recovery | the drowsy failure — unusable |
| f100–f116 | near-neutral plateau, eyes open | clean, 0.7s |
| f117–f136 | a ~0.8s SLOW BLINK, eyes fully closed (stills f124/f130/f136) | drowsy read — unusable |
| f137–f196 | eyes open, head level, gentle settle; pose distance f140↔f196 = 2.60 MAD, frame steps ≤ 0.37 | **the span** |
| f197–f239 | gaze drifts off-neutral and settles there (face MAD ~10.7) | a held look, not rest — unusable |

Stated plainly, because it corrects the record: the hero-cuts idle
splice (f0–f18 + f100–f239) contains both the slow blink and the
gaze drift — its "eyes open throughout" judging was wrong at f124–
f136. The chain hid it by cutting away every ~5s; a true rest state
cannot.

**Construction:** span f140–f196 (57 frames, the longest span that
is eyes-open, head-level and near-neutral throughout), ping-ponged
(forward + full reverse, the house construction), slowed to 0.85×.
Loop = **5.58s** (134 frames). Measured on the shipped file:

- head vs poster: 3.40 MAD (the site's normal bridge class, 2.9–4.7)
- loop wrap seam (last frame vs first): **0.308** — one frame-step;
  the joins are frame-matched by construction
- turn region frame steps: 0.01–0.16 — the reversal sits at f196,
  in the raw's stillest stretch, where velocity is ~zero, so the
  ping-pong turn has nothing to reverse visibly
- max frame step anywhere in the file: 0.346; max pose distance
  from frame 0 anywhere in the file: **2.73 MAD**

**How it reads over 30s, plainly:** ~5.4 loops of a ≤2.7-MAD drift —
he settles almost imperceptibly toward a faint near-smile and back
to neutral, at 0.85× speed. There are no cuts, no bridges, no pose
changes, no events: the hub element loops the file natively and at
rest the player does literally nothing. The seam does not read,
because there is no frame jump at either join and the turn happens
where the head is already stillest. What motion exists is one slow
breath-class sway; the periodicity is below the amplitude at which
periodicity reads as "loop."

**Honest limit:** the loop is 5.6s, not the 8s target. The
generation only holds ~2.4s of true eyes-open stillness; reaching
8s would have meant a ~0.6× playback rate (crawling, dup-frame
heavy) or splicing a second span in (a cut inside the loop — the
exact failure this pass exists to kill). I took the brief's stated
preference order: longest span + slowest sanctioned rate (0.85×,
inside the 0.85–0.9 band) + seam at the stillest moment.

## 2. The chain is dead (player)

`REST_SEQ` is now `["idle"]`. The hub segment never changes,
`restIdx` is pinned at 0, `bridgeTo("idle")` sets `loop=true` on the
hub element, and the hub carries no "ended" handler and no stall
watchdog (a loop has no end to lose; spokes keep both). The initial
markup element loops natively from page load. A spoke interrupts
and returns exactly as before (hero-regen contracts intact), but
between interactions the picture is one file looping, not a
schedule.

## 3. Ambient — from variety show to rare event

| | Before | After |
|---|---|---|
| spacing | random 20–40s | random **75–150s** |
| back-to-back | same clip excluded | same clip excluded, **and** if the last event was look-class (look-down/look-up), the next pick excludes the whole look class — max one look per window |
| after a poke | 10s quiet window | ambient disarmed for the **full 75s** minimum window; finishSpoke's re-arm starts a fresh 75–150s window |
| laugh | weight 1 (~6%) | unchanged, still rarest |

Between events: pure idle. A glance now happens at the Detroit
cadence — a minute or more of stillness, one small move, stillness.

## 4. Gaze layer — cut to a whisper

| | Before | After |
|---|---|---|
| rotation | ≤ 2.5° | ≤ **0.8°** |
| translate | ≤ 6px | ≤ **2px** |
| lerp | 0.08/frame | **0.04**/frame |
| dead zone | none | \|t\| < 0.15 reads as zero |
| stillness | target held forever | pointer still > **300ms** → target decays to zero |
| touch | gaze active | **no gaze layer** (coarse pointer or any touch pointermove is ignored) |
| screen follow | 10px / 7px / 0.7° | 3px / 2px / 0.2° (same pass, same reason) |

## 5. Glitches — off, entirely

The randomized plate slice-jitter (one window glitching every
9–20s) and the glitch that rode ~30% of bridge transitions are both
deleted — scheduler, timer and ride. `glitchOnce()` survives only
as the `__androidTest.glitch` test hook with its reach suppression;
nothing in the live player calls it. The bridge dip (a fade) stays.

## 6. Two latent defects found and fixed en route

1. **Orphaned ambient timer (pre-existing).** `fireAmbient()`
   nulled `ambientTimer` on entry without clearing it. A manual or
   gate-blocked call therefore orphaned the pending timer, and the
   re-arm added a second one — two live timers, and an ambient
   could fire off-schedule. Benign at 20–40s spacing (the old
   harness drains absorbed it); at 75–150s it broke determinism.
   Fix: the timer callback nulls its own handle when it genuinely
   fires; `fireAmbient` never touches the handle.
2. **Init arm delay was NaN (pre-existing).** `armAmbient()` runs
   during initial execution, but `AMBIENT_MIN_MS` was declared
   further down the file — `var` assignment not yet executed — so
   the first delay computed as NaN (a 0ms timer in browser terms;
   the first blocked fire re-armed correctly, so it self-healed).
   Fix: the constants are declared above the init branch.

## 7. Kept from hero-regen (verified still green in harness)

Binary video visibility (no video→video crossfade), outgoing clip
frozen at bridge start, per-base bridge stills, queue depth 1,
reach bridge-cancellation + contact-timestamp gating, spoke stall
watchdog, post-poke return to the plain idle segment.

## 8. Harness evidence

- `clipv3/harness2.js`: **PASS 204 FAIL 0** (×3). New world-4 calm
  contracts: REST_SEQ is exactly `["idle"]` (asserted via the test
  surface and statically in source), spacing constants 75000/
  150000 asserted from `T.calm()` and from the arm expression, hub
  `loop=true` from init and on the active element at rest, a hub
  "ended" is a no-op (segment, file and index unchanged), ambient
  is null inside the post-poke window and fires after it, the
  randomized glitch scheduler and the transition ride are absent
  from the source. The rest-cycle section and its ≥15s cycle
  assertion were replaced — there is no cycle any more.
- `clipv3/harness3.js`: **PASS 44–45 FAIL 0** (×11; count varies
  with which look-class assertions a run's random last-pick
  activates). Gaze section re-contracted to the calm gains: 0.04
  lerp bound, −0.8° rotate cap, −2px translate cap, dead-zone hold,
  300ms stillness decay. World-2 ambient rewritten for the spacing
  epoch (disarm asserted from t=0) and the look-class exclusion
  (after a look, both looks pick at 0/4000).
- `visual-fix-harness.js`: 27 pass / 1 fail — the failure is the
  pre-existing D5 tank sec-note item from the tank-v3 lane,
  unchanged by this pass (documented in HERO_REGEN_REPORT.md too).

## 9. Live verification

Merged to main as `8307513` (hero-calm contained origin/main
`fed67a7`; pushed via refspec because `main` is checked out in the
defectfix worktree). Production verified **2026-12-02 20:39 UTC
(15:39 ET)**: `https://www.darekanderson.me/assets/android-hero.js`
sha256 prefix `d37f3cc900f08e8a` and
`https://www.darekanderson.me/assets/video/hero-clips/idle.mp4`
sha256 prefix `4dff689a1e006a94` — both byte-identical (`cmp`) to
the shipped files on the first fetch after the push.

Not verified here: the lived feel in a real browser (no browser in
this lane) — the 30s rest read is measured (frame steps, pose
distances, seam MADs) and harness-proven, and wants Darek's eyes,
same standing caveat as prior passes.
