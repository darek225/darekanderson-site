# STILL-LIFE REPORT — the resting photograph, alive (recovered + shipped)

Darek (Dec 2, 17:19 ET): "the static screen of me should have life to it
and move slightly and I should be standing straight with my head up."

Recovery note: the original lane ended without a report, work
uncommitted. This recovery audited the work against the brief, found
the life build complete and the posture audit missing, completed the
audit, verified everything, and shipped it. Nothing was rebuilt.

## Posture audit (the missing piece, completed in recovery)

Source: `assets/photos/android-base-real.webp` (2048×1152), measured
in `still-audit/posture.py`. Method note: a mask-geometry v1 failed
(it read the head 378px off-centre on a visibly centred portrait —
the cutout's feathered alpha makes mask head-boxes meaningless), so
v2 uses visually grounded landmarks on the photograph, cross-checked
against the mask/structure-tensor quantities that are reliable.

- Head centre x=1028 vs shoulder centre x=1009: centred (+19px).
- Shoulder-tip line slopes **+1.56°** (down toward image-right);
  the collar/neckline band is level (+0.10° structure tensor).
  Eye line reads +5.0° but landmark precision (±~10/1000) makes it
  the noisiest measure; the shoulder/collar pair brackets the truth:
  roll is small, ~0–1.6°.
- Pitch: eyes sit **57% down the head** (top→eyes 290px,
  eyes→chin 219px; a level portrait sits ~50%), and the gaze in the
  photo is cast downward under the brow.
- Crop: subject spans x 0.186–0.846, y 0.076–0.994 of the frame;
  head-top margin 7.6%.

**Verdict: the downward read is in the photograph, not the framing.**
It is head pitch + downward gaze in the source portrait. The framing
(centred, near-level shoulders) does not create it, and no crop can
raise a pitched chin.

**Correction: NOT shipped, on evidence.** The one framing-level
candidate, a −1.6° roll-leveling rotation of the still, was measured
against the still↔clip boundary (156×88 head-frame MAD, clip frame 0):

| clip | original still | rotated −1.6° |
|---|---|---|
| poke-left | 1.81 | 5.49 |
| poke-right | 2.39 | 5.78 |
| poke-nose | 2.27 | 5.79 |
| poke-top | 2.45 | 5.99 |
| look-down | 2.78 | 5.86 |
| look-right-pp | 2.68 | 6.13 |
| look-left-pp | 2.45 | 5.94 |

Boundaries roughly triple — the brief's condition ("only if
boundaries hold") fails decisively. And rotation would not fix the
actual complaint anyway: it levels shoulders, it does not lift a
pitched head.

**The honest alternative (Darek's call):** a different source photo —
head up, gaze at the camera — as a new hero base. Cost, stated
plainly: the still and bridge stills re-derive cheaply, but the
whole clip family was generated from this base; a new base means
regenerating the spokes for the boundaries to stay seamless. That is
the idle-likeness trade all over again, and it is not a framing fix.

## Life implementation (as built by the original lane, audited)

- **Layers** (`still-audit/build_layers.py`): the backdrop is a
  smooth studio gradient, so no ML matting — a robust per-channel
  quadratic surface is fitted to it; the subject mask is the
  high-residual region (cleaned, eroded 2px, feathered 1.2px).
  `android-backdrop.webp` (41 KB) = fitted model inside the subject
  region, photograph outside it. `android-subject.webp` (139 KB) =
  photograph RGB × mask alpha. Recomposite vs the photograph:
  **MAD 0.137** full-frame, **0.076** face crop (156×88) — at zero
  offset the stack IS the photograph.
- **Parallax:** the subject moves as ONE RIGID LAYER — translate
  only, ±3px x / ±2px y off the existing lerped gaze state; the
  backdrop counter-moves ±1.2/0.8px. No warp, no mesh, nothing
  deforms the face.
- **Breathing:** scale 1.000→1.008 on an 8s ease, transform-origin
  50% 82% (the chest), with a matching −1.2px rise at peak.
- **Light:** a screen-blend glow drifts opacity ≤0.05 on a 23s
  cycle (~1–2% light change).
- **Amplitude discipline:** `lifeAmp` eases toward 1 only at rest
  (idle, no bridge, hero visible) at 0.03/step and toward 0
  otherwise. Every bridge calls `setLife(false)` FIRST — the stack
  fades out over the plain still and the amplitude freezes to zero
  while the still is up, so the still↔clip boundary that follows is
  the shipped one. harness2 asserts amp < 0.1 while a spoke plays.
- **Reduced motion:** the stack may be visible but `frameStep`
  never runs — a frozen photograph. **Save-data:** the stack never
  appears (two extra images is what the mode exists to skip).
  All motion is transform/opacity.

## Boundary evidence with life on

Head-frame MAD vs still variants (156×88 gray, from build_layers.py):

| clip | original | recomposite | max life offset |
|---|---|---|---|
| poke-left | 1.81 | 1.85 | 2.20 |
| poke-right | 2.39 | 2.40 | 2.87 |
| poke-nose | 2.27 | 2.28 | 2.75 |
| poke-top | 2.45 | 2.45 | 2.82 |
| look-down | 2.78 | 2.78 | 3.17 |
| look-right-pp | 2.68 | 2.68 | 3.17 |
| look-left-pp | 2.45 | 2.46 | 2.93 |
| reach-poke | 32.40 | 32.47 | 32.82 |

The recomposite column is the operative one (Δ ≤ 0.04 vs the shipped
still — the stack leaves and freezes before any boundary is crossed).
The max-life column is the hypothetical worst case if a bridge fired
at full amplitude (+0.35–0.49); the design prevents it. reach-poke's
32.4 is the pre-existing generation-gap outlier, unchanged by this
work (its head frame is a different framing, a known regen-batch
item).

## Verification

- clipv3 harness2 **233 PASS / 0 FAIL** (incl. the still-life
  contract: stack on at rest, amp → ~1, parallax bounded 3/2px,
  stack leaves at bridge start, amp frozen during spoke, stack
  returns at rest, layer files/markup/CSS/JS statics).
- clipv3 harness3 **44 / 0**. polish-loop **298/298**. bg **56/56**.
  tank **11/11**.
- `still-audit/life-smoke.js` (real headless Chromium, real page):
  **ALL PASS, 9 checks** — rest state correct, amplitude 0.99,
  breath transform moves between samples, life-on vs life-off
  screenshot MAD **0.409** (composite == photograph), poke drops the
  stack at bridge start and rest restores it, zero page errors.
  (First run died on a CDP screenshot ProtocolError under
  SwiftShader; clean on re-run — infrastructure, not the page.)

## What shipped

`index.html` (#ah-life stack inside the hero), `assets/pass3.css`
(layer rules), `assets/android-hero.js` (life module + test hook),
`assets/photos/android-backdrop.webp`,
`assets/photos/android-subject.webp`, harness extensions in
`clipv3/harness2.js` + `harness3.js`, and `still-audit/`
(build_layers.py, posture.py, life-smoke.js, rest screenshots).

## Live verification

Pushed to main as `9cd5c75` (still-life commit `dccffe7` merged over
origin/main `0018049`; merged tree re-verified: harness2 233/0,
harness3 45/0, polish-loop 426/426, bg 61/61, tank 11/11).
2026-12-02 17:52 ET: production `assets/android-hero.js` (sha256
f6026f5c…), `assets/photos/android-subject.webp` (a9086676…) and
`assets/photos/android-backdrop.webp` (79853e16…) are byte-identical
to the shipped files, and production `/` serves the `#ah-life`
stack markup.
