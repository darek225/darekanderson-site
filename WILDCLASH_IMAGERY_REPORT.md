# WildClash — Round 2: Imagery + 90s Clip Art + Motion

Darek's clarification (22:08–22:09 ET, Dec 1 2026): round 1 was readable Terminator HUD
chrome but had almost no actual pictures. He meant 90s graphics/designs/clip art and
Terminator-like images, and the page should feel alive and moving in that idiom.
This round adds the imagery layer and the motion layer. Round 1's readability
contract is untouched.

## Images (all original AI-generated homage art — no film stills, no logos, no copied frames)

Generated with the media image tool (5 generations, each visually judged before shipping),
then compressed with PIL into `assets/img/`. Combined weight of all five: **291 KB**.

| File | Prompt gist | Raw → shipped | Placement |
|---|---|---|---|
| `assets/img/endo-skull-hero.webp` | 90s game box-art airbrush: chrome endoskeleton skull, glowing red eyes, black bg | 1600×1600 / 461 KB → 720×720 / 71 KB | Hero plate (PLATE 00) under the header, targeting brackets + scan sweep + CSS eye-glow overlay |
| `assets/img/hk-banner.webp` | 90s sci-fi game art panorama: flying hunter-killer craft, searchlights, ruined city, red sky | 2736×912 / 454 KB → 1600×533 / 91 KB | Full-width banner plate (PLATE 02) after the case file, lazy-loaded |
| `assets/img/endo-hand.webp` | Airbrush close-up: chrome endoskeleton hand + forearm, pistons/cables, black bg | 1600×1600 / 585 KB → 720×720 / 93 KB | Floated detail plate (PLATE 03) inside the BUILT panel, lazy-loaded |
| `assets/img/sprite-skull.webp` | 16-bit pixel-art robot skull icon, red eyes, black bg | 1600×1600 / 158 KB → 288×354 / 22 KB (bbox crop, NEAREST) | Index card + footer starstrip |
| `assets/img/sprite-bot.webp` | 16-bit pixel-art endoskeleton side-view sprite | 1600×1600 / 105 KB → 144×360 / 14 KB (bbox crop, NEAREST) | Header starstrip, bobbing idle animation |

Judgment notes: skull, banner, hand and pixel skull passed as-is — on-theme, no text
in-image, no specific film likeness (generic endoskeleton motifs). The bot sprite
generated with **cyan** optics, off the page's red/amber palette; fixed in
post-processing (cyan glow pixels remapped to red in PIL) rather than spending a
regeneration. Verified visually after the recolor.

## 90s clip art + design artifacts (CSS/SVG, no extra requests)

- **Chrome beveled buttons**: target buttons are now silver-gradient OS buttons
  (light top/left, dark bottom/right bevels, inset highlights); pressed state flips
  to a red gradient with reversed bevel. SCAN button and case-nav links got bevels too.
- **Beveled panels, sunken readout**: case panels, index card and scanner carry inset
  light/dark bevel shadows; the readout is inset-sunken.
- **Pixel divider bars**: animated red/amber/block divider between scanner and case
  file; amber/black construction-stripe (hazard) divider before the banner plate.
- **Starfield strips**: header + footer bands with 42 JS-scattered twinkling stars
  each (white/red/amber), dithered radial glows, and the sprites riding the strip.
- **NEW starburst**: rotating amber starburst (clip-path SVG-style polygon) on the
  RESULTS panel — the newest case file (Nov 16, 2026 review).
- **Stat block**: RESULTS gets a 5-cell beveled stat table (subscribers 51, views
  37,569, factory 14 of 14, bank 3 of 3, escapes zero — all numbers from the panel's
  own copy), each cell with a hand-drawn 16×16 pixel SVG icon.
- **SYSTEMS CHECKED readout**: under the target buttons — "5 TARGETS // 4 CASE FILES
  // 1 CHANNEL — ALL ONLINE". Real counts from the page (no fake hit counter).
- **Dithered checker** worked into the body margin field; chunky pixel corner
  brackets (round 1) now also frame the hero and banner plates.
- **Alert ticker**: marquee under the index card using only facts already in the
  page copy (publish slots, subscribers, views, factory, bank, escapes). Marked
  `aria-hidden` since every fact also appears in the case file.

## Motion layer (the 22:09 addition — page feels alive, 90s idiom)

- Animated pixel divider bars (stepped slide) + hazard stripe slide.
- Twinkling starfield in both strips (per-star random delay/duration).
- Blinking block cursor appended to the targeting readout after each lock-on render.
- Scan sweep (round 1) now recurs on all three photo plates, not just the screenshot.
- Sprite idle animation: bot and skull bob in `steps(2)` inside the starstrips.
- Hero skull eyes: CSS glow overlay at the painted eye positions (37.8%/66.6% ×,
  44.7% y) — slow pulse with a brief blink dip at ~91% of a 5s cycle, `screen` blend.
- Ticker marquee (30s linear loop), NEW burst jitter, REC blink and H1 glitch (round 1) remain.
- **Reduced motion**: the `prefers-reduced-motion` block now freezes every round-2
  animation (stars static, ticker parked, eyes static glow, dividers/burst/cursor still).
- No animation runs behind body text: motion lives in strips, dividers, plates,
  buttons and the readout chrome only.

## Readability re-check (round 1 contract)

- Body copy unchanged: #f2f2f2 on #0b0b0b panels = **17.58:1**, 16px/1.65. No text
  sits on any image; every image is on its own framed plate with a caption bar.
- New text-bearing elements: ticker #ffb000 on #000 ≈ 10.6:1 (decorative,
  aria-hidden); syscheck #c9c9c9 on #0b0b0b ≈ 11.9:1; stats labels #ffb000 on
  #050505 ≈ 10.4:1, stat numbers #fff on #050505 ≈ 20:1.
- Chrome target buttons: black on silver gradient, worst stop #7d858f ≈ 5.5:1;
  pressed state black on red gradient, worst stop #f03a28 ≈ 5.4:1. (An earlier
  draft bottomed at #c1170d ≈ 3.4:1 — caught in review and lightened.)
- Copy preservation spot-checked programmatically: all key strings from round 1
  still present; HTML tag balance clean; `node --check` clean; all six image
  references resolve to files on disk.
- No popups: round 1's purge guard + CSS force-hide untouched and still in force.

## Deploy + live verification

Branch `wildclash-imagery` (worktree `~/workspace/darekanderson-site-wt/imagery`,
based on origin/main 55f8851 so the clip agent's uncommitted tree was never touched),
merged to main and pushed (main at 885b6ac); Vercel auto-deploys from main.

**Live verification — 2026-12-02T03:14:16Z (22:14 ET):** production
`https://www.darekanderson.me/work/wildclash.html` returned 200 and references all
five new images; each image URL returned 200 at its exact shipped byte size
(endo-skull-hero 70,934 B; hk-banner 91,248 B; endo-hand 93,074 B; sprite-bot
13,858 B; sprite-skull 21,712 B, referenced twice). Motion/clip-art markers
(`wc-ticker`, `wc-newburst`, `wc-starstrip`) present in the served HTML.
No real-browser screenshot: subagents have no browser access; a visual pass in
the user's Chrome is the remaining check.
