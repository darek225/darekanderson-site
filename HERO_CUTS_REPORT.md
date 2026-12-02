# HERO CUTS REPORT — loop, cuts, and identity drift

Branch `hero-cuts` → main. Direction: Darek, Dec 2 10:34–10:42 ET, on the
live site: "my face loops very quickly and has very noticeable cuts" and
"I noticed my face is drifting through it — it doesn't really look like
me anymore." Three defects, one pass: the 3s idle loop, the visible clip
boundaries, and identity drift from the wide2 AI base still.

Method note: all boundary numbers are mean-absolute-difference at
156×88 gray against the clip's own base poster, the exact method of
HERO_FEEL_REPORT.md (re-validated: it reproduces that table to ±0.01).

## 1. Drift audit (contact sheet vs ground truth)

Ground truth: Darek's real base photo `1000008735_123_0nq9.jpg` (his own
pick) + confirmed selfies 108/109/110/113. Neutral (frame 0) and peak
frames were extracted from all 15 shipped clips and graded by eye
against them.

**The wide2 still itself is drifted at the source.** Against the real
photos, wide2's hair is darker, tighter and sculpted with a sharp taper
the real photos don't show (his real curls are lighter, looser, bigger);
the jaw and cheekbones are more chiseled; brows are heavier and darker;
the skin is airbrushed smooth where the real photos show natural texture
and light stubble. It reads as a model-ified cousin. Every clip inherited
this, because every clip was generated from wide2.

Per-clip drift, worst → best (peak-frame likeness weighted by exposure):

| # | Clip | Drift read |
|---|---|---|
| 1 | poke-right | peak is a near-full profile the generator invented; worst head MAD too (4.54) |
| 2 | look-right-pp | 3/4 peak with the wrong (faded) haircut; fires on every right-zone entry |
| 3 | look-left-pp | same, slightly shallower in its ping-pong trim |
| 4 | look-up | chin-up peak stretches the face unlike him; tail 7.19 |
| 5 | cock | big-tilt peak, haircut reads as a different person |
| 6 | poke-nose | head-back profile-ish peak; tail 8.62 |
| 7 | look-down | bowed, mostly hair (dark/tight vs real curls); worst tail on the site (11.89) |
| 8 | stare | glare peak, heavier brows; boundaries fine (2.21/2.23) |
| 9 | smirk | expressive tilt; boundaries fine (3.73/3.74) |
| 10 | poke-left | flopped expressive peak; tail 11.28 |
| 11 | laugh | grin of the AI face; brief and rare by design |
| 12 | poke-top | face hidden at peak (bow); tail 11.26 is a boundary problem, not identity |
| 13 | nod | bowed at peak; tail 5.02 |
| 14 | reach-poke | 3/4 stern but functional and aim-calibrated; not touched |
| 15 | idle | the wide2 face itself — on screen ~100% of the time, so re-anchoring it matters most |

## 2. Re-anchor

New locked base: `assets/photos/android-base-real.webp` — a framing-only
edit OF THE REAL PHOTO (outpaint to 16:9, phone removed, shoulders/arms
extended in the same grey tee, background replaced with the pale studio
backdrop). The face and hair are the photograph, not a regeneration.
Graded side by side with 123/108/109/110/113: hair color/volume, face
shape, brows, skin texture all match the real photos; it is visibly a
different (truer) face than wide2. A global color grade toward wide2's
paler palette was tested and rejected: it bought 33.2 → 28.5 full-frame
MAD against the old poster while pushing the real skin tone away from
the photographs.

Poster / `#ah-still`: `android-neutral.jpg` is now frame 0 of the new
idle (the new base's face). The old poster is preserved as
`android-neutral-wide2.jpg` and still serves the old-base clips (see §4).
`index.html` needed no edits — both references already point at
`android-neutral.jpg`.

## 3. Generations — accounting (hard cap 6, all consumed)

The video tool has **no end-frame/last-frame parameter**; passing the
base still twice is rejected by the tool ("duplicate input file path").
So start/end pinning could not be applied as a tool feature; prompts
asked for a return to the starting frame in text, and every kept result
still had to win on measured MAD + likeness. Fallback constructions
(ping-pong / splice / re-trim from raws) did the rest.

Successful generations: **6** (the cap).

| # | Request | Fate |
|---|---|---|
| 1 | idle from new base | succeeded, then **lost**: its output dir was under /tmp, which was purged mid-task (the known tmpfs hazard) |
| 2 | look-left from new base | succeeded, lost in the same purge |
| 3 | look-right from new base | succeeded, lost in the same purge |
| 4 | look-up from new base | succeeded, lost in the same purge |
| 5 | idle from new base (re-gen, durable output dir) | **kept** → new `idle.mp4` |
| 6 | look-right from new base (re-gen) | **kept** → its peak faces screen-LEFT on frame inspection, so it ships as the new `look-left-pp.mp4` (names are screen-relative, per v3) |

Not regenerated, with reasons:
- **look-down**: the generation request was refused by the tool's own
  integrity check. Not retried (per the tool's ruling). Fixed for free
  instead (ping-pong from the existing raw, §5).
- **poke-right / poke-nose**: both requests failed on a missing input
  file after the /tmp purge and were not repeated (per the tool's
  ruling). Fixed for free from their raws (§5); they remain wide2-base.

Surviving new raws are preserved at
`~/workspace/darekanderson-site/assets/video/clips-real/`.

## 4. The loop — rest cycle (measured)

The hub is no longer a looping file. Logical "idle" now chains calm
segments through the poster bridge in a fixed cycle
(`REST_SEQ` in `assets/android-hero.js`); nothing loops, each segment's
`ended` advances the cycle, a spoke interrupts the current segment and
re-enters the cycle at it afterwards.

| Segment | Duration | Base |
|---|---|---|
| idle (new) | 6.21s | new |
| look-down | 3.00s | old |
| idle (new) | 6.21s | new |
| look-up | 3.00s | old |
| look-left | 1.83s | new |
| look-right | 3.00s | old |
| **full cycle** | **23.25s** | |

**23.25s before anything repeats** (was 3.0s). Asserted in harness2
from the shipped files' real durations.

The new idle itself: the raw generation breathes/sways gently for 10s
but closes its eyes and dips its chin around f24–f95 (~1.5–3s in) — the
same drowsy failure as last time, caught by frame inspection. The
shipped segment is a splice of the two clean spans (f0–f18, f100–f239)
joined with a 10-frame crossfade baked into the encode: upright,
eyes open throughout, one natural blink, peak MAD 4.49 (a sway frame).

## 5. The cuts — boundary MAD, before → after

New-base clips (measured against the NEW poster):

| Clip | Before | After | Note |
|---|---|---|---|
| idle head/tail (as hub segment) | 0.92 / 0.97 (old idle vs old poster, 3s loop) | **0.37 / 4.09** | tail is a sway pose, bridged by the cycle, not a loop wrap |
| look-left-pp | 0.89 / 0.91 (old base) | **0.73 / 0.89** | new base, ping-pong of f0–f22 (~45° turn; the raw's full profile was rejected as invented) |

Old-base clips (measured against the OLD poster — the still their
bridges actually use, §6). All rebuilt from the existing raws in
`clips-wide2/` + `clips-wide3/` at zero generation cost:

| Clip | Shipped head/tail | Now head/tail | Construction |
|---|---|---|---|
| look-down | 0.85 / 11.89 | **0.85 / 0.99** | ping-pong f0–f36 |
| look-up | 0.88 / 7.19 | **0.88 / 0.93** | ping-pong f0–f36 |
| poke-left | 3.15 / 11.28 | **3.16 / 3.25** | ping-pong f0–f38 |
| poke-nose | 2.86 / 8.62 | **2.88 / 2.88** | ping-pong f0–f28 (first scrunch) |
| poke-top | 4.12 / 11.26 | **4.12 / 4.74** | ping-pong f13–f29 + 8f hold at the bow |
| poke-right | 4.54 / 7.41 | 4.61 / **4.62** | ping-pong f0–f38 |
| nod | 0.86 / 5.02 | **0.87 / 4.37** | tail trim to the local min-diff frame |
| smirk / stare / cock / laugh / reach-poke / look-right-pp | unchanged | unchanged | boundaries already ≤ 5.24 |

Honest non-improvements: poke-right's head is 4.54 → 4.61 (a wash — the
raw generation simply starts off-neutral; every candidate head frame
measures the same). poke-top's head holds at 4.12, not better. Every
tail on the site improved; the worst tail anywhere is now 4.74
(poke-top), down from 11.89.

## 6. Per-base bridge stills

Mixing bases has one unavoidable seam: an old-base clip's frames differ
from the new poster by ~33 MAD full-frame (backdrop tone + the face
itself). Routing old clips through the new poster would flash that gap
twice per clip. Instead the bridge still is per-base: it fades in
wearing the OUTGOING clip's base still (so the fade-in keeps the
≤5-class boundaries in the tables above), swaps to the INCOMING clip's
base still at the swap moment under the dip, then fades out over the
incoming head. Cross-base bridges hold the dip for 900ms (vs 300ms) to
cover the swap. The still-to-still swap is a static-to-static change
between two near-identical neutral poses under a 2px blur + brightness
dip — a soft pulse, not a cut — and it happens once per base change
instead of a 33-MAD video crossfade twice per clip.

## 7. What still derives from the wide2 base

look-down, look-up, look-right-pp, poke-left, poke-right, poke-nose,
poke-top, smirk, stare, cock, nod, laugh, reach-poke — 13 of 15 clips.
Their boundary behavior is now uniformly ≤ ~4.7, but their faces are
the wide2 face. The hub's resting face (idle segments, 12.4s of every
23.25s cycle) and the left look are the real face; the poster/still is
the real face. Closing the remaining drift needs fresh generations
from `android-base-real.webp` in a future pass (poke-right and
poke-nose first — worst drift, and their regenerations were the ones
lost to tool failures this pass).

## 8. Harness evidence

- `clipv3/harness2.js`: **PASS 150 FAIL 0** (×2 runs). Changes: idle
  duration assertion updated to the 6.21s segment (intentional), a
  rest-cycle ≥15s assertion added (23.25s measured), rest-chain +
  per-base-still assertions added (segment advance on "ended",
  still src swaps new↔old with the segment), and the ambient section
  gained a drain step for a pre-existing race (the random ambient
  timer can legitimately fire during the fake-clock advances and
  start a spoke before the direct `ambientNow()` call).
- `clipv3/harness3.js`: **PASS 37 FAIL 0** (stress, gaze, cooldowns,
  glitch suppression unchanged).

## 9. Live verification

Merged to main as `282ce87` (on top of the visual-fix lane's
`daa1b4a`; clean rebase, harnesses re-run green post-rebase:
harness2 150/150, harness3 36/36 FAIL 0). Fetched from
`https://www.darekanderson.me` after the Vercel deploy — sha256
(first 16) of production bytes match the local files byte-for-byte:

- idle.mp4 `b6e6694ce8aa8652` MATCH
- look-left-pp.mp4 `a1e417fc9c04b20c` MATCH
- look-down.mp4 `7a3a536bf49a9f7e` MATCH
- poke-top.mp4 `fc2cb91ed8b3c749` MATCH
- android-neutral.jpg (new poster) `1823a6be72a0af19` MATCH
- android-neutral-wide2.jpg (old-base still) `030d9c3d10d5baa5` MATCH
- android-hero.js `8c115bf379646303` MATCH

Not verified here: the lived feel in a real browser (no browser in
this lane) — the rest-cycle pacing and the cross-base still swap
want Darek's eyes, same standing caveat as prior passes.
