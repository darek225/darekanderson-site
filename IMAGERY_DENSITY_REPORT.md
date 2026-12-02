# Imagery Density Pass — Report

Darek's directive (22:19 ET, Dec 1 2026): "more sprites and clipart and real images, like tons of cropped 90s images." WildClash excluded (its imagery pass already shipped); hero/player, fishtank and `assets/interactive-bg.js` untouched per lane exclusions.

**Result: 18 generated era plates placed across 17 pages (20 placements), plus 3 hand-made SVG sprites/doodles. Total added image weight: 1,272 KB (target <1.5 MB). All images visually judged before placement; zero contain baked text; all carry alt text, width/height attributes, and `loading="lazy"` (all are below the fold or band-side art).**

## How it was built

- New worktree `imagery2` on branch `imagery-density`, branched from origin/main, merged with latest origin/main immediately before pushing (clean merge; the polish lane's new texture SVGs came in alongside). Pushed as `93ae025`.
- All styling lives in one new additive file, `assets/imagery2.css` (`.ix-*` classes only: era frames, band side-art floats with clearfix, sprite bob animation gated behind `prefers-reduced-motion: no-preference`, so reduced-motion users get frozen sprites). Each touched page gained exactly one stylesheet link; HTML diffs are pure insertions plus that link.
- Generated files were renamed from pipeline names to `assets/img/ix-<name>.webp` and re-encoded with PIL (sized to placement, quality 64–76). Raw generations ran 114 KB–1.47 MB; shipped files run 15–152 KB.

## Per-page placements

| Page | Image | Source | Size | Placement |
|---|---|---|---|---|
| index (XP band) | ix-xp-clipart.webp — chunky 90s clip-art CRT computer, green-hills screen | generated | 33 KB | floated side art in the Work band |
| index (News band) | ix-news-halftone.webp — halftone 1950s city street, vintage cars | generated | 137 KB | floated side art in the Field Notes band |
| index (Medieval band) | ix-woodcut-dragon.webp — woodcut dragon breathing flame, framed plate | generated | 120 KB | floated side art in the Study band |
| index (Fallout band) | ix-rocket-ad.webp — 50s retro rocket poster over desert mesas | generated | 124 KB | tall floated side art in the Three Doors band |
| index (Teletext footer) | pixel rocket + pixel spark SVGs | hand-made SVG | inline | footer band ornaments; rocket bobs in 2-step pixel animation |
| work/dowser (medieval) | ix-woodcut-owl.webp — woodcut owl on a forked dowsing branch over underground water | generated | 148 KB | plate after the screenshot plate |
| work/bookvera (newspaper) | ix-halftone-books.webp — halftone stack of hardcovers + reading glasses | generated | 126 KB | plate after the screenshot plate |
| work/backseat (Y2K chrome) | ix-chrome-cd.webp — chrome CD among liquid-chrome blobs, dark CGI render | generated | 30 KB | plate after the screenshot plate |
| work/continuous-ai (Aqua) | ix-aqua-orb.webp — glossy Aqua orb with circuit traces | generated | 34 KB | plate after the screenshot plate |
| work/carolina-trade-sites (XP) | ix-xp-house.webp — glossy XP-icon house framing + yellow tower crane | generated | 42 KB | plate after the screenshot plate |
| work/deal-snipers (wiki) | ix-binoculars.webp — B/W clip-art binoculars + scope reticle | generated | 15 KB | plate after the screenshot plate |
| work/neverreteach (card catalog) | ix-catalog-owl.webp — red-brown rubber-stamp owl with spectacles reading | generated | 81 KB | tilted stamp plate after the screenshot plate |
| work/muse-pc (Aero) | ix-aero-aurora.webp — Vista-style glass aurora ribbons | generated | 30 KB | plate after the screenshot plate |
| work/frontier (retro) | ix-rocket-ad.webp (same file as index Fallout band, different band context) | generated | 124 KB | plate after the screenshot plate |
| news (newspaper) | ix-press.webp — engraving of an iron printing press + blank paper stack | generated | 89 KB | plate under the page opener |
| notes (forum) | ix-floppy.webp — chunky clip-art floppy disk, modem, mouse | generated | 27 KB | plate under the page opener |
| resume (typewriter) | ix-typewriter.webp — sepia photo of a typewriter with blank sheet | generated | 24 KB | plate above the print button |
| study (textbook) | ix-textbook-diagram.webp — engraving of gear assembly + rooted plant | generated | 92 KB | plate under the page opener |
| businesses (skeuo) | ix-workshop.webp — photo of leather tool belt + hand tools on a scarred bench | generated | 54 KB | plate under the page opener |
| updates (gloss) | ix-gloss-ornament.webp — Frutiger Aero goldfish, bubbles, dewy leaves | generated | 57 KB | plate under the page opener |
| story (scrapbook) | hand-drawn ink swoosh-arrow + star SVG doodle | hand-made SVG | inline | above the contents spread |

## Deliberate non-additions

- **work/andola.html** already carries 13 real job photos (Novant Wesley Chapel + patio before/after sets) — the densest page on the site; no generated art added.
- **story.html** already leads with two real photos of Darek (`researcher-darek.jpg`, `hero-darek.jpg`); real beats generated for personal content, so it received only the scrapbook doodle.
- **Index gloss band and brutalist band**: gloss band sits directly under the hero (clip lane's territory, and already bubble/gloss saturated); brutalism's idiom is anti-ornament, so it stays bare by design.
- Every work page's real screenshot remains the lead plate; generated art supports, never replaces, real project imagery.

## Quality gate

Each of the 18 generations was opened and judged: era fit, no garbled or readable text (all prompts banned text; the halftone street scene's signage is illegible dot-pattern at shipped size), no logos/characters/stills. All 18 passed on first generation; none needed regeneration or dropping. Figure-tag balance and image-file existence were asserted programmatically across all 17 edited pages; git diffs confirmed content-preserving (only insertions, the stylesheet link, and an `ix-host` clearfix class on four band sections).

## Live verification (Dec 1 2026, 22:26 ET / 03:26 UTC)

After pushing `imagery-density:main` (633aa64..93ae025) and waiting for deploy:

- `https://www.darekanderson.me/` — 200; served HTML references ix-xp-clipart, ix-news-halftone, ix-woodcut-dragon, ix-rocket-ad.
- `https://www.darekanderson.me/work/dowser.html` — 200; references ix-woodcut-owl.webp.
- `https://www.darekanderson.me/news.html` — 200; references ix-press.webp.
- `https://www.darekanderson.me/work/frontier.html` — 200; references ix-rocket-ad.webp.
- Image byte checks (served size = local size, exact): ix-woodcut-owl.webp 200 / 151,954 B; ix-rocket-ad.webp 200 / 127,086 B; ix-gloss-ornament.webp 200 / 58,538 B; ix-catalog-owl.webp 200 / 83,612 B; assets/imagery2.css 200 / 2,091 B.

Caveat (standing): this lane has no browser, so no screenshot of the placed plates exists; float/clearfix behavior is asserted in CSS, not eyeballed. A visual pass in Darek's Chrome remains the final check, particularly the floated band art on mobile widths (it stacks centered under 640 px by design).
