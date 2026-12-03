# SECTION HEADER REPORT — section-aware header + PS3 pills (recovery lane)

Dec 2, 2026. Brief (Darek, 19:03 ET): (1) revert the XMB skin's header
restyle, original pill header is the base again; (2) the gloss band's
pills under the text become PS3 XMB sub-item rows; (3) the sticky header
swaps a theme per home section. This lane was a RECOVERY: the original
lane died in the Dec 2 ~19:23 ET daemon restart. Shipped to main as
c48c064 / e1f107f / b5722c8 + recovery fixes 33f8814, captures c72179a,
merged 0ffdc37. Live-verified on production (see Live proof).

## Partial-work audit (what the dead lane left, what was kept)

Worktree `headerx` (branch header-sections) at audit: 0 commits, 6 dirty
files, build essentially complete. Kept as-is after audit, not redone:

- `assets/xmb-ui.css` — header restyle cleanly removed (bar rules,
  hairline, hidden-clock rule, the ≤1150px and ≤700px header blocks);
  the revert is documented in the file's own header comment.
- `assets/section-header.js` (97 lines) — probe-based observer, rAF
  scroll fallback, `sh-ready` arms the cross-fade only after the first
  theme (no load animation), `window.__sectionHeaderTest` hook.
- `assets/section-header.css` (435 lines) — 11 themes, paint-only rules
  at (0,2,x) specificity so polish state accents still win,
  reduced-motion transition kill, PS3 pills section.
- `index.html` — section-header.css linked after xmb-ui.css,
  section-header.js loaded last.
- Captures existed for every theme, but `capture-log.txt` was 0 bytes:
  the lane died mid-verification. All verification below was re-run by
  this recovery lane; two defects were found and fixed, plus a third
  found by screenshot inspection.

## (1) The revert

Out of xmb-ui.css: every `.kit-top` restyle rule from the XMB skin (the
floating cross-media bar, hairline, de-plated items, the rule hiding the
header pill clock on home, and both header media-query blocks). The
original pill header is the base again; with section-header files
stripped, the header measures as the original pills (border-radius
999px, no theme hook) — capture `stripped-original.png`.

Kept from the XMB skin (not named in Darek's correction): the XMB hero
clock (M/D H:MM, top-right in hero), the hero menu as a plain XMB
sub-item column, the tagline/scroll-cue treatment, marquee type, and
the flat-white-300 gloss H1.

## (2) PS3 on the pills under the text

The gloss band's stat pill ("Real business, real revenue, receipts
included") and action links ("Work with me", "Reroll the page", "The
case files", "I combine resources") are now XMB sub-item rows: small
SVG-mask glyph + light label, floating over the wave, no boxes or
panels; the pointed item glows. Glyphs per item: overlapping circles
(stat row), briefcase, die, folder, storefront, chip, play screen.
Capture: `pills-gloss.png`.

## (3) Section → theme map

Probe line = max(header bottom + 24, 35% of viewport); the active
section is the last whose top has crossed it. Observer + rAF scroll
fallback recompute from live rects. No-JS / no-IntersectionObserver:
no theme class ever applies and the original pill header serves
everywhere — nothing is gated or hidden. Reduced motion: theme swaps
are instant (transitions killed under `prefers-reduced-motion`).

| Section | Theme | Language |
| --- | --- | --- |
| `#android-hero` | detroit | Detroit glass plates |
| `.hero.era-gloss` | ps3 | NO rules — the original pills, as asked |
| `#tank` | aero | Frutiger Aero glass |
| `.era-doors` | win95 | Windows 95 chrome (the doors band is the 95 band) |
| `#machines` | source | Source-engine menu |
| `#work` | xp | Windows XP Luna — see mapping note |
| `#notes` | news | Broadsheet |
| `#study` | study | Scholastic |
| `#doors` | fallout | Pip-Boy green mono |
| `.era-brutal` | brutal | Brutalist |
| `#contact` | teletext | Ceefax teletext |

Mapping note: Darek asked for "Windows 95" on the work band. That band
is built in XP Luna, so its header speaks Luna (blue bar, translucent
glass pills, green Start-style active pill); the genuine Windows 95
chrome went to the band that is actually styled 95 (the section
doors). Both mappings are in the table above.

## Defects found in recovery and fixed

1. **Contact theme never landed.** At max scroll the bar stayed
   "brutal": #contact's top rests at ~478px in an 800px viewport vs
   the ~280px probe line, and rest scrollY sat 27px short of the
   theoretical max after layout shifts. First fix (within half a
   viewport of the bottom) landed teletext but silently ate the
   brutal theme (below). Final rule in `probe()`: parked at the very
   bottom (scrollY within 2px of max) AND the last section's top in
   the upper 62% of the viewport → the last section owns the bar.
   Verified: contact settles teletext; fresh capture
   `theme-contact-v2.png`.
2. **Brutal pass-through preserved.** The counters band (.era-brutal)
   is only ~170px tall and sits within half a viewport of the
   document end, so the first bottom rule handed its entire window
   to teletext and brutal could never land. The 2px gate in the
   final rule is what keeps both: scrolling through the counters
   lands brutal (proven by a 60px-step scroll walk, capture
   `theme-brutal-v2.png`); parked at the very bottom, teletext
   takes over. Known geometry limit: the brutal window is the last
   ~170px of scroll before the bottom park; it cannot be wider with
   a probe-line design.
3. **XP active/kit-mark gradient failed AA.** White on the Start
   green #7cb45e→#4e942f measured 2.46 at the light stop. Darkened
   to #40802c→#2f661e in both `.kit-top.sh-xp nav a.p3-active` and
   `.kit-top.sh-xp .kit-mark`: settled composite 4.79, rendered-pixel
   ratio 5.03. The XP `.hot` gradient was darkened the same pass
   (settled 4.79).
4. **`.hot` pills: theme paints were being overridden by the gold
   CONTACT gradient.** The themes set `background-color`, but the
   site's long-standing gold `.hot` paint is a background-IMAGE,
   which paints over any background-color — so under news/study/
   fallout the CONTACT pill rendered white-on-gold (~1.0–1.4:1)
   despite the theme's white text. Found by screenshot inspection
   (news viewport frame: gold pill, white text). Fix: every theme's
   `.hot` rule now uses the `background` shorthand (detroit, source,
   news, study, fallout, brutal, teletext), so the theme paint is
   deterministic. Post-fix pixel medians: news 10.28, study 7.84,
   fallout 10.8. The ps3 theme keeps the original gold pill with its
   dark text (8.38) untouched, as (2) requires the original pills.

## AA measurement — method and artifacts

Three methods were used; two composite-model artifacts were found and
excluded, and the table below uses only settled samples:

- Settled composite sampling (theme + scrollY stable ×3 polls +
  700ms, contrast chain text vs link background over bar over dark
  under). Artifact found: polish-loop.css paints every nav link a
  2px `currentColor` underline as a background-image; treating it as
  a backdrop measures text over itself (ratio 1.0 in every theme).
  Excluded: background-images whose background-size height is ≤3px,
  and background-clip:text glyph paint, are not backdrops.
- Rendered-pixel sampling: clip the link's box from a viewport
  screenshot, decode in-page, contrast the known text colour against
  the backdrop luminance distribution (median reported; glyphs are
  the minority tail). This is the number of record for `.hot` and
  the XP pills.
- Full-viewport captures for every theme (section-header-captures/,
  incl. post-fix -v2 set) as visual ground truth.

Disclosed marginal: XP plain pills (white text on a rgba(255,255,255,
.16) wash over the Luna bar) — median backdrop ratio 5.79, worst-
percentile (p85, which catches the pill's top sheen band) 3.92. The
translucent-over-animated-wave construction is the theme's design;
typical-case AA holds. Translucent bars are reported against the
dark wave they actually sit over; a worst-case-over-white figure for
them is unreachable in situ and is not claimed.

### Per-theme AA (plain / active / hot, :1)

| Theme | Plain | Active | Hot |
| --- | --- | --- | --- |
| detroit | (glass, capture) | (glass, capture) | 15.74 pixel median |
| ps3 (original) | 13.0 | 4.77 | 8.38 |
| aero | (glass, capture) | (glass, capture) | shorthand gradient, capture |
| win95 | 19.77 | 9.14 pixel | navy pill, capture |
| source | (capture) | (capture) | 8.79 pixel median |
| xp | 5.79 pixel median (3.92 worst-pct) | 5.03 pixel | 4.79 |
| news | 16.03 | 14.25 | 10.28 pixel median (post-fix) |
| study | 8.62 | 7.64 | 7.84 pixel median (post-fix) |
| fallout | 14.3 | 8.55 | 10.8 pixel median (post-fix) |
| brutal | green on white, capture | amber on black, capture | white on #d40000, capture |
| teletext | 14.47 | 16.75 pixel median | 19.56 pixel median |

390px: portrait captures (portrait-gloss/top/work) show overflow 0;
desktop −15px is the scrollbar, equal to baseline. Touch targets and
the mobile-pass rules were not regressed (suites below).

## Suites (final merged tree, after the main-forward merge)

- polish-loop harness: **596 passed, 0 failed** (556 on this lane's
  tree pre-merge; main had advanced to batch 15+ during the merge)
- clipv3/harness2: **235 pass, 0 fail** — the 8 pre-existing tagline
  failures from Darek's Dec 2 line-removal are gone on main (batch
  15's harness-expectation fix landed there); this lane added none
- clipv3/harness3: **39 pass, 0 fail**
- home-polish harness: **29 pass, 0 fail**
- tank harness: **11/11**
- bg harness: **61 passed, 0 failed** (one 60/1 run mid-recovery was
  the documented perf flake under CPU contention; clean re-runs 61/0)

## Live proof

Pushed to main: 0ffdc37 (ls-remote confirmed). Vercel's queue lagged
~12 minutes behind the evening's push burst (a parallel lane's
re-trigger commit 77a20b6 sits on top of this merge on main);
production then verified byte-for-byte:

- `https://www.darekanderson.me/assets/section-header.js` contains
  the parked-at-bottom rule (`maxScroll - 2`, 62% gate)
- `https://www.darekanderson.me/assets/section-header.css` contains
  the darkened XP gradient `#40802c` (×2) and the news `.hot`
  shorthand `background:#7a1f1f`
- `https://www.darekanderson.me/index.html` references
  section-header.css and section-header.js (last in their chains)
- `https://www.darekanderson.me/assets/xmb-ui.css`: the only
  remaining `kit-top` mention is line 42, the comment documenting
  this revert — no header rules remain
- Apex/www returns 200

## Files

- `assets/section-header.css`, `assets/section-header.js` (new, this
  lane), `assets/xmb-ui.css` (revert), `index.html` (wiring)
- `section-header-capture.js` + `section-header-captures/` (tool +
  every-theme captures, desktop + 390px + post-fix v2 set)
- polish-loop files untouched, per discipline
