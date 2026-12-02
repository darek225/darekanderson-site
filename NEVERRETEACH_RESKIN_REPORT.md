# NEVERRETEACH RESKIN — Amiga Workbench retired, library card catalog committed

AESTHETICS_MAP.md recommendation #3, approved by Darek Dec 2, 13:46 ET.
Feature commit `7540ed0` on branch `neverreteach-catalog`, merged to main
(`86994ef`). Live-verified Dec 2, 2026, 13:57 ET (see bottom).

The page's own colophon already claimed "filed like a card catalog."
Now the skin matches the copy. Content, links, and structure unchanged;
the only HTML edit is the `theme-color` meta (#e9dfc2 → oak #5d4023).

## Amiga elements removed

- pass2.css §15 (the whole Amiga block): Workbench blue desktop
  `#0055aa`, gray `#aab`/`#99a` panels, white keylines, orange `#f80`
  accent, hard black drop shadows, white chapter title with 2px black
  text-shadow, `--rad:0`, and the orphaned `.job-photos` grid rule
  (the page has no job photos).
- pass3.css Amiga-era contrast patches, which existed only because
  text sat on the blue desktop: `.chapter-gloss{color:#dceaff}` and
  `.entry-no{color:#ffc266}` (deleted; the brass nameplate rules in
  web2.css own those colors now), `.colophon p{color:#dceaff}`
  (deleted; the colophon sits on the borrower's card and uses
  --muted), `.index-card-head{color:#5f1f12}` (deleted; measured
  3.39:1 on the brass gradient's darkest stop — web2's #2b1d05
  measures 4.56:1+ across the whole gradient).
- Grep proof post-change: zero `0055aa` / `#aab` / `#f80` / "AMIGA"
  in any t-catalog rule across web2/pass2/pass3/alive.
- Deliberately NOT touched: the `amiga-workbench` template in
  post-templates.js. That is a notes-post template in the 26-template
  registry (a designed specimen drawer), not this page's skin. It is
  not orphaned; removing it would change notes.html.

## Catalog traits applied (per the brief + wiki aesthetics-and-eras.md)

The wiki has no standalone card-catalog entry; the trait list is the
brief's, cross-checked against the wiki's Skeuomorphism entry
(textures borrowed from the physical original; the screen as a
well-made object) and Utopian Scholastic (the world as a well-labeled
exhibit).

- **Oak cabinet surround.** Body background is now oak: a new real
  texture file `assets/textures/oak.svg` (feTurbulence vertical grain,
  registered as `--oak` in pass2 :root) soft-light blended over a
  dark oak gradient.
- **Catalog-drawer grid.** The case-file tabs became a drawer bank:
  `.case-tabs` is an oak cabinet box; each `.tab-btn` is a drawer
  front (oak face, inset shading) in a 2×2 grid ≥620px, stacked on
  mobile. Selected drawer reads pulled-open (sunk, darker, label
  inked in the accent red); hover lifts 1px; focus ring is brass.
- **Drawer-pull details.** Every drawer front carries a brass cup
  pull (::after, brass gradient + screw shading), and its label is a
  cream typed card held in a brass frame (::before).
- **Typed index cards.** Panels and the index card keep the ledger
  ruling (red margin line + blue rules); pass3's ledger texture now
  layers under the red margin line instead of replacing it. The
  index card gained a solid brass-toned border and the rod hole
  punched at its foot (::after radial-gradient: hole, brass rod ring).
  alive.css's existing stacked-card hover lift now reads as a card
  sliding out of the drawer.
- **Call-number labels.** Each drawer card carries a call number in
  its top corner keyed to the file number already on the page:
  EXP-08 · 1 (Built), · 2 (What Broke), · 3 (How I Judge It),
  · 4 (Results). Pure CSS content; no copy added to the HTML.
- **Subject-heading typography.** `.case-label` headings: Special
  Elite (already the theme face), letter-spacing 2.5px, over a red
  typed rule — the subject-heading position on a real catalog card.
- **Brass header / nameplates.** The index card's brass label holder
  gained two rivet dots. Both openers (project + contact) now sit on
  a brass cabinet nameplate with corner screws (::before/::after),
  dark umber type, oxblood double rule.
- **Due-date stamp motifs, where honest.** The page's two real stamps
  ("LIVE, OPEN SOURCE", "COLOPHON") restyled as rubber date stamps:
  3px double ink border, worn translucent fill, inset ink bleed.
  No fake dates or invented stamp text added.
- **Card-stock textures.** Cream card stock panels (#f8f1d8 /
  #f1e5c2) throughout; the contact chapter files as a borrower's
  card (ruled chapter-body on card stock), and the "Posts about
  NeverReteach" section as a cross-reference slip (card + inner slip
  in panel2).
- Kept from the old catalog layer because it was already right:
  Special Elite / Courier Prime type, the brass index-card header,
  the ledger ruling, the owl stamp plate inside the index card.

## Contrast (computed, WCAG ratios)

All text pairs AA (≥4.5:1) after the fix round:

| Pair | Ratio |
|---|---|
| Body ink #2e2410 on card #f8f1d8 | 13.49 |
| Drawer label #2b1d05 on card | 14.50 |
| Link #5f1f12 (pass3) on card | 10.98 |
| White on btn1 oxblood #7a2d1d (nav active, popups) | 9.46 |
| Accent #7a2d1d on card | 8.36 |
| Case-nav #f3e9c8 on oak #5d4023 | 7.78 |
| Plate gloss #241703 on mid brass #cfa64a | 7.68 |
| Entry-no #6e2415 on lightest brass (plate top) | 6.52 |
| Project link #f0d488 on oak | 6.51 |
| Foot-nav #e6d3a3 on oak | 6.39 |
| Muted #6d5a33 on card / on panel2 | 5.87 / 5.29 |
| Plate gloss on darkest brass stop | 5.49 |
| Card head #2b1d05 on darkest brass stop | 4.56 |

One scoped repair beyond palette: kit's notice-popup head pairs dark
text with the shared btn2 gradient (3.53:1 at its dark stop); on this
page only it is now white on deep brass (4.90–7.02 across the stops).

## Behavior / visibility

- Content visible by default unchanged: tabs are enhance.js-built;
  with JS off all four cards stack inside the cabinet, fully readable.
  No visibility gating added.
- Mobile (390px render-checked): drawers stack 1-up, project link
  fits one line (16px under 640px), the owl stamp plate un-floats so
  it never covers the card's rows.
- Reduced motion: drawer transitions disabled under
  `prefers-reduced-motion: reduce`.
- Render smoke: headless Chromium screenshots at 1100px and 390px,
  pre-merge — oak surround, brass plates, drawer bank, call numbers,
  rod hole all present; no overflow. (Webfonts don't load in the
  sandbox; layout verified in the fallback mono, production loads
  Special Elite / Courier Prime as before.)

## Live verification — Dec 2, 2026, 13:57 ET

- Production `assets/pass2.css` sha256 byte-identical to shipped file;
  contains "LIBRARY CARD CATALOG", zero `0055aa`.
- Production `work/neverreteach.html` serves `theme-color #5d4023`.
- Production `assets/pass3.css`: zero `t-catalog .chapter-gloss`
  #dceaff rules (Amiga patch gone).
- Production `assets/web2.css` serves the `EXP-08 · 1` call number.
- Production `assets/textures/oak.svg` 200, sha256 byte-identical.
