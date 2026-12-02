# POLISH PASS REPORT — glitch + readability sweep, textures (2026-12-01)

Branch `polish-pass` (worktree `darekanderson-site-wt/polish`), base origin/main `8574bf8`.
Directive (Darek, 22:11 ET): "make sure no glitches on the website and readability —
and keep adding textures and designs into things." Plus the 22:12 ET addition:
remove the ambient-loop decoration from the home page.

All fixes live in shared files (`assets/pass3.css` POLISH section, `assets/pass3.js`
§7) that every in-scope page loads (web2 + pass2 + pass3 on all 19 pages surveyed).
Rules that could reach the WildClash page (it loads pass3.css/js but is owned by
another agent) are scoped `body:not(.t-flash)`, and the JS addition double-guards
(it skips t-flash and skips any page that already has a `.to-top`). Hero markup,
`assets/android-hero.js`, and `assets/video/**` untouched.

## A1. Home nav dock + back-to-top — ROOT CAUSE FOUND (two stacked defects)

The defect pass fixed `position` but the dock still vanished mid-scroll in the
22:09 ET browser screenshots. Cascade audit found why:

1. **Z-index collapse.** pass2.css `body>*:not(#bg-canvas){position:relative;z-index:1}`
   carries ID-level specificity (1,0,1). Every z-index for the floating chrome is a
   normal (non-`!important`) declaration at lower specificity — web2 `.kit-top:70`,
   the defect fix's own `.kit-top:60`, `.hire-pill:75`, `.to-top:90`, `.pop-veil:200`
   — so **all of them computed to z-index 1**, tied with every era band. The home
   dock (`.kit-top`, injected by kit.js as body's *first* child) then lost the
   paint order to every later sibling: `position:sticky` was working, the dock was
   sticking *underneath* the band backgrounds as they scrolled through its strip.
   At scroll 0 nothing overlaps it (visible); mid-scroll a band always covers it
   (gone); it only reappears at the exact top. Matches the screenshots exactly.
   Work pages were immune because `.site-nav` lives inside `.page`, not under the
   `body>*` rule. **Fix (P1):** chrome stacking restated with `!important`
   (kit-top 200, site-nav 190, orbit 180, hire-pill 210, to-top 220, pop-veil 300).
2. **No back-to-top existed on home at all.** `.to-top` is injected by
   `assets/enhance.js`, which home (and news, updates, businesses, resume) never
   loads. **Fix:** pass3.js §7 injects the same control (same `.to-top` styles,
   same 600px threshold, reduced-motion-aware) on any page that doesn't already
   have one.

## A2. THE WORK cards — full-card costume

Cause: the XP band forced `.card{background:#fff!important}`, wiping the
per-project skin tints from web2.css, and `.card .body` had no skin styling at
all — the lower ~2/3 of every card was plain white; ANDOLA / BACKSEAT /
Bookvera / WILDCLASH (the photo cards) showed no era at all below the photo.
Fix (P3, specificity (0,4,1) `!important` over the band rule): XP window frame
stays as the band costume; each card interior is now its project's era — skin
tint restored, a real texture file in the body, an era accent rail
(`inset 4px` left bar), era title type (Georgia for Bookvera/NeverReteach,
IBM Plex Mono for Backseat/Dowser/Snipers/Continuous/Muse PC/Frontier), and
measured accent colors for the idx line and OPEN link (`.idx` opacity .7 → 1).

| Card | Body texture | Accent | Accent on tint |
|---|---|---|---|
| ANDOLA | leather.svg | #256b1e | 6.15:1 |
| BACKSEAT | scanlines.svg | #2f2fa3 | 9.68:1 |
| Bookvera | ledger.svg + red margin line | #8c1d18 | 8.42:1 |
| DOWSER | parchment.svg | #0b5fa5 | 6.00:1 |
| Carolina Trade Sites | blueprint.svg | #0b3fa0 | 8.33:1 |
| DEAL SNIPERS | dither.svg | #b02a18 | 5.94:1 |
| WILDCLASH ARENA (home card) | halftone.svg | #6d28a8 | 7.19:1 |
| NeverReteach | linen.svg | #8a6d00 | 4.55:1 |
| CONTINUOUS AI | concrete.svg | #4b2ea8 | 7.92:1 |
| Muse PC | brushed-metal.svg | #a34400 | 5.74:1 |
| FRONTIER | topo.svg | #556b1e | 5.43:1 |

Body text (#12303f) on the lightest tint: 12.94:1.

## A3. Washed-out band headings — measured fix

Cause: `body.t-gloss .sec-title` (0,2,1) puts a pale gloss pill
(white → #dcf1ff) behind **every** home section title, while era rules
recolored text for their band backgrounds — white (Source) and light-green
(Fallout) text landed on the near-white pill at ~1.1–1.3:1. THE WORK title
had the same defect (white on the white pill). Fix (P2): each band carries an
explicit background+color pair:

| Band heading | Before | After | Ratio |
|---|---|---|---|
| ON THE MACHINES (Source) | #fff on white pill ≈1.1:1 | #fff on #161616 panel | 18.10:1 |
| THE WORK (XP) | #fff on white pill ≈1.1:1 | #fff on XP title-bar blue #123f8f | 9.84:1 |
| THREE DOORS (Fallout) | #7dff8a on white pill ≈1.3:1 | #7dff8a on #060e06 | 15.41:1 |
| FIELD NOTES (news) | pill clashed with broadsheet | no pill, #191713 on #f7f2e7 | 16.03:1 |
| FROM THE STUDY (medieval) | gloss pill on parchment | #4a2f16 on #f3e5bd, double-rule frame | 9.80:1 |
| THE TANK (Aero) | already dark-on-light pill | verified, unchanged | 4.85:1 |
| XP sec-note | #eaf4ff on Bliss ≈4.4:1 | #fff + shadow on band-top blue | 4.88:1 |
| Medieval sec-note | #5a7484 on #e9d9ae ≈4.1:1 | #5d4520 | 6.42:1 |

## Addition (22:12 ET): ambient-loop decoration REMOVED

The `.video-band` section (decorative `assets/video/ambient-loop.mp4` banner,
not a project showcase) is deleted from index.html, with its CSS removed from
web2.css (block + print list) and both selector mentions in pass2.css. The
layout closes up (era bands carry their own margins; nothing else referenced
the band). The video **file is kept**: it remains the visual reference for the
canvas bubble work (referenced by name in interactive-bg.js / pass3.css
comments). Verified: 0 remaining `video-band` references.

## B. Glitch + readability sweep — full list

Fixed:
1. Home dock painted under bands mid-scroll — z-index collapse (A1.1).
2. Back-to-top missing on home/news/updates/businesses/resume (A1.2).
3. Work-card bodies plain white, 4 cards uncostumed (A2).
4. Band headings washed out (A3).
5. **CTS page:** even `.job-card`s ran 20px past the page's right edge at
   ≥760px (pass2 `margin-right:-20px`); at full-bleed viewport widths the card
   edge + offset shadow were clipped by `html{overflow-x:clip}`. Negative
   margin removed; leftward stagger kept (P6).
6. **Continuous AI + NeverReteach footers/nav:** `.colophon p` / `.foot-nav a`
   (var(--muted)) and `.case-nav a` (var(--ink)) sit directly on the dark body
   backgrounds — 2.13:1 / 2.82:1 (Aqua #555) and 2.14:1 / 2.88:1 (Catalog
   #0055aa), effectively invisible. Now #e8e8e8/#f0f0f0 (6.08/6.54:1) and
   #dceaff/#fff (5.99/7.29:1) (P4b).
7. **Link labels:** Andola `.link-label` gold #b8860b on cream panels 2.72:1 →
   #8a5a12 (4.94:1); NeverReteach `.link-label` orange #f80 on gray panels
   1.05:1 → #5f1f12 (5.43:1) (P4b).
8. **CTS entry-no:** yellow #ffd94d on teal 3.47:1 → navy title-bar chip
   #000080 behind it (11.65:1) (P4b).
9. **Microtype:** 30+ real-content label styles sat at 9–11px (card idx 9px,
   tags 9px, badges 9px, stat/counter labels 9px, photo captions 10px, dt
   labels 10px, nav links 11px, pop heads 11px…). All raised to a 12px floor
   (P5). Exempt, untouched: hero HUD/menu (clip agent's), orbit-badge ring
   text, starburst — decorative only.
10. **Theme variable contrast** (audit harness over effective vars, web2 →
    pass2 → pass3 cascade): gloss muted 4.48→4.98 on bg; paper muted
    4.19→5.07 on bg; scrap muted 4.41→5.93 / accent 4.42→5.64 on panel;
    textbook accent pure red #f00 4.00→5.53 (#d40000, the Swiss red already
    used in the brutalist band); Source-page accent #f60 3.70→4.66 on panels
    (#ff8c1a); XP link 3.72→5.04 on gray panels; Aqua link 2.78→5.74
    (#083058); Catalog link 4.13→5.43; Aqua chapter-gloss 2.13→6.54 and
    entry-no → #f5f5f5 on #555; Catalog chapter-gloss 2.14→5.99, entry-no
    #ffc266 on blue 4.57:1, index-card-head orange-on-gray 1.05→5.43:1;
    Andola photo captions muted-on-panel2 2.65→5.34:1 (P4/P4b).

Checked, no defect found:
- All 420 local src/href references across the 19 in-scope pages resolve to
  real files (0 broken images/links), before and after this pass.
- HTML tag balance: clean on all 19 pages (parser check, no unclosed/stray tags).
- `.card .rubber` ribbon extends past the card edge by design; `.card` has
  `overflow:hidden`, so it clips as a corner ribbon, not a glitch.
- Work-page ghost headline words: stroke-only, `pointer-events:none`,
  decorative (and `display:none` on the wiki page) — not a readability defect.
- Hire pill / orbit badge / pop veil stacking: DOM-last paint order already
  put them on top; P1 makes it explicit and robust.
- No JS-gated visibility introduced anywhere; every fix is CSS or an
  additive JS widget. Reduced-motion respected (to-top scroll behavior).

Out of scope, noted for the owner: the same browser pass flagged hero HUD/menu
visibility and the clipped hero tagline — the hero belongs to the clip agent
and was not touched. `editor.html` is a standalone noindex tool page with
inline styles, outside the shared CSS system; not swept.

## C. Texture inventory — 9 NEW real texture files

| File | Kind | Where used |
|---|---|---|
| textures/leather.svg | feTurbulence pebble grain | Andola + Businesses job cards; ANDOLA home card body |
| textures/wood.svg | stretched-turbulence grain | Andola index card |
| textures/blueprint.svg | grid geometry | CTS page index card + tab panel; CTS home card body |
| textures/linen.svg | 4px weave | Resume sheet (screen only); Story blocks; NeverReteach home card body |
| textures/dither.svg | Bayer dots | Study scrap cards; Continuous AI tab panel; DEAL SNIPERS home card body |
| textures/scanlines.svg | 3px CRT raster | Notes panels; home Source readout; Updates readout; Deal Snipers panels; BACKSEAT home card body |
| textures/topo.svg | contour ellipses | Frontier page panels; FRONTIER home card body |
| textures/ledger.svg | ruled lines | Bookvera + NeverReteach page index cards; Bookvera home card body |
| textures/parchment.svg | blotchy turbulence | Dowser index card; News/Bookvera mastheads; home study scraps; DOWSER home card body |

Every page gains at least one real texture surface it did not have (home
gains eleven card-body textures + readout scanlines + scrap parchment).
Existing files (paper-grain, halftone, brushed-metal, concrete, noise,
fanfold, kraft) were also put to new work: metal on Backseat + Muse PC page
panels, concrete in the CONTINUOUS AI card body, halftone in the WILDCLASH
home card body.

## Verification

- `node --check assets/pass3.js` clean; CSS brace balance clean on all three
  edited stylesheets; every CSS `url()` resolves to a file on disk.
- Contrast harness (effective-var audit + per-pair measurements above):
  every shipped pair ≥ 4.5:1 except large-display text noted as such.
- Live verification: see below (filled after merge + deploy).

## Live verification

Merged to main as `befb088` (polish commit `e356097` + clean sync-merge over
the nav+search landing `13c4cf2`; the alive pass's include lines in index.html
survived alongside, no conflicts). Verified on production
2026-12-02T03:22:57Z (22:22 ET):

- `https://www.darekanderson.me/` → 200; **0** occurrences of `video-band`,
  **0** of `ambient-loop` in the served home page (decoration gone, no gap —
  era bands carry their own margins).
- Served `assets/pass3.css` contains the POLISH PASS section and the
  `z-index:200!important` dock fix; served `assets/pass3.js` contains the §7
  back-to-top injector.
- All 9 new textures serve 200: leather, wood, blueprint, linen, dither,
  scanlines, topo, ledger, parchment (.svg under /assets/textures/).
- Spot checks: /work/neverreteach.html 200, /notes.html 200.
- Post-merge local re-check: 588 local references across all pages resolve,
  0 missing; `node --check` clean on pass3.js.

Not browser-verified by this agent (subagents have no live browser): the dock
fix is proven at the cascade level (specificity math in A1) and by the served
bytes; a visual scroll test in the user's Chrome remains the final eyeball
check for A1/A2/A3.
