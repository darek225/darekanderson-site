# STUDY LAYOUT REPORT — study.html overlap / cut-off fixes

Date: 2026-12-05. Branch: `study-layout` (worktree `~/workspace/darekanderson-site-wt/study-layout`), rebased onto origin/main before merge.
Scope: page layer only. Files changed by this lane: `assets/study-fallout.css`, `assets/study-fallout.js`. No shared sheets, no background system, no markup, no entry text (the book entry's text growth visible between the before and after runs is the book-excerpt lane's merged expansion, c86fd71, plus the dedupe lane's cut, 5365d5c — both landed on main while this lane ran and were re-verified against below).

Method: sandboxed-Chromium probe (`study-layout-probe.js` before, `study-layout-probe-after.js` + `study-layout-probe-fresh.js` after) serving the worktree with Google Fonts rewired to local files. Widths 1440 / 1280 / 390 (plus 800 / 620 spot checks), states CONTENTS + `#entry-book` + `#entry-offtheclock`, full-page and viewport captures, and a geometry dump per state (`study-layout-captures/facts-before.json`, `facts-after.json`, `facts-fresh.json`). After-captures use the navClear protocol (wait for the kit FIELD NOTICE veil, dismiss, prove 1.6s of sustained absence) — the first before-capture at 1440-contents was shot through the veil; geometry was unaffected.

## Defects found and fixed

### D1 — The binder strip amputates the open entry's head (the main "cut off")
- What: `pass3.css:314` forces `body .site-nav{position:sticky!important; top:10px}` sitewide. On this page the strip is printed sheet furniture, but stuck it slides over the terminal. On entry open it covers the RETURN TO INDEX key, the entry kicker, the top of the entry title, and the top of FIG. 1 — at every width, worst at 390 where the strip wraps to 162px and covers the book figure itself.
- Evidence: `defect-d1-entryhead-before.png` (before, 390: the strip lies across FIG. 1 and the book cover); before-facts put the stuck strip at document y 625–787 while FIG. 1 starts at y 658.
- Fix (`study-fallout.css`): `body.t-textbook .site-nav{position:relative!important; top:auto!important}` — page layer only, higher specificity than pass3's rule, same `!important` tier. The terminal carries its own CONTENTS and RETURN keys; nothing on this page needs a floating header.
- Verified: computed nav position `relative` at all widths; nav ∩ entry-head area = 0 in the book state at 1440/1280/390; `elementFromPoint` at the title centre returns the H3 and at the RETURN key centre returns `BUTTON.term-back` (1440/1280).

### D1b — Deep-link landings park ~85px past the entry head (phone)
- What: on a fresh load of `study.html#entry-book`, the browser's anchor scroll is computed against the stacked no-JS layout; after `study-fallout.js` collapses the screen to the single entry (and again when the webfonts land and the layout grows), the parked scroll position overshoots — at 390 the RETURN key and kicker sat above the viewport and the title's top was sliced (measured scrollY 615 vs the head at ~530).
- Fix (`study-fallout.js`, initial-hash path only): after `openFromHash`, `scrollIntoView({block:"start"})` on the now-visible entry, plus one guarded re-anchor on `document.fonts.ready` that fires only if the head is still above the viewport and the reader has not scrolled/typed/touched themselves. Instant (`behavior:"auto"`), so reduced-motion is unaffected. Row clicks (already correct via the unit scroll) and back/forward scroll restoration are untouched.
- Verified (fresh-load probe, real document loads via about:blank): RETURN key top lands at viewport y = 2 at 390 and 1440, for `#entry-book` and `#entry-offtheclock`; a 5-sample timeline at 390 holds scrollY 533 / headTop 2 from +300ms on. Evidence: `defect-d1-entryhead-after.png`, `after-390-offtheclock-fresh-view.png`, `after-1440-book-fresh-view.png`.

### D2 — The stray bar beside "From the Study" (identified from the DOM)
- What it is: the bar is `.unit .double-rule`, the 520px dimension rule under the gloss plate. The words are `.unit .opener::after`, the red script decal that reads "From the Study", which sat at `bottom:2px; right:20px` — the same band as the rule. The rule's right end ran into the script at every width ≥481px: ~10px of box overlap at desktop (and the line visibly touches the F), up to ~128px of overlap at narrow widths where the centred rule spans nearly the full plate.
- Evidence: `defect-d2-bar-before.png` — the rule's right tick touches the script's first letter.
- Fix (`study-fallout.css`): the decal now signs the opener plate's top-right corner (`top:12px` instead of `bottom:2px`), a band nothing else occupies (the kicker row is centred). The rule keeps its full 520px as designed. One addition: the decal already retired at ≤480px; it now also retires at ≤560px, the one band (~481–560px) where the top-corner spot could reach the centred kicker row.
- Verified: decal ∩ rule = 0, decal ∩ gloss = 0, decal ∩ kicker (text rect expanded 22px for its rivets) = 0 at 1440 / 1280 / 800 / 620; decal hidden at 390. Evidence: `defect-d2-bar-after.png`.

### D3 — The atom ornament is amputated by the binder strip
- What: `.page::before` (the atom orbit, 96px at `top:6; right:14`, z-index 0) sat inside the sheet where the strip (z-index 1) covers its lower-left quadrant — measured intersection ~72×64px. At rest it read as arcs clipped by the strip's corner; at 390 only a sliver peeked above the strip.
- Evidence: `defect-d3-atom-before.png`.
- Fix: the atom becomes a corner seal on the sheet's top-right frame corner (`top:-40px; right:-56px`): over the frame line and the empty paper margin only; its left edge starts 2px past the strip's right edge and its top sits 3px inside the viewport at rest. Below 1100px viewport the sheet nearly fills the screen and there is no ground to hold it, so it hides (the ≤900 starburst hide is extended to both ornaments at ≤1100px).
- Verified: atom ∩ nav = 0 at 1440/1280; atom box top = y 3 (document) at rest; display none at ≤1100. Evidence: `defect-d3-atom-after.png`, `after-1440-contents-view.png`.

### D4 — The starburst is amputated by the contact plate
- What: `.page::after` (104px at `left:-8px; bottom:230px`, z-index 0) landed in the contact plate's vertical band; the plate (z-index 1) covered its right ~54px and the rest poked 8px off the sheet's edge — ray fragments peeking from behind the plate.
- Evidence: `defect-d4-burst-before.png`.
- Fix: hung on the sheet's left edge beside the bezel (`left:-52px; top:460px`): half on the body ground, half on the paper margin; its right tip reaches 52px in, clear of the bezel (66px in). The remaining 10px graze against the unit case's straight left edge is the designed emerge-from-behind-the-case read (z-order unchanged). Hidden ≤1100px with the atom.
- Verified: burst ∩ contact plate = 0, burst ∩ bezel = 0 at 1440/1280; left edge on-screen (x 178 at 1440, x 98 at 1280). Evidence: `defect-d4-burst-after.png`, `after-1440-contents-view.png`.

### D5 — Contact plate ornaments sit on the plate's own text and controls
- What: `.ch-contact` carried two background ornaments: a starburst at `left 10px top 10px`, directly behind the CONTACT kicker and the title's first glyphs (rays cross the C in every capture), and an atom at `right 12px bottom 12px`, crowding the X row's leader at desktop widths and sitting under the SHARE button and foot-nav tabs at 390.
- Evidence: `defect-d5-plate-before.png`; before-390-contents capture (atom behind BACK TO TOP / SHARE).
- Fix: one ornament, in clear air — the starburst moves to the plate's top-right corner (`right 12px top 10px`; the opener is left-aligned and the list caps at 640px, so that corner is empty at every width), and the atom layer is removed from the plate. **The atom removal is the one design subtraction in this pass — flagged here for Darek's veto.** The motif survives on the plate (starburst) and on the sheet (both ornaments, desktop).
- Verified: computed plate background = 1 layer at `calc(100% - 12px) 10px`, 92px; kicker and title fully clear in `defect-d5-plate-after.png` and `after-390-contents-full.png`; SHARE and the foot-nav sit on clean blue.

## Contracts held (verified on the merged tree, after rebase)
- Entry text streams: this lane changed no text — `git diff` vs origin/main touches only the two asset files. Link count 64 before and after. Per-view text hashes recorded in `facts-after.json` (the book entry's hash/length moved only because the book-excerpt lane's expansion merged under this branch; re-verified clean after the rebase: FIG. 1 book exactly 150×210, stage 728 wide at desktop / 270 at 390, no new spills).
- Dec 3 bug-pass seals: kit marquee `display:none`, kit-top absent, p3 progress `display:none`, zero body-level background canvases, at every width and state.
- Spills: screen spill scan finds only the by-design clipped CRT rollbar; viewport spill scan finds only the off-screen skip link. No horizontal scrollbar at any width (`scrollW == innerWidth`, including the no-JS render).
- No-JS: all six views `block/visible`, stacked and readable, 14,718 chars of body text at 1440 and 390.
- Reduced motion: starburst animation `none`, rollbar `display:none`, nav `relative` (checked under emulated `prefers-reduced-motion`).
- Contrast: no colour or text changes in this pass; floors untouched.

## Observed, deliberately not fixed
- The kit FIELD NOTICE veil's Escape dismissal also trips the terminal's own Escape-returns-to-index handler (both behaviours are by design on their own side; a deep-linked reader who Escapes the welcome popup lands back on CONTENTS). Found while probing; left alone — changing either side risks the Dec 3 seals. Worth a look in a future kit pass.
- Typing a new hash into the address bar of the already-open Study page uses the browser's fragment fallback and can park mid-entry. The real paths — contents-row clicks, fresh deep links, back/forward restoration — are all correct after D1/D1b.
- The FIG. 2 caption chip sits on the photo's bottom-right corner, and the FIG. 1 stage disc bleeds off the stage at 390: both are the Dec 3 build's designed callout/stage behaviour, not casualties. Left as designed.

## Captures
All in `study-layout-captures/`: `before-{1440,1280,390}-{contents,book,offtheclock}-full.png` + contents view shots; `after-{1440,1280,390,800,620}-...` equivalents after the fix; fresh-load landings `after-{390,1440}-book-fresh-view.png`, `after-390-offtheclock-fresh-view.png`; `after-{1440,390}-nojs-full.png`; `after-1440-reducedmotion-view.png`; per-defect crops `defect-d1-entryhead-{before,after}.png`, `defect-d2-bar-{before,after}.png`, `defect-d3-atom-{before,after}.png`, `defect-d4-burst-{before,after}.png`, `defect-d5-plate-{before,after}.png`; geometry in `facts-before.json` / `facts-after.json` / `facts-fresh.json`.

## Merge + live verification
- Merged to main as `0e075ae` ("Merge branch 'study-layout'") on top of `ec3695d`, pushed. The Vercel git webhook missed the merge (known behaviour); an empty darek225 re-trigger commit `a261fe5` was pushed, after which production bytes verified live via Python requests on 2026-12-05 (~16:15 ET):
  - `https://darekanderson.me/assets/study-fallout.css` — 200, contains `LAYOUT FIX 2026-12-05`, `position:relative!important`, `max-width:1100px`.
  - `https://darekanderson.me/assets/study-fallout.js` — 200, contains `anchorHead`.
  - `https://darekanderson.me/study.html` — 200, references the sheet and the entries.
- All after-captures and assertions in this report were re-run on the rebased tree (with the book-excerpt and dedupe merges included) before merging; every figure above is from that final run.
