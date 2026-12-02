# HERO REGEN REPORT — full clip rebuild from the real-photo base + player fixes

Branch `hero-regen` → main. Direction: Darek, Dec 2 13:30 ET — "create a
list of all the clips we need and regenerate them from the base photo."
Plus five symptoms from a live watch in his Chrome (13:30–13:37 ET,
~25 stills), treated as ground truth. All six priority clips were
regenerated from `assets/photos/android-base-real.webp`; all five
player symptoms were fixed at the mechanism in
`assets/android-hero.js` (+ one CSS rule in `assets/pass3.css`).

Method note: boundary numbers are mean-absolute-difference at 156×88
gray against the clip's own base poster (the HERO_FEEL / HERO_CUTS
method, re-validated: shipped clips reproduce the HERO_CUTS table to
±0.04). Tools: `clipv3/madseq.py` (per-frame), `clipv3/build_all.py`
(constructions).

## 1. Clip inventory (every clip the system uses)

| Clip | Role | Base before | Status after this lane |
|---|---|---|---|
| idle | rest-cycle hub segment (×2 per cycle) | real (hero-cuts) | kept |
| look-left-pp | hover-look L + rest segment | real (hero-cuts) | kept |
| look-right-pp | hover-look R + rest segment | wide2 (drift #2) | **regenerated** — ping-pong f0–f20 |
| poke-left | click zone: screen-left cheek | wide2 | **regenerated** — splice f0–f12 + f18–f28, ping-pong |
| poke-right | click zone: screen-right cheek | wide2 (drift #1) | **regenerated** — splice f0–f3 + f11–f28, ping-pong |
| poke-nose | click zone: nose box | wide2 | **regenerated** — ping-pong f0–f20 |
| poke-top | click zone: forehead | wide2 | **regenerated** — ping-pong f0–f36 |
| look-down | rest segment + ambient | wide2 | **regenerated** — ping-pong f0–f36 |
| look-up | rest segment + ambient | wide2 | batch 2 (not regenerated) |
| smirk | ambient | wide2 | batch 2 |
| laugh | ambient (rarest) | wide2 | batch 2 |
| stare | ambient | wide2 | batch 2 |
| cock | ambient | wide2 | batch 2 |
| nod | ambient | wide2 | batch 2 |
| reach-poke | menu reach (aim-calibrated) | wide2 | batch 2 — a regen must re-derive the fingertip calibration before it can ship |
| look-left.mp4 / look-right.mp4 | — | wide2 raws on disk | unused by the player (SRC references the -pp files); left untouched |

Real-base share of the system: 8 of 15 clips, including the entire
rest cycle except look-up and every click reaction. Rest cycle is now
2×6.21 + 3.08 (look-down) + 3.00 (look-up) + 1.83 + 1.75 = **22.08s**
before anything repeats (harness-asserted ≥15s).

## 2. The five symptoms — mechanism and fix

**1. GHOST FRAME (translucent second head over the face).**
Mechanism: `.ah-vid` carried `transition: opacity .45s`, and the
bridge swap removed `ah-on` from the outgoing video while adding it
to the incoming one — a literal video→video crossfade — while the
poster still was *also* fading out: three layers at partial opacity.
Worse, the outgoing clip kept PLAYING during the still's 450ms
fade-in, so any mid-pose interruption (a poke landing during the
look-down rest segment) dissolved a moving bowed head into the
neutral still.
Fix: video visibility is now binary (the `.ah-vid` opacity
transition is deleted in pass3.css; the still's fade is the only
crossfade in the player, over pose-matched neutral frames), and
`bridgeTo` freezes the outgoing clip the moment a bridge starts.
Harness (world 4): at bridge start the still is up, the outgoing
video is paused, and at no sampled instant are both videos `ah-on`;
after the swap exactly one video is on and the outgoing stays
paused. Static check: `.ah-vid` rule contains no `transition`;
`#ah-still` keeps `opacity .45s`.

**2. REPLAY FEEL (identical look-up after right-cheek, nose and
forehead clicks; 22–55s reaction sequences; eyes-closed holds).**
Mechanism: `finishSpoke` returned to the hub via `bridgeTo("idle")`,
which plays `REST_SEQ[restIdx]` — whatever segment the cycle was
parked on. restIdx does not advance when a segment is interrupted,
so with the cycle parked at look-up, EVERY poke was followed by the
same look-up segment, then the cycle kept chaining (idle 6.2s →
look-down → idle → …), reading as one endless reaction. A lost
"ended" event could also freeze a pose indefinitely (the long
holds).
Fix: a post-poke quiet window (`POST_POKE_QUIET_MS = 10000`). When a
poke ends, `lastPokeEnd` is stamped; `hubSegName()` serves ONLY the
plain idle segment inside the window, `advanceRest()` does not
advance the cycle inside it, and `fireAmbient()` re-arms instead of
firing inside it. A poke is now exactly: bridge in (~0.9s) + clip
(≤2.0s; poke-top class ≤3.1s) + bridge back to the idle segment —
≤ ~4s poke-to-idle, inside the ~6s target. A stall watchdog
(clip duration + 6s) force-advances any segment or spoke whose
"ended" never arrives, so no pose can hold frozen. Eyes-closed /
drowsy material is excluded from every reaction path by the
frame-judging in §3 (the poke peaks are brief winces that the
ping-pong immediately unwinds; no closed-eye holds anywhere).
Harness (world 4): with the hub parked on a look segment, a poke
returns to the idle segment (not the look), the cycle does not
advance inside the window, and resumes advancing after it.

**3. LEFT CHEEK DEAD (click produced no visible reaction).**
Audit: the zone map itself is symmetric and correct (harness2's
zone assertions pass for all four zones from idle; the visual-fix
lane already made every overlay pointer-events:none, and the click
handler lives on #ah-window). The deadness is the drop-all state
machine: reaching the left cheek, the cursor crosses the fx<.30
hover zone, which fires look-left; the click then lands during that
spoke and is dropped by design — no reaction to the click itself.
On the left this is near-guaranteed (the approach path always
crosses the look zone); on the right it was timing luck.
Fix: queue depth 1 (symptom 4) — the click buffers and plays the
moment the look ends. Harness (world 4) reproduces the exact watch
scenario: look-left playing + pointerdown at left-cheek coords
(563,400) → `queued === "poke-left"` → poke-left plays on look end.

**4. SPAM (8 fast clicks produced less than 1 click of response).**
Fix: queue depth 1 in `requestSpoke` — during a spoke (or a hub
bridge), one poke buffers (`queued`) and fires from `finishSpoke` /
the bridge-clear path; anything past the one buffer still drops and
counts. Looks never buffer; reach never buffers and still preempts.
Harness3 stress re-contracted: 30 rapid clicks → exactly 2 spokes
(1 played + 1 buffered), 28 dropped, buffer drains, back to idle.

**5. MENU REACH-POKE INVISIBLE (no hand ~1s after click; navigation
~5–7s later).**
Mechanism, two stacked delays: (a) `forceSpoke` called `bridgeTo`
while a rest-cycle bridge was in flight, so the reach queued behind
it via `bridgeNext` (up to ~+1.4s before the reach even started);
(b) the completion fallback (`onReachEnd`) was clocked from the
CLICK (CONTACT_MS+1800), not from clip start, so press/navigation
timing drifted with whatever the bridge had eaten.
Fix: bridges carry a generation counter; `forceSpoke` bumps it,
cancelling any in-flight bridge (its reveal/start become no-ops)
and takes the bridge over itself. Reach timing is anchored to clip
start: the start hook stamps `reachStartedAt` / `reachContactAt`
(= start + 1800ms), and the completion callback runs only when BOTH
the clip has ended (or the start-anchored fallback elapsed) AND the
contact timestamp has passed — the hand lands before navigation,
by construction. Harness (world 4): with a bridge deliberately in
flight at click time, the reach clip starts ≤1s after the click
(910ms in the stub: 460 bridge + 450 load fallback), contact is
exactly start+1800, no navigation before contact, none at contact
before clip end, navigation after both.

## 3. Regeneration — accounting and judging

Budget: **6 successful generations, all consumed, all kept** (as
constructions). Every output went straight to the durable worktree
dir `gen-raw/`; the raws are also preserved with the prior batch in
`~/workspace/darekanderson-site/assets/video/clips-real/`.

The generator's failure modes repeated across the batch and were
cut, not shipped: look-right rotated to a FULL profile in both
directions (invented tight-fade hair — the wide2 disease); both
cheek pokes drew a phantom hand (motion-blurred fingers in
poke-left f13–f17; a full contact hand in poke-right f4–f10, on the
screen-left side regardless of prompt) and then dissolved into a
multi-second crying grimace; poke-right's tail settled into an
eyes-closed drowsy hold; poke-nose became a sneeze (head thrown
back, then a deep bow) after its clean scrunch at f12–f20;
look-down's raw continued past neutral into a look-up. Every kept
clip is a frame-judged span (splices excise the hand frames), built
as a full ping-pong so head and tail are the same neutral frame.

**Framing alignment (new finding).** The batch rendered him ~4%
larger than the poster framing (frame-0 MAD vs the new poster
8.1–8.9, concentrated in the face region at 28.2 while the backdrop
sat at 1.6–8.4; mean RGB matched within ~2/255, and a per-channel
gain/offset fit made MAD slightly WORSE — the offset is geometric,
not tonal; the v3.1 lutrgb gain pass stays dead). A fitted
scale/offset (k=0.96, dx=+1, dy=0 at 156×88 for five clips;
k=0.95, dx=+2 for look-down — the batch is uniform to ±0.005)
applied over a blur-padded copy of the same frame brings every
head to 2.84–3.18 before construction.

**Boundary results** (candidate head/tail vs the NEW poster;
shipped head/tail vs the OLD poster — the still each actually
bridged through):

| Clip | Candidate | Shipped | Verdict |
|---|---|---|---|
| poke-right | **3.15 / 3.21** | 4.57 / 4.58 | beats on boundary + likeness |
| poke-top | **2.92 / 2.97** | 4.10 / 4.72 | beats on boundary + likeness |
| poke-left | 3.16 / 3.20 | 3.13 / 3.21 | boundary parity (±0.03), likeness win |
| look-right-pp | 3.06 / 3.16 | 2.83 / 2.86 | +0.23/+0.30 — kept: shipped was drift #2 (wrong haircut, fires on every right-zone entry); likeness is the point of the lane |
| poke-nose | 3.17 / 3.26 | 2.86 / 2.85 | +0.31/+0.41 — kept on likeness (shipped peak was a head-back near-profile) |
| look-down | 3.20 / 3.28 | 0.84 / 0.96 | +2.36/+2.32 — kept on likeness, stated plainly: the shipped figure is a same-generation ping-pong measured against its own family's poster, so its sub-1 numbers are a construction artifact; its bow is the wrong hair (dark, tight) where the new bow is his real curls, and the segment plays every rest cycle. 3.2 is the same seam class as the rest of the site (2.9–4.7) |

Likeness, frame-judged against the real photos: every kept span
stays front or ≤~40° (look-right span ends at f20, before the turn
passes ~45°), hair stays his loose light curls in every kept frame,
no profile inventions, no drowsy frames. `NEW_FILES` in
android-hero.js now lists all eight real-base files, so per-base
bridging routes the new clips through the new still; inside the
rest cycle only look-up still crosses bases.

## 4. Harness evidence

- `clipv3/harness2.js`: **PASS 187 FAIL 0** (×2). Includes the new
  world-4 hero-regen contracts (ghost, replay/quiet window,
  left-cheek buffer, reach preemption + contact gate), the
  re-contracted queue-depth-1 state-machine block, the updated
  ambient drain (10s quiet window), the look-down still assertion
  (new base now), and static checks that `.ah-vid` has no opacity
  transition while `#ah-still` keeps the only fade.
- `clipv3/harness3.js`: **PASS 39 FAIL 0** (×3). Stress test
  re-contracted to queue depth 1; the glitch check now retries
  across the randomized glitch loop's own bursts (pre-existing
  race in the test, exposed by the longer stress section).
- `visual-fix-harness.js`: 27 pass / 1 fail — the failure
  (D5, tank sec-note text) pre-exists this lane: the tank-v3 lane
  removed that label from index.html after the visual-fix harness
  was written. This lane does not touch index.html.

## 5. Live verification

Merged to main as `dfb3635` (lane commit `8a1337e` + merge of the
advanced origin/main — writing-pass and era lanes had landed;
post-merge harness2 187/187, harness3 39/39 re-run green).
Fetched from `https://www.darekanderson.me` Dec 2, 14:11 ET —
sha256 (first 16) of production bytes match the local files
byte-for-byte:

- android-hero.js `f341d923e8690410` MATCH
- look-right-pp.mp4 `15c4a850e69319fc` MATCH
- poke-left.mp4 `c783968b248cf392` MATCH
- poke-right.mp4 `979c4bf9b5d9e675` MATCH
- poke-nose.mp4 `f99ceb1ee96bea16` MATCH
- poke-top.mp4 `38536a75e55b1018` MATCH
- look-down.mp4 `6163d6c2dd96bc5d` MATCH

Not verified here: the lived feel in a real browser (no browser in
this lane) — the ghost/replay/cheek/reach fixes are harness-proven
against the stub DOM + fake clock, and the new faces want Darek's
eyes, same standing caveat as prior passes. Batch 2 (look-up,
smirk, laugh, stare, cock, nod, reach-poke) still needs a fresh
generation authorization; reach-poke additionally needs its
fingertip contact calibration re-derived from the new raw before
it can ship.
