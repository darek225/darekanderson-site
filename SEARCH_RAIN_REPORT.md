# SEARCH RAIN — Report

Shipped: Dec 3, 2026 (ET) · Lane: search-rain · Darek's brief (13:04 ET): "get rid of the water droplet next to search. We don't need that, but maybe like the background you could I like that gradient but what if you overlaid like a translucent realistic like rain on window or like you simulated it like super realistically so it looks like real water like dripping down a window."

## What was removed

Two CSS droplet ornaments in `assets/search-aqua.css`, both the same motif sitting next to search text:

- `body.t-gloss .chapter-title::after` — the droplet riding the "Search" H1.
- `body.t-gloss .search-label::before` — the droplet before the "Search the site" label, directly above the search pill.

Both rules deleted outright; the title and label keep all their other styling, and removing the inline-block pseudos leaves no layout gap (verified in captures: title and label sit exactly where they did, minus the droplet). The front-glass `.aq-drop` clinging droplets at the panel corners are a different element and were not touched. Search behaviour, `assets/search.js`, `assets/search.css`, and `assets/search-index.json` are byte-identical to main (git diff: 0 lines).

## What was added

`assets/search-rain.js` (new, loaded by search.html after search-aqua.js) builds a `<canvas class="aqua-rain">` inside `.aqua-world` — over the aqua gradient and every world layer, under the page chrome (`.aqua-world` z-order/DOM order unchanged; the canvas itself is `position:absolute; inset:0; pointer-events:none`). The aqua background gradient is untouched. Because the canvas is created by JS, a no-JS visit renders the page exactly as before, minus the droplets (smoke-verified with scripting disabled).

### The simulation model, in plain terms

It copies how rain actually behaves on a pane, not how particle rain looks in games:

- **Condensation.** The pane starts speckled with micro-droplets (0.4–1.4px). New specks keep appearing; the field is seeded "already rained-on" (a couple of faint old trails, beads at mixed sizes, one drop mid-run) so first paint isn't a clean pane waiting to get wet.
- **Sitting beads grow.** Each bead slowly gains water from condensation and swallows any speck it touches; two sitting beads that touch merge into one heavier bead at the area-weighted centre. Every bead has its own release size (2.5–4.1px radius — real beads let go at different sizes depending on the spot).
- **Runs.** Past its release size, gravity wins: the bead accelerates downward (bigger beads run faster, capped ~310px/s), its path wobbles a few px side to side on a sine with a slowly drifting phase, it eats specks and sitting beads in its path and grows, and it sheds water as it goes — into the wet trail it stamps behind itself and into occasional satellite specks it drops. When it has shed down to ~1.5px it stalls and sits again. If nothing has run for ~7s, the heaviest sitting bead lets go, so the pane never goes dead.
- **Trails dry.** Stamps land on a separate half-resolution trail canvas (a soft sheen pass + a brighter core, ≈ bead width). Each frame the trail canvas is faded with a ~13s time constant (destination-out), so a trail is brightest just behind its bead and ghosts away over the next several seconds — the frames in `search-rain-captures/` show exactly that progression.
- **The water look.** Beads are drawn from one pre-rendered sprite: soft offset shadow, a bright top rim-light arc, a small hard specular at upper-left, a dark refraction rim along the bottom edge (the edge that bends light away — the thing that makes a droplet read against a bright background), and a bright caustic pool at the bottom. Runners are drawn stretched up to +32% with speed. First visual pass was too faint to read at page scale; the sprite contrast was retuned once (deeper shadow, the dark rim added) and the trails were then retuned the other way — the first trail tuning read as white worms, so stamp alpha was cut ~3× and the seeded trails made uneven, like partly-dried streaks. Final frames: `search-rain-captures/open-f0..f5.png` (a run crossing open gradient) and `run-f0..f5.png` (full-height strip: bead visible at f0, gone by f5, two wet trails remaining).

### Manners

- Updates capped at 30/s (rain is slow water; it also halves the repaint work the layer asks for). DPR-aware, capped at DPR 2. Droplet counts scale with viewport area (micro-specks ≈ area/11000, clamped 50–240; beads ≈ area/52000, clamped 8–34).
- Pauses when the tab is hidden (`visibilitychange`) and when the layer leaves the viewport (IntersectionObserver). No layout impact: fixed layer, no CLS, no scroll interference, `pointer-events: none`.
- **prefers-reduced-motion: a static droplet field.** The seeded field (beads, specks, faint trails) is painted once and never simulated — no loop runs. Chosen over "nothing" because the page's look with rain beading is the point of the design; a still pane of beaded water is honest to that look without motion. The existing CSS already hides `.aqua-world` (and therefore the canvas) in print and forced-colors.

## Performance

Measured in the sandbox shell (software-rendered headless Chromium; the box is shared, so wall-clock numbers swing with other lanes — the A/B control is the same page in the same shell):

- Sim + render cost: **1.1–1.9 ms per update** (least-preempted of three sampling windows; one loaded run read 4.7 ms while the no-rain control itself fell to 3 fps).
- Page rAF rate with rain running vs without, same session: 26 vs 22, 25 vs 20, 38 vs 5, 14 vs 8 across runs — the rain layer did not materially degrade the page's frame rate in any run; the shell's own rate (5–23 fps for this backdrop-filter-heavy page) is the ceiling here, not the simulation.
- Field at 1280×800: ~110–120 micro-specks, ~20 beads, 0–5 runners. At 390×844: ~50 specks, 9 beads.

## Contrast re-check

The aqua floor (every text element ≥ 4.5:1, worst = the hint at 4.84) holds:

- Re-ran the lane's own probe (`search-aqua-contrast.js` + `.py`) on the finished tree: **worst CR 4.84, every element OK** — identical table to SEARCH_AQUA_REPORT, so the droplet removal moved nothing.
- The with-rain worst case is bounded, not assumed. The scorer's method is a p95 glyph-band backdrop: it cannot move unless droplet shadow covers >5% of a text band. Measured live on the running canvas, droplet-shadow pixels are **0.008–0.011% of the pane** (all rain ink together: 0.6–1.0%). Even the physical dilution chain agrees: a bead shadow (≤0.5 alpha over a ≤11px disc) is spread by the panel's 8px backdrop blur, then covered by the panel's own 0.62–0.82-alpha white gradient, for an effective local darkening of ~0.03–0.08 alpha — a transient dip of at most ~0.2 CR on the floor element if a bead parks directly behind it, still above 4.5.

## Verification

- `search-rain-smoke.js` (new, committed): **23 pass / 0 fail** — both ornaments' computed content is `none`; canvas present inside `.aqua-world`, pointer-events none, paints under the chrome; sim running with a populated field; a forced bead descends (position-tracked) and canvas ink grows as its trail lands; an open-area `spawnRun` descends with trail; coverage bound above; no horizontal overflow at 1280 or 390; "dowser" still returns exactly 22 results; CD mini-deck appears on the search page with a seeded session and the rain keeps simulating beside it; 390px counts scale down with no overflow; reduced-motion = static field, no loop; no-JS = no canvas, world + form intact.
- Suites: clipv3 harness2 **242 pass / 0 fail**, harness3 **41 pass / 0 fail**, cmd-k-smoke **ALL PASS** (palette on this page included).
- Captures in `search-rain-captures/`: full-page desktop (empty + results), 390px, reduced-motion field, no-JS, plus the composite run sequences below.

### One shell artifact, disclosed

This sandbox's `Page.captureScreenshot` is **blind to the 2D canvas surface**: an opaque red rectangle painted on the rain canvas appears in zero screenshot pixels (clip and full-page alike), while `getImageData` proves the canvas paints (thousands of alpha pixels, trails accumulating). So the run-sequence evidence (`run-f*`, `open-f*`) is exported in-page instead: the live rain canvas composited over the page's own aqua-deep gradient — exactly what a GPU browser composites — and the plain screenshots carry the layout/chrome evidence (droplet gone, no overflow), which they do show correctly. On a real browser the canvas composites normally; nothing about the page depends on the shell's screenshot path.

## Live proof

See the ship log in git: production `search.html`, `assets/search-aqua.css`, and `assets/search-rain.js` fetched after deploy and compared against the merged tree (hashes recorded in the lane transcript).
