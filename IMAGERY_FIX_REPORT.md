# Imagery Integration Fix — Report

Darek's verdict on the density pass (22:35–22:36 ET, Dec 1 2026): "not everything needs to be captioned yk thats very ai coded" and "the random images need to make sense and be tastefully placed and built into the page". He was right on both counts. This pass audited all 21 density-pass items, cut 13, integrated the 8 survivors into the content they actually illustrate, and stripped the decorative caption labels.

**Result: 8 images kept and built in, 13 cut (743 KB of the 1,272 KB the density pass added is gone; survivors total 529 KB), 10 decorative captions removed, 0 captions added.**

## Per-image verdicts (21 rows)

| # | Item | Placement | Verdict | Reasoning |
|---|---|---|---|---|
| 1 | ix-xp-clipart.webp (90s CRT clip-art) | index, THE WORK band | CUT | The band's own cards carry real project art; a generic clip-art computer illustrates none of it. Era wallpaper floated over a poster grid. |
| 2 | ix-news-halftone.webp (1950s street) | index, FIELD NOTES band | CUT | The band promotes the notes feed; nothing in it concerns streets or the 1950s. Mood, not meaning. |
| 3 | ix-woodcut-dragon.webp | index, FROM THE STUDY band | CUT | The band's content is the book and the essays; a dragon illustrates neither. |
| 4 | ix-rocket-ad.webp (50s rocket poster) | index, THREE DOORS band + work/frontier.html | CUT (both) | The doors are funder/employer/audience pitches; Frontier is a map-strategy game, not a space game. The rocket matched the word "frontier" and nothing else. |
| 5 | Pixel rocket sprite (SVG) | index, teletext footer | CUT | Floated in front of the contact terminal, tied to nothing there; duplicated the rocket motif. |
| 6 | Pixel spark sprite (SVG) | index, teletext footer | CUT | Same span cluster as the rocket; pure ornament. |
| 7 | ix-woodcut-owl.webp (owl on dowsing rod) | work/dowser.html | KEEP-INTEGRATE | The product is called Dowser; an owl perched on a forked dowsing rod over underground water is the name made literal, in the page's medieval woodcut idiom. |
| 8 | ix-halftone-books.webp (hardcovers + glasses) | work/bookvera.html | KEEP-INTEGRATE | Bookvera keeps small-business books; a halftone stack of ledgers is the subject itself, in the page's newspaper idiom. |
| 9 | ix-chrome-cd.webp | work/backseat.html | CUT | Backseat is a git/VS Code bridge for AI agents. A chrome CD illustrates nothing in it; it was there for the Y2K shine only. |
| 10 | ix-aqua-orb.webp (glossy circuit orb) | work/continuous-ai.html | CUT | Abstract gloss. The page describes a specific layered architecture; the orb shows none of it. |
| 11 | ix-xp-house.webp (house + crane icon) | work/carolina-trade-sites.html | KEEP-INTEGRATE | CTS sells websites to home-service trades; a house under construction with a crane is the clientele's work, drawn as an XP icon on an XP page. |
| 12 | ix-binoculars.webp (binoculars + reticle) | work/deal-snipers.html | KEEP-INTEGRATE | The system hunts deals and snipes them: binoculars for watching, a scope reticle for the snipe. Name and function in one clip-art plate, native to the wiki skin. |
| 13 | ix-catalog-owl.webp (reading-owl stamp) | work/neverreteach.html | KEEP-INTEGRATE | NeverReteach is a memory wiki filed like a card catalog; a rubber-stamped owl reading is the catalog's own emblem. |
| 14 | ix-aero-aurora.webp (Vista ribbons) | work/muse-pc.html | CUT | Wallpaper shipped as a framed picture. The page already wears Aero glass; the plate illustrated nothing about the app. |
| 15 | ix-press.webp (printing press engraving) | news.html | KEEP-INTEGRATE | News is his personal newspaper; the press is the paper's own machine, and an engraving is a newspaper's native art. |
| 16 | ix-floppy.webp (floppy/modem clip-art) | notes.html | CUT | The notes are build records from current work, not retro-hardware nostalgia. Generic clip-art under the opener. |
| 17 | ix-typewriter.webp (sepia typewriter) | resume.html | KEEP-INTEGRATE (moved) | The resume is presented as a typed document; the typewriter is its instrument. It was stranded mid-page above the print button; now it rides at the head of the page. |
| 18 | ix-textbook-diagram.webp (gears + plant) | study.html | CUT | The Study page is the book and essays, not coursework; a textbook gear plate illustrates none of its entries. |
| 19 | ix-workshop.webp (tool belt photo) | businesses.html | CUT | A generic bench photo spanning two businesses it belongs to neither of; Andola's real job photos live on Andola's own page. |
| 20 | ix-gloss-ornament.webp (Frutiger goldfish) | updates.html | CUT | The page is a list of software projects; a goldfish illustrates none of them. Frutiger wallpaper fauna. |
| 21 | Ink swoosh-arrow + star doodle (SVG) | story.html | KEEP-INTEGRATE | Hand-drawn scrapbook mark sitting in the contents flow, pointing into it — the scrapbook idiom itself, already built in. Unchanged. |

## How the survivors were built in

Before: every work-page plate was a standalone centered figure stacked directly under the screenshot plate — a gallery pile at the top of the page, before any content. Now:

- **Dowser / Bookvera / Carolina Trade Sites / Deal Snipers:** the plate moved out of the stack and into the BUILT panel, floated right with the case text wrapping it (newspaper column float for Bookvera, woodcut plate for Dowser, XP icon inset for CTS, wiki float for Deal Snipers). Widths set per image (158–248 px), panel clears the float, and under 640 px the inset stacks centered above the text.
- **NeverReteach:** the owl moved onto the case file's index card, floated at its head at 104 px — a stamp on the card, in its existing tilted stamp frame.
- **News:** the press moved from a lone plate under the opener into the chapter body, floated beside the link list at column width.
- **Resume:** the typewriter moved from above the print button to the head of the resume, floated beside the name/contact block like a photo clipped to the typed page.
- **Story:** doodle untouched (already in the flow).

Alt text, width/height attributes and lazy loading are unchanged on every survivor, so there is no layout shift and JS-off rendering is the same floated layout (floats are pure CSS).

## Captions

First, a correction to the premise I was handed: **the density pass added zero figcaptions** — verified in its commit (313a2c4); its figures shipped bare. The captions Darek is seeing are the pre-existing "PLATE 01, …" specimen labels from the earlier passes, which the new plates stacked directly against, doubling the labeled-gallery look. Those labels are what this pass stripped:

**Removed (10)** — the PLATE 01 figcaption on every work page that carried a density plate: "PLATE 01, SCREENSHOT, <URL>, OCT 2026" on Backseat, Bookvera, Carolina Trade Sites, Deal Snipers and Dowser; "PLATE 01, TITLE CARD, EXP-09/10/11, NOV 2026" on Continuous AI, Muse PC and Frontier; "DIAGRAM: THE NEVERRETEACH LOOP, OCT 2026" on NeverReteach; and "PLATE 02, DAREK ANDERSON" on Story. Each restated what was already on the page (the URL is the header's own project link; "SCREENSHOT" labels a screenshot) — pure AI-coded furniture.

**Kept (justified)** — "PLATE 01, DAREK WITH FRIENDS ON A RED PICKUP TRUCK AT A MOUNTAIN OVERLOOK" on Story and Study: it identifies the people and scene in a personal photograph, information a reader cannot get from the page text (the alt text serves screen readers, not sighted readers). The specimen captions inside Field Notes (notes.html) also stay: they are part of the notes' own content and carry provenance stated nowhere else — "CI EMULATOR", "8 OF 14 ROWS, THREE SCORING ROUNDS", channel names. work/andola.html was outside this pass entirely (no density placement); its Before/After captions carry real information regardless.

## Mechanics

- All styling stays in `assets/imagery2.css`, rewritten down to the survivors: era frames for the kept plates, `.ix-inset` floats, `.ix-stampcard`, `.ix-headphoto`, `.ix-clear`. The band-art/sprite/bob-animation rules are gone with their markup.
- Pages that lost all their imagery (index, notes, updates, businesses, study, Backseat, Continuous AI, Muse PC, Frontier) also lost the `imagery2.css` link and their `ix-host` classes — no dead stylesheet, no dead classes. Tag/figure balance asserted on all 20 HTML files after editing; zero references to deleted files or removed classes remain.
- The 11 cut image files were deleted from `assets/img/`. Kept files: ix-woodcut-owl, ix-halftone-books, ix-xp-house, ix-binoculars, ix-catalog-owl, ix-press, ix-typewriter (529 KB total, down from 1,272 KB).
- Exclusions honored: hero/hero-clips, WildClash, fishtank, CD rack files and kit.js untouched. Facts, numbers and copy unchanged everywhere; the only text removed is the 10 caption labels above.

## Live verification

Pushed as `bf80460` (imagery-fix → main), verified 2026-12-01 22:49–22:50 ET against production:

- `https://www.darekanderson.me/` — 200; served HTML contains zero `ix-` markers (all four band images and both footer sprites gone).
- `work/dowser.html` — 200; owl served as `ix-inset ix-inset-tall` inside the BUILT panel; no PLATE caption.
- `news.html` — 200; press served as `ix-inset` inside the chapter body.
- `work/neverreteach.html` — 200; owl served as `ix-stampcard` on the index card.
- `resume.html` — 200; typewriter served as `ix-headphoto` at the page head.
- Caption sweep on live pages: no "PLATE 01" on Dowser, Bookvera, Continuous AI or NeverReteach; "PLATE 02" absent from Story; Story's justified "PLATE 01, DAREK WITH FRIENDS…" still present.
- Kept images serve 200 at exact local byte sizes (owl 151,954 B; books 129,750 B; house 43,242 B; binoculars 16,320 B; catalog owl 83,612 B; press 91,214 B; typewriter 25,502 B). Sampled cut images (rocket, chrome CD, goldfish, XP clip-art) return 404. `assets/imagery2.css` serves 200.

Caveat (standing): no browser in this lane, so float behavior is CSS-asserted, not screenshot-verified; the floated insets at mobile widths are the thing to eyeball in the consolidated Chrome visual pass.
