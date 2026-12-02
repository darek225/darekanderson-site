# BG REVERT REPORT — V2 2D wave is the default again (Dec 2, 2026)

Darek's verdict (Dec 2, 17:08 ET): "the ps3 background got worse" — the
BG V3 WebGL ribbon reads worse to him than the shipped V2 2D renderer he
had called "pretty close". This lane reverts the default. Small, careful,
nothing deleted.

## What changed (2 files)

**`assets/interactive-bg.js`**
- New opt-in flag `BG_WEBGL`, default OFF, parsed once at load: true only
  when the URL carries `?bg=webgl` or `window.__bgWebGL === true` was set
  before the script loads. With the flag off, `initGL()` is never called
  and no WebGL context is ever created.
- `renderScene` gate is now `if (BG_WEBGL && W>2 && H>2 && initGL())` →
  GL scene; every other case takes the 2D `drawBase/drawWave/drawSparks`
  path — the exact BG V2 + BG XMB behaviour: palette clocks
  (`paletteAt`/`paletteXmbAt`), month hue bias, time-of-day exposure,
  evening warmth, and the bubbles composite above the scene, all
  untouched.
- The V3 WebGL code (line sim, lattice, spline surface, particle field,
  shaders) is fully intact in the file, reachable only via the flag, so a
  future faithful rebuild can iterate against it without re-landing it.
- `__bgTest.renderer` was hardcoded `"wave-v3"` (it claimed GL even when
  the fallback drew). It is now a live getter over `activeRenderer`,
  which `renderScene` sets on every frame: `"wave-v2"` on the 2D path,
  `"wave-v3"` only when the GL scene actually drew. The hook also exposes
  `bgWebGL` so tests can assert the flag state.
- Header comments updated to record the revert and the reason.

**`bg-harness.js`** — updated honestly, not weakened:
- Default-path stub assertions now require renderer `"wave-v2"`,
  `bgWebGL === false`, and `webgl === false` (GL never attempted).
- New code checks: the renderScene gate contains the BG_WEBGL condition;
  the flag sources exist; the hook's renderer is the live getter and the
  hardcoded `"wave-v3"` label is gone.
- New flagged-stub run: flag parses (`bgWebGL === true`), GL init fails
  gracefully under the stub DOM, and the V2 fallback carries the frames.
- Reduced-motion static frame now also asserts it was drawn by the V2
  path.
- All V2/XMB contract checks and all V3 geometry checks still run (the
  V3 code is still in the file, so its geometry is still guarded).

## Verification

- `node bg-harness.js`: **63/63** on the branch; on the merged tree it
  reads 63/63 when the VM is quiet and 62/63 under load — the single
  intermittent failure is the GL ribbon *stress-build perf* assertion
  (<5 ms/frame; measured 6.6–8.6 ms while other lanes saturated this
  shared 1.5-CPU VM, vs 1.85 ms idle). A/B-proven environmental:
  pristine pre-change `origin/main` (72d3e44) fails the identical check
  at 7.556 ms in the same conditions and passes when quiet. The check
  guards opt-in GL geometry this change does not touch; it was not
  edited.
- Other suites on the branch tree: tank **11/11**, polish-loop
  **269/269**, home-polish **29/29**, cd-framing **50/50**, visual-fix
  27/28 (the one failure is the pre-existing stale D5 tank-note
  assertion, documented by the visual-fix lane itself and failing
  identically without this change).
- **Real-engine render proof** (Playwright headless Chromium,
  SwiftShader, local server serving this exact tree, zero page errors):
  - Default `index.html`: `__bgTest` = renderer **"wave-v2"**,
    webgl **false**, bgWebGL **false**, 13 bubbles; canvas pixel
    sampling 20,260/21,045 non-dark samples, 93 distinct color buckets,
    max brightness 667 — the soft 2D silk bands, lit and alive.
  - Opt-in `index.html?bg=webgl`: renderer **"wave-v3"**, webgl
    **true**, bgWebGL **true**, 17,495 non-dark samples, 150 buckets —
    the GL ribbon still works under the flag.

## Live verification (Dec 2, 2026)

- Merged over concurrently-landing main (polish batch 9, story gaps) and
  pushed: main `6b04ecb` (feature commit `6671e8e`, darek225 identity;
  remote head confirmed via `ls-remote`).
- Production `https://www.darekanderson.me/assets/interactive-bg.js`
  fetched after the push: sha256 `c4d16982326b3d01…`, **byte-identical**
  to the shipped file (`cmp` clean). That byte-identical file is the one
  render-proved above; a direct in-browser render against production is
  not possible from this VM (the egress proxy blocks Chromium's network
  stack — the standing environment limit every prior lane hit), so
  production proof = identical bytes + real-engine render of those
  bytes.

## State of production now

- **Default background on every page using `assets/interactive-bg.js`:
  the shipped V2 2D XMB wave** (silk bands + sparkles, palette clocks,
  month/time state, soap bubbles composited above), exactly as it
  behaved in the BG V2 + BG XMB ships.
- The V3 WebGL scene is available for iteration only, via
  `?bg=webgl` appended to any page URL (or `window.__bgWebGL = true`
  set before the script loads). Nothing else changed.
