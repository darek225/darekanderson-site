# NOTES TEMPLATES — REGISTRY EXPANSION (AESTHETICS_MAP rec #7)

Dec 2, 2026. Five new post templates added to the notes registry:
26 → 31. Same system, same assignment mechanics, same content.
Sources: AESTHETICS_MAP.md §2/§4.7 (branch aesthetics-map) + trait
lists in ~/workspace/research_notes/wiki/aesthetics-and-eras.md.

## What shipped

Registry entries appended to the pool in `assets/post-templates.js`
(identical data schema: id, name, layout, fd, fb, bg, ink, acc, tex,
orn, align, ibg). Assignment needed zero code changes: the hash draw
is `hash(post id/seed) % T.length`, so the new entries enter the same
pool automatically; adjacency bump, `data-template` override, and the
RE-ROLL button all operate on the same array.

| id | name | display / body | bg / ink / acc | texture | ornament |
|---|---|---|---|---|---|
| grunge-xerox | Grunge Zine | Rubik Burned / Courier Prime | #e9e5d9 / #171410 / #a52a12 | noise.svg (existing) | staples |
| psychedelia-poster | Psychedelia Poster | Fascinate Inline / PT Serif | #fdeed3 / #33055c / #b3126e | swirl.svg (new) | swirl |
| memphis-confetti | Memphis Confetti | Bungee / Work Sans | #fff3e2 / #141414 / #c4006b | memphis.svg (new) | confetti |
| frutiger-metro | Frutiger Metro | Work Sans / Work Sans | #ffffff / #1b1b1b / #d80073 | metro-swoosh.svg (new) | swoosh |
| dreamcore-haze | Dreamcore Haze | Georgia / Georgia | #e8e4f0 / #262036 / #7a4a63 | haze.svg (new) | soft-halo |

Trait mapping (per the wiki catalog):

- **Grunge** (1991–97): xerox grain via the existing noise texture on
  gray-cream photocopy paper; rust accent from the catalog's
  desaturated earth + black + rust palette; distressed display face
  (Rubik Burned) over a typewriter body; "staples" ornament. Ransom-
  note energy stays in the display face only — body is a clean
  typewriter face at 14.58:1, so the screed voice reads.
- **Psychedelia** (1965–70): two-color swirling field — concentric
  ring tile in violet + orange-red (the catalog's vibrating
  complementary pair) at 0.15–0.18 stroke alpha over cream, so the
  swirl lives in the field, never on glyphs; liquid-letterform energy
  confined to the display face (Fascinate Inline); body PT Serif.
- **Memphis** (1981–87): confetti geometry tile — squiggle, zigzag,
  triangle outline, dots, plus signs in black + pink/teal/yellow —
  over pastel cream with black ink; chunky geometric display
  (Bungee); saturated pink accent darkened to clear AA on the tag.
- **Frutiger Metro** (2008–14): flat vector swooshes in the Metro
  palette (cyan, lime, magenta, orange) as broad low-alpha arcs on
  white; one humanist sans (Work Sans) for display and body, the
  Windows Phone register; magenta accent. Layout named "tiles" after
  the Metro tile grid.
- **Dreamcore** (2019– ): hazy gradient field from a blurred-blob
  tile (pastel pink/blue/lavender, feGaussianBlur) over pale lavender;
  familiar-but-off default serif (Georgia for both faces — the
  sameness is the uncanny part); quiet mauve accent. Effects are all
  background; body ink sits at 12.51:1.

Textures: 4 new tiling SVGs in `assets/textures/` (swirl, memphis,
metro-swoosh, haze), built to the existing tiles' conventions
(transparent ground, low-alpha shapes so body text is never under a
dark shape). Grunge reuses noise.svg.

Fonts: notes.html's Google Fonts link extended with the new faces
(Bungee, Courier Prime, Fascinate Inline, PT Serif, Rubik Burned,
Work Sans; VT323 kept). The exact URL was fetched and returns 200
with @font-face for all seven families — no invalid family poisoning
the request.

## Verification

- **Contrast (WCAG, computed for all 31):** every template's body
  ink/bg ≥ 4.5 AA; registry min 9.04. The five new ones clear the
  registry's own ~7:1 body standard — grunge 14.58, psychedelia
  13.93, memphis 16.82, metro 17.22, dreamcore 12.51 — and their
  accents (tag line + border only) also clear 4.5: 5.67 / 5.68 /
  5.39 / 5.04 / 5.62. (Some pre-existing accents sit below 4.5 —
  amiga 1.22 — untouched, not this lane's scope.)
- **Shipped-code execution:** the real `post-templates.js` was run
  against the real notes.html post set in a DOM stub: 40/40 posts
  templated, adjacency rule holds, `__ptTest.count === 31`, and each
  new template force-assigned via `data-template` applied its exact
  bg/ink/fonts/tag line/texture.
- **Real Chromium render** (playwright headless shell): a test page
  of real post markup force-assigned to the five new templates + one
  old (fallout-pipboy) — all six applied with correct tag lines, and
  the screenshot was eyeballed: psychedelia rings, memphis confetti,
  metro swooshes, and dreamcore haze all render; body text readable
  in every one. The sandbox shell has no egress, so display faces
  fell back locally in that shot; the font URL itself is verified
  above. The real notes.html in the same browser reproduced the
  harnesses' default draw exactly (below).
- **Default draw (real page, 40 posts / 31 slots):** 21 distinct
  templates, min 1 / max 4 per used template, no adjacent repeats.
  New templates in the default draw: memphis-confetti ×2,
  psychedelia-poster ×1. Grunge, Metro, and Dreamcore are in the
  pool and land via RE-ROLL and future posts — same behavior as the
  old pool, which also left ~5 of its 26 out of the default draw
  (expected distinct for 40 draws over 31 slots ≈ 22.6; observed 21).
- **Build step:** `node scripts/build-nav-search.js` runs clean
  (37 notes parsed; project match counts unchanged). Its only diffs
  were whitespace-only regeneration churn in work/*.html and
  search-index.json — reverted as out-of-lane; this lane's notes.html
  diff is the font link only. Project "Posts about" sections consume
  project-posts.json (untouched) and are unaffected; templates style
  only `article.note` / `.highlight-entry` on notes.html.

## Live verification

Merged to main as b877d65 (feature commit b401bd4, darek225 identity;
origin/main merged in twice en route — BG XMB and NeverReteach lanes
landed concurrently, no conflicts in this lane's files; both
harnesses re-run ALL PASS on the merged tree before the push).

Verified Dec 2, 2026, 13:58 ET (18:58 UTC) against production:

- `https://www.darekanderson.me/assets/post-templates.js` sha256
  `433859507a5144ec7ce27c7e9f898f17a43f29eaca18b1e721fad61216716728`
  — byte-identical to the shipped file; all five new ids present in
  the served bytes.
- Production notes.html serves the extended Google Fonts link
  (`family=Rubik+Burned` et al. present).
- All four new textures serve 200: swirl.svg, memphis.svg,
  metro-swoosh.svg, haze.svg.
