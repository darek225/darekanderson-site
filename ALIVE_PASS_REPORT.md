# ALIVE PASS REPORT — site-wide living elements, era-true per page

Darek, 22:09 ET: "more of that all the way around — shit that feels alive and
moving but also fits in with the art style of the certain page."

## What shipped

Two new shared files, included on all 18 public pages (WildClash excluded by
standing rule; hero section of index.html untouched; nothing under
assets/video/ touched; assets/pass3.css untouched):

- `assets/alive.css` — 15,775 B raw / 3,725 B gzip
- `assets/alive.js` — 4,813 B raw / 1,853 B gzip

HTML edits are include-only: exactly 2 lines changed per page (the alive.css
`<link>` after pass3.css, the alive.js `<script>` after pass3.js), verified
from the git diff. One shared cached file serves every page, so the per-page
marginal cost after the first page is ~0; first-load wire cost is ~5.6 KB
total (raw combined 20.6 KB against the <10 KB/page raw target — over on raw
bytes, under on wire bytes; stated plainly rather than hidden).

## How it works

- All motion is CSS keyframes on transform / opacity / background-position /
  box-shadow / text-shadow. No layout properties animate.
- Every animation declaration lives under
  `@media (prefers-reduced-motion: no-preference)` — reduced-motion users get
  a fully static page; the two particle decorations (Dowser motes/candles)
  are `display:none` under reduced motion.
- alive.js adds `alive-pg-<page>` to `<body>` for per-page scoping (news vs
  bookvera share the t-news theme), injects a handful of small decorations,
  and runs an IntersectionObserver that adds `.alive-paused`
  (animation-play-state: paused) to off-screen containers and `.alive-inview`
  for one-shot triggers (resume carriage shiver, Bookvera stamp-in,
  NeverRetTeach stamp wiggle). No IO support → everything just runs/inview.
- Content is visible by default: alive.css contains no `opacity: 0` outside
  @keyframes, no `visibility: hidden`, and its only `display: none` is the
  reduced-motion rule for its own injected decorations (harness-asserted).
  With alive.js disabled, CSS animations still run and all content renders;
  with alive.css missing, the page is the pre-pass page plus two dead
  includes. Injected decorations are aria-hidden + pointer-events: none,
  except the wiki dice, which is a real keyboard-focusable button.

## Per-page table

| Page | Era | Elements added | Verified by |
|---|---|---|---|
| index.html | Frutiger gloss + 9 era bands (hero untouched) | XP band: window titlebar shine sweep on cards. News band: rocking rubber stamps + pulsing section head. Medieval band: candle-flicker title glow + rocking stamps. Fallout band: CRT flicker title + breathing door glow (staggered). Source band: scanline crawl down the readout panel. Brutalist band: blinking block caret after the counter strip. Teletext band: JS-injected 8-block Ceefax mosaic strip cycling the teletext palette | harness hook checks (13 hooks) + CSS audit |
| resume.html | Typewriter paper | Blinking typewriter block caret after the name; carriage-return shiver (one-shot, steps-timed) on each entry as it scrolls in; rocking ink stamp; hand-drawn underline draw on contents links (hover) | harness hooks + stub run (clean no-op page) |
| story.html | Scrapbook | Polaroid sway (photos rotate ±0.55° from top pin, staggered); gloss sheen sweep across scrap cards; scrap hover peel-lift (rotate + rise) | harness hooks |
| study.html | Textbook / Swiss brutalist | Red rule draws itself in (scaleX); blinking red block after each entry number; red underline sweep under article headings (hover) | harness hooks |
| notes.html | phpBB forum + Win98 | CRT flicker + cyan glow on the title; JS-injected pulsing green "online" dot in the opener; note cards get a sheen sweep on hover; active filter button breathes | harness hooks + stub run (dot injected) |
| news.html | Personal newspaper | Ink sheen sweep across the masthead; spinning ✳ edition starburst by the entry number; double rule draws in from the left | harness hooks |
| updates.html | Gloss status board | Pulsing status dot (accent orange, staggered) before every project row name; breathing entry number | harness hooks |
| businesses.html | Leather & metal | Hanging-sign sway on the opener (±0.45° from top); job cards: rivet glints pulsing in all four corners + metal shine sweep + hover lift | harness hooks |
| work/andola.html | Leather/metal | Hanging-sign sway (opposite phase, faster); tooled-metal shine sweep on the index card; rocking project stamp | harness hooks |
| work/backseat.html | Y2K chrome | JS-injected spinning CD (conic rainbow, center hole) in the opener corner; chrome title glow breathing; drifting bubble highlight on the index card; nav links hop on hover | harness hooks + stub run (CD injected) |
| work/bookvera.html | Newspaper press room | Press-roller bar breathing at the top of the masthead; project stamps physically stamp in (scale/rotate slam) when scrolled into view; double rule draws in from the right | harness hooks |
| work/carolina-trade-sites.html | Windows XP | Titlebar shine sweep on the window cards; active tab glows; shine sweep across the toys (clock/mines) panels. (`.tab-btn` is created by enhance.js at runtime; the glow rule binds when it exists.) | harness hooks (case-tabs static, tab-btn runtime) |
| work/continuous-ai.html | Mac OS X Aqua | JS-injected traffic-light dots (red/yellow/green) pulsing in sequence by the opener label; pinstripe shimmer crawling through the opener; barber-pole stripe crawling under card heads | harness hooks + stub run (3 lights injected) |
| work/deal-snipers.html | Wiki | Blinking edit cursor after the title; JS-injected dice button (⚄) — click rolls (wiggle) then smooth-scrolls to a random section; link underline sweeps in the index card | harness hooks + stub run (dice click scrolled a target) |
| work/dowser.html | Medieval parchment | JS-injected candle-glow pools flickering in both top corners of the opener (screen blend); 6 dust motes drifting up through the opener; wax-seal shine sweep on colophon/project stamps (embers already existed — not duplicated) | harness hooks + stub run (2 candles, 6 motes) |
| work/frontier.html | Fallout | CRT opacity flicker on index cards; phosphor flicker on the title; scanline band sweeping down specimen photos; active Pip-Boy tab glows (the toys' RAD dial already existed — not duplicated) | harness hooks |
| work/muse-pc.html | Source / Vista glass | Pulsing Vista orb (glass sphere) in the opener corner; glass reflection sweep across photos; blinking green block caret at the end of the Source console output (console toy is runtime-created by toys.js; the caret rule binds to its `<pre>`) | harness hooks |
| work/neverreteach.html | Card catalog | Stacked-card peek: a second card edge sits offset behind each catalog card and slides further out on hover, card lifts via `translate`; label-holder glint sweep on card heads; colophon stamp wiggles when scrolled into view | harness hooks |

## Verification

- Node harness (`/tmp/alive-harness.js`, DOM-stub pattern from prior passes):
  **122 pass / 0 fail.** Covers: CSS brace balance; no `visibility:hidden`;
  `display:none` exactly once (reduced-motion decorations); no `opacity:0`
  outside @keyframes; alive.css/alive.js linked on all 18 pages; every hook
  class present in its page's HTML; wildclash.html carries neither include;
  the real alive.js executed against stub DOMs for 7 scenarios — teletext
  strip (8 blocks), forum dot, CD, traffic lights (3), candles (2) + motes
  (6), dice click → random target scrolled, resume clean no-op, reduced-motion
  inview fallback, IO pause/resume toggling, empty-DOM no-throw.
- `node --check assets/alive.js` clean.
- HTML diff audit: 18 files, 36 insertions / 36 deletions = include lines
  only; no copy, facts, or markup changed anywhere.
- Two defects caught in self-review and fixed before commit: the crawl
  keyframe moved background-position on X while the Source readout and Aqua
  pinstripes are vertical patterns (split into alive-crawly, 40px = seamless
  multiple of both patterns), and the catalog peek `::before` needed
  `isolation: isolate` on the card so its negative z-index can't slip behind
  the page background. Story's peel hover was retargeted from `.clipping`
  (doesn't exist on that page) to `.scrap`.

## Live verification

Merged last, per protocol: fetched origin/main (clip agent's pass had landed:
new hero clips, bubble realism report e479264), merged it into alive-pass
with zero conflicts — the new-files approach kept this clear of pass3.css —
then fast-forwarded main (e479264..79da0db) and pushed; Vercel auto-deployed.

Checked 2026-12-01 22:20 ET against https://www.darekanderson.me:

- All 18 changed pages return HTTP 200 and each serves exactly 1 reference
  to `assets/alive.css` and 1 to `assets/alive.js`.
- `assets/alive.css` serves 200 at 15,775 B and `assets/alive.js` 200 at
  4,813 B — byte-identical sizes to the committed files; the served CSS
  contains the alive-tele / alive-candle / alive-dice markers (12 hits).
- work/wildclash.html serves 0 references to either file — excluded as
  required.
- No browser screenshot pass: subagents have no browser access in this
  environment. The DOM-stub harness above is the executed verification; a
  visual spot-check in the user's Chrome remains available to the parent.
