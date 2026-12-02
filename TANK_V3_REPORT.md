# TANK V3 — POND / RIVER REDESIGN

Darek (Dec 2, 13:30 ET): the tank is cool, but kill the aquarium — no back
wall, no walls at all; a pond/river background that just gets murky; bumpy
ground that expands along and is seamless with the page; rocks redesigned to
actually look like rocks; logs stay, more branches; the "trees and mountains"
go; the tank label goes — just "click the water to feed them" somewhere.
Branch `tank-v3`, worktree `~/workspace/darekanderson-site-wt/tank3`.

## What changed

### 1. No aquarium (assets/fishtank.js, renderer)
- The murk-gradient backdrop quad (the "back wall" at z=-6.6) is deleted.
  The WebGL clear color already equals the fog color, so open water now
  fades into green-brown murk in every direction — no wall, no horizon
  line, no glass/box edges anywhere in the scene.
- The riverbed mesh runs x ±24, z -17..+7 — far past full-fog depth
  (fog saturates ~26 units out) — so the ground's own edges can never show.
- Page blend (assets/pass3.css): the `.tank-wrap::after` feather gradients
  run wider and softer (vertical fade 12%→19% top, 88%→81% bottom start,
  with a half-strength step at 6%/94%; sides 7%→10%), and the canvas's
  pre-load background is now a murk gradient (#3a4d2d → #202b1b) instead of
  the old azure, so even the unloaded state reads as water, not a blue box.

### 2. Bumpy ground (renderer)
- New `bedHeight(x,z)`: three low-frequency sine lobes over the sim's flat
  FLOOR_Y, troughs to -0.55, crests capped at +0.26 so the bed can never
  reach a resting fish (catfish floor clearance is 0.30) or a settled
  pellet. `floorMesh()` draws it as a 24×15 grid with per-vertex tint —
  troughs darker, crests lighter — over the existing leaf-litter texture.
- Settled pellets now draw at `max(sim y, bedHeight + 0.13)` so food rests
  on the visible bed instead of floating over a trough.
- Visual only: the sim keeps its flat floor; harness bounds unchanged.

### 3. Rocks that read as rocks (renderer)
- `rockMesh()` rewritten: the old 6-vertex squashed octahedron (faceted
  gem/mountain read) is gone. New rocks are subdivided icosahedra
  (42 verts / 80 faces) with smooth low-frequency radial displacement
  (factor 0.86–1.12, seeded per rock), y-squash 0.74, sunk into the bed.
- Per-vertex color: moss green blends in on up-facing verts (seeded,
  patchy), sediment lightening on the tops. Same collision spheres —
  what the fish avoid is unchanged.

### 4. Branches (sim + renderer)
- Logs unchanged (Darek likes them). Added to OBSTACLES (so collision and
  rendering stay in lockstep, as before):
  - a brush pile at back-left: 5 crisscrossed branch/twig capsules
    (r 0.06–0.10) around (-7.2, floor, -5.0);
  - one branch reaching off the standing snag;
  - one fallen branch lying on the bed, front right.
- HIDE_POINTS moved out of the open back water into the brush pile
  (5 points inside the tangle, offset from branch cores so the collision
  resolve can hold fish there).
- The stacked-cone "weed" plants are deleted entirely — those cones were
  the "trees". Replaced with 8 low weed tufts: short swaying blade
  triangles (0.45–0.95 tall) rooted in the bed near rocks and the pile.

### 5. Labels (index.html)
- Removed: the `THE TANK` sec-head (title pill + sec-note) and the
  `13 FISH · TEXTURED · MURKY RIVER ENERGY` tank-bar. Section now carries
  `aria-label="The tank"` (the labelledby target went away with the h2).
- Added: one hint, `<p class="tank-hint">click the water to feed them</p>`
  (Darek's exact words, lowercase as given), 12.5px, quiet teal at 82%
  opacity, absolute at the bottom-left edge of the tank wrap,
  pointer-events none. Styled in pass3.css next to the tank rules.
  No other copy changed.

## Preserved, verified
- Behavior sim untouched in logic: CRUISE / SCHOOL / HIDE / FEED /
  STARTLE / REST all run as before; click = feed (230 ms double-click
  disambiguation), double-click = startle, off-screen pause,
  reduced-motion static frame, `__tankTest` / `__tankCore` hooks live.
- `node tank-harness.js`: **11/11 PASS** — school band mean pairwise 1.21
  (60/60 in band), catfish resting 50/60 s, feed convergence 5.34 → 1.25,
  100% pellet mass eaten, all 6 shiners HIDE on bass arrival, startle peak
  3.34 vs 1.57 baseline, **0 collision/bounds violations in 19,358 steps
  (323 s), min obstacle clearance +0.010** — with the new brush-pile
  obstacles and hide points in place.
- Extra 5-seed sweep (300 s each, random feeds/startles): 0 violations on
  every seed, min clearance +0.010.
- `node tank-smoke.js`: PASS — renderer executes the full browser path,
  13 fish ranges, ~10,278 opaque + 498 blend verts/frame (up from 6,060:
  bed grid + boulders + branches).
- Headless Chromium (SwiftShader) render of the real band: open murk with
  no wall or box edge, undulating dark bed running off-frame, rounded
  mossy boulders, snag + logs + branches, school at the back branch,
  hint text quiet at the lower-left. Screenshot checked by eye before
  merge. (The brush pile sits deep in the murk at back-left by design —
  it's cover, and reads dim in a still.)

## Live verification
- Merged to main and pushed; production checks (timestamped in the
  completion message): `assets/fishtank.js` sha256 on
  www.darekanderson.me byte-identical to the shipped file; home HTML
  contains `tank-hint` + "click the water to feed them" and zero
  `tank-bar` / `tank-title` / "MURKY RIVER ENERGY" strings.
