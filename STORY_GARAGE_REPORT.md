# STORY GARAGE — shipped Dec 2, 2026

Darek's verdict (Dec 2, 19:12 ET): the story page was "very linear… a
pinboard but it kind of just looks like a cartoon." He asked for a dingy
garage: a pinboard wall with tools hanging on it and old crap around,
all his information on the sheets pinned there, some of it more
interactive than a sheet, "real atmospheric and kind of realistic," 3D
only if it helps.

**Recovery note.** This lane is the recovery of a lane that died in a
runtime restart. The original lane left the full build uncommitted in
the worktree (story.html rewritten, new assets/story-garage.css +
assets/story-garage.js, zero commits, no report). Audit verdict: the
build was structurally sound and content-complete; it shipped after the
six fixes listed below. Feature commit `b17dee3`, merges `c12fd21` +
`4094b18` (darek225 identity). Captures in `story-garage-captures/`.

## Approach gate: 2.5D, no Three.js escalation

The layered build (CSS room, gradient-shaded SVG tools, pegboard board,
one bulb rig) was captured and graded against the brief. It reads as a
place, not a cartoon: tools carry cylindrical metal gradients and drop
shadows, sheets have pins, curled corners and paper grain, the bulb
throws a visible cone with dust in it, and the room relights when
dimmed. The wall was the weak element (clean warm-brown tile); the
recovery pass fixed that in CSS. A Three.js room would have cost the
page its no-JS completeness for no read the captures were missing, so
it was not built. The kit's SECTIONS / ON THIS PAGE panels still sit
between the board and the bench — shared site furniture, left as-is.

## Fixes made on recovery (audit of the partial work)

1. **Tools strip overlapped the sheets.** `.gr-tools` was a child of
   `.board`, positioned over the title sheet and the PLATE 01 photo.
   Moved out to a direct child of `.garage` — it now hangs on its own
   pegboard strip on the wall in the board's right gutter (measured
   clear of the board at desktop widths; hidden ≤1150px).
2. **Board hugged the left wall.** The researcher chapter's inherited
   max-width left a ~280px dead wall strip on the right. Chapter is
   centred in the room now; board, bench, study and contact sheets all
   share one centre line.
3. **Wall too clean.** Base desaturated from warm brown to concrete
   grey-brown, block joints softened, four soft stain blotches added,
   inset shadow deepened. Still CSS gradients — no image assets.
4. **Bench legs read as a goalpost** (posts + bottom rail). Rail
   removed; two posts remain.
5. **Invented gag text removed.** The dead lane's CSS stamped
   "BEST VIEWED AT 800x600" under the contents sheet via `::after` —
   copy that exists nowhere on the site, wrong era for this page.
   Deleted; the contents sheet's curled corner is back.
6. **Mid-width breakpoint.** Tools strip now hides at ≤1150px (was
   1080px) so it can never clip the board's frame at in-between widths.

## Content mapping (old page → board object)

Programmatic parity check against the pre-garage page: **zero text
lines dropped, zero links dropped.** Additions are functional labels
only ("PULL", "TOOLBOX · DETAILS", and the pointer line "The case file
is in the toolbox drawer on the bench below."). Colophon: the parallel
colophon-removal lane landed on main mid-merge; the one merge conflict
was resolved by keeping main's colophon-free "Contact / Get in touch."
heading inside the garage's contact sheet — no colophon text remains
anywhere in story.html.

| Old element | Garage object |
|---|---|
| THE RESEARCHER opener + doodle | Title sheet, full width, board top |
| Contents spread | Contents sheet (pinned) |
| PLATE 01 photo (red truck) | Pinned board photo; album plate viewer kept |
| Right Now / How I Work / Off the Clock | Story-block sheets |
| THE BACKSTORY + stop jumper | Board label + steel-washer stop chips |
| Six timeline stops | Timeline-entry sheets, 2-column board grid |
| Keepsakes: band, swim, MET, CPCC, AI | Stay inside their stop sheets, verbatim |
| Keepsake: the landscaper | **Toolbox drawer** on the workbench (its DETAILS button and the toolbox lid both drive it) |
| Thesis paragraph | Thesis sheet, full width |
| Tail (CPCC line + resume CTA) | Tail sheet |
| From The Study (2 entries) | Sheets on the wall below the bench |
| Contact chapter | Contact sheet (colophon-free, per above) |
| Desert photo (in Coding with AI) | Pinned photo inside its sheet; plate viewer kept |

## Interactions (2–3 environmental, plus the inherited set)

- **Pull-chain light**: the bulb's chain toggles bright work-light ↔
  dim evening; glow/cone/shade and the sheets themselves relight
  (aria-pressed, focus-visible ring, swing animation).
- **Tool sway**: hammer, wrench, screwdriver, pliers, saw hang on the
  wall strip and sway when the pointer brushes them.
- **Toolbox drawer**: the landscaper's case file lives in the bench
  toolbox; lid and the stop's DETAILS button are one state, synced.
- **Sheet reader**: every sheet has a READ tab that pulls it forward
  into a focus-managed dialog (Esc/backdrop close, focus restored);
  keepsakes inside a pulled sheet expand in place.
- **Parallax**: light glow, cone and decor drift a few px against the
  room on fine pointers; sheets never move. Inherited and untouched:
  stop-chip jumper + timeline thread (story.js), album plate viewer.

## Discipline

- **No-JS**: verified on a settled DOM — 17/17 sheets visible, 6/6
  keepsakes open, all text present. The DOM ships complete; every
  garage behaviour is an enhancement layer.
- **Reduced motion**: dust drift, sway, chain swing, drawer animation
  and parallax all off (verified: dust animation-name computes to
  none under emulated reduce).
- **390px**: board goes single-column, tools/shelf/crates hide, room
  crops to the board; zero horizontal overflow; chain reachable.
- **AA**: sheet text inherits the album build's verified pairs (worst
  5.46:1, DEBORING_REPORT); new text is cream on the dark board/room
  (board label, foot-nav) in the same verified family.

## Verification

- Custom CDP smoke (sandboxed Chromium, fetch-served worktree):
  desktop interactions all pass (chain toggle + aria, toolbox sync,
  sway, reader open/close + focus, READ tab per sheet = 17/17,
  keepsakes collapsed by story.js), 390px overflow 0, zero page
  errors. Two mid-run failures were fixed-sleep races in the smoke
  script itself (partial DOM reads under sandbox load); both were
  re-proven with readiness-polled probes, including the no-JS run
  above (17/17 on a settled DOM).
- `story-gaps-smoke.js`: ALL CHECKS PASS, before and after the merge.
- Suites on the merged tree: bg 61/61, tank 11/11, harness3 FAIL 0,
  polish-loop 556/556, home-polish 29/29. harness2: 230 pass / 8 fail —
  all 8 are the pre-existing tagline checks for the robot-dogs line
  Darek ordered removed (baseline 225/8; this lane adds none).

## Live proof

Pushed to main at `4094b18`. Vercel's webhook missed several pushes in
this window (a sibling lane's re-trigger commit, `22b47bc`, names the
same miss); once that deployment landed, production serves the shipped
bytes exactly — verified Dec 2, 2026, 20:09 ET:

- `story.html` sha256 `d498a1b8…` (production == shipped == origin/main)
- `assets/story-garage.css` sha256 `a9205ed3…`
- `assets/story-garage.js` sha256 `0189d8be…`

Captures: `story-garage-captures/` — desktop top / timeline / bench /
toolbox-open / dim mood / reader, mobile top / timeline.
