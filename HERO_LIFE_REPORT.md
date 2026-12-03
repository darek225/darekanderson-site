# HERO LIFE REPORT — the layer was alive and animating in production, at amplitudes below perception; strengthened

Darek (Dec 2, 22:30 ET), after the hero-animated lane shipped:
"my face was still." This lane measured first, then strengthened.

Branch `hero-life` (worktree `herolife`). Method and evidence in
`herolife-audit/` (`measure-prod.js`, `diff.py`, `shift.py`,
`before/`, `after/`, `first-pass-modal/`).

## 1. The measurement (production, before any change)

Production `assets/android-hero.js` was byte-identical to main
(sha256 12eb112b…) before the run. The live hero was loaded in
headless Chromium at 1600×900 (via a local chain proxy — the
headless shell cannot do the egress proxy's auth; page errors: 0),
the first-visit WELCOME veil dismissed via its own JUST LOOKING
button, and the player was sampled at rest for ~16s plus
phase-gated screenshots at breath trough (phase ~0, b≈0) and peak
(phase ~4000, b≈1).

**The layer is alive in production, exactly as designed:**

- Rest reached and held: `life.on = true`, `life.amp = 1.0`,
  `#ah-life` computed opacity 1, state `idle` throughout, zero
  page errors.
- Applied transform cycled the full designed range across the
  samples: `translateY(0px) scale(1)` → `translateY(-1.2px)
  scale(1.008)`; glow opacity ranged 0.01–0.05.
- Pixel evidence (trough vs peak, 1600×900): full-frame MAD
  0.728, face box 1.819, chest box 0.875. Phase correlation on
  the inner face found **no measurable displacement** (0.00px).
  The same-phase control (trough vs trough, ~8s apart) read face
  MAD 2.947 — the page's own ambient tint drift moves the face
  region's pixels *more* between two still moments than the
  breath moves them across its whole cycle.

**Diagnosis: not a bug — a threshold.** Nothing is frozen,
unmounted, or overridden. The shipped amplitudes (0.8% chest
scale ≈ ≤3px of slow rigid drift at the face over a 4s inhale,
~1.2px rise, glow ≤0.05 ≈ a 1–2% light change) sit at/below the
page's own tint-drift noise floor and below the threshold where
a viewer reads motion as life. Darek's report is exactly what
the numbers predict. (A first measurement pass was discarded:
the WELCOME veil was up in both runs, dimming the page and
covering the face — those shots are kept in
`herolife-audit/first-pass-modal/` for the record, and the
script now dismisses the veil before sampling.)

## 2. What changed (assets/android-hero.js, lifeStep only)

| channel | before | after |
|---|---|---|
| breath scale ceiling | 1.008 (0.8%) | **1.020 (2.0%)** |
| breath rise at peak | −1.2px | **−3.5px** |
| glow opacity | 0.03 ± 0.02, 23s cycle (0.01–0.05) | **0.045 ± 0.035, 23s cycle, + 0.03 × breath phase** (0.01–0.11) |

The glow's new third term ties the light to the breath: the
light lifts as the chest rises, so light and motion read as one
gesture instead of two unrelated slow drifts.

**Unchanged, by the standing orders:** the mechanism is the
same one rigid subject layer scaling about the chest origin
(50% 82%) — no warp, no mesh, no redraw; the face deforms
exactly as much as it did at 1.008, which is not at all. The
gaze system stays deleted and the parallax stays retired
(`lifePar` {0,0}); nothing cursor- or time-parallax was
reintroduced. Bridge discipline untouched (every bridge still
calls `setLife(false)` first; amplitude still freezes during
spokes). Reduced motion still freezes the stack to the plain
photograph (frameStep never runs); save-data still never shows
it. Pokes, the ambient schedule (75–150s), hover-inert — all as
shipped by the hero-animated lane.

**Harness re-contract (one assertion, enumerated):**
harness2's static "breath ceiling is 1.008" now asserts the new
ceiling (`0.02*lifeAmp`, "1.020 (hero-life strengthened)").
`still-audit/life-smoke.js`: its composite-fidelity shot is now
gated to the breath trough — at zero breath the stack must be
the photograph, which is the check's original intent; at the
new amplitude an arbitrary-phase shot would measure the breath
itself. Result: trough fidelity MAD **0.375** (< 0.6 bar, and
better than the 0.409 the 1.008 build recorded ungated).

## 3. Proof (same method, new build — production pair primary)

Phase-gated trough/peak screenshots of the strengthened build
served by production (`herolife-audit/after/prod-*`; the local
run, `after/local-*`, corroborates: face 15.80, displacement
identical at ≈5.6px):

| region | before (prod) | after (prod) |
|---|---|---|
| full frame MAD | 0.728 | **4.269** |
| face box MAD | 1.819 | **16.34** |
| chest box MAD | 0.875 | **9.28** |
| backdrop MAD | 0.317 | 0.307 (still ~static) |
| inner-face displacement | 0.00px (unmeasurable) | **≈5.6px** trough→peak |

Applied values at the caught production peak:
`translateY(-3.45px) scale(1.0197)`, glow 0.11 (trough: −0.19px
/ 1.0011 / 0.06). Reading the table honestly: the face-box MAD
is dominated by the hair/backdrop edge sweeping ~9px, which is
the visible "swell" a viewer actually sees; the inner-face
displacement (≈5.6px of rigid drift over the inhale, against
0.00px measurable before) is the conservative number. The
production same-phase control this run was clean (inner-face
MAD 0.20, shift 0.00) — the breath signal clears the page's
noise floor several-fold instead of sitting inside it.
Captures at both moments of the cycle: `after/prod-trough.png`
and `after/prod-peak.png` (the peak frame was eyeballed — the
photograph, breathing, nothing else).

## 4. Verification

- `clipv3/harness2.js` **235 PASS / 0 FAIL** (the 235/0 contract
  holds, incl. the re-contracted ceiling static).
- `clipv3/harness3.js` **39 / 0**.
- `still-audit/life-smoke.js` **ALL PASS, 9 checks** (rest state,
  amp ~1, breath transform moves, trough fidelity 0.375, poke
  drops the stack, rest restores it, no page errors).
- All re-run green on the merged tree before the push.

## 5. Ship record + live verification

- Feature commit `ebb38df` (darek225) on `hero-life`, merged
  forward over origin/main (`04adda2`) and pushed to main.
  The push produced no Vercel build (the webhook miss that hit
  several lanes tonight): production kept serving the old file
  (sha 12eb112b…) through 20 polls over ~7.5 min. An empty
  darek225 re-trigger commit (`e39acb3`) was pushed; the new
  deployment served within ~40s of it.
- **Live bytes:** production `assets/android-hero.js` sha256
  `62729d2c…` — byte-identical to the shipped file.
- **Live behaviour:** the production rest sampling of §3 was
  run against the deployed build after the byte match: life on,
  amplitude ~1, trough `translateY(-0.19px) scale(1.0011)` →
  peak `translateY(-3.45px) scale(1.0197)`, glow 0.06 → 0.11,
  zero page errors. The strengthened breath is what production
  now serves.
