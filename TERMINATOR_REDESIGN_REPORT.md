# WildClash Terminator Redesign — Report

Darek, Dec 2, 19:24 ET: "the terminator page is super corny. I want it to be pixely like machine like pillars and tendrils and metal and machines. but that old school terminator look too. but I dont really want terminator faces unless its the pixel sprites tastefully used. and figure out what art aesthetic to apply."
Amendment, Dec 2, 19:25 ET: "like that star thing with the floating terminator head is sick" — kept, see the faces audit.

Shipped: commit `cb6f614` on main (lane commit `edacd03` + merge-forwards), live-verified on production Dec 3, ~00:52–00:56 UTC.

## The aesthetic: Cassette Futurism, low-res 2D strand

Source: `~/workspace/research_notes/wiki/aesthetics-and-eras.md`, Cassette Futurism entry.

- **Name / era:** Cassette Futurism — mid-1970s to early-1990s analog-mechanical sci-fi, executed here in its low-resolution 2D graphics strand as 16-bit pixel art.
- **Wiki traits used:** chunky physical machinery with visible fasteners and functional detail; cryptic indicator lights and labels; low-res 2D graphics, "high tech, low res"; a blue-collar, lived-in industrial future where the machines are old, heavy, and still running.
- **Canonical references (wiki):** Alien (the Nostromo's industrial interiors), Blade Runner, early microcomputer graphics.
- **Why it fits the brief:** "Pixely + pillars and tendrils + metal and machines + old-school Terminator" is exactly this register. The Terminator future-war world is a Cassette Futurism world: a factory floor of gunmetal machines, not chrome clip-art. Pixel art is the era's native low-res 2D language, so the world renders as period game background art while the Rounds 1–2 HUD chrome (red machine-vision readouts, targeting brackets, scanlines) survives as the UI layer, red now used sparingly as accent instead of wallpaper.
- **Rejected:** Cyber Y2K (chrome, but icy-blue glossy techno-optimism — wrong register); Chromecore (mirror chrome but factory-fresh, explicitly "no dirt or grain" — wrong for factory depths); DOS/ANSI (text grid only, cannot carry pillars and tendrils); CRT Terminal (already the Fallout band's language); 80s chrome/airbrush (literally the corny plates being removed); Synthwave (neon grids, wrong world).

## The build

**Three new plates** — AI-generated pixel-art scenes, then forced onto true pixel grids with PIL (downscale NEAREST to the grid, upscale NEAREST to ship size, so every pixel is a clean block; `image-rendering: pixelated` in CSS keeps them crisp at any display size):

| Plate | File | Grid → ship | Size | Content |
|---|---|---|---|---|
| PLATE 00 (hero) | `assets/img/pixel-hall.webp` | 256×256 → 768×768 | 101 KB | Machine hall: towering gunmetal pillars, coiled cable tendrils hanging from the ceiling trusses, machinery rows, central conveyor aisle into black depth, sparse red indicator lights. No faces, no text. |
| PLATE 02 (banner) | `assets/img/pixel-skyline.webp` | 512×171 → 1536×513 | 110 KB | Factory spires and antenna towers with red warning lights, an angular machine craft sweeping an amber searchlight beam, rubble foreground, smoky red-grey sky. |
| PLATE 03 (detail) | `assets/img/pixel-arm.webp` | 224×224 → 672×672 | 80 KB | Chrome piston assembly arm close-up, cable tendrils, chain conveyor, weld sparks, one red indicator light. |

Generation source ids (raws): `media-generation-wc-pixel-hall-raw-0-1cc3d667-9a6f-4cc9-986e-b1120f7ef32a`, `media-generation-wc-pixel-skyline-raw-0-54e70d67-56df-456a-96a2-21dc16f8afd4`, `media-generation-wc-pixel-arm-raw-0-6ca6b62c-8b5d-4572-822d-904af864a2cf`. Each raw was visually judged before processing: hall and arm pass clean; the skyline's craft reads as an angular machine silhouette with a searchlight (no face, no portrait) and stays.

**CSS (`assets/wildclash-terminator.css`, Round 3 section + targeted edits):**
- Body field: the red graph-paper grid is gone. Now a gunmetal dither checker + faint steel grid + a weaker red radial glow at top (alpha .14 → .10).
- Girder pillars: at viewports ≥1280px (where the page margins are empty field), two 30px riveted beam columns run down both edges, built from layered body backgrounds (rivet dot + segment seam every 96px + beam shading). Decoration only; no text sits on them.
- Hero plate widened 430px → 620px (a scene, not a portrait).
- The pulsing eye-glow overlay (`.wc-eye`, `wc-eye-pulse`) is deleted with the skull it belonged to.
- File header comment now names the aesthetic.

**HTML (`work/wildclash.html`):** only the three figure blocks changed (image, alt, dimensions, plate caption). Every other byte of copy, facts, and structure is identical to Rounds 1+2 (verified by diff).

**Deletions:** `assets/img/endo-hand.webp` and `assets/img/hk-banner.webp` removed from the repo (the page was their only reference). `endo-skull-hero.webp` stays in the repo because `arcade.html` uses it as a showcase card image; it is no longer on the WildClash page.

**Untouched, per standing rules:** no popups (JS popup purge + CSS force-hide intact; DOM check shows 0 `.hire-pill`, 0 `.pop-veil`); page still excluded from alive.js/css; JS file unchanged (the eye glow was CSS-only); all four case panels visible by default, no-JS complete.

## Faces audit

Every face-like element on the page, before → after:

| Element | Before | After |
|---|---|---|
| Airbrushed chrome endoskull portrait, PLATE 00 (720×720, with pulsing eye-glow spans) | Big hero face | **OUT.** Replaced by the machine hall. Eye-glow CSS deleted. |
| Airbrushed endoskull hand, PLATE 03 | Homage plate | **OUT.** Replaced by the assembly arm; file deleted from repo. (Not a face, removed as part of the same airbrush homage set.) |
| Airbrushed HK banner, PLATE 02 | Homage plate | **OUT.** Replaced by the machine skyline; file deleted from repo. |
| Pixel endoskull SVG beside the title (`.wc-endo`, 92px, drawn by wildclash-terminator.js) | Small pixel sprite | **KEPT** — permitted class: pixel sprite, small, tasteful. |
| Pixel endoskeleton sprite bobbing in the header starstrip (`sprite-bot.webp`, 46px) | Small pixel sprite | **KEPT** — same class. |
| Pixel skull sprite in the index card (`sprite-skull.webp`, 54px) | Small pixel sprite | **KEPT** — same class. |
| **Footer starstrip: twinkling star field + the floating pixel Terminator skull (42px, bobbing)** | Darek's piece | **KEPT AS-IS by Darek's direct word, Dec 2, 19:25 ET: "like that star thing with the floating terminator head is sick."** This is the star element the amendment names (the header strip carries the matching bot sprite; both strips and sprites preserved untouched). |
| New plates (hall / skyline / arm) | — | No faces. The skyline craft is a machine silhouette with a searchlight beam, not a face or portrait. |

Net: zero portrait faces on the page. Faces survive only as small pixel sprites, plus the starstrip piece Darek explicitly exempted.

## Contrast / accessibility

No text-bearing color changed. Body copy remains #f2f2f2 on #0b0b0b (≈17.6:1); the Rounds 1–2 AA floor (≈5.4:1 at the dimmest HUD text) is untouched. The palette changes are background decoration only (page-margin field, girder columns) with panel backgrounds and all text colors identical. Reduced-motion blocks updated to drop the deleted eye-glow references; star twinkle, sprite bob, ticker, and scan sweep keep their existing reduced-motion handling.

## Checks

- Headless DOM state (merged tree): 84 star elements scattered across both starstrips; 0 hidden case panels; 0 `.hire-pill`; 0 `.pop-veil`; pixel endoskull SVG injected; targeting readout auto-locks TARGET 04 (RESULTS). `__wcTermTest` surface unaffected (JS unchanged).
- `clipv3/harness3.js`: **39/0 PASS** on the merged tree. (An interim 38/1 on the un-merged branch was a stale-base artifact — the branch predated a hero-lane fix already on main; pristine origin/main scored 39/0 and the merged tree matches it.)
- `clipv3/harness2.js`: **230 PASS / 8 FAIL** — all 8 failures are the pre-existing tagline checks expecting the removed "They're deploying armed robot dogs in Haiti" line (baseline was 225/8 before this lane; pass count rose with other lanes' merges, failure set identical, zero added by this lane).
- Captures (headless Chromium, in `terminator-redesign-captures/`): `before-desktop.png` (Rounds 1+2 state), `after-desktop.png`, `after-390.png`. 390px capture shows no horizontal overflow; full-page after capture was reviewed section by section during the build (all plates, panels, banner, footer starstrip render in place).
- Copy preservation: `git diff` on `work/wildclash.html` vs the pre-lane main shows only the three figure blocks (plus the Contact nav line, which came from main's own contact-page merge, not this lane).

## Live proof

Push landed as main `cb6f614` (Dec 3, ~00:44 UTC). Production fetches Dec 3, ~00:52–00:56 UTC:

- `GET /work/wildclash.html` — contains `pixel-hall.webp` (1 match), `endo-skull-hero` gone (0 matches), new captions present.
- `GET /assets/wildclash-terminator.css` — 23,660 bytes, byte-size identical to the shipped file; `ROUND 3` section present.
- `GET /assets/img/pixel-hall.webp` — 200, 104,250 B. `pixel-skyline.webp` — 200, 113,416 B. `pixel-arm.webp` — 200, 82,358 B (all match local file sizes).
- `GET /assets/img/endo-hand.webp` — 404, as expected for the deleted file.

Note: the first production fetch (~00:45 UTC) still served the Rounds 1+2 build — Vercel lag with several lanes deploying the same hour; the re-fetch at ~00:52 UTC confirmed the new bytes. An early CSS grep briefly suggested a partial deploy; a direct diff proved the production CSS at that moment was simply the old file (the grep had matched pre-existing sprite `image-rendering` rules), and the later fetch confirmed the full new CSS.
