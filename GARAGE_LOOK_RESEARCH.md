# GARAGE LOOK RESEARCH — the cluttered old garage workshop, from photographs

Phase 1 dossier for STORY GARAGE REALISM (Dec 3, 2026). Every claim
below traces to a photographic reference (saved in `garage2-research/refs/`)
or to a capture of the current page (`garage2-audit-before/`). No claim
rests on vibes.

## References

- **R1** `refs/ref1-pegboard-closeup.jpg` — pegboard wall close-up over a
  bench (Home Stratosphere, "1970s garage" feature,
  homestratosphere.com/garage-features-1970s/). Olive pegboard, worn
  tools, coiled hose, stained concrete wainscot.
- **R2** tool wall lit by a single hanging bulb (helrett.de,
  helrett.de/helmuths-persona/) — description from search index:
  pegboard packed edge to edge, rows of wrenches, multicolour driver
  rack, saws and a circular blade on the right, signs/stickers/papers
  taped among tools, bench below covered in jars/cans/tins, exposed
  beams, hanging cords, warm bulb light on dusty surfaces.
  (Download timed out through the proxy; description is from the
  image-search index record, flagged as such.)
- **R3** `refs/ref3-warm-cabinets.jpg` — two wooden cabinets crammed
  floor-to-top (letsrenovate.com/ideas/have-messy-garage/). Extreme
  density, items hanging off edges, boxes stacked on cabinet tops,
  worn painted drawer fronts.
- **R4** `refs/ref4-bench-clutter.jpg` — bench + pegboard from an estate
  listing photo (maxsold.com): bench surface covered with vise, power
  tools, open toolbox, jars, cans, boxes; pegboard dense with clamps,
  saws, pliers, ear defenders, blister packs; coiled extension cord on
  the wall; under-bench shelf with an overflowing cardboard box.
- **R5** mechanic's workshop wide shot (hemnet.se listing photo) —
  search-index description: orderly rows of tools by size on pegboard,
  shelf ABOVE the pegboard holding spray cans/bottles/jars, hubcaps and
  rally plates nailed to posts, paperwork pinned to a post, swing-arm
  lamp, concrete floor with leaf litter and dust.
- **R6** sunlit storage garage (news524media) — search-index
  description: daylight from a multi-pane door casting hard angular
  shadows, five-tier shelving packed with boxes, labels visible.

## What the photographs agree on

### Composition: found, not arranged
1. **Density is the realism.** In R2/R3/R4 the wall and bench surfaces
   are 70–95% covered. Empty surface reads as a stage set. Our page's
   board is mostly covered by sheets, but the room around it (164px
   gutters, the wall above/below the bench, the floor band) is ~95%
   empty — the single biggest gap between the page and the references.
2. **Clutter layers in three depths.** Foreground objects overlap the
   frame/shelf edges (R3's satchel and straps hang off the cabinet
   front; R4's bench items overlap each other), mid-ground is the work
   surface, background is the wall storage. Nothing sits in a neat
   single file: R4's bench has items at four different depths on one
   surface.
3. **Asymmetry and accident.** Boxes stack on TOP of cabinets (R3),
   one crate sits rotated against another, a hose coil is a big
   circular mass off-centre (R1). Items lean, drape and overhang.
   Symmetry and even spacing are the tells of a render.
4. **Vertical use of the wall.** R5: a shelf above the pegboard,
   plates/signs nailed high, cords hanging from beams. Real garages
   fill the wall top to bottom, not just the middle band.

### Pegboard and tools
5. **Holes are quiet; tools are loud.** In R1/R4 the pegboard holes
   are small, low-contrast texture; the eye goes to the tools. Our
   page's holes are large, dark and perfectly regular — they are the
   loudest texture on the page (audit G7).
6. **Ghost outlines and empty hooks.** R1's board carries rust-streak
   silhouettes where tools used to hang and rows of empty hooks —
   evidence of use over time. This is the cheapest realism cue there
   is: history.
7. **Tools are worn, not chrome-new.** Rust blooms on R1's brackets
   and saw, handles are dark with grime, metal is matte. Uniform
   bright cylindrical gradients read as clip-art.
8. **Tools cluster by family and size** (R2/R5: wrench rows, driver
   racks) but the clusters are interrupted by odd items — a sign, a
   photo, a certificate (R1's framed certificate, R2's Shell sign).
   Pure single-file columns of five tools (ours) don't occur.

### Materials and palette (sampled)
9. Dominant sampled colours across R1/R3/R4: warm ambers and worn
   wood browns — #977a40, #a47b4c, #926038, #7d5f34 — over deep
   shadow browns #191006 / #140d0a, with dusty highlights #ccc5b0 /
   #bfa887 (R4) and one cool note (R4's galvanised steel #6e7880).
   The current page wall (#46423a → #2b2823) is cooler and greyer
   than every reference; the references are amber-lit.
10. **Concrete shows drips, not blotches.** R1's wainscot: vertical
    drip streaks running down from the bench line, splatter fields,
    one dark stain with a hard top edge. Soft radial ellipses (ours)
    read as shadows, not stains.
11. **Cardboard is everywhere** (R3/R4/R6): tan boxes with tape strips
    and flap seams, on shelves, under benches, on cabinet tops. The
    current page has no cardboard at all.
12. **Wood is worn at edges**: bench tops in R1/R4 are dark,
    scratched, with a lighter worn front edge; drawer fronts (R3)
    are scratched painted wood with grime in the corners.

### Light
13. **One warm source, hard falloff.** R1 (fluorescent) and R2 (bulb):
    a bright pool at the source, steep falloff, corners near-black,
    hard shadows thrown by objects (R1's vise shadow, R6's angular
    door light). Nothing in the references is evenly lit.
14. **The pool lands somewhere.** Light pools on the bench and the
    board centre; the wall outside the pool is visibly darker and
    cooler. Our cone is a hard-edged trapezoid that stops mid-air and
    the wall's baked top-glow never changes with the mood (G4/G5).
15. **Dust lives in the beam**, sparse and tiny (R2's dusty surfaces),
    not as uniform 4px snow across the whole room.

## Colour targets adopted for the rebuild

- Wall base: warm concrete brown-grey, #4b4133 → #2e2519 → #211a11
  (warmer than the current #46423a → #2b2823, per finding 9).
- Light pool: amber #ffc478 at source, falling to nothing by 55%.
- Pegboard: keep the #735636 → #5d4430 family (it matches R4's board)
  but quiet the holes (finding 5).
- Cardboard: #b08d5a with #8a6a3e seams and a #d8c49a tape strip.
- Shadow floor: recesses to #171008 (references' shadow browns).

---

# GLITCH AUDIT — the current page, from captures

Method: `garage2-audit.js` (CDP, sandboxed Chromium, this worktree
served locally), captures in `garage2-audit-before/` at 1440 / 1280 /
1100 / 900 / 390 px, bright + dim moods, sway and parallax states,
drawer and reader states. Layout facts in `garage2-audit-before/facts.json`
(overflow: 0 at 390, −15 = scrollbar at desktop; 17 sheets everywhere).

- **G1 — Timeline sheets have no pins.** All six timeline sheets sit
  on the board unattached while every other sheet has a red pin.
  Mechanism (code-proven): `story-garage.css` hides the kit timeline
  dot with `.garage .timeline-entry::before{display:none}`; the sheet
  pin lives on the same `::before`, and the pin rule never sets
  `display`, so the none wins for timeline entries only.
  Evidence: `crop-timeline.png` (CPCC + Coding sheets, bare top edges)
  vs `w1440-bright-top.png` (title/contents sheets, pins present).
- **G2 — The light cone is a hard-edged trapezoid.** The clip-path
  polygon's straight diagonal edges and flat fade read as a paper
  cut-out laid over the wall; the cone also stops mid-air with no
  pool where it lands. Evidence: `w1440-bright-top.png`.
- **G3 — The pull chain hangs from nothing.** The bulb's cord reaches
  the ceiling; the chain starts at top:102px in open air beside the
  bulb, its dashed line reads as a zipper, and its PULL tag overlaps
  the board's top frame. Evidence: `w1440-bright-top.png`, `w390-top.png`.
- **G4 — Dim mood barely dims.** Bright vs dim differ mainly by the
  cone vanishing; the wall's baked-in top glow is part of the static
  `.garage` background and never responds, so "dim" reads as
  slightly-darker bright, not evening. Evidence: `w1440-dim-top.png`
  vs `w1440-bright-top.png`.
- **G5 — The bench floats.** The bench top is a thin plank on the
  wall plane; the legs are two flat rectangles with no floor, no
  contact shadow, nothing stored under the bench — it reads as a
  wall shelf with a toolbox sticker, 1,000px above the page's only
  floor. Evidence: `w1440-bench.png`.
- **G6 — Crates straddle the wall/floor seam in a black void.** The
  crate stack sits at the page's bottom-right, half over the floor
  band's top border, in 104px of featureless black gradient; the
  "oil spots" are two soft ellipses that read as shadows. The stack
  is also 1,300px from the bench it belongs with. Evidence:
  `crop-floor.png`.
- **G7 — Pegboard holes are the loudest texture on the page.** The
  board's holes are large, near-black, perfectly regular dots on a
  26px grid; the tools strip repeats them at 24px. Combined with the
  wall's own 62×118px tile grid (two competing regular grids), the
  room reads as graph paper. Real boards (finding 5) keep holes
  quiet. Evidence: `crop-tools.png`, `w1440-sway-mid.png` (the
  board's empty right column is a field of dots).
- **G8 — Tools are small, sparse, single-file, and two are wrong.**
  Five tools in a 597px strip with ~60px of empty board between
  each, all centred on one vertical line. The hammer's head renders
  as a T/mushroom (the claw path collapses at 52px), the wrench
  reads as a spoon (jaw notch invisible), and the saw's hang hook
  is at its left end while its sway pivot is at 50% — when it
  sways it rotates around its centre and the hook slides through
  its hole. Evidence: `crop-tools.png`, `w1440-sway-mid.png`.
- **G9 — The gutters are empty stage.** Left gutter: one 128px
  shelf with three small cans at the very top, then 5,000px of
  bare tiled wall. Right gutter below the tools: the same. Real
  garages fill the wall (findings 1, 4). Evidence:
  `w1440-bright-full.png`.
- **G10 — Repetition reads on the sheets.** Every sheet has the
  identical pin (same highlight), identical curled corner (same
  24px gradient), identical shadow stack, and rotations within
  ±1.1°. Individually fine; as a set of 17 it reads as one stamp
  applied 17 times. Evidence: `crop-timeline.png`.
- **G11 — Parallax slides the crates across the floor seam.**
  `.gr-crates` is in the parallax decor set, so the stack drifts
  ±6px against the seam it already straddles (G6), and the shelf /
  tools drift while their wall shadows (baked into their own
  backgrounds) drift with them but the room's light doesn't —
  minor, but it cheapens the effect. Evidence: mechanism in
  `story-garage.js` (decors set) + `w1440-parallax-corner.png`.
- **G12 — Dust motes are uniform snow.** Ten identical 4px blurred
  dots on fixed animation paths, distributed over the whole room
  height including below the bench — reads as a screensaver, not
  dust in a beam (finding 15). Evidence: `w1440-bright-top.png`.

Checked and NOT defects: drawer/lid sync works both directions
(facts: open→lid→closed→sheet button→open); reader opens/Esc-closes;
chain toggles `mood-dim` (facts `dim:true`); 390px overflow 0;
sheets count 17 at every width; crates/shelf/tools hide at their
documented breakpoints (facts w1100/w900).
