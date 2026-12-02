# DE-BORING PASS — Study + Story (2026-12-02)

Trigger: Darek's verdict, Dec 2, 16:29 ET — "the study and story are boring."
Shipped on main as `3395bf6` (merged at `1bbe91a`, darek225 identity).
Live-verified Dec 2, 2026, 16:47 ET: production sha256 byte-identical to the
shipped files on first fetch — study.html `7adb0974…`, story.html `d995a684…`,
assets/study-scholastic.css `1dfe929b…`, assets/story-album.css `0a31012b…`,
assets/study.js `c697ea51…`, assets/story.js `fd2c528c…`.

## Diagnosis — why they were boring

**Study (study.html).** Three short catalog entries and an empty LATEST.
Nothing on the page opened, moved, or pointed anywhere: the one photo was
inert, the entries were dead ends, and LATEST said "Nothing posted yet"
while 37 field notes sat one nav click away, unlinked. The skin's own CSS
header promised a "contents apparatus for the sections" that was never built.

**Story (story.html).** A contents list, three flat text blocks, and a
timeline rendered as a plain list. Two of the six stops (the band, swim
captain) were one or two sentences with nothing behind them, even though
resume.html already carries verified lines for the swim stop (Weddington
High School, Class of 2024, swim team captain 2023-24, Life Time lifeguard
Aug 2022 to Jun 2026) that the page never used. The photos were draggable
(toys.js) but undiscoverable and unviewable at size; the closing thesis
paragraph — the best copy on the page — sat as unstyled body text; the
desert photo had no caption.

## What was added

Copy discipline throughout: every word is existing page copy, verbatim
resume lines, existing field-note titles/dates, existing photo alt text,
or functional labels (CONTENTS, CONSULT THE ENTRY, DETAILS, VIEW, ZOOM,
CLOSE, PREV/NEXT). No facts invented, no first-person copy written.

### Study — Utopian Scholastic kept (assets/study-scholastic.css + new assets/study.js)

- **Contents apparatus**: dotted-leader contents under the title page —
  the three catalog entries by their real margin numbers (No. 01–03),
  Latest, From the field notes, Contact (§). Anchor navigation for a page
  that previously had none.
- **Catalog drawers**: every entry gets a CONSULT THE ENTRY toggle
  (ships open in the DOM; JS collapses, the enhance.js tabs pattern).
  The Book's drawer holds the thesis pull-quote relocated verbatim from
  The Researcher plus a "How I work" cross-reference. Essays' drawer
  cross-references the six discourse field notes by title and date
  (The standards; A background result is a claim, not a fact; The
  benchmark lied twice; When the verifiers disagree; The AI cost math
  under Bookvera; LongRun Bench). Off the Clock's drawer cross-references
  the Story section and the resume.
- **Specimen loupe + plate viewer** on PLATE 01: a 2× loupe follows the
  pointer over the plate (fine pointers only); VIEW THE PLATE (or clicking
  the photo) opens a plate viewer — cream frame, the plate's own caption,
  ZOOM/FIT with drag pan at 2×, Esc/backdrop close, focus restored.
- **FROM THE FIELD NOTES**: a cross-reference log under LATEST with the
  five most recent notes (Nov 20 ×2, Nov 18 ×2, Nov 17) plus an all-notes
  row. The "Nothing posted yet" line is untouched — it speaks of essays
  in the Study; the log is apparatus beside it, not a contradiction.
- Stamps answer a press (rotate to 0, settle); entries rise gently on
  scroll (hidden state applied by JS only, reduced-motion exempt).

### Story — scrapbook kept (new assets/story-album.css + assets/story.js)

- **Album plate viewer**: both photos get a VIEW tab; the viewer is a
  taped album frame with PREV/NEXT between the two plates, keyboard
  arrows, ZOOM/FIT with pan, Esc close. Captions are read from each
  photo's own figcaption. The desert photo gained a figcaption — its own
  alt text, verbatim.
- **Interactive timeline**: the dashed thread now draws itself in solid
  accent as you scroll (rAF-throttled), and each pushpin pops as its entry
  arrives. A stop jumper (numbered pins 1–6) above THE BACKSTORY scrolls
  to any stop and flashes its title.
- **Keepsake drawers** (tape-tab DETAILS toggles, same ship-open pattern)
  on the five stops that have real material: the landscaper (resume line
  "Owner, Andola Landscape Services · Nov 2025 to present · Matthews, NC"
  + Andola case file + "Bought out my partner" note), swim captain
  (Weddington/captain 2023-24 + Life Time lifeguard lines, verbatim from
  the resume), ME to MET (the resume's UNCC line verbatim), CPCC
  (the resume's A25710 program-change line verbatim), Coding with AI
  (September 2026 + site-editor notes, Work). **The band got no drawer** —
  nothing exists anywhere on the site to put in it. That is gap #1 in
  STORY_GAPS.md.
- **The thesis** is taped up as a note card (presentation only, words
  untouched). The hand-drawn doodle draws itself when it scrolls into
  view. Contents rows lean in on hover; story blocks settle in on scroll.

## Verification

- **Custom CDP check** (sandboxed Chromium, repo served by fetch
  interception; script kept out of the repo): **48 pass, 0 fail** on the
  merged tree. Covers: zero horizontal overflow at 1000px and 390px on
  both pages; zero page errors; no missing assets besides the pre-existing
  `/favicon.ico` 404 (repo-wide, predates this pass); drawer/keepsake
  toggle + aria-expanded behavior; loupe activation (via a matchMedia
  shim for the fine-pointer gate — the sandbox Chromium has no pointer
  device at all; the gate is the same one-liner enhance.js uses
  site-wide); viewer open/caption/zoom/Esc on both pages; story viewer
  plate-to-plate navigation; stop-chip scroll + flash; timeline fill
  growth + all 6 pin pops; no-JS rendering (drawers/keepsakes open,
  everything readable); reduced-motion (no hidden states, no fill layer).
  Screenshots eyeballed at 1000px: contents leaders, open drawers, stop
  chips, drawn thread, keepsake card all render in-register.
- **Contrast**: every new text/background pair computed — worst pair
  5.46:1 (story keepsake dates), all others 5.75–14.03:1. AA holds.
- **Harness suites**, before vs after (baseline taken on the pristine
  tree the same session): bg 56/56 = , tank 11/11 =, clipv3 harness2
  204/204 =, harness3 42+2fail → 44/44 (documented flake, favorable),
  polish-loop 177/177 = (243/243 after the merge with batch 6),
  cd-framing 50/50 =, cd-player 37/37 =, cd3d 34/34 =, visual-fix
  25+3fail → 27+1fail, home-polish D3 fails on both trees.
  The two remaining failures are pre-existing and untouched by this pass:
  visual-fix D5 asserts a tank sec-note Tank v3 removed; home-polish D3
  samples the live animated backdrop (fails on pristine main too).
- **Mobile**: 390px checks above; all new CSS is scoped to the two page
  bodies, desktop rules unchanged elsewhere. WildClash untouched
  (0 references).

## Left for Darek

STORY_GAPS.md — 8 questions only he can answer (the band, the first jobs,
swim details, the S10's story, more album photos, a Right Now refresh,
the first real essay, a book excerpt). Each names the exact spot it fills;
a few minutes of dictation closes all of them.
