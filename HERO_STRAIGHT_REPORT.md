# HERO STRAIGHT — one base for the whole hero

Darek's directive (Dec 3, 14:07 ET): the homepage face was "still
again" after hero-best parked it on the photograph, and "the first
generation of the idle was fine"; the generated image where his
head is straight and shoulders are straight "had the best results
— use that one for all of them." This lane unifies the hero on
that one base: `assets/photos/android-darek-straight.jpg`. Every
rest frame, bridge still, look, poke and laugh now descends from
the straight generation. The real photograph is out of the hero
entirely. No new generations were made; everything below is
existing material re-based.

## STEP 1 — Lineage (with one correction to the brief)

The brief's expectation — that the first idle generations
(clips-real anim1/anim3/anim4/regen1) descend from the straight
base — is **wrong**, and the record says so plainly:

| Material | Actual base | Evidence |
|---|---|---|
| clips-real anim1 / anim3 / anim4 / regen1; gens gen1 / gen2 / gen4 / real2 | the REAL PHOTO (`android-base-real.webp`) | IDLE_LIKENESS_REPORT.md, HERO_ANIMATED_REPORT.md; those rounds were graded against the photo and their frame 0 is already redrawn from it |
| clip-family idle / idle-b / idle-c (the rotating rest hero-best retired) | the REAL PHOTO | clip-family build records; idle-c's face sits −11px off the photo's |
| the wide2 set: the idle raw and all hero-cuts / clipv3 spoke raws (pokes, looks, smirk, stare, cock, nod, laugh, reach) | `android-neutral-wide2.jpg` — the straight generation's neutral frame at clip resolution | hero-cuts / clipv3 build records; measured here: the shipped builds' boundary frames match wide2n at 1.37–1.68 MAD |
| `android-darek-straight.jpg` (2096×1184) | the straight generation's full-res still — the same generation as wide2 | Darek's Dec 1 pick as the set poster; measured here: it is the wide2 frame at +2.2% scale with a (+10,+5)px face offset |

So "the first generation of the idle" that was fine is the wide2
idle — the first idle built from the straight still — not the
photo-based anim/regen rounds. The rest below is that idle's
v3.1 ping-pong build. Darek's verdict governs shipping in any
case (standing evidence rule); the grades are recorded, not
gated on.

## STEP 2 — What was built

**The poster.** The raw straight.jpg export sits offset from the
clip framing the whole wide2 family was generated in. Measured
(herostraight-audit/align_poster.py): face offset (+10,+5)px,
full-frame (+7,+1)px at 1248×704, scale delta ~2.2%. Aligned
(scale 1.022, dx +8, dy +8 in 1248-space) and exported at the
still's native 2096×1184 as
`assets/photos/android-darek-straight-poster.webp`. Alignment
residual vs the wide2 neutral frame: gray MAD 5.287 → **1.661**.

**Rest.** `assets/video/hero-clips/idle.mp4` is now the wide2
idle's v3.1 ping-pong build (480 frames, 20s, native loop; the
ping-pong wrap is frame-identical). Grade for the record, against
its own base's neutral (wide2n): head face MAD 1.68, tail 4.18.
Player: `REST_SEQ=["idle"]`, `FAMILY_ON=true` (the gate now means
"the unified video rest is on"; the rotation machinery is
inert for a one-segment sequence — an explicit guard makes
armRestRotation a no-op below two segments).

**Slots** (all at their existing paths in `assets/video/hero-clips/`):

| Slot | Material | Why |
|---|---|---|
| idle (rest) | wide2 idle, v3.1 ping-pong build | Darek's pick; see above |
| poke-left / poke-right / poke-nose / poke-top | hero-cuts wide builds | the cuts-era builds of the wide2 raws |
| reach-poke | hero-cuts wide build (unchanged file) | already the wide build; head boundary vs poster 5.47 (measured) |
| look-down | hero-cuts wide build | boundary vs poster in the 5.08–5.60 band |
| look-left | clipv3 build (look-left-pp) | the v3.1-era build of the wide2 raw |
| look-right | hero-cuts wide build (look-right-pp) | wide2 raw |
| look-up | hero-cuts wide build (unchanged file) | **restored to the ambient pool** — hero-best dropped it for being wide2-base; under unification that is the same base as everything else |
| smirk / stare / cock / nod / laugh | hero-cuts wide builds (unchanged files) | already the wide builds |

Ambient pool restored to the full nine entries with their
original weights; the look-class exclusion in pickAmbient is
restored with it (the clip-family-era rule hero-best retired for
its reduced pool).

**The still.** STILLS.new and STILLS.old are both the poster —
with every clip file classified to the new base, the per-base
bridge machinery can only ever select the poster. The poster is
the load-in face, every bridge crossing, the reduced-motion
rest, the no-JS render, and the fallback rest.

**The life stack.** Rebuilt from the poster with the same
method as the photo stack (still-audit/build_layers.py's
algorithm): `android-straight-backdrop.webp` +
`android-straight-subject.webp`. Recomposite vs the poster:
MAD 0.115 gray @156×88, face-crop 0.307 — at the photo stack's
own standard (0.14). index.html points the preload, the video
poster attribute, #ah-still and both life layers at the new
files.

**Disclosed looseness.** The cuts-era spoke raws' neutral frames
sit ~16–24 interior-face MAD from the still (generation
variance inside the face box; full-frame 3.6–4.9). That is the
material as it shipped in the era Darek calls best; the shipped
spoke builds are ping-pong/cut builds that open and close on
the wide2 neutral by construction, and every clip's boundary
frames measure 5.08–5.89 face MAD against the poster (below).
Nothing was regenerated to tighten it — the fence was no new
generations.

## Seam (hero-best's standard, same instruments)

Deterministic bridge simulation (herostraight-audit/sim2.py,
grader face box, native res), return path tail → poster → idle:

- poke-nose tail vs poster: 12.54
- tail → poster fade: monotone 12.54 → 0.00, max step 1.25
- poster → idle head fade: monotone 0.00 → **4.37 endpoint**, max step 0.44
- Old family return for contrast: endpoint 16.98 vs its own
  photo base; **45.80** vs the straight poster (cross-base)

Browser (herostraight-audit/seam-test.js, SEAM ALL PASS):
settled rest is the playing idle with source idle.mp4; the
return bridge provably crosses the poster (state stream); the
landing frame's identity measured on a controlled asset page
(shipped poster vs shipped idle frame 0, native size): **3.85**
face MAD (bound 10; the family landing reads 45.8 natively).
390px: rest + poke return + no overflow + no errors.
Reduced motion: poster only, frozen stack, stillSrc = poster.

One measurement caveat, stated plainly: the idle loop's own
internal span vs its frame 0 runs to 42.18 face MAD
(herostraight-audit/idle_span.py) — it is a sway generation, so
per-sample distances in a live excursion measure the loop's
motion, not identity. That is why the identity claim rests on
the construction (same clip out and back), the sim, and the
asset-page measurement, not on live photometry.

## Verification

- clipv3/harness2.js: **249 PASS / 0 FAIL**
- clipv3/harness3.js: **41 PASS / 0 FAIL** (×3 runs)
- herostraight-audit/seam-test.js: **SEAM ALL PASS** (desktop,
  390px, reduced-motion)
- still-audit/life-smoke.js: **SMOKE ALL PASS** (three worlds,
  below)
- home-polish-harness 29/29, heromemory-audit/memory-test 32/32
  (no collateral)
- No-JS: the poster renders at full opacity with JavaScript
  disabled (checked in Chromium)

### Harness re-contracts (enumerated; nothing weakened silently)

harness2 (33 hero-best-era assertions replaced one-for-one,
total unchanged at 249): rest is the playing idle (seq length 1,
exactly one video on, still down, stillSrc = poster); life stack
DOWN at video rest and after spokes; ambient pick valid list =
the nine names; stray-'ended' keeps the loop playing; idle
duration = the 20s loop; idle-b/idle-c relabeled dormant
real-base builds; statics assert REST_SEQ=["idle"],
FAMILY_ON=true, the nine-entry AMBIENT literal, look-up present,
STILLS.new = poster path, and the straight life-layer files.

harness3 (6): the ambient-weights block is the clip-family-era
contract restored — the never-picked assertions for
smirk/stare/cock/nod/look-up are deleted because those clips are
IN the pool again, and the look-class exclusion assertions
return with the four-look class.

life-smoke: restructured into the three states where a still is
actually on screen — A: default video rest (stack down, poke
returns to the loop); B: reduced-motion poster rest (frozen
stack, composite == poster, MAD 0.04); C: idle-clip-abort
fallback (the original still-life checks verbatim: amp ~1,
breath moves, trough composite == poster MAD 0.32, poke drops
and restores the stack). One check was re-aimed, not weakened:
"C rest: computed opacity 1" sampled mid-fade in the fallback
world (0.4815, the fade doing its job) and now polls to the same
endpoint before asserting it.

seam-test: hero-best's copy re-contracted in
herostraight-audit/ (settled-state, 390px and identity blocks as
described above; the live-pause identity draft was replaced by
the asset-page measurement after it read 24.78 against a native
4.37 — the clip's sway moves ~20 face MAD in its first 0.5s, so
presentation lag poisons any live seek comparison).

## Left out / unchanged

- idle-b / idle-c stay on disk, unreferenced (dormant real-base
  builds), as hero-best left them.
- `android-base-real.webp` is no longer used by the hero at all;
  the file stays (other pages/records reference the photo).
- The photo's life layers (android-backdrop/subject.webp) stay
  on disk, unreferenced by index.html.
- Hover reaction stays deleted; clicks only. TAGLINE_LINES
  stays empty. No temple ring/LED, nothing drawn on the face.
- The hero-best seam work itself (poster bridge, frozen-frame
  dissolves, no landing rotation) is untouched — this lane
  changed the material, not the mechanism.

## Ship record

Merged to main as `569342a` (over the study-bugs merge
`4d974f1`, which landed mid-flight; the merged tree re-verified:
harness2 249/0, poster refs intact). Live-verified on
www.darekanderson.me via Python requests: index carries the
poster references, android-hero.js carries REST_SEQ=["idle"],
poster + subject layer assets return 200, and production
idle.mp4 / poke-nose.mp4 Content-Lengths match the shipped
files byte-for-byte (951754 / 163980).
