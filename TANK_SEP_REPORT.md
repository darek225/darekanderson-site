# TANK SECTION SEPARATION — the tank gets its own room

Darek (Dec 2, 23:15 ET): "the fish tank should be separate from the ps3."
Branch `tank-sep`, worktree `~/workspace/darekanderson-site-wt/tanksep`.

## Before: why the tank read as part of the PS3 section

The tank section (`#tank`) wore the `era-aero` band paint: `--bandbg:
linear-gradient(180deg,#bfe6f7,#e8f8ff)`, a light Frutiger Aero gradient.
That broke the separation twice over, both proven before any change:

1. **The band never bled.** `.era-band`'s full-bleed trick is
   `box-shadow: 0 0 0 100vmax var(--bandbg)` + `clip-path: inset(0 -100vmax)`.
   A gradient cannot be a box-shadow colour, so the declaration was invalid
   for this band and silently dropped — computed `box-shadow` on `#tank`
   read `none`, while the solid-colour bands (doors: `rgb(0,128,128) 0 0 0
   1280px`) bled edge to edge. The tank's paint stopped at its ~1180px
   column and the fixed XMB wave canvas showed on **both sides** of the
   band for its full height. Pixel proof (before capture, tank centred):
   left of frame `#0d102c`, right of frame `#090916`, far-left a visible
   wave sliver `(21,27,72)` — the wave room, not band paint.
2. **No break above.** The band directly above is the gloss hero
   (`--bandbg: transparent` by design), so the wave ran continuously from
   the PS3 section straight through the tank's surroundings: one room.

## After: a dark room of its own

New file `assets/tank-section.css` (linked from index.html immediately
after tank-window.css), everything scoped to `#tank`:

- **`--bandbg` is now a solid** — `#0a0d1a`, the wall's darkest tone — so
  the bleed shadow paints again and the wave is covered edge to edge for
  the band's whole height. The wave still runs behind the gloss band and
  the rest of the page; it no longer runs behind or beside the tank.
- **The wall** (layered gradients on the section box): a deep
  indigo-charcoal fall, lit at the top (`#1b2038`) through `#12162a` to
  the `#0a0d1a` base — the tank-window lane's sampled room palette (left
  `#111430`, right `#262a40`, corners `#050713`) taken down into a wall;
  the murk-green light the water casts on the wall around the window
  (a restrained radial spill, `rgba(96,168,148,.17)` at centre, gone by
  70%); a faint cool room light from above.
- **Edges:** a 1px lit top edge (`rgba(168,188,236,.15)`) where the wall
  meets the wave room above, and a shadow gathering at the wall's base
  (`#tank::after`, 20px, sized to sit inside the bottom padding — the
  frame's lower rail ends 28px above the section's bottom edge, so it
  never touches the window).
- **Rhythm:** padding 26/30 → 42/46px (34/38 at ≤700px), so the wall
  reads as a place around the window. Neighbours unchanged: transparent
  gloss/wave above, teal Win95 doors below — both breaks now read at a
  glance.

After-capture pixel proof (same sample points): left of frame `#090c19`,
right `#0a0d1a`, far-left edge `#0a0d1a`, above-frame wall `#272f4a` —
the wall, edge to edge, no wave anywhere in the band.

**Untouched, as ordered:** `fishtank.js`; the frame/glass/rivets in
tank-window.css (not one byte); the hint, still exactly "click the water
to feed them"; click-to-feed (capture-harness proof on the new build:
pellets 0 → 5 through the frame, `elementFromPoint` = tank-canvas,
startle logged, pellets held 5 → 5); the Arcade page's separate tank
instance (no `#tank` markup there; nothing in this lane reaches it).

## Header theme decision: a new theme, `sh-tank`

The section-header MAP pointed `#tank` at `aero` (Frutiger Aero glass) —
the gloss family the tank just left. Inheriting the neighbour above
(`ps3` = no rules, the original pills) was the other option and was
rejected: it would keep the tank visually continuous with the PS3 band,
which is the thing Darek asked to end. So the tank gets a fitting theme
of its own, in the room's language: dark indigo bar
(`rgba(23,28,51,.96) → rgba(11,14,28,.96)`), steel border and mark
(the frame's `#46536e` / `#4a5a76 → #2c3648`), near-white type, the
water's teal for the current item (`#14524a` / `#7fd4c8` / `#eafffb`),
and the system's gold `.hot` via the `background` shorthand, per the
section-header lane's standing rule. Paint-only, same (0,2,x)
specificity discipline as every other theme.

Proof (section-header-capture.js, its tank expectation updated
`aero` → `tank`): all 11 themes land — `tank: theme=tank (want tank)`,
link contrast 4.59; portrait themes land, portrait overflow 0;
reduced-motion kills the cross-fade; the stripped run (no
section-header CSS/JS) still yields the original pill header
(`hook=false, class=kit-top, radius=999px`) — the no-JS contract is
intact. The capture's facts.json + theme-tank.png were refreshed;
the other theme shots were restored (clock noise only).

## Polish interplay: nothing flagged

`polish-loop.css` / `polish-loop.js` were not edited. The section keeps
its `era-aero` class **purely as a cascade hook** — the polish program's
tank passes are keyed to it, and the channels this lane took (section
`background`, `padding`, `--bandbg`) are channels none of those passes
write. Checked by name: caustic pools 18/47/84/125 (`.tank-wrap::before`,
`.era-aero::before`), hint arrival 236 + sonar 203, the neutralised 250
(still neutralised on the new build: `:target` wrap shadow reads `none`
in the tanksep capture), frame lights 302/303 (selectors and the frame's
box-shadow channel untouched), press 299's successor path via 303.
Suite result on this tree: **polish-loop 676/0** — identical to main.
**Zero passes broken; the polish queue owes nothing for this lane.**
(The batch-18 queue head, pass 33's impaired shadow half, is
`.era-doors`-scoped and unrelated.)

## Verification (this tree)

- tank **11/11** · harness2 **235/0** · harness3 **39/0** · bg **61/61**
  · home-polish **29/29** · polish-loop **676/0**
- 390px portrait: document overflow **0** (capture harness), rails at
  11px, hint legible inside the frame.
- No-JS (script execution disabled, `#tank` anchor): the wall, frame,
  murk canvas placeholder and hint all render from CSS/HTML alone —
  screenshot checked by eye.
- Captures: `tank-window-captures/tanksep-*` (desktop, portrait, fed,
  startled, target, facts) via the tank-window lane's harness.
- Harness note: section-header-capture.js silently exits if its Chrome
  profile dir (`/tmp/chr-shx`) doesn't exist when the sandbox wrapper
  opens it — pre-create it before running. Not a site defect.

## Live proof

Merged to main at `7e90056` (feature commit `36d6727`; origin/main had
advanced one commit mid-lane — the idle-gen round-2 report — merged in
cleanly, no site-code overlap). Verified on the merged tree before push:
tank 11/11, harness2 235/0 (four clean runs; two isolated 233/2 readings
landed while a neighbouring lane's Chrome probe was saturating the
shared CPUs — the documented frame-starvation flake family; the failing
checks' names were not captured during the flake and no clean run has
reproduced them), harness3 39/0 on the pre-merge tree.

Production, via Python requests on the first poll after push:
`assets/tank-section.css`, `assets/section-header.js`,
`assets/section-header.css` and `index.html` all serve **byte-identical**
(sha256) to the shipped files at www.darekanderson.me. Live.
