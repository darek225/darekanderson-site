# STUDY FALLOUT — build report

Branch `study-fallout-plan`, worktree `~/workspace/darekanderson-site-wt/studyfallout`.
Plan v2 commit `fd41ccd`; build commits `c578c31` (shell/screen/figures CSS + HTML)
and `3f3ef71` (view model + tooling); merged to main at `e65bbf0`.
**Live-verified on production** (Python requests against www.darekanderson.me):
`study.html` serves the fallout build (fallout CSS+JS linked, 6 `data-view`
attributes, zero psychedelia/warp references); `assets/study-fallout.css` and
`assets/study-fallout.js` serve 200 with the expected content. First poll,
no re-trigger commit needed.

## What v2 changed vs the FIELD MANUAL plan (v1)

Per Darek's three rulings (Dec 3, 13:26 ET), all recorded in
`STUDY_FALLOUT_PLAN.md` §0:

1. **Reading model inverted.** v1 was paper-first with one excerpt on a
   screen. v2 is **THE STUDY TERMINAL**: the page's whole reading surface is
   the screen of a cassette-futurism desk terminal. The CONTENTS block is
   the terminal's entry index; each entry (book / essays / off the clock /
   latest / field notes) opens alone on the screen with a generated
   RETURN TO INDEX key at its head (and at the book entry's foot). Hash
   deep links (`#entry-book` etc.) open entries directly; Esc returns;
   focus moves to the entry heading on open and back to the index row on
   return. Paper survives only as the printed spread the unit stands on.
2. **Fiction purged.** No Vault-Tec/RobCo lettering, no in-universe
   departments or designations, no READING PROGRESS/% furniture. Every
   printed label is generic-technical or the page's own words.
3. **Free font stack.** Share Tech Mono stack as specced; Monofonto appears
   only as a first-stack local-install match. No purchase, no self-hosting.

## Gate results

| Gate | Result |
|---|---|
| Text parity (static extractor, old vs new file) | PASS — streams identical after stripping the one allowed furniture block (the book spec table, 63 chars, present exactly once): 2591 = 2591 chars |
| Text parity (rendered DOM, scripts disabled, baseline page vs new page) | PASS — identical after the same strip (2654 vs 2591 + 63) |
| Links | PASS — 41, identical in order, both extractors |
| Excerpt | PASS — byte-equal, 724 chars (sha256 prefix 625843efc2663837) |
| Numeral audit | PASS — CSS-generated numerals are exactly {150, 210, 1120, 840, 1988, 10 (the S10), 1, 2 (FIG. numbers)}; the only numeral added to the HTML is 724 (plus 600 in the font URL, not printed). All trace to the plan's allowed list (§3.3) |
| Contrast (computed, 15 pairs) | PASS — screen prose 14.11:1, dim ink 10.18:1, amber 10.83:1, case ink on beige 7.17:1, ink on cream 13.87:1, vault on cream 6.95:1, stamp 5.03:1, footer pairs 6.95/6.63:1, worst pair 5.03:1 vs the 4.5 floor |
| Roll bar at peak | PASS — worst-case overlay math: dim ink 8.15:1, bright ink 11.30:1 |
| View model (capture suite) | PASS — index shows only the index view; book click → only entry-book visible; CONSULT opens the drawer with the excerpt visible; RETURN restores the index and clears the hash; Esc returns from essays; `#entry-offtheclock` deep link opens that entry; 6 RETURN keys generated |
| No-JS | PASS — suite 16/16: all 6 views rendered, all 3 drawers ship open, streams/links/excerpt equal to baseline, no horizontal overflow |
| Reduced motion | PASS — roll bar display:none, lamp/book/starburst animation-name none, knob transform none, views still switch |
| 390px | PASS — overflow 0 in index and entry states; dimension lines retire, FIG. tags carry the full dimension line as text |
| harness2 / harness3 | PASS 242/0, PASS 41/0 (also re-run on the merged tree before pushing main) |
| Fonts | Share Tech Mono + Oswald verified loaded in captures (`document.fonts.check`) |

Baseline note: parity was measured against `study.html` at `c011601` (the
shipped Warp build) with one consistent static extractor (2591 chars). The
warp lane's 2657 figure came from a rendered-DOM extraction that includes
kit-injected chrome; the gate is old-vs-new equality under one extractor,
and it holds under both extractors (see the DOM row above).

## Screenshots (`study-fallout-captures/`)

- `desktop-index.png` — the terminal at rest: binder nav, engraved plate,
  CONTENTS on screen, grille + lit INDEX lamp + knob in the case foot,
  vault-blue contact back plate below.
- `desktop-entry-book.png` — FIG. 1: dimension lines (150 · PLATE UNITS /
  210), FIG. tab, COVER DEVICE + SPINE callouts, spec table under the plate.
- `desktop-entry-excerpt.png` — the excerpt framed on screen inside the
  open drawer; ENTRY lamp lit in the case foot; knob rotated with scroll.
- `desktop-entry-photo.png` — FIG. 2: 840 · PX side dimension, the
  "1988 CHEVROLET S10 — SEE TEXT" callout chip on the photo, caption verbatim.
- `mobile-index.png`, `mobile-entry-book.png`, `mobile-viewport.png` — 390px.
- `reduced-front.png`, `nojs-front.png` — the two fallback states.

## Deviations and honest notes

- **Callouts are chips, not drawn leader lines.** §8 specced thin leader
  lines from label to part; the build ships bordered label chips anchored
  at the part (COVER DEVICE, SPINE, the photo callout). Zero-layout-risk
  and they read cleanly at both sizes; drawn leaders remain a possible
  later refinement.
- **The contact rows are a styled list, not a literal table.** The footer's
  dotted leaders are a flex `::after` on the page's own `<li>` rows; the
  plan's "spec table" language is realized as leader rows, same as the
  on-screen spec table (a `<ul>` with dotted-leader rows).
- **The scroll gauge became a numberless detent knob.** v1's scroll-%
  readout would have printed a numeral outside the allowed list on every
  scroll position; v2's knob rotates −78°→+78° across the page with no
  readout. Deliberate, recorded in plan §6 (M3).
- **Two blue chips are not from this build's sheet.** The top plate's
  kicker band and the screen kickers' blue background come from base-sheet
  `t-textbook` rules (web2.css) that predate the build; they land on the
  plan's vault blue and read as maker's-plate furniture, so they were left
  alone rather than overridden.
- **FIG. 2's photo does not appear in the no-JS full-page capture** (dark
  frame, dimensions and caption present): the shipped `loading="lazy"`
  image had not loaded in that harness shot. The same file loads and
  renders in the JS capture (`desktop-entry-photo.png`) from the same
  server; this is a capture artifact, not a page defect.
- **Retired assets:** `study-psychedelia.css` and `study-warp.js` are now
  unlinked and remain in the repo, matching how the warp lane retired its
  predecessor. `study.js` is untouched; its drawers, loupe, and plate
  viewer all still run (the viewer's styles were ported into the fallout
  sheet, since they lived only in the retired sheet).
- **Scroll reveals dropped.** The `.db-rv` reveal styles lived in the
  retired sheet and were not carried over: study.js still tags elements,
  now unstyled, so nothing on the page is gated behind a scroll reveal
  (standing content-visibility rule).
