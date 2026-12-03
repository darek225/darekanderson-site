# STUDY FALLOUT — design plan (2026-12-03)

Status: PLAN ONLY. No build. study.html and all live assets untouched.
Brief (Darek, Dec 3, 13:17 ET): combine Cassette Futurism + Raygun Gothic
in a Fallout Pip-Boy style, 50s, Fallout 1/2/3/4 inspired. Tons of
research. Super unique, whole page filled with the design, movement and
animations, dimensionings and figures on the page, cool fonts — but
still easy to get through and see what the content actually is.

---

## 1. Concept

**Name: FIELD MANUAL** — *From The Study* reissued as the technical
manual that shipped in the box with the device.

The site already has two Pip-Boys. The home Fallout band is the
**device itself**: a working wrist computer (STAT/ITEMS/DATA tabs, list
menus, readouts) inside one band of a multi-era page. `work/frontier.html`
(body `t-imperial`) is the **screen**: a full-page phosphor CRT you are
inside of, glowing titles, scanline sweep, flicker. Study becomes the
third object in the set: the **printed manual** — a Vault-Tec
Documentation Department publication, modeled on the *Vault Dweller's
Survival Guide* (Fallout 1's manual, doc. VTB-001-13, "Issued by
Vault-Tec Documentation Department, January, 2077"). Paper first, ink
first. The hardware appears the way it appears in a manual: as
dimensioned FIG. plates, spec tables with dotted leaders, and small
recessed CRT panels bolted into the page where the content is literally
machine output (the book excerpt is titled "The Boot Sequence" — it
earns a terminal).

That inversion is the uniqueness: every other Fallout page on the
internet is a screen. This one is the book about the screen, and the
dimension lines, figure numbers, and spec readouts Darek asked for are
not decoration pasted on — they are the manual's native apparatus,
applied to the page's real content.

**Design pillars**

1. **Paper first, hardware second.** Cream manual stock is the ground
   of the whole page. Phosphor green exists only inside recessed
   bezels and as one print ink. No full-page CRT, no flicker (Frontier
   owns the screen; this page never pretends to be one).
2. **Every decoration is documentation.** Dimension lines, FIG.
   numbers, callouts, and spec tables annotate real content only. If a
   figure needs a number, the number already exists on the page or in
   the asset (photo is 1120×840, excerpt is 724 characters, six essay
   entries, three entries No. 01–03, a 1988 S10). Nothing is invented.
3. **Two print inks, one lamp color.** Vault blue + paper black carry
   the print layer; phosphor green is the lamp/CRT layer; stamp red is
   status only. Raygun shapes (starburst, boomerang, atom orbit) are
   drawn as *printed manual ornaments* in blue ink — never as neon
   signage. That is where Raygun Gothic enters without breaking the
   manual fiction.
4. **Motion is mechanical.** States are announced by lamps, needles,
   and detents, per the cassette-futurism rule ("every state is
   announced by a lamp rather than by an animation"). No boot
   sequence, no content reveal animations, nothing gates visibility.
5. **The reading path is sacred.** Prose sits on calm paper at a
   62–68ch measure; all dimensioning lives in the margins and frames;
   contrast floors in §6 are locked before any ornament ships.

**Why this is not the home Pip-Boy or Frontier:** home = operate the
device (interactive tabs, selection cursor). Frontier = look at the
screen (full-bleed phosphor, no hardware). Study = read the manual
(paper, figures, spec tables; the one CRT panel is a *picture of a
terminal inside a printed page*, bezel, screws and all, and it does
not respond to tabs because manuals don't).

---

## 2. Research summary (sourced)

**The devices.**
- **Pip-Boy 2000 (Fallout 1/2):** black 5″×3″ monochrome screen, bright
  green on black, CRT with vacuum tubes, holotape storage; the boot
  logotype is Brush Script — the same face as the Nuka-Cola logo
  (Fallout Wiki, *Pip-Boy* / *Pip-Boy 2000*). In Fallout 1/2 art it
  reads as a chunky plate of hardware, not a sleek wearable.
- **Pip-Boy 3000 (Fallout 3/NV):** green monochrome CRT gauntlet; the
  three-tab STAT / ITEMS / DATA system the home band already uses.
- **Pip-Boy 3000 Mark IV (Fallout 4):** five tabs (MAP and RADIO split
  out of DATA), *all* stats and perks carry animated images, dials
  moved to the right side, latch instead of a biometric lock (Fallout
  Wiki, *Pip-Boy*). Its UI face is **Roboto Condensed** and its
  terminal face is **Share Tech Mono**, per the game's own
  fontconfig.txt as documented by the modding community
  (simplebuthow.com, *Fallout 4 Font*).
- **Pip-Boy green, canonical values** (FalloutPrefs `uPipboyColor`
  community documentation, modsfallout4.com): Fallout 3/NV green
  **#1aff80** (26,255,128); Fallout 4 green **#12ff15** (18,255,21);
  Fallout 3/NV amber **#ffb641** (255,182,65). F3's mint green, not
  F4's pure green, is the one that reads "old machine."
- **RobCo Unified Operating System** (Fallout Wiki, *Unified Operating
  System*): every terminal opens `ROBCO INDUSTRIES UNIFIED OPERATING
  SYSTEM / COPYRIGHT 2075-2077 ROBCO INDUSTRIES`, then
  `WELCOME TO ROBCO INDUSTRIES (TM) TERMLINK`; boot furniture includes
  the MF Boot Agent v2.3.0 and RETROS BIOS; terminals carry a centered
  designation line (`—Terminal 38—`). Conventions borrowed: the
  two-line header block and the designation line, nothing else.
- **The VDSG manual itself** (archive.org, *Fallout 1 Game Manual*;
  Fallout Wiki, *Vault Dweller's Survival Guide*): contents pages with
  dotted leaders and section/page numbering (Section IV.
  Instrumentation, p. 4-20 "RobCo PIPBoy 2000"); statistics as
  dotted-leader tables ("Door thickness .... 4 yards, steel");
  numbered figure captions ("Figure 8-1: …"); RESTRICTED stamps;
  passages redacted under rendered tape strips with handwritten
  overseer comments. Design and layout by Ed Rubin; the manual is the
  single richest source for this page's figure/spec language.

**Cassette Futurism** (vocab.design, *Cassette futurism*; Consumer
Aesthetics Research Institute via stilledition.com): injection-molded
plastic in beige, putty, olive; controls with mass — rocker switches,
paddle toggles, knobs with detents, glove-sized; screens small, deeply
recessed, monochrome amber or phosphor green behind a rounded bezel;
type engraved into the plastic or dot-matrix, blocky, wide-tracked,
always capitals; ribbon cable, grilles, warning stripes, rivets, tape
reels, printed labels; "nothing is thin, nothing is seamless, and
every state is announced by a lamp rather than by an animation."
Anchors: *Alien* (1979, the Nostromo's beige consoles and green text),
*Star Wars* (1977), *Blade Runner* (1982); revived by *Alien:
Isolation* and *Severance*.

**Raygun Gothic / Googie** (designbycurio.com, *What is Atompunk /
Raygun Gothic?*; Wikipedia, *Googie architecture*): the term is
William Gibson's; Googie is John Lautner's 1949 Googies coffee shop,
named by Douglas Haskell in 1952. The shape vocabulary is narrow and
fixed: **starburst** (radiating lines, atomic shorthand), **boomerang**
(asymmetric swept curve), **atom orbit** (rings crossed by elliptical
electron paths), **parabola sweep**. Palette: saturated tangerine and
turquoise against brushed aluminum and chrome; typography like
roadside signage — wide geometric capitals in rounded marquee frames,
built to be read at forty miles an hour. Populuxe tokens (atompunk
design-system documentation): turquoise `#2ec4b6`, butter `#ffe29a`,
cream `#fff7e6`, charcoal `#1f2933`, tomato `#e4572e`.

**Where the three languages overlap and clash.** Overlap: Fallout
*is* the historical fusion — Vault-Tec supplies the Raygun optimism
(50s posters, starbursts, script logotypes), RobCo supplies the
cassette hardware (chunky beige-gray cases, recessed green screens,
lamps). Both retro-futurisms agree on capitals, labels, and
monochrome green. Clash: cassette wants worn, angular, low-contrast
engraving; Raygun wants clean, saturated, curvilinear polish. The
manual resolves it the way the VDSG does: Raygun shapes are *printed*
(flat blue ink ornaments, slightly imperfect registration), cassette
hardware is *drawn and dimensioned* (plates, bezels, spec tables),
and nothing on the page is chrome or neon. Print is the referee.

**Typography, real faces.**
- **Monofonto** (Ray Larabie, Typodermic, 1999) is the Pip-Boy/menu
  face of Fallout 3 and New Vegas (Fonts In Use; Typodermic's own
  history confirms the Fallout use). License: the regular style is
  free under Typodermic's Free Desktop License — but that license
  covers desktop use; the author's own notes state web embedding
  needs a different license. So Monofonto cannot simply be
  self-hosted as a webfont for free (see Open Question 3).
- **Share Tech Mono** (OFL, Google Fonts) is Fallout 4's actual
  terminal face and the closest free Monofonto relative — the
  web-safe primary; Monofonto sits first in the stack so any visitor
  with it installed gets the real face.
- **Fallout logotype** is a modified Futura Bold Condensed (URW,
  commercial). Free matches: **Oswald** and **Anton** (both OFL).
- **Roboto Condensed** (Apache 2.0) is Fallout 4's UI face — used
  here for engraved panel labels and spec tables.
- **Brush Script** is the Pip-Boy 2000 boot / Nuka-Cola script
  (commercial). Free stand-in: **Yellowtail** (OFL), used in exactly
  one place (the masthead logotype stamp).

---

## 3. Palette + type system

### Palette (locked values; ratios computed, WCAG formula)

Paper layer (the manual):

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--fm-cream` | `#f3e9d2` | page stock | — |
| `--fm-aged` | `#e9dcbc` | inset panels, spec-table ground | — |
| `--fm-ink` | `#221d15` | body text on cream | 13.87:1 on cream, 12.30:1 on aged |
| `--fm-vault` | `#1d4e89` | print ink 2: headings, ornaments, leaders | 6.95:1 on cream |
| `--fm-stamp` | `#b3352b` | status stamps (BOOK IN PROGRESS etc.) | 5.03:1 on cream |
| `--fm-beige` | `#cfc4a5` | hardware case color (nav strip, bezels' outer case) | — |
| `--fm-caseink` | `#3a332a` | engraved labels on beige | 7.17:1 on beige |

Screen layer (exists only inside bezels):

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--fm-screen` | `#04140a` | CRT black-green | — |
| `--fm-phos` | `#1aff80` | primary screen ink (F3/NV green, sourced) | 14.11:1 on screen |
| `--fm-phos-dim` | `#63d573` | secondary screen ink (matches home device) | 10.18:1 on screen |
| `--fm-amber` | `#ffb641` | lamp lit state + screen warning ink (F3/NV amber, sourced) | 10.93:1 on `#140f04` |

Raygun layer (decoration and large display only, never body text):
starburst/boomerang/orbit ornaments in `--fm-vault`; on the one dark
plate (footer band, `#1f2933`) turquoise `#2ec4b6` (6.81:1) and butter
`#ffe29a` (11.66:1) are permitted for display lines ≥18px. Signal
orange `#c8501c` is graphics-only (3.77:1 on cream — fails text).

### Type system

| Role | Stack | License | Spec |
|---|---|---|---|
| Masthead + entry titles | Oswald 600/700, caps, +0.04em | OFL | H1 clamp(44px, 9vw, 84px); entry titles 30–36px |
| Screen text (excerpt panel, readouts) | `"Monofonto", "Share Tech Mono", ui-monospace, monospace` | Monofonto: free desktop only, not web-embeddable free; Share Tech Mono OFL | 15–16px, lh 1.5 |
| Engraved labels, spec tables, FIG. captions | Roboto Condensed 500/700, caps, +0.08em | Apache 2.0 | 12–14px |
| Body prose | PT Serif 400/700 (already loaded on the page) | OFL | 17.5px, lh 1.55, measure ≤68ch |
| Script logotype (one use) | Yellowtail | OFL | masthead stamp only |
| Stamps | Oswald 700, caps, +0.12em, 2px double border, −2° rotation | — | stamp red |

All faces are Google Fonts (Oswald, Share Tech Mono, Roboto Condensed,
Yellowtail) — one additional stylesheet request, `display=swap`, no
self-hosted files, no license exposure.

---

## 4. Section-by-section blueprint (content parity is hard)

Parity baseline from the shipped Warp build: visible-text stream
2657/2657 chars, 50/50 links, excerpt 724 chars byte-equal. Every
block below names its current content and its new treatment; nothing
is dropped, nothing is added to the reading stream. New visible words
are furniture only and are inventoried in §4.10 for Darek's veto.

**4.1 Site nav → the binder strip.** The shared `.site-nav` becomes a
cassette hardware strip: beige case (`--fm-beige`), engraved
Roboto Condensed labels (`--fm-caseink`), a rivet at each end, and a
6mm round **lamp** before each link. The STUDY lamp is lit amber
(`--fm-amber`, steady glow); other lamps are unlit glass. Brand stays
"Darek Anderson" in Oswald caps. Same five links, same order, same
targets.

**4.2 Masthead → the manual's title block.** Cream stock. Top
furniture rule: a RobCo-style two-line block in Roboto Condensed —
left, the existing kicker text `FROM THE STUDY` (already on the page);
right, a designation line in the RobCo manner (see §4.10). The H1
"From The Study" sets in Oswald 700 caps, vault blue, with a printed
atom-orbit ornament (SVG, blue ink) at the right of the title and a
starburst at the left margin — both `aria-hidden`, both flat print,
no glow. The Yellowtail logotype stamp ("From the Study" script,
stamp red, −2°) overlaps the title's lower right like a library
stamp. The gloss ("What I'm thinking. The personal side of the
logbook: the book, the essays, and off the clock.") stays PT Serif
italic on cream, unchanged, directly under the title. The double-rule
becomes a dimension rule: a hairline with end ticks and a centered
break — the first appearance of the dimension system.

**4.3 Contents → the VDSG contents page.** Kept almost as-is (the
shipped page already speaks dotted leaders): label `CONTENTS`, six
rows (Universal Schematic No. 01 / Essays and discourse No. 02 / Off
the clock No. 03 / Latest § / From the field notes § / Contact §),
leaders in vault blue, numbers in Roboto Condensed. Addition: a
**reading-progress gauge** at the foot of the contents block — a
60mm-wide semicircular dial, needle driven by real scroll position
(see §6), labeled with the real percentage. It measures the reader,
not the content, so it invents nothing.

**4.4 Entry No. 01, THE BOOK → FIG. 1 with a terminal drawer.**
The entry becomes a manual plate:
- Header row: `THE BOOK` kicker (existing), entry title "Universal
  Schematic" in Oswald, the two existing stamps (`BOOK IN PROGRESS`,
  `IN PROGRESS`) restamped in the new stamp style.
- **FIG. 1 — the book, dimensioned.** The existing CSS 3D book and its
  SVG cover art survive untouched as an object; the Warp gold-on-teal
  cover is re-inked to vault blue with the gold foil ring kept. Around
  it, the dimension system (§5): width/height dimension lines reading
  the cover's real proportions (`150 × 210` from the cover SVG's own
  viewBox, labeled as plate units), a callout leader to the spine
  ("SPINE"), one to the cover emblem ("COVER DEVICE"). The pointer
  tilt from study-warp.js is retained (≤6px).
- **Spec table** under the figure, dotted leaders, Roboto Condensed:
  `STATUS .... IN PROGRESS` (from the stamps), `FORM .... BOOK`
  (from the kicker), `EXCERPT .... 724 CHARACTERS` (the excerpt's
  real length), `SOURCE .... THE RESEARCHER` (from the drawer
  attribution). Every value is already on the page.
- Body paragraph ("A book about my AI thesis…") unchanged on cream.
- **The drawer becomes the holotape terminal.** `CONSULT THE ENTRY`
  is restyled as a chunky cassette button (beige case, engraved
  label, lamp that lights when open). Inside, the excerpt blockquote
  moves into a **recessed CRT bezel**: beige-gray case, four corner
  screws, a small designation line, then the excerpt in Share Tech
  Mono phosphor on `--fm-screen`, its existing label
  `EXCERPT · FROM THE INTRODUCTION: THE BOOT SEQUENCE` as the
  terminal's header line and `FROM UNIVERSAL SCHEMATIC (DRAFT)` as
  its footer line. The thesis quote above it stays on paper as a
  pull-quote plate with a boomerang ornament. The xref row (How I
  work → THE RESEARCHER) becomes a register row (§4.7 style).

**4.5 Entry No. 02, ESSAYS → the file register.** Title, `ONGOING`
stamp, and body paragraph unchanged on cream. The drawer becomes a
RobCo file listing inside a shallow bezel (case + screws, no deep
CRT): the six existing note links as register rows — name left,
dotted leader, real date right (NOV 1, 2026 / OCT 20, 2026 / OCT 2026
×3 / OCT 19, 2026, all already on the page). Hover lights the row's
lamp dot. The `CONSULT THE ENTRY` button matches §4.4.

**4.6 Entry No. 03, OFF THE CLOCK → FIG. 2, the annotated plate.**
Body paragraph unchanged (the 1988 Chevy S10 line is the content).
The photo becomes **FIG. 2**: the existing `researcher-darek.jpg`
(1120×840, 4:3) in a manual plate frame with dimension lines on the
top and left edges reading `1120` and `840` (the file's real pixel
dimensions, labeled `PX`), and one callout leader landing on the
truck: `1988 CHEVROLET S10 — SEE TEXT` (year and model are the
paragraph's own words). The existing caption stays verbatim:
`PLATE 01, DAREK WITH FRIENDS ON A RED PICKUP TRUCK AT A MOUNTAIN
OVERLOOK` — the plan renumbers nothing in the caption; the FIG. 2
label lives in the frame furniture, not the caption. `VIEW THE
PLATE` button survives, restyled as the cassette button. Drawer
xrefs (Off the clock → THE RESEARCHER; Read the resume → RESUME)
become register rows.

**4.7 LATEST → the status readout.** The subhead becomes a small
hardware panel header: `LATEST` engraved on beige with an unlit
lamp. The empty-state text ("Nothing posted yet. Essays and drafts
get posted here as they are written.") sits in a shallow recessed
readout, Roboto Condensed caps on `--fm-aged` — a printed readout,
not a screen. Forward spec: when essays exist, each becomes a
register row here identical to §4.5; the readout retires. No other
change.

**4.8 FROM THE FIELD NOTES → the log strip.** The five note rows +
`All field notes` keep their names, leaders, and real dates, restyled
as a terminal log printed on aged stock: Roboto Condensed names,
vault-blue leaders, a `>` prompt glyph (the RobCo prompt) replacing
the current bullet. This is the page's one full-width register and
the visual rhyme with the home Pip-Boy's DATA log — but printed, not
glowing.

**4.9 Contact footer → the back cover.** The footer becomes the
manual's back page: a full-bleed vault-blue band (the only saturated
field on the page) with cream type. `Contact` title in Oswald cream;
gloss "Get in touch." unchanged; the body line and the five contact
rows (Email / LinkedIn / GitHub / Notes feed / X, all values
unchanged) as a cream-on-blue spec table with dotted leaders. Two
small printed ornaments: a starburst at the band's top-left corner,
an atom orbit at the bottom-right, both cream line art. The foot-nav
becomes a row of binder tabs along the band's bottom edge (same
seven links). Note: no colophon block returns — Darek cut colophons
site-wide on Dec 2; the footer stays Contact only.

**4.10 New furniture text inventory (complete; all of it is in-fiction
manual furniture, none of it a claim about Darek, all vetoable):**
`FIG. 1` / `FIG. 2` · `PLATE UNITS` · `PX` · `SPINE` · `COVER DEVICE`
· `SEE TEXT` · spec labels `STATUS / FORM / EXCERPT / SOURCE` ·
`READING PROGRESS` + `%` · the masthead designation line, proposed as
`—STUDY TERMINAL—` in the RobCo centered-dash manner · lamp labels
none (lamps are unlabeled). If Open Question 2 resolves to "no
brand fiction," the designation line and any Vault-Tec/RobCo wording
come out; the system works identically with generic labels.

---

## 5. The dimensioned-figures system

One reusable grammar, drawn in SVG + CSS, inked in vault blue on
paper and in case-ink on hardware:

- **Dimension line:** 1px line, 6px end ticks, arrowheads as SVG
  markers, measurement text in Roboto Condensed 11px caps centered in
  a gap in the line. Used on: the masthead rule (§4.2, unlabeled —
  pure furniture), FIG. 1 book (width/height, real 150×210 plate
  units), FIG. 2 photo (top/left, real 1120×840 px).
- **Callout leader:** 1px line from a numbered dot (12px circle,
  numeral in Roboto Condensed 700) on the figure to a margin label.
  FIG. 1: two callouts (spine, cover device). FIG. 2: one callout
  (the S10). Margin labels never overlap the reading column; at
  ≤700px callouts collapse to a caption row under the figure with
  the same numbers and labels.
- **Figure plate frame:** double border (2px + 1px, 3px apart) in
  vault blue, `FIG. n` tab overlapping the top-left corner, caption
  strip along the bottom inside the frame.
- **Spec table:** dotted leaders (the page's existing leader
  language), label left / value right, Roboto Condensed; used in
  §4.4 (book specs) and §4.9 (contact rows).
- **Tolerance flourish (one use):** the book spec table's excerpt row
  carries `724 CHARACTERS, COUNTED` — the count is real and was
  verified in the Warp build's parity check.

Number discipline: the complete list of numerals the design may
print is — 01/02/03 (already on the page), § marks (already), 150,
210, 1120, 840 (asset dimensions), 724 (excerpt length), 1988 (from
the text), the six essay dates and five log dates (already), and the
reader's own scroll percentage. Anything else is a build defect.

---

## 6. Motion spec

All motion is transform/opacity only, `prefers-reduced-motion`
fallback stated per item, and none of it hides or gates content
(standing site rule; drawers keep the study.js contract — open in
the DOM, closed by script only when JS runs).

| # | Animation | Mechanism | Reduced-motion |
|---|---|---|---|
| M1 | CRT roll bar in the excerpt bezel | a soft light band (opacity .05) translating top→bottom inside the bezel, 9s loop, `transform: translateY` | band absent; static screen |
| M2 | Status lamps | lit lamp breathes via opacity 1→.72, 2.4s ease-in-out (nav STUDY lamp, open-drawer lamps) | steady lamp |
| M3 | Reading-progress needle | needle rotates −78°→+78° mapped to scroll %, driven by the study-warp.js rAF pattern; % text updates | needle parked at 0, % text static |
| M4 | Register-row hover | row lamp lights + row translates 3px right, 120ms | no translation; lamp still lights (state, not motion) |
| M5 | Drawer open (terminal) | excerpt screen settles: opacity .4→1 + brightness via `filter` on the screen layer only, 180ms, once per open | instant, no settle |
| M6 | Book tilt | existing pointer parallax, ≤6px, transform only | no tilt (existing behavior) |
| M7 | Masthead starburst | rotates 360° in 120s, linear, transform | static |
| M8 | Cassette button press | button translates 1px + lamp flashes 120ms on activate | translation removed |

Explicitly NOT built: boot sequences, typewriter text, screen
flicker, scanline shimmer over prose, scroll reveals. Frontier and
the home device own those; the manual is a printed object and its
only "screen" is a picture of one.

Performance: two rAF listeners max (tilt + needle, shared loop is
acceptable), no animated filters anywhere (the Warp build's lesson:
filter animation is the expensive path), M1's band is a composited
layer inside an `overflow:hidden` bezel.

---

## 7. Readability guardrails

- **Contrast floors (locked, computed in §3):** body prose 13.87:1;
  no text anywhere below 4.5:1; screen text ≥10:1; engraved labels
  7.17:1. Raygun brights never carry text below 18px and only on the
  charcoal footer-adjacent plate values listed in §3.
- **Measure:** prose column ≤68ch, PT Serif 17.5px/1.55. Spec tables
  and registers may run wider (they are scanned, not read) but cap
  at the page column.
- **Decoration placement:** dimension lines and callouts live in the
  figure frames and margins; the prose column has no background
  texture, no ornament behind text, no glow. Paper grain, if used,
  is ≤3% opacity and never under the excerpt screen.
- **390px:** nav strip wraps to two rows, lamps shrink to 4mm;
  dimension lines keep top edge only (left line drops); callouts
  become the caption-row fallback (§5); the CRT bezel keeps 10px
  padding and the excerpt stays 15px mono (no horizontal scroll —
  mono wraps); the gauge hides ≤480px (the % readout remains as a
  contents-row figure); footer spec table stacks label over value.
  Overflow target 0, as with every prior Study build.
- **No-JS:** the skin is CSS-only over the shipped DOM structure;
  drawers ship open (existing markup), the needle rests at 0, lamps
  that JS would light are lit by CSS state (`aria-expanded` is in
  the markup; the open-drawer lamp keys off the button's existing
  attributes where possible, else the lamp is decorative-off and
  the button label carries the state — no information is lamp-only).
- **Known landmine:** `pass2.css` carries a `body.t-textbook`
  universal reset (`box-shadow:none!important; border-radius:0!important`)
  that silently killed the Warp skin's shadows until it re-asserted
  with higher-specificity `!important`. The Fallout skin keeps the
  `t-textbook` class, loads after pass3/alive, and re-asserts its
  shadows/bevels the same documented way. Noted here so the build
  doesn't rediscover it.

---

## 8. Asset plan

- **CSS/SVG (all of it):** bezels, screws, lamps, dimension lines and
  arrowheads (one inline SVG symbol set: arrow, tick, starburst,
  boomerang, atom orbit, prompt glyph), stamps, spec tables, gauge
  (SVG arc + needle), plate frames, footer ornaments. New files:
  `assets/study-fallout.css`, `assets/study-fallout.js` (needle +
  lamp states; study.js and study-warp.js patterns reused, Warp skin
  files retired from this page's head).
- **Reused from the repo:** `assets/photos/researcher-darek.jpg`
  (1120×840), the book cover SVG (re-inked), study.js drawer logic
  unchanged, the home device's phosphor tokens (`#63d573`, `#7dff8a`
  family) for cross-page consistency.
- **Generated imagery: none required.** No Vault Boy likeness is
  drawn, traced, or generated (Bethesda IP, and the site's rule is
  real assets first). The manual's figure style is line SVG authored
  in code. Optional fallback only if CSS paper grain under-delivers:
  one AI-generated seamless aged-paper texture, prompt direction
  "flat scan of blank 1950s technical-manual paper, warm cream,
  faint fiber, no text, no objects, tileable" — decorative layer
  only, ≤3% opacity, dropped if it fights the prose.
- **Fonts:** one Google Fonts request (Oswald, Share Tech Mono,
  Roboto Condensed, Yellowtail); PT Serif already loaded.

---

## 9. Build phases (in order, each with its gate)

1. **Tokens + type.** Palette vars, font stacks, stamp/label styles
   on the unmodified page skeleton. Gate: contrast audit script over
   every text pair ≥ the §3 floors; no layout change yet.
2. **Paper system.** Masthead title block, contents, entry paper
   treatments, footer back-cover band. Gate: visible-text parity
   stream identical to the Warp baseline (2657 chars), 50/50 links,
   no-JS full render screenshot pass.
3. **Hardware panels.** Nav binder strip, excerpt CRT bezel, essays
   register bezel, latest readout, cassette buttons + lamps. Gate:
   drawer open/close keyboard + ARIA pass (existing study.js
   contract), excerpt byte-equal inside the bezel, 390px overflow 0.
4. **Figures system.** FIG. 1 dimensioning + spec table, FIG. 2
   dimensioning + callout, gauge markup. Gate: numeral audit — every
   printed number traced to the §5 allowed list; callout collapse
   verified at 390px.
5. **Motion.** M1–M8 as specced. Gate: reduced-motion run (all
   fallbacks observed), no-JS run, transform/opacity-only audit of
   the shipped CSS, harness2 + harness3 green.

Risks: the excerpt-on-CRT move is the plan's boldest readability
trade (mitigated by 14.11:1 ink and 15px mono, but it is a real
trade — Open Question 1); furniture creep is the standing risk of
any in-fiction skin (mitigated by the §4.10 inventory — the build
may not add a single furniture word not listed there); the pass2.css
reset (§7) will eat the bevels if the re-assertion is missed in
Phase 1 review.

---

## 10. Open questions for Darek (3, each forks the design)

1. **The excerpt's home.** Plan puts the 724-character book excerpt
   inside the recessed CRT bezel in green mono type — the "Boot
   Sequence" on an actual terminal. Alternative: excerpt stays on
   paper as a printed plate and only the drawer frame is hardware.
   Screen is the bolder Fallout read; paper is the safer read. Which
   way?
2. **How much brand fiction?** The plan's furniture borrows the
   in-universe apparatus (RobCo-style designation line, FIG./spec
   language) inventoried in §4.10. Full fiction would also letter
   "VAULT-TEC DOCUMENTATION DEPARTMENT" across the masthead. Keep it
   generic-technical, or go full Vault-Tec? (Also the IP-comfort
   call: the design uses no Bethesda artwork either way.)
3. **The real Pip-Boy font costs money to embed.** Monofonto's free
   license is desktop-only; web embedding needs a paid Typodermic
   web license. Ship the stack as specced (Share Tech Mono serves
   the web, Monofonto wins where locally installed — it is also
   Fallout 4's genuine terminal face, so the fallback is canon), or
   buy the Monofonto web license for the exact Fallout 3 face?

---

## Sources

- Fallout Wiki, *Pip-Boy* — https://fallout.fandom.com/wiki/Pip-Boy
- Fallout Wiki, *Pip-Boy 2000* — https://fallout.fandom.com/wiki/Pip-Boy_2000
- Fallout Wiki, *Unified Operating System* (RobCo UOS / Termlink
  transcripts) — https://fallout.fandom.com/wiki/Unified_Operating_System
- Fallout Wiki, *Vault Dweller's Survival Guide* —
  https://fallout.fandom.com/wiki/Vault_Dweller%27s_Survival_Guide
- *Fallout 1 Game Manual* (VDSG full text), archive.org —
  https://archive.org/stream/f1-manual-en/MANUAL_djvu.txt
- Pip-Boy color values (FalloutPrefs community documentation) —
  https://www.modsfallout4.com/pip-boy-dual-colors/
- simplebuthow.com, *Fallout 3 Font* (Monofonto; Futura Bold
  Condensed; free alternatives) —
  https://www.simplebuthow.com/fonts-in/fallout/fallout-3-2008/
- simplebuthow.com, *Fallout 4 Font* (Roboto Condensed; Share Tech
  Mono) — https://www.simplebuthow.com/fonts-in/fallout/fallout-4-2015/
- Typodermic, *Monofonto — Between the Lines* (Larabie; free regular
  style; licensing) —
  https://mail.typodermicfonts.com/between-the-lines/stories/monofonto/
- vocab.design, *Cassette futurism* — https://vocab.design/cassette-futurism
- stilledition.com, *Cassette Futurism: Why the Future Still Looks
  Analog* (CARI definition) —
  https://stilledition.com/blogs/journal/cassette-futurism
- designbycurio.com, *What is Atompunk / Raygun Gothic?* —
  https://designbycurio.com/learn/atompunk-raygun-gothic
- Wikipedia, *Googie architecture* —
  https://en.wikipedia.org/wiki/Googie_architecture
- Site-internal: STUDY_WARP_PLAN.md + STUDY_WARP_REPORT.md (parity
  baseline), PIPBOY_UI_REPORT.md + assets/pipboy.css (home device),
  assets/alive.css `body.t-imperial` rules (Frontier screen).
