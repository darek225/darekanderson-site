# HOME POLISH REPORT — fixed corner chrome + gloss intro contrast (2026-12-02)

Lane: home-polish (worktree `darekanderson-site-wt/homepolish`, branch `home-polish`).
Source of defects: live watch in Darek's Chrome, Dec 2, 13:36–13:37 ET stills.
Verification harness: `home-polish-harness.js` (repo root) — sandboxed Chromium
over `--remote-debugging-pipe`, repo served via Fetch interception; asserts
COMPUTED styles, real rect geometry and actual `#bg-canvas` pixels, never CSS text.

## Defect 1 — spinning badge over text (5 home instances) + Defect 2 — TOP / HIRE ME over DOOR III

### Audit
The spinning badge is `.p3-orbit`, injected by `assets/pass3.js` §2 on every page:
`position:fixed; left:14px; bottom:14px`, 70×70px (62px mobile), z-index 180.
The bottom-right stack is `.hire-pill` (kit.js, fixed, bottom:14px, z 210) and
`.to-top` (pass3.js §7, fixed, bottom:70px, z 220). All three paint at full
opacity with no scroll awareness, so any text scrolling through the two bottom
corner zones passes underneath them. The prior visual-fix lane shrank the badge
(86→70px), made its background translucent, and added `padding-bottom:120px` to
the news/resume `.page` — that only lets a page's *final* lines scroll clear;
the home instances are mid-scroll (the kicker `<p>` is 1237px wide at 1280px
viewport, card/door/footer text all reach the corner zones), so clearance
padding cannot fix them.

Baseline reproduction (headless probe, pre-fix): all 7 reported pairings were
driven into the corner zones and rect-intersected at chrome opacity **1**:
badge × kicker `// EST. 2026`, badge × ANDOLA card pill, badge × FROM THE STUDY
title, badge × DOOR I paragraph, badge × footer prompt `darek@matthews:~$`,
HIRE ME × DOOR III paragraph, TOP × DOOR III paragraph.

### Mechanism chosen (one system, all instances, all pages)
Rejected: lowering z-index below content (badge would vanish behind opaque era
bands and still show through transparent ones, just under the text instead of
over it); margin offset (no true margin exists — text spans the full width at
both corners); per-spot padding (fixes end-of-page only, not mid-scroll).

Shipped: a **collision guard** in `assets/pass3.js` §8 + fade rules in
`assets/pass3.css` HP1.
- On scroll/resize (rAF, with a 150ms `setTimeout` race so a busy page that
  starves rAF still checks) and on a 1500ms interval (fonts/band layout settle),
  each chrome element's rect is tested against the rects of all text-bearing
  elements (`p, h1–h5, li, td, th, .card, .door, .stat, .sec-title, .kicker,
  .prompt, .row, .note, .index-card, .job-card`; 111 candidates on home).
  Decorative `aria-hidden` subtrees, the nav, and the modal veil are excluded.
- On a real intersection (>2px on both axes) the chrome gets `.p3-chrome-clear`:
  badge and hire pill fade to opacity **0.1** (250ms ease); `.to-top` fades to
  **0 and drops pointer-events**, so it can never eat a click meant for text.
  When the text scrolls away the class is removed and the chrome returns to
  full opacity. The badge keeps its click-to-change-spin behaviour everywhere
  else; nothing moved, nothing was hidden permanently.

### Proof (home-polish-harness, 29/29, run twice)
- All 7 baseline pairings: geometry sanity (target really is under the chrome)
  **and** chrome settled at opacity 0.1 (badge/hire) / 0 (to-top) with the
  clear class present.
- Release check: scrolled back to top, badge state matches an independently
  computed intersection test (no intersection → opacity back to **1**).
- Guard self-report via `__p3Test.chromeGuard()`: 3 chrome elements, 111
  candidate text elements on the home page.

## Defect 3 — gloss intro paragraph dark-on-dark

### Measurement (pre-fix, harness probe)
`.era-gloss` is transparent; `.hero-sub` inherits `--ink` **rgb(18, 48, 63)**.
BG v2 (Dec 2) put the dark PS3 wave canvas behind it. Sampling the actual
`#bg-canvas` pixels inside the paragraph's rect (3 samples, ~1s apart):
backdrop median luminance 0.019–0.033, p90 0.044–0.055 → contrast of the
inherited ink against p90 backdrop = **1.23–1.38:1**. Unreadable, as reported.

### Fix (color only, copy untouched)
`assets/pass3.css` HP2: `body.t-gloss .era-gloss .hero-sub{color:#fff}` — the
XMB idiom (white on the wave), scoped to exactly the flagged paragraph.

### Proof (home-polish-harness D3 section)
Computed color `rgb(255, 255, 255)`. Against the live animated canvas behind
the paragraph, 3 samples: contrast vs p90 backdrop luminance **9.6–11.2:1**,
vs p99 worst **5.36:1** (AA ≥ 4.5 for 15px text ✓). Residual: ≤ **0.75%** of
backdrop pixels are individually brighter than the 4.5:1 threshold luminance
(0.183) — those are transient soap-bubble specular highlights crossing behind
the text, a moving sub-1% of the field, not the field itself.

## Flagged, deliberately NOT changed (out of this lane's scope)
Measured during the audit; both sit on the same gloss band:
- `.era-gloss h1` also inherits rgb(18, 48, 63) — contrast vs p90 backdrop
  ≈ 1.2:1 by the same sampling. It carries a white text-shadow
  (`0 2px 0 rgba(255,255,255,.8)`) so it reads embossed rather than invisible,
  but by the numbers it is the same defect class as the paragraph.
- `.era-gloss .kicker` is `var(--accent)` rgb(11, 118, 196): ≈ 4.1:1 vs p90
  backdrop — just under AA for its 12px size.
One-line fixes if Darek wants them; not bundled in here.

## Regressions
- `clipv3/harness2.js` 150/150, `clipv3/harness3.js` 36/36 (pre-merge tree).
- `tank-harness.js` 11/11 (pre-merge tree).
- `home-polish-harness.js` re-run on the merged tree (after merging the bands
  lane's XP/Pip-Boy pass, which restyled the very `#doors` band three cases
  use): **29/29**. Sandbox note: the headless Chromium starves animation
  frames on this page (hero video + WebGL tank + bg canvas under
  SwiftShader), so the release check asserts the guard's class state against
  independent geometry and reads the badge's *target* opacity with
  transitions frozen; the animated fade itself is asserted settled in all
  7 collision cases. On a real 60fps browser the fade is the CSS 250ms ease.
- `visual-fix-harness.js`: all visual-fix assertions pass **except one
  pre-existing stale assertion**, not a regression from this lane: its D5
  check asserts `index.html` contains "Low-poly, textured, always swimming",
  but Tank v3 (8236d04, in the base this lane branched from) removed the
  tank labels entirely — the string's count in `index.html` is 0 at base
  commit 2ef2982 as well. The assertion needs updating by its owner to the
  tank-v3 reality (no label; "click the water to feed them" hint only).
- Facts/copy: unchanged. Only additions are the guard JS, two CSS blocks
  (HP1/HP2), this report and the harness. The guard ships in pass3.js/css,
  so every page that carries the corner chrome gets the fix, not just home.

## Live verification
Dec 2, 2026, 13:53 ET (after merge to main, HEAD 8f440a3): production bytes
at https://www.darekanderson.me are sha256-identical to the shipped files —
`assets/pass3.js` 8b08eee6…, `assets/pass3.css` a37ae096…, `index.html`
23c59ada…. The guard (§8 in pass3.js), HP1 fade rules and HP2 hero-sub rule
are live. Final re-run of `home-polish-harness.js` on the fully merged main
(32ef245, including the BG XMB ambient update to the backdrop): **29/29**,
hero-sub CR vs p99 backdrop worst **6.08:1**, sub-AA backdrop pixels ≤0.03%.
