# STUDY PSYCHEDELIA — report (2026-12-02)

Task: rebuild study.html in 1960s Psychedelia, per Darek's on-sight pick of
`~/workspace/study-style-examples/psychedelia.png` over the Dreamcore /
Cassette / Raygun mockups. Branch `study-psychedelia`, worktree
`~/workspace/darekanderson-site-wt/studypsych`. Feature commit `7ef2874`,
merged and pushed to main at `2545d89` (darek225 identity throughout).

## What shipped

- **New skin:** `assets/study-psychedelia.css` (loads last on study.html,
  same slot the scholastic skin held). `assets/study-scholastic.css` is
  deleted; only study.html ever referenced it (grep-verified). No colophon
  exists on the page and none was re-added.
- **study.html changes are head-only** (3 lines): Shrikhand added to the
  Google Fonts link, skin link swapped, theme-color `#f7f1e3` → `#f6ecd4`.
  Body markup is byte-identical.

## Build vs the mockup

The mockup's division of labor is the build's: **the poster is the frame,
the text is the quiet inside it.**

- **Poster frame:** the page column itself becomes the poster — cream
  ground `#f6ecd4`, navy border with printed keyline rings (magenta /
  paper / navy box-shadow stack) and a soft drop shadow on the wall.
- **Masthead:** deep-navy band (`#131c52`) with a sunburst fan
  (repeating-conic rays), pink/blue corner glows, and starfield dots.
  "From The Study" is set in Shrikhand with a pink→orange gradient fill,
  cream stroke, and a teal misregistration drop-shadow. The gloss sits in
  cream italic on the navy (13.58:1). The swirl divider under it is an
  inline SVG flourish (magenta vine, orange sun, green dots).
- **Contents** becomes a poster bill: cream plate, navy border, magenta
  outline ring, ✶ ornaments flanking the Shrikhand CONTENTS label, dotted
  magenta leaders (apparatus carried over from the scholastic build).
- **Entries are poster bills** stacked in the collage, each with a
  full-bleed billing strip in its accent color carrying the bill number
  (`01 · THE BOOK`, `02 · ESSAYS`, `03 · OFF THE CLOCK` — numbers are the
  pre-existing catalog apparatus), an accent keyline ring, and a slight
  alternating rotation (−0.3° / +0.35° / −0.25°) that settles as the
  scroll-reveal fades them in. Accents: book = deep blue, essays =
  magenta, off the clock = teal.
- **The book is the centerpiece:** the Universal Schematic title sits on
  a sunburst panel (cream / soft-pink rays, worst-ray contrast 10.84:1)
  flanked by two peacock-eye discs (pure CSS radial gradients), exactly
  the mockup's arrangement.
- **Vibrating pairs live only in decoration** (masthead glows, sunburst,
  keylines, leaders). Every text surface is a calm plate or the deep navy
  band — see the contrast table.
- **Reading plates:** drawers are pale cream (`#fdf3dd`) with an accent
  spine; body type stays PT Serif; liquid lettering (Shrikhand) is
  display-only: page title, entry titles, section heads, contents label,
  nav brand. Note: Shrikhand as served by Google Fonts has a natural
  forward slant in its letterforms (verified with a bare-page render —
  font-style computes `normal`); it reads as poster swagger and is
  contained to display sizes.
- Contact footer gets the same masthead treatment (its opener is the
  shared component). Plate viewer overlay restyled to the poster palette
  (navy veil, cream frame, magenta buttons).

## Content mapping (nothing invented, nothing dropped)

Presentation-only rebuild; every content element carried over 1:1:

| Before (scholastic) | After (psychedelia) |
|---|---|
| Opener: FROM THE STUDY / title / gloss | Masthead band, same words |
| Contents apparatus (6 rows) | Poster-bill contents, same rows |
| No. 01 Universal Schematic + drawer (quote + excerpt + xref) | Bill 01, sunburst title panel, drawer plate, same words |
| No. 02 Essays and discourse + drawer (6 xrefs) | Bill 02, same words |
| No. 03 Off the clock + PLATE 01 + drawer | Bill 03, plate in poster frame, same words |
| LATEST + empty notice | Subhead + dashed-magenta plate, same words |
| FROM THE FIELD NOTES log (5 + all) | Subhead + slip list, same rows |
| Contact chapter + foot nav | Bottom-bill masthead + list, same words |

Proofs:
- **Visible-text parity:** extracted visible text of old vs new
  study.html — 105/105 lines identical. Only link diffs are the skin
  swap and the font addition.
- **Excerpt byte-parity:** the Introduction excerpt paragraph matches
  `~/workspace/goals/universal-schematic-book-rewrite/files/the-universal-schematic-v2.html`
  exactly (724 chars, string-equal after tag strip/entity decode). It
  also appears verbatim in the live production HTML (grep count 1).

## Contrast table (computed, WCAG ratios)

| Pair | Ratio |
|---|---|
| Ink `#26153f` on paper `#f6ecd4` | 14.16 |
| Ink on plate `#fffaf0` | 16.00 |
| Ink on drawer plate `#fdf3dd` | 15.09 |
| Cream on masthead navy `#131c52` (gloss, labels) | 13.58 |
| Title gradient low end `#ff6aa9` on navy | 5.99 |
| Title gradient orange `#ff9a3c` on navy | 7.55 |
| Cream on magenta `#b01368` (nav active, essays strip) | 5.69 |
| Cream on teal `#0b5e50` (off-the-clock strip) | 6.54 |
| Cream on orange strip `#a34a08` (contents numbers are orange-on-cream: 5.05) | 5.05 |
| Magenta on paper (essays title, labels) | 5.69 |
| Teal on paper (off-the-clock title) | 6.54 |
| Deep blue `#17456e` on paper (book accent, links) | 8.46 |
| Navy title on sunburst worst ray `#f7c8dd` | 10.84 |
| Muted `#5c4a72` on paper / plate (captions, dates) | 6.67 / 7.54 |

All text pairs ≥ 4.5:1; display pairs ≥ 5.69:1 before the cream stroke.

## Discipline verification (sandboxed Chromium, real fonts loaded locally)

- **Captures** (`study-psych-captures/`, tool `study-psych-capture.js`):
  `desktop-front.png` (full page), `desktop-entry-open.png` (book drawer
  open — excerpt plate readable inside the poster), `mobile-front.png` +
  `mobile-viewport.png` (390px), `reduced-front.png`, `nojs-front.png`.
- **390px:** horizontal overflow 0; consult buttons 44px tall; bill
  rotations disabled ≤700px; peacock eyes hidden ≤700px so the book
  title never crowds.
- **No-JS:** script execution disabled → drawers ship open
  (`hidden=false`), excerpt present, all 3 entries + 6 log rows at
  opacity 1. Content is never gated; the reveal hidden-state is added
  by study.js alone (pre-existing mechanism, unchanged).
- **Reduced motion:** emulated `prefers-reduced-motion: reduce` →
  computed bill transform `none`, drawer animation `none`, reveals
  disabled by study.js itself. All animation in the skin is
  transform/opacity transitions only; there is no ambient motion.
- **Reveal note:** during capture QA, a too-fast programmatic scroll
  (600px/120ms) outran IntersectionObserver delivery in the sandbox and
  two bills photographed unrevealed; at realistic scroll pacing
  (400px/450ms) all five observed elements reveal (probe-verified,
  opacity 1). Pre-existing reveal system, not a page defect.
- **Defect found + fixed in-lane:** the billing strip (a `<p>`) was
  capped at 482px by web2's `.scrap p{max-width:62ch}` reading measure;
  the strip now sets `max-width:none` (934px full bleed, probe-verified).
  Body paragraphs keep the 62ch measure.

## Suites (baseline → final)

| Suite | Baseline | Final |
|---|---|---|
| clipv3/harness2 | 230 pass / 8 fail | 230 / 8 (same 8 pre-existing tagline checks; item-0 contract fix is batch 15's, untouched) |
| clipv3/harness3 | 39 / 0 | 39 / 0 (one randomized ambient-sequencing flake observed once, cleared on two consecutive re-runs) |
| bg-harness | 61 / 0 | 61 / 0 |
| tank-harness | 11 / 11 | 11 / 11 |
| polish-loop-harness | 556 / 0 | 556 / 0 |
| home-polish-harness | 29 / 0 | 29 / 0 |

## Live proof

- `git ls-remote origin main` = `2545d89` = this lane's merge HEAD.
- Production `https://www.darekanderson.me/study.html` references
  `assets/study-psychedelia.css` and `family=Shrikhand`; the scholastic
  link is gone.
- Production `assets/study-psychedelia.css`: HTTP 200, 19,874 bytes,
  sha256 `de2d0458ebd7e73f1776f99618618ee49c3ae48b24405c32a09786ed134b17c7`
  — byte-identical to the worktree file.
- Deploy note: first production check (~7 min of polling) still served
  the old skin; `vercel ls` showed the production queue backed up with
  tonight's parallel lane deploys, and the deployment carrying this
  merge went Ready immediately before the successful byte check. Not an
  author block — all three pushed commits are darek225-authored.
