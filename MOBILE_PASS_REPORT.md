# MOBILE PASS — darekanderson.me on phones

Darek (Dec 2, 14:41 ET): "The website doesn't correctly display on mobile.
Get a mobile version of the website working correctly."

Method: headless Chromium (sandboxed, CDP) at 390×844 and 360×740, mobile
UA + touch emulation, every page (21), served from this worktree. Measured:
layout-viewport width vs device width, widest/outermost offending elements,
tap-target heights, sub-11px text, fixed-chrome geometry, screenshots top +
mid per page. Hero tap zones exercised via synthetic pointerdown at face
fractions, verified against the player's own log (`__androidTest`).

## PHASE 1 — AUDIT (before fixes)

Vocabulary: "layout width" = `window.innerWidth` the page actually laid out
at. On kit-top pages it is NOT the device width (see S1) — the page renders
zoomed-out/clipped and the ≤640px media queries never engage, because they
key off the expanded width. Offenders inside `overflow:hidden` marquees
(`.kit-marquee-track`, `.wc-ticker-track`, and their nowrap spans) are
clipped by design and are NOT defects; they are excluded below.

| Page | Layout width @390 / @360 | Defects found (severity) |
|---|---|---|
| index | **745 / 745** | S1 nav expansion; hero plates overlap 1,845px²; hero menu links 30px; #ah-window = 88vh |
| resume | **677 / 677** | S1 nav expansion (nav alone 606px) |
| work/bookvera | **505 / 360** | intermittent expansion (image-load race, see below) |
| work/dowser | **426 / 396** | .alive-candle.al-c2 glow extends past right edge |
| work/deal-snipers | **396 / 366** | .site-nav negative margins vs 8px page padding: 402px wide, 6px off each side |
| work/wildclash | 390 / **374** | 14px expansion at 360 (culprit hunt in phase 2) |
| notes | 390 / 360 | table.versus 397px overflows its .viz panel (columns clipped); drawer tabs 27px/10px |
| cds | 390 / 360 | genre chips ~27px; sort btn 32px; disc titles 9.5px; badge 9px; bar labels 9.5px; 3D rack half off-frame in portrait (code audit) |
| all other pages | correct | shared defects only (below) |

Shared, every page:
- Nav/dock link tap targets 31–35px tall (< 44px). kit-mark 34px.
- Fixed chrome: .hire-pill 40px tall, .to-top 42px (< 44px). The home-polish
  collision guard works at mobile widths (chrome fades over text — verified
  in screenshots).
- .p3-otp-list ("ON THIS PAGE") links 23px tall.
- Home XP cards: .rubber ribbons (right:-32px) clip ~18px at the screen edge.

### S1 — the root defect: .kit-top nav (critical)
kit.js injects `.kit-top` on pages without their own nav. Its
`nav{flex:none}` (= `flex:0 0 auto`) sizes the nav to max-content: 606px of
links on resume, 669px on index (8 links incl. pass3 glyphs + SEARCH + CD
RACK). The header row (mark + word + nav) therefore demands 677–745px, the
layout viewport opens to fit, RESUME/CONTACT/SEARCH/CD RACK sit off-screen
(html has overflow-x:clip, so they are cut, not scrollable), and every
≤640px media query is disengaged because the layout is wider than 640.
This is the "doesn't display correctly on mobile" defect: most pages were
serving a shrunken wide layout with the nav amputated.

### Hero (index)
- Tap zones VERIFIED CORRECT at portrait aspect: synthetic taps at nose
  (0.50, 0.47) → poke-nose; left cheek (0.20, 0.50) → poke-left; right cheek
  (0.80, 0.50) → poke-right; forehead (0.50, 0.25) → poke-top, per the
  player log. The zone map is window-fraction based and the face is
  frame-centered under the cover crop, so no zone change was needed.
- Menu plate (bottom-left) and tagline plate (bottom-right) OVERLAP:
  menu bottom edge 738 vs tagline top 697, x-overlap 45px → 1,845px² at
  390×844 (the tagline covers the CONTACT row).
- Menu links 30px tall.
- #ah-window computes to 88vh at ≤700px (a later 88vh rule beats the 100svh
  rule) — vh ignores mobile browser chrome, so the hero is mis-sized
  against the visible area. Needs dynamic viewport units.
- Ambient/idle system untouched by layout (state machine verified live in
  the tap test: spokes started, queued, played).

### CD page
- 2D fallback (what local Chromium renders; the 3D room needs the CDN):
  chips ~27px tall, sort 32px, disc title overlays 9.5px, TOP SONG badge
  9px, bar labels 9.5px. Rim text on discs (8.2px SVG) is artwork, left alone.
- 3D room code audit: DPR already capped (1.75). BUT the portrait framing
  fits a ±2.6-unit half-width around x=-0.2 → visible x ∈ [-2.8, 2.4],
  while the rack tower spans x ∈ [-4.02, -2.68]: the left disc column is
  off-frame in portrait and cannot be seen or dragged. Player (right edge
  ≈ +2.45) just fits. Portrait needs a wider, left-shifted frame.

### Tank + background
- Both canvases have window-resize handlers (fishtank size(), bg resize());
  bg particle counts already reduced on mobile (BG v2). BG canvas is
  fixed inset-0 sized from innerWidth/innerHeight, so mobile URL-bar
  show/hide repaints it — acceptable, no defect filed.
- Tank band itself lays out clean at 390 (checked in screenshots).

### Type
- Main prose medians at 390: news 15px, resume 15px, study 16.5px — body
  text already ≥14px. Sub-14 items are captions/labels (news 12.5 min,
  resume/study 13 min) and era micro-labels (10–10.5px: notes template
  tags, study directory labels, hero MAIN MENU head, badge rim text).
  No blanket prose bump: it would fight the era designs for no legibility
  gain. Notes post body median is 19px.

## PHASE 2 — FIXES (implemented, all verified in the final audit)

Five files touched: `assets/pass3.css`, `assets/pass3.js`, `assets/alive.css`,
`assets/cd-rack.css`, `assets/cd-rack-3d.js`. Every CSS fix is inside
`@media (max-width:700px)` blocks appended to the owning stylesheet; the one
JS change (collision guard) is gated behind the same breakpoint at runtime;
the CD 3D change only alters the portrait branch of the framing function.
No HTML changed. No copy changed.

- **M1 (fixes S1, the root defect)** — pass3.css: `.kit-top{flex-wrap:wrap}`
  and the injected nav becomes its own full-width row
  (`.kit-top nav{flex:1 1 100%;min-width:0;margin-left:0;order:3}`). The nav
  wraps into two rows of pills instead of sizing the layout viewport to its
  max-content. Result: index 745→390, resume 677→390; every page at exactly
  device width at both viewports in the final audit (42/42 combos,
  overflowX=0 everywhere).
- **M2 (S2)** — nav links (both nav systems) `min-height:44px` with real
  padding; kit-mark 44×44; on-this-page links become 44px block rows.
  Verified: all 8 dock links measure 44px tall on the home page.
- **M3** — `.hire-pill` min-height 44, `.to-top` 44×44 minimum.
- **M4 (hero height)** — `#ah-window{height:100svh;height:100dvh}` in the
  mobile block, overriding the later 88vh rule. Verified computed height:
  844px at a 390×844 viewport (was 743px effective under the old cascade in
  the broken layout).
- **M5 (S3, hero plates)** — menu narrows to the left column
  (`left:10px;bottom:10px;width:44vw`), its links become 44px flex rows at
  12px; the tagline plate takes the right column (`right:10px;max-width:46vw`)
  with `#ah-line` at 15px/1.35. Verified: menu∩dialog overlap 1,845px² → 0;
  synthetic touch taps post-fix still resolve nose→poke-nose and left
  cheek→poke-left through the player queue. The scroll cue needs no rule:
  the pre-existing hero-ui ≤700px block already sets `.ah-scroll{display:none}`.
- **M6** — home XP ribbon `.card.rubber{right:-4px}` at ≤700px (desktop keeps
  the −32px overhang; verified `right:-32px` computed at 1600px wide).
- **M7** — `.viz{overflow-x:auto}`: wide data panels (the notes versus table)
  scroll inside their card instead of clipping. Verified on notes: the viz
  computes overflow-x:auto and no page-level overflow.
- **M8** — notes drawer tabs: 11px font, 40px min-height.
- **M9 (deal-snipers)** — `body.t-wiki .site-nav{margin-left:-8px;margin-right:-8px}`
  compensates the t-wiki page padding so the nav spans exactly the viewport:
  396→390 (and 366→360).
- **M10 (wildclash @360)** — `.project-link a{overflow-wrap:anywhere}`: the
  header's unbroken YouTube URL (360px wide at x=14) was the +14px culprit,
  found by element bisect. 374→360.
- **Dowser candles (alive.css)** — at ≤700px the candles shrink to 150×150,
  pulled in (`top:-20px`, `.al-c2{right:-6px}`): 426→390 / 396→360. Desktop
  candle width verified unchanged (190px at 1600 wide).
- **CD page (cd-rack.css)** — genre chips 44px min-height at 12px, sort
  button 44px (overrides its own `min-height:32px!important`), disc titles
  9.5→11px, TOP SONG badge 9→10.5px, visualizer bar labels 9.5→11px, album
  artist lines 11px. The 8.2px SVG rim lettering is disc artwork and stays.
- **CD 3D portrait framing (cd-rack-3d.js)** — `frameCamera()` gains a
  look-target separate from the orbit center: for aspect < 0.75 the camera
  frames the full rack-to-player span (half-width 3.35 around x=−0.85 →
  visible [−4.2, 2.5], covering the rack tower at −4.02…−2.68 and the player
  edge at +2.45), the distance cap rises 19→23, and the pixel-ratio cap
  drops to 1.5 on narrow screens (1.75 elsewhere) for fill-rate headroom.
  Desktop/landscape framing is byte-identical logic. Locally the room runs
  its 2D fallback (Three.js CDN unreachable from the sandbox), so the 3D
  numbers are code-audited and covered by the 3D math harness (34/34);
  the lived portrait drag remains on Darek's consolidated check list.
- **Collision guard (pass3.js)** — the guard's candidate set gains `.ah-menu`
  at ≤700px only (runtime matchMedia gate; the desktop candidate list is
  byte-identical). The hero menu's text lives in `<a>` rows, invisible to
  the guard's tag list, so the orbit badge sat on the menu's 03 row without
  fading. Verified: at 390×844 scroll-top the badge overlaps the menu and
  now fades to opacity 0.1 (guard candidates 112 at mobile width; the
  desktop candidate list is untouched, confirmed by the home-polish
  harness passing 29/29 below). An unscoped first version of this change
  also faded the badge over the menu at 1280×800 desktop; the home-polish
  harness caught the behavior difference (its D1 geometry check) and the
  change was re-scoped to mobile rather than editing the other lane's test.
- **Round 2 tap floors (M11)** — measured secondary controls raised at
  ≤700px: section-index links 27→44px, home filter tabs 28→44, work-page
  tab buttons 32→44, notes filter buttons 32→44, re-roll 34→44, print
  37→44, share 28→40, footer nav links 20→40, brand link 28→44, resume
  contents links 33→40. Inline links inside prose (emails, post links,
  source lines) are content, not controls, and are deliberately not padded.

### After — final audit (same harness, same viewports, fixed build)

All 21 pages × 2 viewports: `innerWidth` equals the device width and
document scrollWidth equals it too; horizontal overflow 0 on every page.
Remaining "wide" elements in the raw data are the marquee/ticker tracks
inside `overflow:hidden` containers (clipped by design, no page effect).
Small-text counts are unchanged by design (captions/labels/artwork, see
Phase 1 §6). Tap-small counts still include inline content links; every
primary nav, dock, chip, tab, and button control named in Phase 1 now
measures at its floor.

### Screenshots (described)

- Home 390 top (fixed): DA mark, then the dock as two full pill rows (WORK
  NOTES STUDY STORY / RESUME CONTACT SEARCH CD RACK), marquee, then the
  hero: face fills the frame, MAIN MENU plate bottom-left with 44px rows,
  HIRE ME bottom-right clear of the tagline plate.
- Home 390 mid (fixed): stat cards 2-up, the fish tank spanning the content
  width with its caption inside, XP section windows stacked full-width;
  the orbit badge and HIRE pill both ghosted by the collision guard where
  they cross section text.
- CDS 390 top (fixed): brand + 7 wrapped nav pills, intro prose at full
  width, genre chips as large pills wrapping in the rack card.
- Desktop 1600×1000 (fixed build): home hero 900px tall (=min(100vh,
  56.25vw), unchanged), dock a single 51px row with 35px links (the 44px
  rule correctly inert), ribbon overhang −32px (unchanged); dowser candle
  190px (unchanged).

### Harness results (fixed build, this worktree)

- clipv3/harness2.js (hero player): **187 pass, 0 fail**
- clipv3/harness3.js (hero stress): **39 pass, 0 fail**
- cd core harness: **37/37** · cd 3d math harness: **34/34**
- fishtank harness: **11/11** · bg harness: **35/35**
- home-polish-harness.js: **29 pass, 0 fail**
- visual-fix-harness.js: **27 pass, 1 fail** — the failure is the
  pre-existing stale D5 assertion expecting the tank sec-note text that
  Tank v3 deliberately removed (the same harness passes its "stale
  'flat-shaded' tank line is gone" check; the contradiction is in the old
  test, it fails identically without this pass's changes, and fixing
  another lane's test is out of scope here).

### Perf notes

- CD room: DPR cap 1.75 → 1.5 on narrow screens only; framing widened, no
  new geometry, no new assets. No fps figure is claimed: WebGL cannot run
  in the local sandbox (CDN-blocked), so the room's lived phone fps is
  unverified here — the 2D fallback threshold was NOT extended to small
  screens, per the brief's preference, because nothing measured says the
  3D room can't hold up; the reduced DPR cap is the conservative lever.
- BG canvas: particle counts were already reduced on mobile in BG v2;
  resize/orientation handlers verified present on both canvases; the wave
  is drawn from the live canvas size, so portrait framing follows the
  viewport (code audit + bg harness 35/35).
- No new requests, fonts, or images added anywhere in this pass.

### Known residuals (documented, not fixed)

- R1: the orbit badge can still overlap non-text controls (e.g. a genre
  chip's left edge at some scroll positions) without fading — the guard
  fades over text elements by design, on desktop too.
- R2: notes `table.versus` relies on its `.viz` panel scrolling (M7); the
  orphaned notes-v4.css that once styled it is a pre-existing quirk,
  untouched.
- R3: prose sizes were left as measured (medians 15–19px); if Darek wants
  larger phone body text that's a design call, not a defect fix.
- R4: the same badge-over-hero-menu geometry exists on short desktop
  viewports; the guard extension was scoped to ≤700px to keep desktop
  behavior identical, so desktop keeps the pre-existing behavior.

## LIVE VERIFICATION

Merged to main as `3bc4e2a` (merge of mobile-pass `ebc8fe1`) and pushed
2026-12-02. Production checked 2026-12-02 15:19–15:20 ET:

- All five touched assets served by www.darekanderson.me are byte-identical
  to this worktree (sha256): pass3.css `05e8f031…`, pass3.js `a46c92d3…`,
  alive.css `27e1c72a…`, cd-rack.css `7f9db2b1…`, cd-rack-3d.js `b3ec9785…`.
  The served pass3.css contains the MOBILE PASS block.
- Fetched at a Pixel 8 mobile UA: `/`, `/work/wildclash.html`, `/cds.html`,
  `/resume.html` all return 200; the home page references the new
  pass3.css.
- Merge-route note: `main` was checked out in the defectfix worktree
  (holding its own unpushed local commits, left untouched), so the merge
  was made in a temporary detached worktree at origin/main and pushed as
  a fast-forward; no other lane's state was modified.
