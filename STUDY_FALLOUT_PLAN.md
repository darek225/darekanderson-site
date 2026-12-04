# STUDY FALLOUT — design plan v2 (2026-12-03)

Status: APPROVED FOR BUILD with the three rulings below applied.
Supersedes plan v1 (FIELD MANUAL, paper-first) in the same file's git
history (commit c011601).

Brief (Darek, Dec 3, 13:17 ET): combine Cassette Futurism + Raygun
Gothic in a Fallout Pip-Boy style, 50s, Fallout 1/2/3/4 inspired.
Tons of research. Super unique, whole page filled with the design,
movement and animations, dimensionings and figures on the page, cool
fonts — but still easy to get through and see what the content
actually is.

**Darek's three rulings (Dec 3, 13:26 ET) — binding on this build:**

1. **Reading model — terminal-first.** "More Fallout. Can't you read
   pages that you find, or terminals you go on the computer and read
   the things? It should be like that: you go on the terminal and you
   read it." The v1 paper-first concept is overridden. The Study page
   reads ON a terminal: entries are presented as terminal entries —
   an entry list, open an entry, read it on the screen, back to the
   list. The terminal is the reading surface for the whole page, not
   a bezel around one excerpt.
2. **Brand fiction — none.** "We just want the look, we don't need
   brand fiction." No Vault-Tec / RobCo lettering, no in-universe
   department names, no fiction designations anywhere on the page.
   The look (hardware, phosphor, print ornaments, dimensioned
   figures) without borrowed brand words. §8's furniture inventory
   is generic-technical only.
3. **Font — the free stack.** "Just use the free stack." Share Tech
   Mono stack as specced in §3; no Monofonto license, no purchase,
   no self-hosted Monofonto. (Monofonto remains first in the stack
   as a local-install match only — it is never downloaded.)

---

## 1. Concept v2

**Name: THE STUDY TERMINAL** — *From The Study* reissued as a
cassette-futurism desk terminal you sit down at and read.

The site already has two phosphor objects. The home Fallout band is
the **wrist device**: a working Pip-Boy with tabs and readouts,
operated in place inside one band of a multi-era page.
`work/frontier.html` (body `t-imperial`) is the **bare screen**: a
full-page CRT with no hardware around it — you are inside the glow.
Study becomes the third object: **the desk terminal**. A chunky
beige hardware unit — case, recessed screen in a deep bezel, lamps,
a detent knob, speaker grille, corner screws — sitting on a printed
manual spread. The paper around the unit carries the Raygun print
ornaments (starburst, atom orbit, boomerang, flat blue ink) and the
manual's furniture; the unit's screen carries ALL of the reading:
contents index, the three entries, the latest readout, the field
notes log. Dimensioned FIG. plates live on the screen, drawn in
screen ink, annotating the entry figures (the book, the photograph).

Differentiation is structural, not cosmetic: home = operate the
wrist device; Frontier = look at a bare screen; Study = sit at a
desk terminal and read it, hardware body and all.

**Design pillars**

1. **The terminal is the reading surface.** Every word of the page's
   content (except the contact footer plate) is read on the screen,
   in phosphor mono, entry by entry, the way game terminals present
   found pages and logs: list → entry → back.
2. **Hardware has mass.** Beige molded case, deep bezel, screws,
   grille slits, lamps, a knob with detents. Nothing thin, nothing
   seamless; every state is announced by a lamp.
3. **Every decoration is documentation.** Dimension lines, FIG.
   numbers, callouts, spec tables annotate real content only. If a
   figure needs a number, the number already exists on the page or
   in the asset (photo 1120×840, cover plate 150×210, excerpt 724
   characters, six essay entries, a 1988 S10). Nothing is invented.
4. **Print frames the machine.** Raygun shapes enter as flat printed
   ornaments in vault blue on the cream spread around the unit —
   never neon, never chrome. Print is the referee between the
   cassette hardware and the raygun geometry, as in v1.
5. **No fiction, only apparatus.** Labels are generic-technical
   (INDEX is not used — the page's own word CONTENTS is; FIG., SPEC,
   RETURN TO INDEX). No brand names, no in-universe departments, no
   designation lines, no boot text.
6. **The reading path is sacred.** Screen prose at a ≤68ch measure,
   contrast floors in §7 locked before ornament; the terminal model
   is an enhancement layer — with no JS, every entry's full text is
   present and readable in the DOM in order (standing site rule).

---

## 2. Research summary (carried from v1, sourced)

**The devices.**
- **Pip-Boy 2000 (Fallout 1/2):** black 5″×3″ monochrome screen,
  bright green on black, CRT with vacuum tubes; in Fallout 1/2 art
  it reads as a chunky plate of hardware, not a sleek wearable
  (Fallout Wiki, *Pip-Boy* / *Pip-Boy 2000*).
- **Pip-Boy 3000 (Fallout 3/NV):** green monochrome CRT gauntlet;
  the three-tab STAT / ITEMS / DATA system the home band uses.
- **Pip-Boy 3000 Mark IV (Fallout 4):** five tabs, dials on the
  right side, latch instead of a biometric lock (Fallout Wiki,
  *Pip-Boy*). Its UI face is **Roboto Condensed** and its terminal
  face is **Share Tech Mono**, per the game's own fontconfig.txt
  (simplebuthow.com, *Fallout 4 Font*).
- **Terminal reading model (the games' found-text terminals):**
  a header block, a list of entries, select to read the full entry
  on the same screen, a back path to the list. This is the
  interaction Darek named in Ruling 1. v2 borrows the *pattern*
  only — none of the header text, names, or branding (Ruling 2).
- **Pip-Boy green, canonical values** (FalloutPrefs `uPipboyColor`
  community documentation, modsfallout4.com): Fallout 3/NV green
  **#1aff80** (26,255,128); Fallout 4 green **#12ff15** (18,255,21);
  Fallout 3/NV amber **#ffb641** (255,182,65). F3's mint green, not
  F4's pure green, is the one that reads "old machine."
- **The VDSG manual** (archive.org, *Fallout 1 Game Manual*; Fallout
  Wiki, *Vault Dweller's Survival Guide*): contents pages with
  dotted leaders and section numbering; statistics as dotted-leader
  tables; numbered figure captions ("Figure 8-1: …"). Source for
  this page's figure/spec language — cited as research; no manual
  text or branding appears on the page.

**Cassette Futurism** (vocab.design; Consumer Aesthetics Research
Institute via stilledition.com): injection-molded plastic in beige,
putty, olive; controls with mass — rocker switches, paddle toggles,
knobs with detents; screens small, deeply recessed, monochrome
amber or phosphor green behind a rounded bezel; type engraved into
the plastic or dot-matrix, blocky, wide-tracked, always capitals;
grilles, warning stripes, rivets, tape reels, printed labels;
"nothing is thin, nothing is seamless, and every state is announced
by a lamp rather than by an animation." Anchors: *Alien* (1979),
*Star Wars* (1977), *Blade Runner* (1982).

**Raygun Gothic / Googie** (designbycurio.com; Wikipedia, *Googie
architecture*): the shape vocabulary is narrow and fixed:
**starburst**, **boomerang**, **atom orbit**, **parabola sweep**.
Populuxe tokens: turquoise `#2ec4b6`, butter `#ffe29a`, cream
`#fff7e6`, charcoal `#1f2933`, tomato `#e4572e`.

**Where the languages overlap and clash.** Both retro-futurisms
agree on capitals, labels, and monochrome green. Cassette wants
worn, angular, low-contrast engraving; Raygun wants clean,
saturated, curvilinear polish. v2's resolution: Raygun shapes are
*printed* (flat blue ink ornaments on the paper spread), cassette
hardware is *built* (the case) and *drawn* (the dimensioned FIG.
plates on screen). Nothing on the page is chrome or neon.

**Typography, real faces.**
- **Monofonto** (Typodermic) is the Fallout 3/NV Pip-Boy face; its
  free license is desktop-only. Per Ruling 3 it is NOT purchased and
  NOT self-hosted; it sits first in the stack as a local match only.
- **Share Tech Mono** (OFL, Google Fonts) is Fallout 4's actual
  terminal face — the web-served screen face.
- **Oswald** (OFL) stands in for the Fallout logotype's modified
  Futura Bold Condensed — case-plate display type.
- **Roboto Condensed** (Apache 2.0) is Fallout 4's UI face —
  engraved panel labels, spec tables, FIG. captions.
- **Yellowtail** (OFL) stands in for Brush Script (the Pip-Boy 2000
  boot / script logotype face) — one use: a script decal of the
  page's own title on the case. It is Darek's own page title, not
  brand fiction.

---

## 3. Palette + type system (locked values carried from v1)

Paper layer (the spread around the unit):

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--fm-cream` | `#f3e9d2` | page stock | — |
| `--fm-aged` | `#e9dcbc` | inset panels on paper | — |
| `--fm-ink` | `#221d15` | print text on cream | 13.87:1 on cream |
| `--fm-vault` | `#1d4e89` | print ink 2: ornaments, leaders, footer band | 6.95:1 on cream |
| `--fm-stamp` | `#b3352b` | status stamps | 5.03:1 on cream |

Hardware layer (the case):

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--fm-beige` | `#cfc4a5` | case color | — |
| `--fm-beige-dk` | `#b3a67f` | case shadow / bezel outer | — |
| `--fm-caseink` | `#3a332a` | engraved labels on beige | 7.17:1 on beige |

Screen layer (the reading surface):

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--fm-screen` | `#04140a` | CRT black-green | — |
| `--fm-phos` | `#1aff80` | primary screen ink (F3/NV green, sourced) | 14.11:1 on screen |
| `--fm-phos-dim` | `#63d573` | secondary screen ink (matches home device) | 10.18:1 on screen |
| `--fm-amber` | `#ffb641` | lamp lit state + screen warning ink (F3/NV amber, sourced) | 10.93:1 on `#140f04` |

Raygun brights (turquoise `#2ec4b6`, butter `#ffe29a` on the
charcoal plate) are display-only, ≥18px, exactly as v1 §3; signal
orange `#c8501c` is graphics-only (3.77:1 — never text).

### Type system

| Role | Stack | Spec |
|---|---|---|
| Case-plate title (H1) | Oswald 700, caps, +0.04em, engraved | clamp(40px, 8vw, 72px) |
| Screen text (all reading) | `"Monofonto", "Share Tech Mono", ui-monospace, monospace` | prose 16.5px/1.65; entry titles 26–32px caps |
| Engraved labels, spec tables, FIG. captions | Roboto Condensed 500/700, caps, +0.08em | 12–14px |
| Paper voice (footer body line, plate captions on paper) | PT Serif 400/700 (already loaded) | 16px/1.55 |
| Script decal (one use) | Yellowtail | case decal only |

One Google Fonts request (Oswald, Share Tech Mono, Roboto
Condensed, Yellowtail), `display=swap`. PT Serif already loaded.

---

## 4. The reading model (Ruling 1, specified)

The screen is one surface with two states, exactly the found-text
terminal pattern from the games:

- **INDEX state.** The screen shows the page's existing CONTENTS
  block as the entry list: a header line (the page's own kicker,
  `FROM THE STUDY`), then the six contents rows as selectable
  terminal entries, each prefixed with the `>` prompt glyph, name
  left, dotted leader, entry number right (`No. 01` … `§` — all
  already on the page). The gloss sits above the list as the
  screen's intro lines (it is the page's own text, unedited).
- **ENTRY state.** Selecting an entry replaces the screen content
  with that entry alone: its kicker header row, title, stamps, body,
  figures, and drawers, in the shipped DOM order. A `RETURN TO
  INDEX` row (runtime furniture, §8) is pinned at the entry's head
  and repeated at its foot. The Contact row does not open a view —
  it leaves the screen to the footer plate by anchor, as shipped.
- **Drawers stay drawers.** Inside the book entry, `CONSULT THE
  ENTRY` still opens the drawer (thesis quote + excerpt) in place,
  study.js contract unchanged. The excerpt is read on the screen
  like everything else; its label and attribution lines are its
  header/footer inside the entry.
- **Deep links.** The shipped anchors (`#entry-book`,
  `#entry-essays`, `#entry-offtheclock`, `#latest`, `#field-notes`,
  `#contact`) keep working: loading with a hash opens that entry
  directly; view changes update the hash; browser back returns to
  the previous view. Contents-row clicks are intercepted only when
  JS is on.
- **Keyboard.** Index rows are the shipped `<a>` elements (focusable,
  Enter activates). In ENTRY state, focus moves to the entry's
  heading; `RETURN TO INDEX` is a real `<button>`; Esc returns to
  the index and restores focus to the row that opened the entry.
- **No-JS / JS-off.** No view state exists: the index is the anchor
  contents list and every entry renders stacked on the screen in
  DOM order, fully readable — the standing site rule (content
  visible by default; the interactive model is an enhancement
  layer, the same contract as the page's drawers and the site's
  case-file tabs).
- **State lamps.** The case carries one lamp per state zone: the
  INDEX lamp is lit in index state; the ENTRY lamp lights when an
  entry is open; the open drawer's button lamp lights per §5.4.
  Lamp state is also in the label text — no information is
  lamp-only.

---

## 5. Section-by-section blueprint v2 (content parity is hard)

Parity baseline (shipped Warp build): visible-text stream identical
(2657 chars by the warp lane's rendered-DOM extraction; 2591 chars
by a static-file extraction with a consistent extractor — the build
gates on old-vs-new equality under one extractor, not on either
absolute number), links identical in order, excerpt 724 chars
byte-equal. Nothing is dropped; nothing is added to the reading
stream. New visible words are furniture only, inventoried in §8.

**5.1 Site nav → the binder strip (on paper, above the unit).**
Unchanged from v1 §4.1: beige strip, engraved Roboto Condensed
labels, rivets, one lamp per link, STUDY lamp lit amber. Same five
links, same order, same targets.

**5.2 The unit (`.chapter`) → case + top plate + screen.**
- **Case:** beige molded body (`--fm-beige` with a darker lower
  edge), chunky radius, four corner screws, a speaker-grille slit
  block on the case's lower-left flank, a detent knob on the
  lower-right flank (rotates with scroll, §6 M3; decorative,
  `aria-hidden`, no label, no number).
- **Top plate:** the opener moves onto the case: kicker `FROM THE
  STUDY` engraved, the H1 "From The Study" in Oswald caps engraved
  in case-ink with a stamped Yellowtail decal of the same words
  overlapping the plate's lower right (the page's own title, one
  script use), and the gloss as a printed case label under the
  title. The double-rule becomes a dimension rule (hairline, end
  ticks, centered break) across the plate's foot.
- **Screen:** a deep recessed bezel (`--fm-beige-dk` outer,
  near-black inner reveal, inset shadow) holding the screen surface
  (`--fm-screen`). Everything in §5.3–§5.7 lives on the screen.

**5.3 Contents → the INDEX (on screen).** As §4: header line,
gloss above (moved: the gloss is the plate label in §5.2 — the
screen header is the kicker line only; the contents label
`CONTENTS` heads the list, as shipped). Rows keep names, leaders,
numbers verbatim. Hover/focus: the row's `>` prompt lights amber
and the row translates 3px (M4). The selected row is announced by
the ENTRY lamp once opened.

**5.4 Entry No. 01, THE BOOK → terminal entry with FIG. 1.**
- Header row: kicker `THE BOOK`, title "Universal Schematic" in
  screen mono caps, the two existing stamps restamped (stamp style
  now in screen ink: double-rule border, phosphor-dim, −2°).
- **FIG. 1 — the book, dimensioned (on screen).** The existing CSS
  3D book and its SVG cover art survive untouched as an object, on a
  dark stage inset (a shade darker than the screen, hairline
  phosphor-dim frame). Around it, the dimension system (§6): width
  and height dimension lines reading the cover's real proportions
  (`150 × 210`, labeled `PLATE UNITS` — from the cover SVG's own
  viewBox), a callout leader to the spine (`SPINE`), one to the
  cover emblem (`COVER DEVICE`). Pointer tilt retained (≤6px, M6).
- **Spec table** under the figure, dotted leaders, Roboto Condensed
  in screen ink: `STATUS .... IN PROGRESS`, `FORM .... BOOK`,
  `EXCERPT .... 724 CHARACTERS`, `SOURCE .... THE RESEARCHER`.
  Every value is already on the page.
- Body paragraph unchanged, on screen. `CONSULT THE ENTRY` becomes
  a chunky screen-key button (phosphor outline, lamp dot that
  lights when the drawer is open). The drawer (thesis quote +
  excerpt + xref row) opens in place below it on the screen; the
  excerpt blockquote gets a hairline phosphor frame and its
  existing label/attribution lines as header/footer. The xref row
  (How I work → THE RESEARCHER) becomes a register row (§5.8 style).

**5.5 Entry No. 02, ESSAYS → terminal entry with the register.**
Title, `ONGOING` stamp, body paragraph unchanged, on screen. The
drawer becomes the entry register: the six existing note links as
register rows — name left, dotted leader, real date right (NOV 1,
2026 / OCT 20, 2026 / OCT 2026 ×3 / OCT 19, 2026 — all already on
the page). Hover lights the row's prompt glyph. `CONSULT THE ENTRY`
matches §5.4.

**5.6 Entry No. 03, OFF THE CLOCK → terminal entry with FIG. 2.**
Body paragraph unchanged (the 1988 Chevy S10 line is the content).
The photo becomes **FIG. 2** on screen: `researcher-darek.jpg`
(1120×840, 4:3) in a phosphor-dim hairline frame with dimension
lines on the top and left edges reading `1120` and `840` (the
file's real pixel dimensions, labeled `PX`), and one callout
leader landing on the truck: `1988 CHEVROLET S10 — SEE TEXT` (year
and model are the paragraph's own words). The existing caption
stays verbatim: `PLATE 01, DAREK WITH FRIENDS ON A RED PICKUP
TRUCK AT A MOUNTAIN OVERLOOK`. `VIEW THE PLATE` survives (the
study.js loupe + viewer are untouched). Drawer xrefs become
register rows.

**5.7 LATEST + FIELD NOTES → terminal entries.**
- LATEST opens as a readout entry: the subhead as the entry title;
  the empty-state text ("Nothing posted yet. Essays and drafts get
  posted here as they are written.") in Roboto Condensed caps on
  the screen — a readout, not a paragraph. Forward spec: when
  essays exist, each becomes a register row here identical to
  §5.5; the readout retires.
- FROM THE FIELD NOTES opens as the log entry: the five note rows +
  `All field notes`, names/leaders/dates verbatim, each row
  prefixed with the `>` prompt glyph. This is the page's full-width
  register and the visual rhyme with the home device's DATA log —
  but on a desk terminal's screen, inside hardware.

**5.8 Register rows (shared grammar).** Name left, dotted leader,
real date/where right, Roboto Condensed caps for the where column,
screen mono for names; hover lights the prompt/lamp and translates
3px (M4). Used in §5.4 xref, §5.5, §5.6, §5.7.

**5.9 Contact footer → the back plate (on paper, below the unit).**
The footer becomes a printed plate riveted under the unit: a
full-bleed vault-blue band (the only saturated field on the page),
cream type. `Contact` title in Oswald cream; gloss "Get in touch."
unchanged; the body line in PT Serif; the five contact rows (Email
/ LinkedIn / GitHub / Notes feed / X, values unchanged) as a
cream-on-blue spec table with dotted leaders. Printed ornaments: a
starburst at the band's top-left, an atom orbit at the
bottom-right, cream line art. The foot-nav becomes a row of binder
tabs along the band's bottom edge (same seven links). No colophon
block returns — Darek cut colophons site-wide on Dec 2.

**5.10 Print ornaments framing the unit.** On the cream spread:
an atom-orbit ornament at the unit's top-right margin, a starburst
at the left margin beside the screen, a boomerang sweep under the
unit above the footer plate — all flat `--fm-vault` line SVG,
`aria-hidden`, positioned in the margins so they never sit behind
text. At ≤900px they retire to the masthead/footer only (§7).

---

## 6. The dimensioned-figures system (carried from v1, now on screen)

One reusable grammar, drawn in SVG + CSS, inked in phosphor-dim on
the screen and in vault blue on paper:

- **Dimension line:** 1px line, 6px end ticks, arrowheads as SVG
  markers, measurement text in Roboto Condensed 11px caps centered
  in a gap in the line. Used on: the top-plate rule (§5.2,
  unlabeled — pure furniture), FIG. 1 book (width/height, real
  150×210 plate units), FIG. 2 photo (top/left, real 1120×840 px).
- **Callout leader:** 1px line from a numbered dot (12px circle,
  numeral in Roboto Condensed 700) on the figure to a margin label.
  FIG. 1: two callouts (spine, cover device). FIG. 2: one callout
  (the S10). At ≤700px callouts collapse to a caption row under the
  figure with the same numbers and labels.
- **Figure frame:** hairline double frame in phosphor-dim, `FIG. n`
  tab overlapping the top-left corner, caption strip along the
  bottom inside the frame.
- **Spec table:** dotted leaders, label left / value right, Roboto
  Condensed; used in §5.4 (book specs) and §5.9 (contact rows).

**Number discipline:** the complete list of numerals the design may
print is — 01/02/03 (already on the page), § marks (already), 150,
210, 1120, 840 (asset dimensions), 724 (excerpt length), 1988 (from
the text), the six essay dates and five log dates (already).
Anything else is a build defect. (v1's scroll-percentage gauge is
dropped in v2: the knob turns with scroll but prints no number.)

---

## 7. Motion spec v2

All motion is transform/opacity only except M5's filter on the
screen layer (one composited surface, 180ms, once per view change —
the v1 allowance for the excerpt settle, widened to the screen and
stated here). `prefers-reduced-motion` fallback stated per item.
None of it hides or gates content; view state is the §4 model, not
an animation.

| # | Animation | Mechanism | Reduced-motion |
|---|---|---|---|
| M1 | CRT roll bar | a soft light band (opacity .05) translating top→bottom inside the screen, 9s loop, `transform: translateY`, clipped by the bezel | band absent; static screen |
| M2 | Status lamps | lit lamp breathes via opacity 1→.72, 2.4s ease-in-out (nav STUDY lamp, INDEX/ENTRY lamps) | steady lamp |
| M3 | Detent knob | knob rotates −78°→+78° mapped to page scroll, rAF-throttled (study-warp.js pattern) | knob parked at 0 |
| M4 | Row hover/focus | prompt glyph lights amber + row translates 3px right, 120ms | no translation; glyph still lights (state, not motion) |
| M5 | View change settle | screen layer opacity .4→1 + brightness settle, 180ms, once per view change | instant, no settle |
| M6 | Book tilt | existing pointer parallax, ≤6px, transform only | no tilt (existing behavior) |
| M7 | Print starburst | rotates 360° in 120s, linear, transform | static |
| M8 | Key/button press | button translates 1px + lamp flashes 120ms on activate | translation removed |

Explicitly NOT built: boot sequences, typewriter text, screen
flicker, scanline shimmer over prose, scroll reveals. (Frontier and
the home device own the flicker; this unit is a reader.)

Performance: one rAF loop max (knob), the roll bar is a composited
layer inside an `overflow:hidden` screen, no animated filters
anywhere else (the Warp build's lesson: filter animation is the
expensive path).

---

## 8. Furniture inventory v2 (complete; generic-technical only)

New visible words the build may add — all apparatus, none of it a
claim about Darek, none of it brand fiction (Ruling 2):

`FIG. 1` / `FIG. 2` · `PLATE UNITS` · `PX` · `SPINE` · `COVER
DEVICE` · `SEE TEXT` · spec labels `STATUS / FORM / EXCERPT /
SOURCE` · `RETURN TO INDEX` (JS-generated, runtime furniture — the
study.js ZOOM/CLOSE precedent) · the `>` prompt glyph (a glyph, not
a word).

Removed vs v1 §4.10: the masthead designation line (gone entirely),
`READING PROGRESS` + `%` (gauge dropped), any wording in a
franchise manner. If it is not listed here, the build may not add
it.

---

## 9. Readability guardrails

- **Contrast floors (locked, computed in §3):** screen prose
  14.11:1; secondary screen ink 10.18:1; no text anywhere below
  4.5:1; engraved case labels 7.17:1; print body 13.87:1. Raygun
  brights never carry text below 18px.
- **Measure:** screen prose column ≤68ch, Share Tech Mono
  16.5px/1.65. Spec tables and registers may run wider (scanned,
  not read) but cap at the screen width.
- **Decoration placement:** dimension lines and callouts live in
  the figure frames and screen margins; the prose column has no
  background texture, no ornament behind text, no glow. The roll
  bar passes over the whole screen at .05 opacity — it is light,
  not a veil; it never reduces a contrast pair below its floor
  (measured at the band's peak in the Phase 5 gate).
- **390px:** the unit goes full-bleed (case radius to the viewport
  edge), nav strip wraps to two rows, lamps shrink; the knob and
  grille retire ≤560px; dimension lines keep the top edge only
  (left line drops); callouts become the caption-row fallback (§6);
  screen padding 14px, prose stays 16.5px mono (no horizontal
  scroll — mono wraps); footer spec table stacks label over value.
  Overflow target 0, as with every prior Study build.
- **No-JS:** the skin is CSS-only over the shipped DOM structure;
  all views render stacked (§4); drawers ship open (existing
  markup); the knob rests at 0; lamps that JS would light are lit
  by CSS state where the markup carries it, else decorative-off —
  no information is lamp-only.
- **Known landmine:** `pass2.css` carries a `body.t-textbook`
  universal reset (`box-shadow:none!important;border-radius:0!important`)
  that silently killed the Warp skin's shadows until it re-asserted
  with higher-specificity `!important`. The Fallout skin keeps the
  `t-textbook` class, loads after pass3/alive, and re-asserts its
  shadows/bevels/radii the same documented way. pass2.css is shared
  and is NOT edited.

---

## 10. Asset plan

- **CSS/SVG (all of it):** case, bezel, screws, lamps, grille,
  knob, dimension lines and arrowheads (one inline SVG symbol set:
  arrow, tick, starburst, boomerang, atom orbit), stamps, spec
  tables, plate frames, footer ornaments. New files:
  `assets/study-fallout.css`, `assets/study-fallout.js` (view model
  + knob + lamp states). The Warp skin files
  (`study-psychedelia.css`, `study-warp.js`) retire from this
  page's head; study.js (drawers, loupe, plate viewer) is kept
  untouched.
- **Reused from the repo:** `assets/photos/researcher-darek.jpg`
  (1120×840), the book cover SVG (unchanged), the home device's
  phosphor tokens (`#63d573` family) for cross-page consistency.
- **Generated imagery: none.** No franchise character likeness is
  drawn, traced, or generated (Bethesda IP, and the site's rule is
  real assets first). The figure style is line SVG authored in
  code.
- **Fonts:** one Google Fonts request (Oswald, Share Tech Mono,
  Roboto Condensed, Yellowtail); PT Serif already loaded.

---

## 11. Build phases (in order, each with its gate)

1. **Tokens + type.** Palette vars, font stacks, stamp/label styles
   on the unmodified page skeleton; the head swap (Warp skin out,
   Fallout skin in, fonts per §3). Gate: contrast audit over every
   text pair ≥ the §3 floors; parity stream + links unchanged.
2. **Hardware shell.** Nav binder strip, case + top plate, bezel +
   screen surface, control furniture (lamps, knob, grille), print
   ornaments on the spread, footer back plate. All content stacked
   on the screen — no view switching yet. Gate: parity stream
   identical, links identical, no-JS full render pass, 390px
   overflow 0.
3. **Terminal navigation.** study-fallout.js view model per §4:
   index ↔ entry, hash deep-links, Esc/back, focus management,
   drawer interplay, lamp states. Gate: keyboard + ARIA pass,
   excerpt byte-equal inside the entry, every entry reachable and
   returnable, no-JS rendering byte-for-byte the Phase 2 state.
4. **Figures system.** FIG. 1 dimensioning + spec table, FIG. 2
   dimensioning + callout. Gate: numeral audit — every printed
   number traced to the §6 allowed list; callout collapse verified
   at 390px.
5. **Motion.** M1–M8 as specced. Gate: reduced-motion run (all
   fallbacks observed), roll-bar contrast spot-check at band peak,
   transform/opacity audit of the shipped CSS (M5 the sole stated
   exception), harness2 + harness3 green, study smoke green.

Risks: furniture creep (mitigated by the §8 inventory — the build
may not add a single furniture word not listed there); the pass2.css
reset (§9) will eat the bevels if the re-assertion is missed in
Phase 1 review; view-state bugs are the new risk class v1 didn't
have (mitigated by the Phase 3 gate and by keeping study.js's
drawer contract untouched).

---

## 12. Open questions — resolved

All three v1 questions were answered by Darek on Dec 3, 13:26 ET
and are recorded as Rulings 1–3 in the header. No open questions
remain; anything not covered by a ruling follows v1's defaults
where they survive the rulings.

---

## Sources

- Fallout Wiki, *Pip-Boy* — https://fallout.fandom.com/wiki/Pip-Boy
- Fallout Wiki, *Pip-Boy 2000* — https://fallout.fandom.com/wiki/Pip-Boy_2000
- Fallout Wiki, *Vault Dweller's Survival Guide* —
  https://fallout.fandom.com/wiki/Vault_Dweller%27s_Survival_Guide
- *Fallout 1 Game Manual* (full text), archive.org —
  https://archive.org/stream/f1-manual-en/MANUAL_djvu.txt
- Pip-Boy color values (FalloutPrefs community documentation) —
  https://www.modsfallout4.com/pip-boy-dual-colors/
- simplebuthow.com, *Fallout 3 Font* / *Fallout 4 Font* —
  https://www.simplebuthow.com/fonts-in/fallout/fallout-3-2008/ ·
  https://www.simplebuthow.com/fonts-in/fallout/fallout-4-2015/
- Typodermic, *Monofonto — Between the Lines* —
  https://mail.typodermicfonts.com/between-the-lines/stories/monofonto/
- vocab.design, *Cassette futurism* — https://vocab.design/cassette-futurism
- stilledition.com, *Cassette Futurism: Why the Future Still Looks
  Analog* — https://stilledition.com/blogs/journal/cassette-futurism
- designbycurio.com, *What is Atompunk / Raygun Gothic?* —
  https://designbycurio.com/learn/atompunk-raygun-gothic
- Wikipedia, *Googie architecture* —
  https://en.wikipedia.org/wiki/Googie_architecture
- Site-internal: STUDY_WARP_PLAN.md + STUDY_WARP_REPORT.md (parity
  baseline), PIPBOY_UI_REPORT.md + assets/pipboy.css (home device),
  assets/alive.css `body.t-imperial` rules (Frontier screen).
