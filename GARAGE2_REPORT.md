# STORY GARAGE REALISM — shipped Dec 3, 2026

Darek's verdict on round 1 (Dec 3, 00:27 ET): "pretty good… some
glitches… not as realistic as I want… doesn't have that really cool
cluttered old garage workshop feel… do more research on that look and
come up with something a little more unique and better looking."

Process: Phase 1 research dossier + glitch audit (committed first, as
the gate), Phase 2 rebuild. Dossier: `GARAGE_LOOK_RESEARCH.md`
(photographic references in `garage2-research/refs/`, sampled palette,
12 numbered findings). Captures: `garage2-audit-before/` (pre-build)
and `garage2-audit-final/` (shipped build), both from
`garage2-audit.js` (CDP, sandboxed Chromium) at 1440/1280/1100/900/390.

## The glitch list (from the audit — all fixed unless noted)

- **G1 — Timeline sheets had no pins.** All six timeline sheets sat
  unattached while every other sheet had a red pin. Mechanism,
  code-proven: the garage CSS hides the kit timeline dot with
  `.timeline-entry::before{display:none}`; the sheet pin lives on the
  same `::before` and the pin rule never sets `display`, so the
  `none` won for timeline entries only. Fix: a scoped override
  restores `display:block` (and strips the kit dot's black ring) for
  timeline sheets. After: CPCC wears the red pin, Coding with AI a
  brass one (`garage2-audit-final` timeline crops vs before).
- **G2 — Hard-edged light cone.** The clip-path trapezoid read as a
  paper cut-out and stopped mid-air. Fix: cone edges feathered
  (blur), widened, and a new `.gr-pool` layer lands the light as a
  warm pool across the board top.
- **G3 — Pull chain hung from nothing.** It started at top:102px in
  open air. Fix: the chain now runs from the ceiling (top:0, 148px
  line) down past the socket to the PULL tag.
- **G4 — Dim mood barely dimmed.** The wall's top glow was baked
  into the static `.garage` background and never responded. Fix: the
  baked glow came out of the wall; dim now kills the pool (0.14),
  collapses the cone (0.10) and glow (0.16), tightens the shade to a
  near-black vignette, and the bulb goes ember-orange. Bright vs dim
  finally read as work-light vs evening.
- **G5 — The bench floated.** Thin plank, flat rectangle legs, no
  shadow, nothing stored. Fix: 30px top with a worn front edge and a
  pooled cast shadow on the wall, an H-frame stretcher between the
  legs, a steel bench vise at the left end (the references' front-
  and-centre object), a shop rag draped over the front edge, and the
  toolbox tilted −0.5° with scratch highlights in its paint.
- **G6 — Crates straddled the wall/floor seam in a black void.**
  Fix: the floor band is now textured concrete (grain, an expansion
  joint, irregular oil stains, a faint reflected light pool), the
  stack moved inboard with a contact shadow under it, and the
  parallax no longer slides it across the seam (G11).
- **G7 — Pegboard holes were the loudest texture on the page.**
  Holes are now smaller, lower-contrast, and embossed (offset
  highlight layer) on both the board and the tool strip; the wall's
  competing 62×118px tile grid is gone entirely — warm concrete with
  faint form lines, drip streaks and splatter (`.garage::after`).
- **G8 — Tools small, sparse, single-file; two drawn wrong.** The
  strip is wider and staggered (per-tool offsets break the centre
  line); tools scaled up ~18%; the hammer's collapsed claw path was
  redrawn as a real poll + curved claw; the spoon-wrench is now a
  ring-end wrench with an open notch; the saw's sway pivot moved to
  its actual hook (6% instead of 50%, so the hook no longer slides
  through its hole). Added: an empty peg hook, a ghost wrench
  outline (the grime silhouette a removed tool leaves — research
  finding 6), and a coiled extension cord.
- **G9 — Empty gutters.** New left storage zone at mid-wall: a
  plank with a taped cardboard box and a tall can, hose coil
  hanging below (research findings 1, 4, 11). Hides with the shelf
  at ≤1279px.
- **G10 — Seventeen identical stamps.** Pins now vary (brass on
  every 3rd sheet, smaller on every 4th), curls vary, and sheet
  rotations widened from ±1.1° to ±1.8° (attribute-only edits).
- **G11 — Parallax slid the crates across the seam.** Crates are
  excluded from the parallax decor set (one-line JS change;
  story.js untouched).
- **G12 — Dust was uniform snow.** Ten 4px motes room-wide → six
  2–3px motes inside the beam only.

**Build-phase defect found and fixed:** the new cord coil's first
class name collided with the bulb cord's `.gr-cord` rule and painted
an opaque black box over the hammer (probe-proven: computed
`background: rgb(20,16,12)`, out of flow at the strip top). Renamed
to `.gr-cordcoil`; strip re-probed clean
(`garage2-audit-final/probe-strip.png`).

**Not a defect:** the reader captures in both before and after sets
show compositor banding — the headless screenshot racing the fixed
reader's own scroll. Identical in the pre-build captures, so it is a
harness artifact, not the page; the reader opens, focuses CLOSE, and
Esc-closes in both runs.

## What "more real" is made of (mapped to the dossier)

Density at the edges (findings 1/4), history marks — ghost outline,
empty hooks, drip streaks (6/10), cardboard (11), a vise and draped
rag on the bench (R1/R4), warm amber palette sampled from the
references (#977a40/#a47b4c family; wall warmed from #46423a→#2b2823
to #4b4133→#241c11), one warm source with hard falloff whose pool
lands on the board (13/14), quieter pegboard under louder tools (5).
Still 2.5D layered CSS/SVG — the no-JS constraint stands and nothing
in the dossier beat it within that constraint.

## Hard constraints — verified

- **Content parity: exact.** Programmatic diff vs origin/main's
  story.html: 146 text lines both sides, ZERO dropped, ZERO added;
  link lists identical. (HTML changes are decor elements and
  `--rot` attribute values only.)
- **story.js untouched** (git confirms: story.html, story-garage.css,
  story-garage.js only). The one JS change is the parallax selector.
- **Interactions:** chain toggles dim (facts `dim:true`), drawer/lid
  sync both directions, sway, reader open/Esc — all exercised by the
  audit run on the shipped build.
- **No-JS:** script-disabled run — 17/17 sheets visible, 6/6
  keepsakes open, full text (`garage2-nojs.js`).
- **390px:** overflow 0; decor zones hide at their breakpoints.
- **Suites on the final tree:** story-gaps ALL PASS · harness2
  235/0 · harness3 39/0 · bg 61/61 · tank 11/11 · polish-loop
  676/676 · home-polish 29/29.

## Live proof

Pushed to main at `a6d9ee7` (feature `cda3744`). The Vercel webhook
missed the push (production kept serving the round-1 bytes through
10 polls / ~9 min); an empty darek225 re-trigger commit (`71e09c2`)
landed the deploy, and production matched on the first poll after:

- `story.html` — production sha256 == shipped (Python requests)
- `assets/story-garage.css` — production sha256 == shipped
- `assets/story-garage.js` — production sha256 == shipped
