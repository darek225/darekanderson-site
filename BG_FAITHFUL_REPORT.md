# BG FAITHFUL — faithful PS3 XMB wave rebuild

Status: SHIPPED behind the `?bg=webgl` opt-in (also accepts `?bg=faithful`). The default renderer is unchanged (wave-v2). Darek's lived verdict decides any default swap.

Code: `assets/bg-faithful.js` (new, self-contained module) + a lazy-load opt-in branch in `assets/interactive-bg.js`. No bubble layer and no lens/composite plumbing (per the Dec 2, 17:20 ET amendment, the faithful frame is wave + particles + backdrop only; the site's remaining bubble drawing is a separate lane's concern and is untouched by this module).

Spec source: `~/workspace/research_notes/ps3-xmb-background-rendering-20261202-2209/report.md` and the Nagare documentation it cites (docs only; no Nagare code was consulted or lifted — the implementation is written from the documented parameters).

## Architecture (theirs → ours)

| Firmware stage | Our implementation |
|---|---|
| Spring-mass sim on PPU, fixed 60 Hz | CPU sim in JS, fixed-step accumulator at 60 Hz, render interpolation between steps |
| FFD field drawn to a lattice texture, read back 1 frame late | Analytic field evaluated on CPU into the same 8×4×4 core lattice, expanded to 11×7×7, crossfaded at the clock wrap |
| SPU tricubic B-spline warp of the 361 points | Same warp on CPU (361 × 64 taps), standard cubic B-spline basis |
| spline.elf bicubic surface, 128×128 verts | WebGL2 vertex shader evaluating the bicubic B-spline from a 19×19 RGBA32F control-point texture (clip space computed on CPU, as the firmware does) |
| lines shading into an R+G buffer, ONE,ONE additive | Wave pass into an RGBA16F target, additive, no depth (see deviation 5) |
| Composite + per-frame tone LUT + glare pyramid + display | Same pass structure as fullscreen shader passes |
| particles.elf flakes + glints, emitted from wave vertices | CPU particle system emitted from a CPU mirror of the same surface; two instanced additive passes (flakes, glints) after glare |
| 24 month day/night DDS textures | Site palette substitution (deviation 1) |

## Spec → implemented parameters

### Spring sim (fixed 60 Hz)
| Parameter | Spec | Implemented |
|---|---|---|
| Points | 19×19 = 361 | 361 |
| Springs | 1- and 2-away neighbours, along/across | yes |
| Rest length | 0.306001 | 0.306001 |
| Tension | 0.25 (×10 for 2-away) | 0.25 / 2.5 |
| Hash-noise perturbation | 0.0998587, hash x=(n<<13)^n, y=x(x²·15731+789221)+1376312589, h=1−(y&0x7fffffff)/2³⁰ | exact |
| Integration | p += v·TIMESTEP·0.0001, TIMESTEP=2 | exact |
| Damping | 0.0001 | 0.0001 |
| Pinned end | y=END_Y·(0.5·sin(11(r/19+t))+0.5), END_Y 0.4; z=END_Z·0.5·(cos(15(r/19+t))+1), END_Z 0.2 | exact (deviation 6) |
| First point | v += (TIMESTEP·0.02, 0, 0) | exact |
| Smoothed clock | moves 10%/step toward the wall clock | exact |
| Anchor widening | s(x)=1.3−cos((x−P)π/2)·(1−smoothstep(clamp((x−P)/5,0,1))), P = FFD PARAM 1 | exact |

### FFD + warp
| Parameter | Spec | Implemented |
|---|---|---|
| Field x | 1.3X²+0.2X−0.15 | exact |
| Field y | 0.24·(tanh(X−0.5)+1)·(sin2T+3)·e^(−0.0001T)·sin(7.85X−2.5T−1.25) − sin(0.25T)/2 + e^(−50(X−0.833333(sin(0.1T)+0.2))²) + sin(T−6.28Z)/8 | exact |
| Field z | 0 | 0 |
| Clock | T=10×clock, +0.12/s at TIMESTEP 2, wraps at 100 (~14 min), 200-frame crossfade (share −0.005/frame, alpha=smoothstep(share)) | exact |
| Lattice core | fpo×SCALE1 + OFFSET, SCALE1 (5.67726, 1.00077, 1), OFFSET (0, −0.469999, 0) | exact |
| Expansion | 11×7×7, indices −1.. clamped to edges | exact |
| Warp | u=(p−OFFSET)/SCALE1; q=clamp(u,0,0.999)×(8,4,4); result=(u + tricubic sum)×SCALE2 | exact |

### Surface + camera
| Parameter | Spec | Implemented |
|---|---|---|
| Surface | uniform bicubic B-spline, 16×16 spans × 8×8 = 128×128 = 16,384 verts | exact (96×96 under the mobile guard) |
| Span/local mapping | span (iy/8, ix/8), t=(iy mod 8)×16/127, s=(ix mod 8)×16/127 | exact |
| Normal | cross(∂t, ∂s), unnormalised, clip space | exact (normalised in shader for the documented e·n use; see shading note) |
| Edge fade | v=f(ix)·f(iy), f(i)=min(1, 10·min(i,127−i)/127) | exact |
| Model POS | base (−7.67933, −1.08844, −6.40287); day-cycle sets POS X −8.2 | exact |
| Rotation | axis (−0.994157, 0.0867576, 0.065364), 18.1208° base / 10° night, preset-blended | exact |
| Camera | eye (0,0,2), fovy 53° (2.00569=1/tan(26.5°)), documented MVP rows for 16:9 | exact at 16:9; projX=2.00569/aspect otherwise (deviation 13) |

### Shading (wave pass)
| Parameter | Spec | Implemented |
|---|---|---|
| light | (FRESNEL·m·FresLUT.r + BRIGHTNESS·m·FresLUT.g·s)·v | exact |
| m | \|e·n\|/\|pos\| × MIPMAP BIAS (~1.87) | exact; n normalised for e·n — this reproduces the report's captured medians (m 0.075, \|e·n\|·m 0.034) |
| FresLUT | 512×1; red 0 to texel 14, peak 252 at texel 29, gone by 115; green 255 throughout | procedural texture with that shape |
| Stripes | OFF (THINNESS=1) | off; the s(m) brightness factor reconstructed per deviation 4 |

### Presets (10 keys: 00,01 night; 05,07 yoake; 11,13 day; 17,19 higure; 23,24 night; 4 h smoothstep transitions, 2 h holds)
| Preset | BRIGHTNESS | FRESNEL | MIPMAP BIAS | EXPOSURE | FFD PARAM 1 | SCALE2 | ANG ROT | Glint glare |
|---|---|---|---|---|---|---|---|---|
| day | 0.701917 | 0.638971 | 1.86707 | 1.05 | −1.33509 | (3.2, 1.27579, 2.88782) | 18.1208° | 0.201367 |
| yoake | 1.12108 | 0.463044 | 1.86707 | 1.1 | −1.34164 | base (2.82755, 1.27579, 2.88782) | 18.1208° | 0.180536 |
| higure | 1.06 | 0.501002 | 1.75802 | 1.2 | −1.83395 | (3.2, 1.2, 3) | 18.1208° | 0.187480 |
| night | 0.9 | 0.52 | 1.86707 | 1.41 | −1.83395 | (3.2, 1.2, 3) | 10° | 0.159705 |

All values verified live via `__bgFaithfulTest.params()` for the day and night pins (see Evidence). POS X −8.2 in all day-cycle sets. W (tone white) 0.999878 in all four day-cycle sets (deviation 10). Capture pins: `?bgpreset=<name>` and `?bgtime=HH:MM` URL overrides exist for testing only.

### Composite, tone, glare
| Parameter | Spec | Implemented |
|---|---|---|
| Composite | L = backdrop×(top/bottom gradient) + light×(left/right gradient 0.847→0.925) | exact (backdrop gradient exponent 1.2 is part of the substitution) |
| Tone | y=x(1+x/W²)/(1+x) at EXPOSURE×(1.0079L − 1/16), per frame | exact (closed form in shader; the −1/16 black offset is kept — it is what makes the night wave golden-dark) |
| Gamma | 1 (≥720p) | 1 |
| Dither | 0–7 hash tile pre-tone, subtracted in display | exact (same integer hash family) |
| Glare mask | (y−0.738857)·y/(8·min(y,1)) | exact |
| Glare source | ×8 at 128×540 | ×8, 128 wide, height scaled (deviation 15) |
| Pyramid | 128×64 + 5 halvings | 6 levels, heights scaled to canvas |
| Gaussian | per-channel σ (1.23888, 1.43176, 1.55787), taps \|k\|≤⌊3σ−1⌋ | exact |
| Accumulate | geometric weights from GLARE LEVEL 1.10245, SUM POW 0.557478 | exact (finest = LEVEL²/Σpⁱ, coarser ×p) |
| Order | particles after glare | exact |

### Particles
| Parameter | Spec | Implemented |
|---|---|---|
| Pool | 2,049 (firmware observes ~2,034 alive) | 2,049 desktop / 1,024 mobile; measured alive 2,023–2,044 |
| Bursts | p=0.479115 × 16/frame (~7.67/frame) | exact |
| Sweeps | 6%/frame, 100+80r births walking left along a line | exact in form |
| Birth velocity | cone 51.8695° around vertex velocity, reversed w.p. 0.173899, speed max(√(\|v\|·0.19·(1+0.282567r)), 0.15064), zscale 0 | exact |
| No-birth | vertex moved <0.0001 | exact |
| Aging | 0.00285223×(1±0.493003) → life 235–692 frames | exact |
| Alpha | min(life,0.02)·50·(1−max(life−0.94,0)·16.6667), plateau 92% | exact |
| Update | dt 0.0088883; friction 0.030551; gravity −6.8e-05; brownian scale 0.225311; wind scale 0 (base) | exact |
| Constant noise | 3 LCGs (s=s·16807 mod 2³², seeds 0x98756161/0x21324889/0x82181158) reseeded per frame → same vector per particle every frame | precomputed per index, exact sequence |
| Spin | ω=(sin(2π·0.37L), cos(2π·0.17L), cos(2π·0.31L)); q += ½(ω⊗q)·(2.74)/60; new particle inherits the slot's previous quaternion | exact |
| Death | life ≥0.99999 or outside (−10,−10,−12)–(10,10,7) | exact |
| Flakes | matcap specular pow 35.2904 / coeff 74.74, lambert ×8, exposure 0.0390458; DoF sizes mix(mix(0.0536, 0.0772, nearCurve), 0.874062, farCurve); focus near 6.12435→7.44365 (pow 2.47206), far 12.8327→16.77 (pow 1.83324); facing opacity 1−(1−\|V·n\|)^1.33319; shape edge (ρ−(0.45−0.6345b))/(0.1+1.269b) | exact except matcap texture (deviation 9) |
| Glints | camera-facing, size ×5.44386×\|n·H\|^35.2904, falloff exp(−4.44·ρ^0.99), per-preset glare factor | exact |
| Textures | no star/cross texture exists | none used |

### Colour + time
Month day/night texture pairs cross-faded with the bottom-up tanh wipe z=(v+1−m/10)(0.1+0.0444(m−15)²), share=(1−tanh(z))/2, MonthTime=fract(month)×30; day window w(c)=(1+tanh(a(c−600)))/2·(1+tanh(b(1800−c)))/2 on the 0–2400 clock; NightDayBlend smoothsteps 04–06 / 18–20; two moving glows on the day side. All implemented as documented, fed by the palette substitution (deviation 1). NIGHT WHIT BIAS 0.513834 is a texture-side constant of the unpublished night textures and has no separate role in the substitution.

## Deviations (each deliberate, with expected visual cost)

1. **Month DDS textures → site palette substitution.** The 24 month day/night texture pixels were never published. Our `paletteXmbAt`/`paletteAt` hues feed procedural backdrop gradients (top/bottom, day/night pairs, next-month pair for the wipe, two moving glows, wave tint). Cost: backdrop colours are the site's hue family, not the console's exact theme art. Backdrop lightness is part of the substitution (day 30%/42%, night 3%/6%): the tone curve's −1/16 black offset crushes the documented wave light (median ~0.03) to black over a near-black backdrop — measured in the first captures — while the firmware's backdrops are full theme colours sitting above the offset.
2. **FFD readback delay omitted.** The firmware reads the lattice one frame late; we use the current frame's lattice. Cost: none visible.
3. **Lattice warp on CPU** instead of the SPU, same math. The basis weights are the standard cubic B-spline basis (the matrix printed in the Nagare docs is transposed; the docs' own text resolves to the standard basis). Cost: none.
4. **Stripe factor s(m) reconstructed.** THINNESS=1 turns the stripe pattern off, but s still scales the brightness term. s is inferred from the report's anchors (≈½ for m≤⅛, ~1/50 at m=⅜, 0 beyond) as a smooth falloff. Cost: brightness-term falloff shape is approximate between the anchors.
5. **Float targets instead of the 8-bit R+G encode.** The firmware packs light as R=light·32 + G=light·2 (decode R/32 + G/2); we render into RGBA16F and read the float directly. Cost: none (strictly more precision; no banding).
6. **END_Z factor.** The task spec text omitted the 0.5 in the pinned-end Z term; the RE docs carry z=END_Z·0.5·(cos(15(r/19+t))+1). Docs followed.
7. **Flow-grid input.** On the console the 32×16 flow grid is driven by icon wind / controller input. Web substitute: pointer movement stirs the grid. All other update terms are as documented.
8. **Emission sampling.** Births sample a 32×32 CPU mirror decimation of the same B-spline surface instead of all 128×128 vertices. Birth distribution and velocities are the surface's own; cost: none expected.
9. **Flake matcap → fitted thin-film palette.** The iridescent matcap texture is unpublished; a procedural thin-film-style palette stands in. Specular pow/coefficient, lambert weight, exposure, DoF sizing, shape and facing terms are the documented values. The near/far darkness terms are implemented in the documented apparent-size attenuation form. Cost: flake hue play is an approximation of the original matcap.
10. **Tone white W.** All four day-cycle parameter sets carry W=0.999878; the base file's 0.899181 is unused. Implemented per the day-cycle sets.
11. **Cold start.** The firmware boots from a settled state; our sim pre-rolls 600 steps (10 sim-seconds) before the first presented frame so the wave starts at full amplitude. Cost: ~0.1–1 s one-time CPU on first opt-in frame (device-dependent).
12. **Reduced motion.** The site's reduced-motion path calls `renderScene` synchronously once at load, before the lazy faithful module can arrive, so reduced-motion + opt-in shows the fallback renderer's static frame in the correct palette/preset colours. The faithful pipeline itself is step-driven and renders a correct single static frame when called. Fixing this fully would require preloading the module for reduced-motion users, which contradicts the lazy-load design.
13. **Aspect adaptation.** The MVP is authored for 16:9. Other aspects keep the 53° vertical FOV (projX = 2.00569/aspect): wider screens see more wave, narrower screens crop horizontally — the standard fixed-vertical-FOV behaviour.
14. **Mobile guard.** Below 640 px width: particle pool 1,024, surface 96×96 (6 samples/span). All parameters and pass structure unchanged.
15. **Glare resolution scaling.** Source/pyramid heights scale with canvas height (the documented 128×540 / 128×64 are the 1080p instances of the same proportions). Weights and sigmas are unchanged.
16. **Flake shape radius.** The documented edge formula is applied to ρ=length(vC) with vC∈[−1,1] across the quad (disc edge at 0.45 of the quad as the formula states). An earlier build halved ρ and produced square bokeh; fixed and re-captured.

## Evidence (captures in `bg-faithful-captures/`)

- `site-day.png` / `site-night.png` — the real site, `?bg=webgl&bgpreset=day|night`, background canvas grab, merged tree. `__bgTest.renderer` reports `"wave-faithful"`; draws 30; alive 2,027 (day) / 2,030 (night); zero page errors.
- `sa-day.png` / `sa-night.png` — standalone module harness (site palette stub), 150/90 driven frames.
- `sa-seq0.png`, `sa-seq1.png`, `sa-seq2.png` — sequence 20 sim steps apart; measured mean absolute pixel difference 6.79 and 7.16 (of 255) between consecutive frames — the sim motion is visible and continuous. Day↔night difference 53.68.
- Default check (same runs): `/` without the flag never loads the module; renderer reports `"wave-v2"`. No-WebGL2 check (getContext stubbed to null): the faithful path declines and the existing renderer carries the frame.
- `bg-harness.js` on the merged tree: **61 passed, 0 failed**.
- Preset parameters read back live match the table above for day and night pins.

## Performance

- Draw calls per frame: **30** (firmware: 37; ours folds the extra copy into the pyramid chain).
- Module-only frame cost, 960×600, SwiftShader (CPU GL) on this shared 1.5-CPU VM: **median 4.1 ms (day) / 2.9 ms (night)**, p90 ~39–55 ms including multi-step sim bursts. On the full site page under the same VM the frame budget is dominated by the page's own media workload, not this module. On any real GPU the passes are small fullscreen quads plus one 16k-vertex draw.
- Sim + particles are CPU: 361 points × springs, 361 × 64-tap warp, ~2k particles — well under 1 ms/step on desktop hardware.

## Ship state

- Branch `bg-faithful` → merged to `main` behind the flag. Default renderer untouched (verified above).
- Live verification: production `assets/bg-faithful.js` and the hook in `assets/interactive-bg.js` byte-compared against the merged tree after deploy (hashes recorded in the lane log).
