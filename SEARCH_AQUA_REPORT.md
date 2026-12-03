# SEARCH FRUTIGER AQUA — Report

Shipped: Dec 2, 2026 (ET) · Lane: search-aqua (recovery) · Darek's brief (19:09 ET): the search page is "pretty cool" but should "dial more into like a Frutiger Aqua... stylize it even more and give it some like depth and like shiny shit like the Frutiger Aqua has."

## Partial-work audit (recovery)

The original lane died in the Dec 2 runtime restart with zero commits. On disk in the worktree: `search.html` modified (+78 lines: stylesheet link, the `.aqua-world` layer stack, the `.aqua-front` glass layer, the script tag), complete `assets/search-aqua.css` (454 lines) and `assets/search-aqua.js` (parallax), capture + contrast tooling, and the full BEFORE capture set. The design and code were sound and were kept as-is. What was missing, and what this recovery did: merged main forward, shot the AFTER captures, ran and fixed the contrast verification (below), re-shot captures against the final CSS, ran all harness suites, committed, merged, live-verified, and wrote this report.

## What shipped (presentation only)

- **Layered aqua world** behind the page, pure HTML/CSS (painted with no JS): deep layer (sky-blue → watery teal gradient, surface sun-glow, reef silhouettes, seaweed, fish school), light rays, mid-layer soft orbs, caustic shimmer low in the frame, and 16 rising bubbles with radial specular highlights + inset shading. A front-glass layer (3 large bubbles, 2 clinging droplets) drifts in front of the panel. `assets/search-aqua.js` adds pointer/scroll parallax only (transform-only, rAF-lerped, fully off under prefers-reduced-motion).
- **Aqua-glass chrome**: nav bar and footer links as frosted glass; marquee as a blue gel band; the content panel as frosted glass (backdrop blur + saturate, specular top edge, deep soft shadow).
- **The search pill**: glossy Aqua pill with a specular band across the top, transparent inset input, and a gel SEARCH button (bright cap, deep body, squash on `:active`). Focus ring is a solid AA-blue outline.
- **Results as glass droplets**: cards with a specular streak across the top and a reflected sheen pooling at the bottom edge; the active (keyboard-selected) card gets a solid ring. Kind badges (SECTION / PAGE / NOTE) are glossy orbs. Match highlights are gel-yellow pills.
- **Type**: Segoe UI / Frutiger / Myriad humanist stack; all text dark navy (`#062a44` family) on the bright glass.
- **Grounding**: wiki `aesthetics-and-eras.md`, Frutiger Aqua entry — bubbles as a primary motif, caustic light through water, deeper reef teals, fish/coral, Helvetica/Frutiger type voice, "a desktop as an aquarium."

## Decisions and confessions

- **Filter chips**: the search page has no filter chips (checked search.html / search.css / search.js — filtering is by typed query only). The brief's "glossy orbs, brighten + squash on press" treatment landed where chip-like elements actually exist: the gel SEARCH button (brighten on hover, squash on press) and the kind badges (static glossy orbs). No UI was invented to satisfy the phrase.
- **Fish**: kept. They are deep-layer silhouettes at 0.24–0.48 opacity in dark reef teal, mostly behind the panel — they read as aquarium depth, not clip-art. Judged from the after-captures.
- **Bubbles are search-page-only.** The home background's removed bubbles were not touched; nothing here reuses that code or reintroduces them anywhere else.
- **Search behavior untouched**: `assets/search.js`, the index, and all result content are byte-identical to main. The search.html diff is only the stylesheet link, the two decorative layer divs (aria-hidden), and the parallax script tag.

## Contrast (the honest part)

First probe runs produced garbage (white-text elements at CR 1.00) because the scorer's brightest-percentile method scores white glyphs against themselves. The method was rebuilt in three steps, each diagnosed from the actual pixels: glyph-excluded p99 → glyph-adjacent sampling → true glyph boxes via Range rects from the probe, with the transient front-bubble layer hidden during scoring (50%-opacity decoration that drifts over text for a second and never rests there; report captures keep it). With a trustworthy method, three gel elements genuinely failed AA and were fixed in the CSS, not in the ruler:

- Gel gradients re-stopped so the deep zone covers the glyph band (bright cap now ends at 30% on the button, 26% on the badge, 34% on the marquee) and stops deepened (`--aq-gel-2 #0d6a9e`, `--aq-gel-3 #095a8c`, `--aq-gel-4 #064e7d`).
- Button specular band shortened (47% → 30%) and softened so it never sits behind glyphs; badge radial highlight shrunk to the corner.

Final scores (worst-case backdrop in the glyph band, all states): **every text element ≥ 4.5:1** — worst is the hint at 4.84; gel button 4.92, kind orb 5.75, marquee 6.21 (bold segments 5.11), title links 7.11, body text 8.6–14.8. Full table: `search-aqua-contrast.py` output over `search-aqua-captures/contrast-*.json/png` (tooling committed).

## Verification

- Captures (committed in `search-aqua-captures/`): before/after × desktop (empty, results for "dowser", no-results) × 390px portrait (empty, results). After-set re-shot against the final CSS. Overflow: 0 at every size/state; results state returns the same 22 results for "dowser" as before.
- Suites: bg 61/61, polish-loop 556/556, home-polish 29/29 (one earlier run hit the documented D1/D2 frame-starvation flake; this lane does not touch index.html), tank 11/11, clipv3 harness3 PASS 39 / FAIL 0, harness2 230 pass / 8 fail — the 8 are exactly the pre-existing tagline checks from Darek's robot-dogs removal, none new.
- No-JS: the world, panel, pill, and results styling are CSS/HTML; search itself required JS before this lane and still does (unchanged). Reduced-motion: all bubble/ray/caustic animation off, parallax off. Print and forced-colors: decorative layers hidden.

## Live proof

See the ship log in git: production `search.html` and `assets/search-aqua.css` fetched after deploy and compared against the merged tree (hashes recorded in the lane transcript).
