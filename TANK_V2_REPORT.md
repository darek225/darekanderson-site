# FISHTANK V2 — Bass Pro / murky river rebuild

Darek (22:19 ET, Dec 1 2026): "textured PS2 fish swimming in a tank with branches in it like a Bass Pro Shop or murky river, and it should actually be 3D, they should have real behavior."

Scope: `assets/fishtank.js` rewritten (the tank's JS + its procedurally generated assets only). Integration untouched: same `#tank-canvas` in the Aero band, no window chrome, CSS feathered edges, click-to-feed, off-screen pause, reduced-motion static frame, `window.__tankTest` / `window.__tankCore` hooks kept compatible (extended, not broken).

## What the tank is now

**13 fish, 6 species**, each a low-poly tube body (7 profile stations × 8 sides) with tail/dorsal/anal/pectoral fins, built per-frame on the CPU into texture-grouped WebGL draw arrays (~6,060 opaque verts/frame, ~10 draw calls).

| Species | n | Size (len) | Role |
|---|---|---|---|
| Largemouth bass | 1 | 2.9 | the anchor — big, slow, cruises low/back |
| Bluegill | 3 | 1.25 | mid wanderers |
| Trout | 1 | 1.7 | mid, faster |
| Koi (orange) | 1 | 1.6 | mid, the color pop |
| Shiners | 6 | 0.62 | schooling baitfish |
| Channel catfish | 1 | 2.2 | bottom dweller, rests on floor and on the log (barbels included) |

**PS2 textures** — all canvas-generated at runtime (no image files), 256×128 fish maps / 128–256 surfaces, sampled NEAREST so they stay chunky: bass gets olive gradient + dark lateral stripe + scale arcs; bluegill gets vertical bars, blue gill flap and an orange breast; trout gets speckles + pink lateral band + red spots; koi is white with orange blotches; catfish is mottled blue-grey; shiners are silver with a gold lateral line. Every fish map has a painted eye + gill curve. Surfaces: streaked bark with knots, mossy rock, leaf-litter floor.

**Environment** — the decor is built from the *same* collision table the fish avoid, so visuals and physics can't drift apart: a fallen log resting on the floor with two branch stubs, a standing snag with a branch, a mid-water back branch, 5 rocks, weed cones at the edges + two foreground framing clusters. Water reads murky river: green-brown fog (heavier than v1, rebalanced so the bass stays readable), dark olive backdrop gradient, 70 drifting particulate motes, 3 slanted god-ray shafts with slow alpha sway, a small bubble stream off the log.

## Behavior (the headline)

The sim core is pure JS with a seeded RNG — no DOM — and is exported via `module.exports` when loaded in Node, so behavior is asserted over state, not vibes.

States per fish:
- **CRUISE** — waypoint wander inside a per-species depth band, smooth acceleration-limited steering.
- **SCHOOL** (shiners) — boids cohesion/alignment/separation around a drifting school waypoint; school-school separation holds ~2 body lengths; the school eases away as the bass approaches (baitfish drift) and the waypoint picker prefers spots >5.5 from the bass.
- **HIDE** — a shiner within 2.5 of the bass darts at 92% max speed to the nearest of 5 hide points by the branches; exits after the bass is >4.0 away for 1.2 s.
- **FEED** — click drops 5 pellets (single click is delayed 230 ms so a double-click can be a startle instead). Pellets sink, rest on the floor, dissolve if stale. Interested fish target their nearest pellet with arrival slowdown, bite it (mass shrinks per bite, size by species), chew-pause, repeat. Competition is emergent: nearest arrive first, 35–46 bites and 5–7 pellets fully eaten per harness feed event. The catfish only joins if food lands within 3.4 of it.
- **STARTLE** — double-click: fish within 4.6 burst directly away at up to max speed, decaying over ~2–3 s.
- **REST** (catfish) — sits at a rest spot (floor / on top of the log), repositions to a nearby spot every ~15–30 s at an amble.

Swimming itself: tail/body wiggle is procedural, phase speed and amplitude scale with actual velocity; fish pitch to their vertical velocity and **bank (roll) into turns** from measured yaw rate. Obstacle avoidance is steering-level (repulsion inside a lookahead margin) backstopped by a hard resolve (iterated push-out + bounds clamp; a push that would drive a fish through the floor slides horizontally — the under-log wedge case). One geometry bug was found and fixed by the harness: the original back branch left a corridor behind it narrower than the bass; the branch moved forward so the corridor fits.

## Harness results (`tank-harness.js`, deterministic seed, 60 fps fixed step)

ALL 11 CHECKS PASS (run twice):

- School: 60/60 one-second samples with ≥4 shiners schooling; mean pairwise distance 1.16, in band (0.7–5.0) 60/60.
- Catfish: at rest 45/60 s (75%, bar was 60%).
- Feed: mean distance to food 5.79 → 0.88 within 2.5 s; 100% of pellet mass consumed within 20 s; 7 pellets fully eaten, 35 bites.
- Hide: all 6 shiners in HIDE within 1.5 s of the bass being placed next to the school.
- Startle: mean shiner speed 1.40 baseline → 3.23 peak within 0.6 s (bar: 1.8×), back to 1.24 after ~4.6 s.
- Collisions: **0 violations in 19,358 steps (323 s)** — every step, every fish checked against all 11 obstacle volumes (clearance ≥ −0.03 tolerance; observed minimum +0.010) and the water bounds.
- Robustness sweep (seeds 1, 7, 999, 55555, 2026, with random feeds/startles): 0 violations on every seed; school in-band 28/30 to 45/45 samples per seed.

Renderer smoke test (`tank-smoke.js`, stubbed DOM/WebGL): the real browser path executes — texture painters, geometry builders and frame assembly run clean; 13 fish ranges, 6,060 opaque + 498 blend verts per frame, test hooks live.

## Perf

13 fish, ~6.5k verts/frame, ~11 draw calls, textures ≤256² generated once at load, canvas backing stays at 0.6× CSS width with `image-rendering: pixelated` (v1 discipline, and it sells the PS2 look). Sim cost is trivial (13 fish × 11 obstacles). Pauses off-screen and when the tab hides; `prefers-reduced-motion` settles the sim for 2.5 s and renders one static frame.

## Flagged, out of scope

The caption bar under the tank in `index.html` still reads "8 FISH · FLAT SHADED · EST. 2003 ENERGY". The tank now has 13 textured fish, so that line is stale — but `index.html` is outside this lane's scope (tank JS + assets only) and copy changes weren't authorized here. Parent/Darek call: suggested replacement "13 FISH · TEXTURED · MURKY RIVER ENERGY" or similar.

## Live verification

Pushed to main `0297a3c` (tank commit `c744af0`). At **22:31 ET, Dec 1 2026**, production `https://www.darekanderson.me/assets/fishtank.js` returned HTTP 200 at **42,303 bytes — byte-size identical to the shipped file** — with the v2 header marker ("Fishtank v2 — Bass Pro / murky river aquarium") and 15 sim/species marker hits (`createSim` / `SCHOOL` / `catfish`). Harness + smoke both re-run green on the merged tree before pushing. Visual verdict (murk level, texture read at page scale) still needs eyes in a real browser — no screenshot path exists from this lane.
