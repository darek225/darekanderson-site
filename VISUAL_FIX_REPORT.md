# VISUAL FIX REPORT — 2026-12-02

Fixes for the consolidated visual pass (Darek's Chrome, 2026-12-02 10:22–10:29 ET, viewport 886px, hard-refreshed). All assertions are DOM-level, measured in a real Chromium (sandboxed, repo served via Fetch interception) with the committed harness `visual-fix-harness.js` — **28 pass / 0 fail**. Player regression suites: `clipv3/harness2.js` **140/140**, `clipv3/harness3.js` **36/36**. Merged to main as `def502e`; live verification 2026-12-02 11:00 ET: production `assets/pass3.css`, `assets/pass2.css`, `assets/android-hero.js`, `assets/textures/paper-grain.svg` and `index.html` are byte-identical to the shipped files, and the corrected tank line serves in the live home HTML.

## Defect 1 — hero plates read as opaque slate
**Root cause (diagnosed from the cascade, not assumed):** there is no cascade fight. The hero-ui `.84` plate rule no longer exists anywhere; a full-repo grep + computed-style read shows exactly one plate rule (pass3.css, `.ah-menu,.ah-dialog,.ah-scroll`) and the computed background WAS hero-feel's .44–.50 glass. It still *read* opaque because of the stack around the alpha: navy gradient (avg ≈.47) over a tint wash (.16) composites to ≈.55 effective alpha, the backdrop is pre-darkened by `brightness(.52)`, and `blur(16px)` erases any detail behind the glass — over the portrait's pale, low-detail backdrop there was simply nothing left to see through it.
**Fix:** navy gradient stops .50/.44/.47 → **.40/.32/.36** (avg ≈.36), tint wash .16 → **.10**, backdrop `brightness(.52)` → **.55**, `blur(16px)` → **blur(10px)** so shapes behind the plate read through it. `plateContrast()` in android-hero.js was retuned to model exactly the new stack (navy (6,19,33) @ .36, backdrop @ .55, tint @ .10).
**Proof:** harness asserts the computed `background-image` stop alphas (0.4/0.32/0.36), tint alpha 0.10, and computed `backdrop-filter: blur(10px) saturate(1.35) brightness(0.55)` on the live DOM. Contrast: the retuned model scores **min 5.14** across the harness's seven scene extremes (pure white is the binding case; the actual studio backdrop scores 5.56) — asserted green inside harness2's ambient block. Screenshot check: the backdrop's tonal falloff is now visible through both the menu and tagline plates while text stays crisp.

## Defect 2 — hero click hit-test blocked
**Root cause:** two layers. (a) At face centre the topmost hit target was `#ah-vid-b` — the *inactive*, opacity-0 video (`.ah-vid` had `pointer-events:auto`, and the later-in-DOM video paints above the active one). (b) On a fresh session the kit.js WELCOME modal's `.pop-veil` (created on open, removed on close) covers the viewport for its 1.1s-delayed appearance, so automation clicking during that window was refused as covered — that part is the modal working as designed (Darek's standing more-popups direction); it is not a standing layer and removes itself on dismissal.
**Fix:** `.ah-vid{pointer-events:none}` in pass3.css. The videos are display-only; the face click zone is `#ah-window`, which owns the pointerdown handler. The poster still, vignette and blend strip were already `pointer-events:none` (verified in computed style).
**Proof:** harness asserts computed `pointer-events:none` for `#ah-vid-a`, `#ah-vid-b`, `#ah-still`, `.ah-vig`, `.ah-blend`, then dismisses the welcome veil and asserts `document.elementFromPoint(face centre)` returns **`#ah-gaze`** (the face container inside `#ah-window`) with no `.pop-veil` anywhere in the hit stack.

## Defect 3 — imagery floats "not floating" — PASS ARTIFACT, no float change made
**Finding:** on current main — byte-identical to production, verified by diff before testing — the floats already apply at 886 CSS px. The imagery lane's CSS was never overridden; there is no breakpoint, panel or figure rule fighting it.
**Proof (computed style + geometry @886, harness-asserted):**
- dowser.html: figure computes `float:right`; sibling paragraph box sits beside it (sibRight 533 ≤ figLeft 662, tops aligned).
- bookvera.html: `float:right`; sibling beside it (sibRight 531 ≤ figLeft 588).
- news.html: `float:right` inside the 2-column body; the sibling paragraph's first line wraps short of the inset (line 66px < box 399px).
- resume.html: `float:right`; H1's first line wraps short of the typewriter inset (263px < 652px).
Screenshots confirm text wrapping beside the Dowser owl and the News press.
**Why the pass saw stacked blocks:** the described rendering (full-width block, text below) is exactly this site's ≤640px layout — `.ix-inset` stacks via media query below 640px by design. The pass's "886px" was device pixels under emulation at DPR ≥1.39 (CSS width ≤640), or an equivalent narrow-CSS-viewport condition; at a true 886 CSS px the insets float, and they stack only below 640px, which satisfies the ≥700px requirement as-is. Changing float code against this evidence would have been blind, so none was changed.

## Defect 4 — news overlaps + centre stripe
**Badge/HIRE overlap — root cause:** `.p3-orbit` (pass3.js's decorative spin badge) was an opaque 86px fixed disc at bottom-left, z-index 180, parked over the text column; the hire pill mirrors it bottom-right. End-of-page lines (the news CLASSIFIEDS line) could not scroll clear of either.
**Fix:** badge 86px → **70px**, background now `color-mix(in srgb, var(--panel) 84%, transparent)` + `backdrop-filter: blur(3px)` (computed background alpha 0.84 — text under it is blurred, not hard-covered), and `body.t-news .page, body.t-paper .page{padding-bottom:120px}` so final lines scroll fully above the corner chrome. Harness asserts badge width 70px, translucent computed background, and 120px clearance on both pages. Screenshot: the CLASSIFIEDS line now sits fully clear of the badge. (Transient mid-scroll passage under fixed corner chrome is inherent to the pattern and unchanged; the hard cases — opaque disc, end-of-page trapping — are fixed.)
**Centre stripe — root causes (two, one per page):**
- resume.html: `body.t-paper` layered `fanfold.svg` with `background-repeat:repeat-y` at `center top` — the 8px-wide fanfold tile painted as a single pale column down the exact centre of the page. **Fix:** tile both axes (`repeat,repeat`); green-bar fanfold bands now run full-width horizontally, as fanfold paper actually looks (screenshot-verified, tractor-hole margins intact). Harness asserts computed `background-repeat` contains no `repeat-y`.
- news.html: `paper-grain.svg` used anisotropic turbulence (`baseFrequency 0.04 0.09`) whose slow x-variation forms coherent vertical streaks; measured on a synthetic t-news background render, vertical coherence (mean |ΔV| / mean |ΔH|) was **1.54** and 120px-smoothed band amplitude **0.41** luminance units. **Fix:** regenerated the grain isotropic and fine (`baseFrequency 0.55`, 2 octaves, alpha .5→.3): coherence **1.01** (no directional streaks), band amplitude **0.08** — a 5× reduction. The same texture feeds t-paper and t-medieval, where it is grain-only in both cases.

## Defect 5 — tank label inconsistency
**Root cause:** index.html's tank sec-note still carried the pre-v2 line. **Fix:** "Low-poly, flat-shaded, always swimming. Click the water to feed them." → "**Low-poly, textured, always swimming.** Click the water to feed them." — one word, same idiom, now consistent with Tank v2 and the tank-bar ("13 FISH · TEXTURED · MURKY RIVER ENERGY"). No other copy touched anywhere in this lane. Harness asserts the new line's presence and the stale one's absence; live home HTML serves the corrected line.

## Files changed
- `assets/pass3.css` — plate glass stack, `.ah-vid` pointer-events, badge size/translucency, news/resume bottom clearance (+ comments recording the diagnosis).
- `assets/android-hero.js` — `plateContrast()` retuned to the new stack (+ comments).
- `assets/pass2.css` — `body.t-paper` fanfold repeat fix (+ comment).
- `assets/textures/paper-grain.svg` — regenerated fine isotropic grain.
- `index.html` — tank sec-note one-word correction.
- `clipv3/harness2.js` — one stale assertion updated (backdrop blur 16px → 10px) to the intended new stack.
- `visual-fix-harness.js` — new, committed, re-runnable (`node visual-fix-harness.js`).
