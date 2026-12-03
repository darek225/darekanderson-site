# STUDY BUGS REPORT — Study Terminal bug passes (Dec 3, 2026)

Darek's lived verdict on the shipped Study Fallout build: "it needs bug
passes. It strays a little bit from the full Fallout look, like being
faithful, and I can see the PS3 lines behind it — just make sure
everything's scaled correctly, and there's not bleed from other stuff."

Branch `study-bugs`, worktree `~/workspace/darekanderson-site-wt/studybugs`.
Five commits, all fixes at the page's own layer (`assets/study-fallout.css`,
plus two wrapper divs in `study.html` and fact-selector updates in the
page's own `study-fallout-capture.js`). No shared sheet, shared script, or
the shared background system was edited. Evidence: a probe harness
(computed-style facts + captures at 1440 / 1280 / 390 and in the book and
off-the-clock entries) run before, after Pass 1, and at the final state.
Captures: `study-bugs-captures/` (`before-*`, `p1-*`, `final2-*`,
plus the page suites' own `study-fallout-captures/`).

Commits: `dbc7df9` pass 1 (bleed) · `a6b061e` pass 3 (faithfulness) ·
`3425f53` pass 2 (scaling) · `ffbb791` pass 3b · `9b969d4` pass 2b.

---

## PASS 1 — BLEED AUDIT

### 1.0 The PS3-lines question, answered first

The wave canvas cannot render on this page. Evidence, three ways:

- Production `study.html` (fetched live, 200, 17,655 bytes) loads no
  `interactive-bg.js`. None of the eight scripts it does load
  (enhance / kit / pass3 / alive / study / study-fallout / cd-follows /
  cmd-k) creates a canvas or references the background system; the
  string `interactive-bg` appears in none of them.
- Probe at 1440 / 1280 / 390: no `#bg-canvas` element exists in the DOM
  at any width. Gutter hit-tests (elementFromPoint in both margins)
  resolve to `BODY` with an opaque computed background `#e9dcbc` — the
  paper spread is fully opaque; there is nothing translucent for lines
  to read through.
- No Warp/psychedelia styles survive either: the only `.t-psy-*` /
  `.t-warp` rules on the page are pass2.css's, scoped to body classes
  this page does not carry.

What was actually crossing the scene, and the most plausible source of
the "lines behind it" read: kit.js's scrolling status ticker (a
horizontal line of moving text directly under the nav), pass3.js's
vault-blue scroll-progress line riding the nav, and two injected
side panels (SECTIONS / ON THIS PAGE) framing the spread. All real,
all foreign to the design, all removed below. As insurance, the page
sheet now also carries `body.t-textbook #bg-canvas{display:none}` — if
a shared loader ever adds the canvas to this page, it does not paint.

### 1.1 kit.js marquee ticker line — hidden

`.kit-marquee` is appended after the nav and draws a scrolling text
line across the top of the spread. Sealed: `display:none` in
`study-fallout.css`. Before: `before-1440-index.png` (ticker visible
under the strip). After: `p1-1440-index.png` (gone).

### 1.2 pass3.js SECTIONS and ON THIS PAGE panels — hidden

`.p3-secindex` and `.p3-otp` are injected asides that frame the spread
and duplicate the terminal's own CONTENTS (the page's specced index).
Sealed: `display:none`. The features are site chrome, not page
content; nothing the page says is lost.

### 1.3 web2.css LMS `.entry-no` chip behind every kicker — neutralized

web2.css's generic `.entry-no` (accent fill, white text, 4px 10px
padding, 3px radius) was never reset by the fallout sheet, so:

- the opener kicker "FROM THE STUDY" rendered as dark case-ink text
  (`#3a332a`) on a full-width vault-blue band (`#1d4e89`) — measured
  contrast 1.48:1 at the plate gradient's dark end, also a latent
  contrast-floor violation the original build's audit did not catch
  because it sampled the pair the design intended, not the pair that
  rendered;
- each screen kicker ("THE BOOK", etc.) sat on a blue chip behind the
  phosphor text;
- the contact kicker carried the chip invisibly (blue on blue) with a
  stray 10px left indent from the padding.

Fix: one page-layer reset, `body.t-textbook .entry-no{background:
transparent; padding:0}` — each context's own fallout rule already
re-states the padding it needs. After: kicker is case-ink on the
beige plate, 6.59:1; screen kickers are clean phosphor on the screen.

### 1.4 alive.css accent square after screen/contact kickers — suppressed

alive.css stamps a small `--accent` square after every `.entry-no`;
on the screen kickers it survived as a vault-blue block after the
phosphor text. Suppressed inside `.screen` and `.ch-contact` only —
the opener's rivet dots are the fallout sheet's own higher-specificity
rules and still render.

### 1.5 The plan's dimension rule never rendered — restored

web2.css's `body.t-textbook .double-rule{display:none}` (a leftover
from the LMS theme) suppressed the plan §5.2 dimension rule under the
opener gloss: the shipped page had an empty gap where the rule
belongs. The fallout rule never declared `display`, so it lost.
Fix: `display:block` in the fallout rule (higher specificity, page
layer). The contact footer's own `.double-rule` stays hidden under
its more specific fallout rule, as shipped. Visible in
`p1-1440-index.png`: the ticked rule now runs under the gloss card.
(Cross-listed in Pass 3: a plan element restored is a faithfulness
fix; its mechanism was shared-sheet bleed.)

### 1.6 Nav appendages in the binder strip — hidden (Pass 1 mechanism, Pass 3 effect)

kit.js appends SEARCH / CD RACK / ARCADE links and the Cmd+K trigger
to the strip; pass3.js appends a clock chip, the scroll-progress line
and a glyph span inside nearly every link. Together they stretched
the strip to 188px / three rows at desktop and 294px at 390px.
Sealed: `display:none` for `.nav-search`, `.nav-cds`, `.nav-arcade`,
`.cmdk-trigger`, `.p3-clock`, `.p3-progress`, `.p3-glyph` inside this
page's `.site-nav`. Strip height after: 64px desktop (one row),
162px at 390px (brand + a clean 3+2 label grid).

**Judgment call, flagged for veto:** the plan (§5.1) specced exactly
five strip links, and these appendages are the largest single stray
from it — but hiding the strip's SEARCH / CD RACK / ARCADE links and
the visible Cmd+K button is a discoverability trade. The features are
untouched: Cmd+K still opens the palette from the keyboard on this
page, and the pages remain reachable via the palette, the foot-nav
and the home page. Reversal is one rule deletion in
`study-fallout.css` (the seal block is commented as such).

---

## PASS 2 — SCALING AUDIT

Measured-good, no change (1280 desktop unless noted): page column
980px; terminal unit 896px; screen 812px; bezel/case proportions as
specced; scroll knob 44×44; speaker grille 110×26; lamps 13px; case
screws 14px; H1 72px desktop / 38px at 390 (the plan's clamp and
small-size override); screen prose 16.5px (16px at 390); hardware
retires at ≤560 per plan §9. FIG. stage disc and book float as built.

### 2.1 FIG. 1 dimension lines measured the stage, not the book — re-homed

As shipped, the "150" line spanned the whole figure (656px wide) and
the "210" line the whole figure height (294px), while the book they
describe is 150×210 (projected 147×214 with its float pose). Fix:
`.book-tilt` is wrapped in a new `.book-wrap` div in `study.html`
(wrapper only, no text change); both dimension pseudos moved onto
`.book-wrap`, whose box is exactly 150×210 — measured after: host box
150×210, book 147×210. The top line's recipe changed to value-above-
a-continuous-line: the old center-gap recipe needs ±74px segments
and cannot fit inside a 150px span. Figure side margins normalized
(42px/50px → 10px) now that the lines no longer need the gutters.
Before: `before-1280-fig1.png`. After: `final2-1280-fig1.png`.

### 2.2 FIG. 2 dimension lines measured the frame + caption + button — re-homed

As shipped, the lines spanned the figure (694×614) while the photo is
668×502: the "840" height line ran ~112px past the photo's bottom
edge, down alongside the caption and the VIEW THE PLATE button — the
most visibly wrong scale on the page. Fix: the `<img>` is wrapped in
a new `.fig-imgwrap` div; both pseudos moved onto it. Measured after:
host box 668×502, photo 668×502 — the line now ends exactly at the
photo's bottom edge. Before: `before-1280-fig2.png`. After:
`final2-1280-fig2.png`. The small-screen collapse list in the ≤700
media query was re-pointed at the new pseudo hosts (verified:
`study-fallout-captures/mobile-entry-book.png` shows the collapsed
"FIG. 1 — 150 × 210 · PLATE UNITS" tag, no lines).

### 2.3 The 210 value hid behind the SPINE chip — label repositioned

A defect the 2.1 fix created: with the line on the book's box, its
centered value sits at the same height as the SPINE callout chip
(`.book3d::before`, top:46%) and the chip covered it. Fix: the value
now rides the line's upper stretch and the line breaks around it
(standard drafting placement); endpoints unchanged, still exactly the
book's 210. Visible in `final2-1280-fig1.png`.

### 2.4 390px nav wrap — fixed by 1.6 + 3.1/3.2

Before: 294px tall, links in five ragged rows of 2/2/2/2/1 (the
appendage links wrapping mid-strip). After: 162px, brand row plus a
3+2 grid of engraved labels. Before: `before-390-index.png`. After:
`final2-390-index.png`.

---

## PASS 3 — FAITHFULNESS (vs plan v2 + the plan's Fallout references)

### 3.1 Active nav link wore another era's button — gradient removed

web2.css's generic `.nav-link.active` paints a blue button gradient
from the old LMS/textbook theme (`--btn1a #4a7de0 → --btn1b #1d4ed8`)
behind the current link; the fallout sheet never redefined those
variables or the background. The plan (§5.1) announces current state
with the lit amber lamp and the amber underline only. Fix:
`background:none` on the page's `.nav-link.active`. The blue STUDY
pill is gone in `p1-*` → `final2-*`.

### 3.2 Nav links rendered as pill buttons — reset to engraved labels

web2.css's base `.nav-link` carries a panel fill, a full border and a
20px radius; the fallout sheet styled the type but never reset the
pill, so every strip link rendered as a small button. Plan §5.1: the
strip's labels are engraved into the binder strip, distinguished by
their lamps. Fix: `background:none; border:0; border-radius:0` in
the page's `.nav-link` rule (its own `border-bottom` state rule then
follows). 

### 3.3 pass3.css blue outline box on the current link — removed

Found in the after-Pass-1 captures: pass3.css's
`.nav-link.p3-active{outline:2px solid var(--accent)}` drew a
vault-blue box around the STUDY label — one more foreign line in the
strip, invisible while the gradient pill covered it. Fix:
`outline:none` at page-layer specificity. Before: `after`-state
capture (superseded, described here); after: `final2-1440-index.png`
— STUDY is lamp + underline only.

### 3.4 Dimension rule restored

See 1.5 — plan §5.2's rule now renders under the opener gloss.

### Checked against the plan and left alone

- The screen's phosphor language, CONTENTS index, spec table, FIG.
  plates and raygun ornaments all match plan §§5–7 as built; the
  build's two disclosed deviations (anchored label chips instead of
  drawn leader lines; the numberless knob) stand as shipped.
- No brand fiction added anywhere; no copy, fact, numeral or link
  changed (gates below). Free font stack untouched.

---

## ESCALATIONS — not fixable inside the page's own layer

1. **Sticky nav overlap.** pass3.css pins `.site-nav` with
   `position:sticky !important` (z-index up to 190): on scroll, the
   strip sticks and overlaps the top of the terminal. This is
   site-wide chrome behavior shared by every page; un-sticking it
   only here means editing pass3.css or fighting `!important` from
   the page layer. Left as shipped, named for Darek's call.
2. **Kit corner furniture.** The HIRE ME button (bottom right) and
   the orbit badge (bottom left) are kit.js appendages present on
   every page, fixed outside the spread's frame. They do not cross
   the scene the way the marquee and panels did, and removing them
   is a kit-level decision, not page-layer. Left, disclosed.
3. **FIG. 2 photo in the no-JS capture.** The fallout lane's no-JS
   harness capture showed the plate photo absent — a lazy-load
   timing artifact of the harness (the photo renders in the JS
   captures and in production). Pre-existing shipped behavior,
   unchanged by these passes.

---

## HARD GATES — all hold on the final state

| Gate | Result |
|---|---|
| Content parity (static stream, base vs final) | identical, 3,239 chars |
| Content parity (no-JS DOM stream vs Warp baseline, furniture strip) | identical; suite 16/16 PASS |
| Excerpt | 724 chars, byte-equal, sha256 prefix `625843efc266` |
| Links | 41, identical (static + no-JS suite) |
| Numeral audit | text + CSS-content numeral sets identical to base; no new numerals |
| Contrast | opener kicker 6.59:1 (was 1.48:1 on the chip); screen kicker 10.18:1; contact kicker 6.98:1; nav labels 7.68:1, active 10.33:1 — all ≥ 4.5 |
| No-JS | full text in order, all 6 views visible, drawers ship open (suite PASS) |
| Reduced motion | capture suite: roll bar / lamp / book / knob animations all `none`; RM block untouched |
| 390px overflow | 0 (capture suite, JS and no-JS paths) |
| harness2 | PASS 249 / FAIL 0 |
| harness3 | PASS 41 / FAIL 0 |
| Study suites | `study-fallout-capture.js` green (excerpt 724, view switching, deep link, dimension contents read from new hosts); `study-fallout-nojs.js` 16/16 |

Live verification: production bytes for `study.html` and
`assets/study-fallout.css` fetched via Python requests after deploy
and matched against the merged files (see merge note in the session
log; the report's claim is the byte comparison, not the push).
