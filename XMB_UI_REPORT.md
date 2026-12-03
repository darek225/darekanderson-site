# XMB UI REPORT — the text and design over the PS3 wave, in the real XMB UI language

Darek, Dec 2, 18:44 ET: "also the text over that section and designs should look like the ps3 looks and UI."
Shipped: merge `75cdc14` on main (feature commit `2c6f6c6`, branch `xmb-ui`). Live-verified Dec 2, ~18:59 ET (see Live proof).

## What was built

Two new files, loaded only by `index.html`, after `polish-loop.css` / `polish-loop.js`. No other lane's file was edited; everything below is cascade override plus one small JS.

- `assets/xmb-ui.css` — the skin.
- `assets/xmb-ui.js` — sentence-case transform of chrome text nodes + the XMB clock.
- `index.html` — three additions only: the Source Sans 3 font link, the `xmb-ui.css` link, the `xmb-ui.js` script tag.

## XMB traits implemented, each tied to the reference

1. **The SCE typeface treatment.** The XMB system font is SCE-PS3 Rodin (Fontworks Rodin Latin), a light humanist sans. The skin's stack is `"SCE-PS3 Rodin LATIN", Rodin, Frutiger, Myriad Pro, "Source Sans 3" (loaded), Segoe UI, …` and every skinned element is set in it at weight 300/400, white, with the XMB's soft dark text shadow (`0 1px 3px rgba(3,12,26,.65), 0 0 16px rgba(3,12,26,.30)`) — no bold, no mono, no all-caps chrome anywhere in the layer. Before: IBM Plex Mono caps in the hero menu, Nunito 900 in the header and headline.
2. **Sentence case.** XMB labels are sentence case; the shared shell writes its nav/menu text in all caps and CSS cannot convert all-caps source to sentence case, so `xmb-ui.js` rewrites text nodes only (words, facts, hrefs untouched; two-letter marks `DA`/`CD` keep caps; `WILDCLASH` is brand-protected to "WildClash"). "WORK / PROJECT UPDATES / MAIN MENU" now read "Work / Project Updates / Main Menu".
3. **The cross-media bar composition.** The header's white pill, panel background, blur, shadow and per-item pill borders are gone. The category items (his existing kit nav: Work, Notes, Study, Story, Resume, Contact, Search, CD Rack, Arcade — no new navigation invented) float in a row over the wave with generous spacing, dimmed to 84% white at rest. A barely-there top scrim (a fading dark gradient, no box, no edge) keeps the floating bar legible over bright bands further down the page.
4. **The selected category.** The current item (`.p3-active`) is full white, scaled ×1.14, with a white glow — the XMB's enlarged, glowing selected category. Hover/focus on any item does the same brighten-and-glow at normal size.
5. **The faint rule under the bar.** A 1px hairline spans the bar's width, fading at both ends, with an 8px soft white glow (`.kit-top::after`).
6. **Sub-items as a plain column.** The hero menu was a chamfered Detroit glass plate with numbered mono rows and separator rules. The plate, clip-path, backdrop blur, tick strip, numbers (`.ah-mi`, display:none) and separators are all removed: a heading ("Main Menu") over a plain vertical column of light items. The pointed item brightens to full white with a glow and a 4px settle, like an XMB sub-menu selection; the poke-press state (`.ah-pressed`) survives as a soft white wash. Polish's own bottom tick line on the menu was left in place — de-plated, it reads as the faint rule under an XMB column.
7. **The date/time readout.** The real XMB shows date + time in the top-right corner of the screen in the same light type. `#xmb-clock` sits at the hero screen's top-right, formatted `M/D H:MM` (24-hour), from the visitor's own clock, updated every 15 s (set once under reduced motion, matching the existing header clock's behaviour). The header's old `HH:MM:SS ET-LOCAL` pill clock is hidden on the home page only — one clock, in the XMB's position and format; it remains untouched on every other page.
8. **Floating tagline + scroll cue.** The tagline slot's glass plate is removed; `#ah-line` is plain light Rodin-stack text with a soft shadow, right side of the screen, where the XMB floats its informational text. The scroll cue loses its trapezoid plate for small, wide-tracked light text ("Scroll ▼", bob animation and reduced-motion handling unchanged).
9. **Gloss band headings.** The kicker, the H1 and the hero-sub over the wave take the same type: kicker at 12px with .34em tracking in 80% white; H1 at weight 300, flat white with a soft shadow (the embossed white-offset shadow is gone); hero-sub at 16px/1.65 in the same stack — its computed colour is still exactly `rgb(255,255,255)` (home-polish D3 asserts this and passes).
10. **Negative space.** The rotating starburst badge in the gloss band has no XMB analogue and is hidden there (facts it carried are duplicated in the kicker and footer badges). The status marquee keeps its real lines but is restyled into the same light type and recased.

## Deliberately not copied, and why

- **A true icon-row XMB with labels only under the selected item.** Our nav items are text links with small glyphs; hiding every label but the selected one would bury his pages' names and break the nav's job. The composition, dimming, enlargement and glow carry the language instead; the glyphs ride along as the category icons.
- **The XMB's exact category set / a second navigation.** The brief said map the existing structure, don't invent new navigation. The kit nav items and the hero menu's links are unchanged in target, order and wording.
- **Sony's font file.** Rodin is a commercial Fontworks face; the stack names it for machines that have it and falls back to the metrically-similar loaded Source Sans 3. No Sony assets are shipped.
- **The wave itself.** Out of scope (the faithful-background lane owns it); this lane is only the layer over it. Era bands below (XP, Pip-Boy, teletext, …) keep their own designs, untouched.
- **CTA buttons and stat cards in the gloss band.** Functional chrome owned by the polish program; the brief's scope was headings/chrome typography. They remain Frutiger-gloss, which now reads as the band's own furniture under XMB type.

## Adaptations (cascade conflicts found and handled, nothing silently killed)

- **Polish PASS 3** paints `h1 .alt` as an animated gradient-text sweep (`background-clip:text`, transparent fill). Flat XMB white required neutralising it from this file (`background:none`, fill restored to currentColor, animation off). Polish's file is untouched; its harness reads its own CSS, not computed style.
- **Polish passes 217/261 + 260** put the scroll cue's press flash and focus pre-light on the `filter` channel; de-plating set `filter:none`, which would have swallowed both. They are re-stated inside the skin (`:active` brightness 1.45, `:focus-visible` 1.25). Pass 233's focus ring colour is untouched and still applies.
- **Polish's header accents** (CONTACT gold halo, SEARCH/CD RACK glows, ARCADE neon) are superseded on the home header by the monochrome XMB treatment via cascade order; their rules remain in polish-loop.css and their harness assertions still pass.
- **Header fit.** At 1280px the full nine-item bar initially clipped the wordmark; the bar was compressed (gap 20px, 15px items) and a ≤1150px tightening step added (gap 14px, 14px items, wordmark sub-line hidden). The ≤700px mobile rules from the mobile pass are preserved verbatim in effect: wrapped full-width nav row, 44px minimum tap targets, no horizontal overflow (measured 0 at 390×844; desktop −15px is the scrollbar, identical to baseline).

## Verification

Harnesses, final tree vs baseline taken before any edit:

| Suite | Baseline | Final |
|---|---|---|
| polish-loop | 556 pass / 0 fail | 556 / 0 |
| home-polish | 29 / 0 | 29 / 0 |
| bg | 61 / 0 | 61 / 0 |
| tank | 11 / 11 | 11 / 11 |
| clipv3 harness3 | 44 / 0 | 44 / 0 |
| clipv3 harness2 | 225 / 8 | 225 / 8 |

The 8 harness2 failures are pre-existing on origin/main and unrelated: they assert the seeded robot-dogs tagline, which Darek had removed from `TAGLINE_LINES` earlier the same day. This lane did not touch them.

Computed-style facts (sandboxed Chromium, `xmb-ui-capture.js`): header background transparent, radius 0; nav links in the Rodin stack at 15px, sentence case ("Work", "CD Rack", "Project Updates"); hero menu background transparent, clip-path none, numbers hidden; clock element present reading the visitor's time in `M/D H:MM`; burst hidden; header seconds clock hidden; hero-sub colour `rgb(255,255,255)`.

Contrast (`xmb-ui-contrast.js`, D3's p99 method against the live wave canvas, 4 samples): nav links 13.87:1, hero menu items 11.69:1, marquee 8.91:1 — all above AA 4.5:1 at every sampled palette moment, before the text shadow's help.

Captures in `xmb-ui-captures/`: `before-desktop.png`, `before-band.png`, `before-portrait.png` (facts JSON alongside) and the matching `after-*` set. The after shots show the floating bar with hairline, the de-plated menu column, the corner clock, and the flat light headline over the wave.

## Live proof

Pushed to main at `75cdc14` (Dec 2, ~18:57 ET). Production fetches at 18:59 ET returned the shipped bytes of both new files: `https://www.darekanderson.me/assets/xmb-ui.css` (full text, `--xmb-font` stack, `#xmb-clock`, PASS-3 neutralisation all present) and `https://www.darekanderson.me/assets/xmb-ui.js` (recase + clock code as shipped). First fetch at ~18:53 ET 404'd while the Vercel deploy was still propagating; the files were confirmed present in the pushed tree (`git ls-tree origin/main`) and served on the follow-up fetch. The lived verdict on the real site remains Darek's, as with every visual lane.
