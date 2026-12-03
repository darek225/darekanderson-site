# WORK-95 PASS — Report

Darek, Dec 2, 19:17 ET: "do another pass on the main page just look for bug fixes on the work section the Windows 95 theme like see how you can make that more Windows 95 and take it to the next level."

Scope executed: the home page's Windows work complex only. Code: commit `14f5bfd` on branch `work-95`, merged to main as `22744a8`, live in production (see Live proof). All changes are in `index.html` (doors markup) and one appended block in `assets/pass3.css`. `assets/polish-loop.css` / `polish-loop.js` untouched. Copy and facts unchanged; the section renders fully with no JS.

## Section map

The Windows work complex is two bands:

1. **Section doors** — `.era-doors` (index.html, one block after the hero). Three cards styled as Windows 95 windows on the teal desktop band: `.door` = silver `#c0c0c0` body, `2px outset` bevel, hard offset shadow; `.no` = navy title bar (`#000080 → #1084d0`) reading SECTION 1 / 2 / 3; `h3 a` links to News / Project Updates / Businesses; one-line body text each. (A different `.doors` set inside the Fallout band — DOOR I/II/III — is a separate band and out of scope.)
2. **THE WORK band** — `.era-xp#work`. XP Luna territory: Bliss-gradient backdrop; `.sec-title` in a Luna title-bar pill; `.tabs` filter group box (etched `#ece9d8` panel) with four Luna push-button tabs (ALL / BUSINESS / SOFTWARE / LIVE, `aria-pressed`, inline-script filter by `data-cat`); 11 project cards as Luna windows (blue `#0831d9` frames, gradient title bars, min/max/close caption buttons, per-card art skins, two wide "rubber stamp" cards); `.xp-taskbar` at the band's foot (decorative, `aria-hidden`): green Start pill reading "THE WORK", a task chip "All of my projects, in detail", and a tray with three status dots plus the polish program's live tray clock (`.pl-clock`, passes 10/83).

Card census (filter truth): 11 total — business 2 (Andola, Carolina Trade Sites), software 7 (Backseat, Bookvera, Dowser, NeverReteach, Continuous AI, Muse PC, Frontier), live 2 (Deal Snipers, WildClash Arena).

## Defect log

Exercised every control and state in a headless-Chromium probe (desktop 1440px + 390px, filter clicks, keyboard focus, computed styles, element-clip captures; evidence in `work95-captures/`, assertions in `work95-harness.js`).

**FIXED**

- **D1 — Start pill breaks at phone width.** At 390px the Start pill shrank (flex) and "THE WORK" wrapped to two lines, overflowing the 38px taskbar. Evidence: `work95-captures/before-mobile-taskbar.png`, before-facts (start width 117px at 390 vs 140px desktop). Fix: `.xp-start{white-space:nowrap;flex:0 0 auto}`.
- **D2 — Tray clock wraps and overflows at phone width.** Same capture: the clock rendered "12 42" over "AM", two lines, spilling out of the bar; the task chip was starving the tray. Fix: tray and clock get `flex:0 0 auto` + `white-space:nowrap`, and at ≤560px the decorative `.xp-task` chip steps aside (it duplicates the band's own sec-note line, and the strip is `aria-hidden`; real taskbars shed task buttons when space runs out). After: Start and clock each on one line, verified by harness geometry assertions and `after-mobile-taskbar.png`.
- **D3 — Chosen filter tab fails AA.** The pressed tab's white label sits on a green gradient whose lightest stop (`#6db95f`) measures 2.40:1 and mid stop 3.75:1 — under the 4.5:1 AA floor for its 12px text (worse under the polish program's +7% brightness lift on the pressed tab). Fix: gradient deepened one step to `#3f7a33 → #356b28 → #265c1a` (lightest stop 5.19:1 at rest, ≈4.8:1 under the lift). Same Start-green family, deeper stops.
- **D4 — Door caption "buttons" were text glyphs.** The min/max/close marks were a `::after` string `"_ □ ✕"` — flat text, no bevel, no boxes; not buttons in any visual sense. Fixed under Part 2 (real beveled caption buttons).
- **D5 — Door title bars carried no program icon.** Every real 95 window has a 16px title-bar icon; the doors had none. Fixed under Part 2.

**CHECKED, NOT DEFECTS**

- Filters: all four tabs produce the exact census (11 / 2 / 7 / 2) and `aria-pressed` follows the click.
- Tray clock: correct visitor-local time in `h:mm AM/PM` format at both viewports; zero page exceptions during the whole exercise. (A first probe read "no clock" on a cold-profile desktop load; with a proper wait the clock is present — load timing in the probe, not a site defect. The harness now polls for it and asserts format.)
- No horizontal page overflow at 1440px or 390px; desktop taskbar geometry clean; focus rings visible on tabs and card links (polish program's ring).
- The focused door link shows a navy fill behind the new dotted rect in captures: that fill is the polish program's own door focus treatment (polish-loop.css), pre-existing and owned there — not introduced or altered here.

**DEFERRED, WITH REASONS**

- **WildClash Arena card body text is hard to read** over its halftone-dot skin (`before/after-desktop-work.png`, `before-mobile-work.png`). Real readability problem, but the skin is per-card art direction, not Windows chrome; any fix changes the card's designed look. Deferred to the art direction, flagged here with capture evidence.
- **Page-level period scrollbar** (brief listed it): the page is a multi-era design — one band cannot own the global scrollbar without skinning every other era's chrome. Deferred; would need a whole-page decision.
- **Visible "Filter" caption on the tabs group box**: a true group box has a legend, but adding visible text breaks the copy-unchanged discipline of this pass. Deferred.
- **Door white sunken client area**: considered and rejected — Win95 dialog bodies are all-gray; white sunken fields belong to list/edit controls, and the doors are dialogs. Not a defect.
- **Making the Start pill a real button**: the taskbar strip is decorative (`aria-hidden`) and the ALL tab already is the reset control (the polish program even dips the Start pill when ALL is chosen, pass 43). A focusable button inside an aria-hidden strip would be an accessibility contradiction. Left decorative, deepened instead (tray recess shadow).

## Part 2 — more 95, per-element era calls

- **Doors are genuine Windows 95** (silver dialogs, navy title bars) → they got true 95 hardware: real caption buttons (16×14px, two-tone `#dfdfdf/#404040` bevel with inner `#fff/#808080` edge, CSS-drawn glyphs: bottom-bar minimize, framed maximize, × close) replacing the text glyphs. One line: a 95 window's caption buttons are beveled boxes, not characters.
- **Door title-bar icons**: 16px CSS-drawn program icons per door — newspaper (News), clock (Project Updates), storefront (Businesses). One line: 95 title bars always carry the program icon; these are drawn in the same flat pixel language.
- **Door keyboard focus**: the link now takes the period dotted focus rect (`1px dotted #000`, offset 3px) instead of the generic solid ring. One line: dotted rect is how 95 showed keyboard focus.
- **Work band is genuine XP Luna** → Luna identity kept (gradients, pill buttons, blue taskbar); no 95 gray was forced onto it. Its pressed states were made physical instead: tabs now depress with an inset shadow on `:active` (unpressed and Start-green pressed variants). One line: Luna buttons sink when pushed; before, they only recolored.
- **Taskbar deepening**: tray recess gained a top inner shadow so the sunken field reads against the bar; Start behavior and clock were verified, not rebuilt (see defect log). One line: the tray is a sunken field in both 95 and XP; it was nearly flat.
- **Fonts**: Tahoma already serves both eras' chrome here (95's MS Sans at UI sizes is a distinction without a readable difference at 11–12px, and the pixel-font options would cost legibility on body-adjacent labels). No font change; recorded as a deliberate call, not an oversight.
- **No sheen/glow** was added anywhere in this section. Door hover light remains exactly as shipped (the sheen-fix lane's territory); nothing here reintroduces it.

## Verification

- `work95-harness.js` (new, repo root): **29 passed, 0 failed** — door gear (3 beveled buttons + icon per door, `::after` glyphs retired), filter census + aria-pressed, tray clock presence/format at both viewports, mobile Start/clock single-line geometry, dotted focus rect, AA ratios (door text 10.38:1, door link 8.80:1, title text 16.01:1, pressed-tab stops 5.19:1 / 6.39:1 / 7.99:1), no page exceptions.
- Suites at baseline or better, before and after merge: polish-loop **556/0**, home-polish **29/0**, bg **61/0**, tank **11/11**, clipv3 harness2 **230 pass / 8 fail** (the 8 are the pre-existing tagline family — none added), harness3 **39/0**.
- Captures in `work95-captures/`: before/after × desktop doors, desktop work band, mobile doors, mobile work band, mobile taskbar, plus `before-facts.json`.

## Live proof

Merged to main as `22744a8` and pushed (origin/main confirmed by ls-remote). The git webhook missed several merges tonight (a later main commit is literally "Re-trigger Vercel deploy (webhook missed the hero-contact merge)"), so production was deployed from the current main tree via the Vercel CLI; deployment `darekanderson-site-kum075iru-zenjong.vercel.app` is Ready/Production, and the production alias `darekanderson-site.vercel.app` serves the new bytes: home HTML contains `w95-btns` and the served `assets/pass3.css` contains the WORK-95 block (both greps = 1, page 31,512 bytes). Note: `darekanderson.com` itself is unreachable from this VM (curl HTTP 000, synthetic egress), so byte verification was done on the Vercel production alias, which is the same production deployment.
