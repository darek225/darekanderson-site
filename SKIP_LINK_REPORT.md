# SKIP LINK FIX — report (2026-12-05)

Darek's verdict: the skip-to-content link at the top is "a little invasive" when
you first load in, it should sit clean with everything else, and it must "not
move shit around." Fixed sitewide. The link is now out of flow at all times:
invisible (clipped 1px box) at rest, and on keyboard focus a fixed viewport
overlay styled as a kit nav pill. Zero layout shift in both states, proven by
measurement below.

## Diagnosis — the mechanism

The markup was fine (`<a class="skip-link" href="#main">Skip to content</a>`,
first element in body on 23 pages, every one with a matching `<main id="main">`).
The CSS was lying about what it did:

- `assets/web2.css` declared the old off-screen pattern:
  `.skip-link{position:absolute;left:-999px;top:0;...}` /
  `.skip-link:focus{left:8px;top:8px}`.
- But `assets/pass2.css` line 6 carries a blanket rule,
  `body>*:not(#bg-canvas){position:relative;z-index:1}`, whose specificity is
  ID-level (1,0,1) — the `:not(#bg-canvas)` argument outranks web2's class
  selector (0,1,0). It silently demoted the skip link to
  `position:relative` (measured computed style on every page tested).
  This is the same root cause pass3.css already documents for the pop-veil,
  kit-top, hire-pill and to-top widgets; the skip link was one more victim
  nobody had restated.

Consequences of a `position:relative` skip link (all measured in headless
Chromium against the pre-fix tree, 1280×800):

1. **It was IN FLOW and reserved real layout space at the top of every page.**
   Removing the element moved the header and `#main` UP by 29px on
   notes.html (header y 39→10, main y 183→154), 27px on study.html
   (75→48, 159→132), 23px on resume.html (main y 114→91). The whole page sat
   that much lower than designed because an invisible link was holding a
   slot open — and any change around it shifted content.
2. **The "reveal" was a teleport inside the layout, not an overlay.** On
   focus, `left` snapped from −999px to 8px: the box jumped ~1000px sideways
   into its in-flow slot. Where that slot sits depends on the page — on
   resume.html the focused box rendered at (8, 94), dumped on top of the
   header; on notes/study at (8, 3). Bare accent-colored box, no chrome
   styling beyond `background:var(--accent)`.
3. **Not viewport-anchored.** With the page scrolled 900px, focusing the link
   left its box at document top (measured rect y = −806, off-viewport) —
   the "revealed" link wasn't where the user was.
4. **Not reliably the first Tab stop.** kit.js inserted its shell with
   `document.body.insertBefore(top, document.body.firstChild)` — ahead of
   the static skip link — so the shell's focusables preceded it in tab
   order (measured: 11 Tab presses to reach the link on resume.html).

## The fix (3 files)

- `assets/web2.css` — the `.skip-link` rules rewritten to the standard
  visually-hidden pattern. At rest: `position:absolute; width:1px;
  height:1px; margin:-1px; overflow:hidden; clip:rect(0 0 0 0);
  clip-path:inset(50%); white-space:nowrap` (NOT display:none /
  visibility:hidden — it stays focusable and screen-reader available).
  On `:focus`: `position:fixed; top:10px; left:10px`, styled as a kit nav
  pill — the nav's own yellow action gradient (`--btn2a`→`--btn2b`), dark
  ink text `#221a00`, 2px border, 20px radius, kit shadow, kit nav font
  (`--fm`, 12px, 700) — the same language as the nav's CONTACT pill, so it
  sits clean with the chrome on every era skin (all values come from the
  shared `:root` vars the skins already theme). No transition or animation
  is declared on the element in any state: the reveal is instant.
- `assets/pass3.css` — a "SKIP LINK POSITION RESTORE" block in the same
  house pattern as the earlier chrome restores:
  `body>.skip-link{position:absolute!important}` and
  `body>.skip-link:focus{position:fixed!important;z-index:400!important}`,
  so pass2's blanket rule can no longer demote it. z-index 400 puts the
  focused pill above the kit dock (200) and the pop veil (300).
- `assets/kit.js` — the shell insertion now goes AFTER a direct-child
  `.skip-link` when one is present (`insertBefore(top, skipEl.nextSibling)`),
  keeping the skip link the first Tab stop; pages without one are unchanged.

No page markup changed. No facts, copy, numbers or dates touched.

## After — measured proof (headless Chromium, local server, 1280×800)

Dedicated probe: 87 PASS / 0 unexplained FAIL across notes, study, contact,
search, resume, businesses, work/bookvera (index has no link — see gaps).
Per page, all of:

- Rest: computed `position:absolute`; box clipped to 1×1px; not
  display:none / visibility:hidden.
- Rest: **zero reserved space** — header and `#main` Y identical with the
  link present vs removed (notes main y 154 = the pre-fix *without-link*
  value; study 132; resume 91 — the fix returns every page to its
  designed positions).
- Tab walk: **first Tab stop is the skip link** (notes, study, contact,
  resume, businesses, bookvera); on focus it is `position:fixed`, box at
  (10, 10) fully in viewport, header/`#main` Y **unchanged** (delta 0 on
  every page), no scroll induced.
- Enter: `location.hash` becomes `#main` and `#main` lands at viewport top
  (mainRectTop 0) on all six walked pages.
- Scrolled focus (page at scrollY 900): overlay pins to viewport top
  (rect y = 10), scrollY unchanged (900 → 900). No yank.
- Reduced motion (emulated): the element declares no transition/animation;
  computed durations read 0.001s, i.e. the site-wide reduced-motion cap in
  web2.css (`* { animation-duration:.001s !important; transition-duration:
  .001s !important }` under the RM media query) — the reveal is on the
  kill list and is instant.

Captures: `skip-link-captures/study-rest.png` (nothing visible at rest) and
`skip-link-captures/study-focused.png` (yellow kit pill at top-left, chrome
beneath untouched). Note: the study page's once-per-session FIELD NOTICE
veil fires on a truly first load; captures were taken on a same-tab second
load so the veil stays down, per its own once-per-session rule.

### search.html caveat (disclosed, by design)

The skip link is focusable #1 in DOM order on search.html (verified:
focus-order index 0), and focus + Enter work there (overlay at (10,10),
hash → `#main`). But the literal first Tab press after load does not land
on it, because `assets/search.js` deliberately calls `input.focus()` on
load — the caret starts in the search box (standard for a search page),
so Tab walks forward from the input. That autofocus is the page's own
intended behavior and was not removed for this fix.

## Gaps found, not papered over

- **index.html (home) has no skip link at all** — and no `<main id="main">`
  target (the home page is a stack of era bands with no single main
  landmark). Same for basement.html (hidden page, no kit chrome by design)
  and editor.html (internal tool). This fix covers every page that has the
  link, per the brief; adding one to home means choosing its jump target
  among the bands, which is Darek's call, not a drive-by.
- **Pre-existing stale contract:** `cmd-k-smoke.js` expects 37 Field Notes
  in the search index; origin/main's index has 33 since the Dec 5 note
  removals. That one check fails on pristine main too and is unrelated to
  this change (this diff touches only kit.js, pass3.css, web2.css). All
  other cmd-k smoke checks pass against this tree.
