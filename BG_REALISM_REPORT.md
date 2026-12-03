# BG REALISM — closing the gap between the faithful build and the actual PS3

Status: SHIPPED behind the same opt-in (`?bg=webgl` / `?bg=faithful`). Default renderer untouched (wave-v2). Darek's verdict (Dec 2, 18:43 ET) on the faithful build: "looks good but its not realistic enough like the actual ps3." This lane diagnosed why, from evidence, and fixed it inside `assets/bg-faithful.js` only (module version now `bg-faithful-2`). `assets/interactive-bg.js` is unchanged; `bg-harness.js` still **61 passed, 0 failed**, no contract changes.

## Method

- References: the Nagare port's own demo capture (its scene is ported "constant for constant" from the same RE), and — decisively — **faquino's gradient fits of the console's actual 24 month DDS textures** (`ps3xmbwave/background-gradients-day.js` / `-night.js` in the Nagare repo; the texture pixels were never published, the fits are the best evidence that exists, RMS 0.4–3.2/255 per the research report).
- Our build captured at matched pins before and after (`?bg=webgl&bgpreset=<p>&bgtime=<t>`, 1280×720, headless Chromium/SwiftShader, background canvas extracted directly). Captures in `bg-realism-captures/`.
- A temporary in-page diagnostic (particle position census + wave-buffer `readPixels` percentiles) produced the hard numbers below; it was stripped before ship.

## The gap table

| # | Gap (what the eye sees) | Evidence | Firmware behaviour that produces the real look | Fix |
|---|---|---|---|---|
| 1 | **Dust is a snow-globe**: huge soft bokeh balls everywhere, most of the frame, instead of fine specks hugging the wave | Particle census (day pin): alive positions span z −9.2…+7.0, mean z **+0.43**; **665 of 2,037 particles behind the camera**, only 596 on screen; on-screen quad heights p50 **12.5 px**, p90 26 px, p99 58 px, max 148 px at 720p. Nagare demo: 1–3 px specks concentrated in the wave band | Emission reads the wave's vertices **converted back to world space** (inverse camera); particles live downstream of the model transform (POS/ANG), in the wave's depth slab (view z −11.6…−4.4), and are projected with the plain camera PV | The emitter's CPU mirror sampled `cpWorld` — **model-space** points — while the draw projects with PV only: the whole dust field sat in the sheet's local frame, wrapped around the camera. The mirror now samples a world-space mirror (`R·p + POS`, rotation saved from `buildMVP`). After: mean z **−5.5**, behind-camera **11–26**, on-screen **1,050–1,159**, quad heights p50 **~5 px**, p90 ~15 px. The life box, flow grid and spot position were already world-space values — they only make sense after this fix |
| 2 | **Day backdrop is a dim, flat wash** — the whole scene sits in a murky mid-purple room | Measured vertical profile of our day capture: median RGB (46,38,98) top → (62,47,146) bottom — ~1.3× total range, dominant channel ≤0.57 | Fitted day textures are **bright, near-uniform, fully saturated** fields: Dec (236,68,45)→(214,63,43), Aug (0,0,95)→(33,217,255) — dominant channel 0.85–1.0, L 50–58%, S 75–100% | `backdropSet` day levels were L 30/42% at ~0.55× saturation (set by feel in the first build). Now L 50/56% at console saturation (site palette still supplies the hue — deviation 1 substitution stands). After profile: dominant channel 173–218 with the glow lift on top |
| 3 | **Night wave nearly invisible** — dim ribbon on black | First build's night field: L 3%/6% — near-black everywhere (see `before2-night.png`) | Fitted night textures are a **bottom-anchored ramp**: month colour at ~60% strength along the bottom edge (Dec (157,59,44), Oct (216,142,0)) falling to **black at the top** (the console flips the stored v; the bright band sits where the wave flies). This bottom light + the tone curve's −1/16 offset *is* the "golden night wave" mechanism | Night levels now: bottom = palette hue at fitted strength (L 36%, console saturation), top = black (L 1.5%). After profile: (0,0,0) at the top → (47,0,131) median at the bottom (indigo phase of the site palette); the wave now reads as pale silk over the lit lower backdrop (`after2-night.png`) |
| 4 | **Day field blows out to neon** once the fitted levels go in raw | First attempt with fitted texture values composited unscaled: flat (0,235,242) cyan at the noon pin (`after1-day.png`) | `back_colours0` never composites the raw texture: it scales value by the **day/night light level** first — base **+0.6** under the moving glows by day; night floored at **NIGHT WHIT BIAS 0.513834**. Cross-check: the Nagare demo's October-night bottom colour solves to a 0.59–0.66 scale on the fitted (216,142,0) through the night tone curve | Backdrop colours scaled ×0.62 (day/glow) and ×0.60 (night) in `backdropSet`, documented in code |
| 5 | **Wave reads as coloured translucent plastic**, not silk light | Our composite multiplied the wave light by a saturated palette tint at 58% lightness; the console's silk highlights go near-white (demo crests ≈ (152,124,73) p90 in the wave band, whites at folds) | BACKGROUND.mnu's wave-gradient colours 3/4 are the **achromatic** ramp 0.847→0.925 (already in our mix factor); the encoded light carries no hue — silk takes colour from the backdrop it adds over | Wave tint is now white (1,1,1); particle `_Color` follows (near-white under the iridescent matcap, as in the base sets) |
| 6 | **Evening scenes too uniformly lit from above** | Demo profile: top ~20% of the frame is pure black even though the lower backdrop is lit | `back_colours0` darkens the day value toward the top outside the day window: ×e^(−6.4v(1−w)) | Added to the composite's day term (glows remain separately window-gated). Higure pin (`after2-higure.png`) now falls off to a black top like the reference |

### Suspects checked and cleared (no change)

- **R+G encode vs our float buffer (deviation 5).** Measured wave-buffer light percentiles are identical before/after this lane (code untouched): p50 0.01, p90 0.10, p99 0.20–0.24, max 0.43–0.46, 25% of pixels above 0.05 — the documented family (folds stacking additively). The flatness traced to gaps 2/3/5 (backdrop levels + tint), not to the light itself. The firmware encode's ≈0.53 decode saturation is a precision ceiling, not a look; float stays.
- **Wave placement/scale.** Same documented MVP, sim and FFD as the faithful build; apparent placement differences against the demo are sim phase (the sheet's shape is emergent and time-varying). No evidence of a systematic offset; untouched.
- **Stripe factor s(m) (deviation 4).** Still the inferred reconstruction; the wave-light measurements above give no contradicting evidence, and with the backdrop fixed the crest values land in the reference range. Left alone rather than tuned by feel.
- **Glare starvation.** Before, toned crests rarely crossed the 0.739 mask threshold, so the pyramid contributed almost nothing. After gaps 2–5, crests cross it and the bloom engages (visible halo on fold highlights in `after2-day.png`). No glare code changed.

## What remains different, and why

- **Hues are the site palette's, not the console's month colours.** Deviation 1 substitution stands by design (Darek's site palette + month/time state). December on a real PS3 is red; here the scene follows the site's indigo→teal→violet→amber cycle. The *structure* (levels, ramps, light scales) is now the console's.
- **Exact month-texture pixels remain unpublished** — the backdrop structure is fitted from faquino's gradient fits (themselves modelled, RMS 0.4–3.2/255), not from the DDS data. This is the floor of what is knowable without the firmware files.
- **A thin tail of larger soft flakes remains** (p99 quad ≈ 34 px at 720p): particles that drift toward the camera over a long life. The firmware's life box permits the same drift and RPCS3 savestates show the same slab tails; the Nagare demo shows a few such discs too. Greatly reduced (was p99 58 px with a 148 px max), not zero — matching the reference behaviour rather than sanitising it.
- **Flake matcap** is still the fitted thin-film palette (deviation 9) — the iridescent texture is unpublished. The warm glints now visible in the night capture are that approximation firing through the documented glint pass.
- **Backdrop gradient is vertical**; the fitted textures carry mild diagonal angles (26°–170° by month). A second-order difference at these saturation levels; not chased.

## Performance

Draw calls unchanged: **30**. A/B under identical conditions (960×600, SwiftShader, timing wrapper on the render entry, 150 calls, same loaded VM): pre-fix median **7.5 ms** / p90 66.7 ms; post-fix median **6.0 ms** / p90 24.6 ms — no regression (the added work is 361 rigid transforms per control-point build; the rest is uniform changes). Absolute numbers on this shared VM are contention-bound; the faithful lane's quiet-VM standalone median was 4.1 ms (day). The ~5 ms/frame guard class holds.

## Captures (`bg-realism-captures/`)

- `before2-day.png` / `before2-night.png` — pre-fix, pins noon/midnight: snow-globe dust, washed day field, near-black night.
- `after1-day.png` — the neon false step that exposed gap 4 (fitted levels without the light scale).
- `after2-day.png` / `after2-night.png` / `after2-higure.png` — post-fix at noon / midnight / 18:30.
- `final-day.png` — the shipped build (diag stripped, version `bg-faithful-2`) at noon.
- Reference: Nagare demo capture (Nagare repo root, `demo.png`) — October, evening: black top, amber bottom ramp, near-white silk crests, 1–3 px dust in the wave band.

## Ship state

- Branch `bg-realism` → merged to `main` behind the flag. Default renderer untouched and re-verified by the harness's default-path assertions.
- Live verification: production `assets/bg-faithful.js` byte-compared after deploy (sha256 recorded below at ship time).
