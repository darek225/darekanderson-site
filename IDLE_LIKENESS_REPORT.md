# IDLE LIKENESS REPORT — the resting face is now the photograph

Branch `idle-likeness` (worktree `idlefix`), built on origin/main
`c02f5ff`. Direction: Darek, Dec 2 16:44 ET — "theres one clip
where im looking and blinking I think its the idle, it doesnt look
like me"; amended 16:48 ET — he picked "regenerate the idle from
the real-photo base and try for motion again," with the photo-still
rest as the fallback if regeneration misses the likeness bar.

**Outcome, plainly: generation missed, so the fallback shipped.**
One completed regeneration drifted the same way the shipped idle
did (evidence §3). A second generation attempt was refused by the
generation tool itself; I did not retry or route around that. Per
the ship rule, no drifted idle was shipped. What ships instead:
**the resting state is the photograph** — `#ah-still` holds
`assets/photos/android-base-real.webp` (his real photo,
framing-only edits) and nothing plays at rest. Frame evidence:
`idle-audit/contact-sheet.png` (photo / wide2 / shipped idle head /
shipped idle turn / rejected regeneration, face crops side by side).

## 1. Provenance audit — what the shipped idle actually is

Chain, verified end to end:

- The raw is `assets/video/clips-real/media-generation-idle-real2-0-de549771-*.mp4`
  (1248×704, 24fps, 240 frames) — the hero-cuts pass's kept
  re-generation of the idle from the NEW base (its generation #5;
  the first idle-from-new-base was lost in the /tmp purge and
  re-generated into durable storage). It is a **video generation
  conditioned on the real-photo base**, not a wide2 leftover.
- The shipped `assets/video/hero-clips/idle.mp4` (134 frames,
  5.583s) is exactly the calm pass's build of it
  (`clipv3/build_calm.py`: span f140–f196, ping-pong, 0.85×).
  Encode provenance by pixel measurement (full-frame MAD,
  156×88 gray, the lanes' bridge metric):
  shipped f0 vs raw f140 = **0.166**; shipped f66 (the turn) vs
  raw f196 = **0.190**. No mix-up, no wrong file, no stale encode.

Family verdict — **real-base generation, NOT wide2, NOT a mix:**

| comparison | full-frame MAD | shift-aligned face MAD (128²) |
|---|---|---|
| shipped f0 vs real-photo poster | 5.05 | 32.14 |
| shipped f0 vs wide2 poster | 34.17 | 45.24 |
| shipped turn (f66) vs real-photo poster | — | 33.63 |
| control: `android-neutral.jpg` vs real-photo poster | 2.28 | **2.96** |

Two things are true at once, and the second is the problem:

1. The family is right. The shipped idle is ~7× closer to the
   photo than to wide2 by full-frame MAD, and the face crops
   (contact sheet) confirm it: warm skin, freckles, warm-brown
   curls — the photo's family, not wide2's pale sculpted one.
2. **The generation re-rendered his face well away from the
   photo anyway.** Aligned face MAD ~32 against a re-encode
   control of ~3. Hair patch mean RGB: generation (104, 89, 82)
   vs photo (84, 58, 47) — lighter and greyer. In the contact
   sheet the shipped face reads softer and narrower than the
   photo, with a different eye shape. This is generation drift
   from the *correct* base: the video model redraws every frame,
   and ~32 face-MAD is what its redraw costs. (For scale, every
   sampled frame of the raw sits at 31.7–34.3 — the drift is
   uniform across the whole generation, not a bad span.)

Side finding: the current poster still was never part of the
problem. `android-neutral.jpg` vs the photo base = 2.96 face MAD
— it IS the photo, re-encoded.

## 2. Blink / gaze finding — what he actually saw

Frame-diffing the eye band (x 0.435–0.565, y 0.325–0.385) across
all 134 shipped frames:

- **No full blink inside the shipped loop.** No frame crosses the
  lid-closure threshold (iris-dark fraction < 45% of max). The
  raw's real closures sit outside the span: the drowsy act
  (f27–f73) and the ~0.8s slow blink (f126–f128) that the calm
  report caught and the hero-cuts judging missed.
- **But his lids move through the whole loop.** Iris-dark
  fraction swings **0.115 → 0.187** (mean 0.173): at the loop
  head (raw f140) he is heavy-lidded, eyes half open; by the
  turn (raw f196) the eyes are wide and the mouth has parted.
  Eye-band frame-step MAD peaks at 7.39 (shipped f113). Face
  travel head↔turn = **6.23** aligned MAD (full-frame 2.60 —
  the calm pass's number, which is true of the frame and
  misleading about the face: the change is concentrated in the
  eyes and mouth, exactly where likeness lives).
- So "looking and blinking" is an accurate description of the
  shipped rest: a slow lid-aperture swing plus an expression
  change (closed mouth → parted mouth), ping-ponged every 5.6s.
  The calm pass optimized the wrong metric — full-frame pose
  distance — and graded this span "eyes open, near-neutral
  throughout." It is neither, at face scale.

## 3. Regeneration attempt — judged hard, rejected

Allowance: 3 generations. Used: 1 completed, 1 refused by the
tool.

**Regen 1** — from `android-base-real.webp`, prompt pinned to
Darek's direction (Detroit android at rest, head level, gaze
forward, near-still, breathing only, face frame-identical to the
reference). Output saved durably:
`assets/video/clips-real/media-generation-idle-regen1-0-f5ce835f-*.mp4`
(1248×704, 24fps, 240 frames). Judged across the full generation
(every 20 frames + eye series + frame reads):

- **Eyes are light blue.** The photo's eyes are dark brown. Hard
  identity failure on its own.
- **Grade desaturated**: shirt grey-green, skin cooled, hair
  patch nearly achromatic (~(90,93,94)) vs the photo's warm
  (84,58,47). Hair re-rendered darker and tighter — sculpted
  curls, the wide2 failure mode in a new flavor.
- Face MAD vs photo **29.9–40.9** across samples (f0 worst:
  even the first frame departs — the generator redrew the still
  itself); full-frame MAD vs photo 7.1–8.1, *worse* than the
  shipped idle's 5.05. Internal drift across the clip is as
  large as the shipped idle's.
- Verdict: **rejected.** Not a span problem; no span of this
  generation clears the bar either.

**Attempt 2** — prompt corrected against regen 1's named failure
(preserve dark-brown eyes, loose warm-brown curls, warm grade,
no beautifying): **the generation tool refused the request**
(integrity check). Not retried, not reworded, not routed around —
per the tool's ruling and the standing instruction for exactly
this situation (his real photo into this generator has hit this
before). With one drifted generation, one refusal, and the
shipped idle already proving the model's redraw cost from this
base, the ship rule's condition is met: generation missed.

## 4. What shipped — the photo-still rest (fallback)

Rest is the poster still itself, held. Zero generation in the
rest path, so zero drift is possible: the resting layer is an
`<img>` whose src is the photo file — the resting frame is not
*similar to* the poster, it *is* the poster
(`android-base-real.webp`, sha256 `8c411e300fc969a1…`).

Changes (4 files):

- `index.html` — `#ah-vid-a` loses `autoplay`, `loop`, `src`,
  and its `ah-on` class (no clip is loaded by the markup any
  more; its `poster` stays as a vestige). `#ah-still` now wears
  `class="ah-on"` and `src="assets/photos/android-base-real.webp"`:
  the photograph is up by default — first paint, no-JS, and
  reduced-motion all show the photo.
- `assets/android-hero.js` —
  - `STILLS.new` now points at `android-base-real.webp` itself
    (the bridge still for new-base clips was already this same
    image via `android-neutral.jpg`, 2.96 MAD; bridges are
    unchanged in practice, and the rest layer and the new-base
    bridge still are now literally one file).
  - Init no longer plays or loops vid-a; it confirms the still
    is up and parks the video. The ambient light sampler already
    falls back to the still, so the glass keeps taking the
    scene's light — now from the photograph.
  - `bridgeTo("idle")` gains a rest branch in `reveal()`: both
    videos park under the faded-in still, the still swaps to the
    photograph under the dip, and it **stays up**. No watchdog
    and no "ended" handler at rest — nothing is playing, so
    nothing can stall. Spoke bridges, queue depth 1, reach
    cancellation + contact gating, the spoke watchdog, per-base
    stills, ambient spacing (75–150s), the post-poke disarm, and
    the whisper gaze are all untouched. `SRC.idle` / `REST_SEQ`
    keep the name "idle" for the rest state and its new-base
    bookkeeping; `idle.mp4` stays in the repo, unloaded at rest.
- `clipv3/harness2.js` / `harness3.js` — stub worlds now mirror
  the new markup (video A: no src, dark; still: photo, up), and
  the rest contract was rewritten honestly: the old assertions
  ("hub video loops natively", "rest: idle file playing",
  "active hub video has loop=true", the idle duration contract)
  are replaced by the still contract — at rest: `stillOn=true`,
  `playing=false`, both videos dark, `stillSrc` is
  `android-base-real.webp`, and a stray "ended" on a parked
  video changes nothing. The idle duration-cap exemption is
  commented as a retirement, not deleted silently.

Verification:

- `clipv3/harness2.js`: **PASS 212 FAIL 0** (calm baseline 204;
  the delta is the new rest-contract assertions).
- `clipv3/harness3.js`: **PASS 44 FAIL 0**.
- `polish-loop-harness.js` 243/0, `bg-harness.js` 56/0,
  `tank-harness.js` 11/11 — untouched and green.
- `visual-fix-harness.js` 25 pass / 3 fail and
  `home-polish-harness.js` D3: **A/B-proven pre-existing.** A
  pristine origin/main worktree in the same session produced the
  identical failures (visual-fix: the same D3-dowser pair + the
  known D5 tank note; home-polish D3 is the documented
  live-canvas sampling flake, worst 2.9 on pristine vs 3.32
  here). This change touches none of those surfaces.

## 5. What the visitor gets if this merges

At rest he is a photograph of himself — the exact face Darek
picked as the base — for as long as the visitor looks. There is
no loop, no blink, no lid swing, no seam, nothing to catch. The
gaze layer still drifts the stack by ≤0.8° / ≤2px (the photo
moves as one rigid plate, the Detroit read), and the glass still
samples its light from the image. Motion exists only when
something happens: an ambient event every 75–150s, a hover look,
a poke, a menu reach — each bridges still→clip→still through the
existing machinery, so every event now *starts and ends on the
photograph*, which also makes the cross-base bridges land on the
truest frame the site has.

## 6. If he wants motion at rest later — the honest options

- **No span of the existing raw is faithful.** All sampled
  frames of `idle-real2` sit at face MAD 31.7–34.3 vs the photo.
  The numerically closest frames (f220/f239, ~31.8) are the
  held off-neutral gaze — unusable as rest. The least-bad
  rest-shaped span is the one that was shipped (f140–f196);
  re-cutting it differently buys nothing.
- A future generation clears the bar only if it beats the
  numbers that failed here: first frame ≈ photo (regen 1 failed
  at f0), dark-brown eyes, warm grade, hair patch near
  (84,58,47), face MAD in the low teens or better, lid aperture
  flat across the span. Judged the same way — frames first,
  metrics second, his verdict last and final.
- Until then, the photograph is the rest state, and it cannot
  drift.

## 7. Ship record

Committed on `idle-likeness` as `757e5b5` (darek225 identity),
merged forward over origin/main `c27dea3` (polish batch 7 had
landed; merge `fc69184`, no conflicts — this change's files were
untouched by the intervening lanes), harnesses re-run green on
the merged tree (212/0, 44/0), pushed to main as `fc69184`.
**Live verification, Dec 2 2026, ~17:0x ET:** production
`assets/android-hero.js` sha256 `8a71e9553d36726c…` byte-identical
to the shipped file on the first fetch after the push; production
`/` serves `id="ah-still" class="ah-on"
src="assets/photos/android-base-real.webp"` and contains zero
references to a markup-loaded `idle.mp4`. The resting face on
darekanderson.me is now the photograph.
