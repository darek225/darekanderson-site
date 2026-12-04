# ARCADE PAGE — report (Dec 2, 2026)

Darek (Dec 2, 15:16 ET): "There should just be a page on the website you could go to where it's all like the games and interactive stuff, like a showcase of it fully."

Shipped: `arcade.html` (+ `assets/arcade.css`, `assets/arcade.js`), nav entry in `assets/kit.js`, and a builder refactor of `assets/toys.js`. Live verification at the end of this report.

## Step 1 — Inventory (from the repo, not memory)

| Piece | Lives at | On the Arcade |
|---|---|---|
| Detroit hero android (gaze, pokes, ambient clips, reach-poke menu) | index.html `#android-hero` | Showcase card → home |
| Fishtank v3 (WebGL pond, 13 fish, behavior sim, click-feed) | index.html `#tank`, `assets/fishtank.js` | **Live in place** |
| Bubble Tank toy (DOM bubbles: make/drag/pop, size slider) | `assets/toys.js`, auto-mounts on `body.t-gloss` pages with a `main`/`.page` | **Live in place** |
| Mini Mines toy (5×5, 3 mines) | `assets/toys.js`, Carolina Trade Sites (`t-xp`) | **Live in place** |
| Developer Console toy (fake Source console) | `assets/toys.js`, Muse PC (`t-aero`) | **Live in place** |
| Pip-Boy Panel toy (STAT/DATA/MAP + RAD dial) | `assets/toys.js`, Frontier (`t-imperial`) | **Live in place** |
| CD Room (Three.js listening room, drag discs, visualizer, Spotify rack) | cds.html | Showcase card → cds.html |
| Three Doors (Fallout band) | index.html `#doors` | Showcase card → home #doors |
| Targeting Computer scanner | work/wildclash.html | Showcase card → WildClash |
| Notes template system + RE-ROLL (31 templates) | notes.html, `assets/post-templates.js` | Showcase card → notes.html |
| Living background (PS3 wave + soap bubbles, pointer-reactive) | index.html, `assets/interactive-bg.js` | Showcase card → home |
| Site search (184 entries) | search.html | Showcase card → search.html |
| Story sticker wall (drag photos) | story.html via toys.js `t-scrap` branch | Not carried: it drags that page's own photo frames; nothing self-contained to mount |
| CTS draggable windows + clock | toys.js `t-xp` branch | Not carried: page furniture for the CTS case file, not a standalone toy |

## Step 2 — Embed engineering

**Tank: true second instance, zero fishtank.js changes.** fishtank.js's only DOM dependency is `document.getElementById("tank-canvas")`; all input binds to the canvas itself, and it already ships an IntersectionObserver pause (threshold .12), visibilitychange pause, DPR sizing, and a reduced-motion static frame. arcade.html supplies its own `<canvas id="tank-canvas" width="960" height="430">` inside the same `.tank-wrap` markup as home, with the same hint line ("click the water to feed them"). pass3.css carries the tank styles; arcade.css overrides only the `.tank-wrap::after` feather gradient so the pond feathers into the arcade's black instead of home's azure.

**Toys: one refactor, shared code.** toys.js rebuilt each toy as a builder function (`buildBubbleTank`, `buildMiniMines`, `buildConsole`, `buildPipboy`) exported as `window.__toys`. The per-body-class auto-mounts call the same builders, so home/CTS/Muse-PC/Frontier behavior is unchanged; the only internal changes were scoping the bubble tank's element lookups to its own section (was `document.getElementById`) and the Pip-Boy RAD dial to a class (was a page-unique id), both required for safe off-page mounting. The console builder takes an optional chapters list; the arcade passes its own section names. arcade.js mounts the four builders into `data-toy` slots.

**Cards for the heavy pieces.** The android (a full-viewport video player welded to the home hero), the CD Room (a full-page Three.js scene), the doors, the scanner, the notes system, the living background and search each get a card: real imagery where the repo has it (hero poster `assets/photos/android-neutral.jpg`, the featured album's art from cds-data.json, WildClash's `assets/img/endo-skull-hero.webp`), one factual line, one chunky action button into the real thing. No invented first-person copy anywhere on the page.

**Nav + cross-links.** kit.js gained `addArcadeLink()` mirroring the CD RACK block exactly: an ARCADE link appended to whatever nav a page has (verified on home: the kit-top nav now ends …SEARCH, CD RACK, ARCADE; on the arcade page itself it sits in the `.site-nav` links next to CD RACK). The arcade footer links back to Home, CD Rack, Notes and WildClash; every card links to its piece's home.

## Skin

80s arcade cabinet / Chromecore-Outrun per the wiki catalog: mirror-chrome gradient marquee type (Orbitron 900) with a magenta drop shade, neon cyan→magenta rule, perspective grid floor in the header, cabinet panels with neon hairlines, chunky arcade buttons with a hard 6px base shadow that compresses on `:active`. Body text #c3d5e8 on #05060e (≈10:1), headings near-white; buttons dark text on cyan (≈9:1). Content is fully visible with no JS: the tank canvas and cards are static HTML; only the toy slots are JS-filled (they are games; their captions are plain HTML).

## Perf guards

- Tank: fishtank's own IntersectionObserver + visibility pause and DPR sizing, unchanged. It is the page's only WebGL context and only rAF loop.
- Toys: pure DOM, no loops (the CTS clock toy is page furniture and was not carried).
- Cards: images `loading="lazy"`; the album art is the same Apple CDN URL the CD page already loads.
- Mobile (390×844 emulation): toys stack 1-up, cards 1-up, zero horizontal overflow (scrollWidth 390 = innerWidth 390), tank + 4 toys live.

## Verification (headless Chromium, SwiftShader, local server)

Arcade smoke (CDP-driven, real page): **no uncaught exceptions**; `__arcadeTest.toysMounted()` = 4; kit nav contains the ARCADE link; tank `fish()` = 13 and log = `["swim"]` (IO started it); `__tankTest.feed(0.5)` → 5 pellets, fish enter FEED state, `bites()` = 4 within 60 s wall (the sandbox sim runs at a fraction of real time under SwiftShader; full consumption is proven by the Node harness below); canvas pointerdown handled; toy interactions logged (bubble-make, mine click, Pip-Boy RAD 0→7, console answers "help" with its command list); 7 showcase cards present. Desktop + mobile screenshots eyeballed: marquee, grid floor, feathered tank, stacked mobile layout all read as designed.

Regression A/B against the branch base (c9f52f2), same harness: Muse PC identical (console toy auto-mounts, marquee present); home: kit.js runs (marquee + ARCADE in kit-top nav), toys.js completes, home tank reports 13 fish. One pre-existing quirk confirmed in BOTH versions and left alone: index.html has no `main`/`.page` element, so the bubble tank's home auto-mount has always been a silent no-op there (it mounts on pages that have a mount point); the refactor preserves that behavior exactly.

Node: `node --check` clean on toys.js / kit.js / arcade.js; `node tank-harness.js` **11/11 PASS** (0 violations in 19,358 steps) against the fishtank.js this page loads.

## Live verification

Dec 2, 2026, 15:48 ET: `https://www.darekanderson.me/arcade.html` returns 200 and is sha256-identical to the shipped file (0ca1a494…), with the tank canvas, toy slots and ARCADE markers in the served bytes. Production `assets/toys.js` (b4540820…), `assets/kit.js` (204f395b…, contains `addArcadeLink`), `assets/arcade.js` (17f00725…) and `assets/arcade.css` (b69d56dd…) are all byte-identical to the merged local files. Merged to main as 4ee1fdc over the concurrent hero-calm / BG v3 / polish-loop landings with no conflicts; the arcade smoke was re-run green against the merged tree before pushing.
