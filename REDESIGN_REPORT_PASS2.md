# REDESIGN REPORT — PASS 2 (branch `redesign-web2`)

Built 2026-12-01 on top of Pass 1. New layer: `assets/pass2.css` (loaded after
web2.css on every page), `assets/interactive-bg.js`, `assets/post-templates.js`,
`assets/toys.js`, `assets/android-hero.js`, `assets/textures/` (7 SVG texture
files), 3 new section pages (news / updates / businesses).

## Per-page layout change + era mapping

| Page | Pass 2 treatment | Structural layout change |
|---|---|---|
| index.html | Frutiger Aero + Detroit android hero + bubbles | Staggered offset card grid (nth-child translate/rotate), diagonal video band (-1.1deg), 2-column readout, offset doors |
| resume.html | 1970s mainframe fanfold printout (NEW) | 80-col narrow measure (760px), tractor-feed dotted side borders, alternating indented jobs, 2-col skills |
| story.html | GeoCities/MySpace scrapbook (NEW deepening) | Alternating 72%-width photo frames pushed left/right, offset story blocks, "BEST VIEWED AT 800x600" ornament |
| study.html | BRUTALIST #1 — Swiss/raw | Study entries become exposed 170px+1fr grid rows with shared 3px borders, huge uppercase title, all gloss/shadow/radius stripped |
| notes.html | Teletext/Ceefax (NEW) + randomized post templates | Black blocky 40-col feel, VT323, double borders; posts individually templated (see criterion 7) |
| work/andola.html | Leather + Soviet constructivist poster accents (NEW accent) | Masonry photo columns, alternating offset job cards, Oswald rotated title |
| work/backseat.html | Mac OS 9 Platinum (NEW) | Tabs become a LEFT SIDEBAR layout (vertical tab list + panel), platinum gray, noise texture |
| work/bookvera.html | Newspaper (kept, deepened) | Body becomes true 2-column newspaper layout with column rule |
| work/carolina-trade-sites.html | Windows 95 desktop (NEW, replaces XP Luna) — COMPLEX | Offset window stack: panels shifted 48-80px with hard shadows, outset borders, taskbar-style nav, Silkscreen title bars |
| work/continuous-ai.html | NeXTSTEP (NEW) | Tabs become a RIGHT DOCK (row-reverse, vertical tab rail), concrete texture, square bevels |
| work/deal-snipers.html | DOS/CGA — BRUTALIST #2 | Full-bleed 100% width, black/green/magenta mono, double rules, all radius/shadow stripped |
| work/dowser.html | Medieval parchment (kept) + embers bg | Centered narrow measure, offset index card, paper-grain texture file |
| work/frontier.html | FALLOUT 1/2 (NEW) | Offset riveted panels, Pip-Boy stat-block index card, scanlines + noise |
| work/muse-pc.html | SOURCE ENGINE (NEW) — COMPLEX | Hammer-grid background, orange-rule chapter titles, console ornament, offset panels |
| work/neverreteach.html | Amiga Workbench (NEW) | 3-col drawer-style photo grid, blue/orange, offset catalog card |
| work/wildclash.html | 2007 portal (kept) | Layout only: 3-col photo grid, halftone. NO popups, NO bg canvas (rule kept) |
| news.html | Newspaper — personal writing section (NEW page) | Masthead/columns/classifieds colophon |
| updates.html | Project updates section (NEW page) | Readout table of projects + case links |
| businesses.html | Businesses section (NEW page) | Skeuomorphic business cards: Andola + Carolina Trade Sites |

New inspirations added (criterion 2): Windows 95, Mac OS 9, NeXTSTEP, Amiga
Workbench, Teletext/Ceefax, DOS/CGA, GeoCities, mainframe fanfold, Fallout 1/2,
Source engine, Swiss brutalist = 11 new (≥6 required).

## Criteria

1. LAYOUT DIVERGENCE — PASS. 16 pages structurally changed (table above):
   sidebar (Backseat), right dock (Continuous AI), 2-col body (Bookvera),
   masonry (Andola), exposed grid rows (Study), full-bleed (Deal Snipers),
   offset window stacks (CTS, Muse PC), narrow measures (Resume, Dowser),
   alternating offsets (Story, Home), drawer grid (NeverRetTeach).
2. NEW OS/ERA — PASS. 11 new (above), each assigned to a named page.
3. BRUTALIST — PASS. study.html (Swiss/raw) and work/deal-snipers.html
   (DOS/CGA): harsh black/white(+CGA), exposed borders, near-default/mono
   type, no gloss, jarring scale.
4. COMPLEX/MAXIMALIST — PASS. Home (staggered grid + diagonal band + android
   hero + bubble tank + bubbles bg), CTS Win95 window stack, Muse PC Source
   layered panels + console toy.
5. TEXTURES — PASS. Real files in assets/textures/: noise.svg (feTurbulence),
   paper-grain.svg, halftone.svg, brushed-metal.svg, concrete.svg,
   fanfold.svg, kraft.svg — used on ≥10 pages (not gradients alone).
6. FONTS — PASS. 21 distinct families site-wide (Pass 1's 15 + VT323,
   IBM Plex Mono, Work Sans, Silkscreen, Space Grotesk, Oswald). New families
   verified live against the Google Fonts CSS API 2026-12-01 (each returned
   @font-face). Colophon font lines updated on the 8 re-fonted pages.
7. RANDOMIZED POST TEMPLATES — PASS. assets/post-templates.js registry of
   26 named templates (gloss-aero, paper-typewriter, mainframe-fanfold,
   scrapbook, geocities, textbook, teletext, forum-subsilver, leather-metal,
   macos9-platinum, win95-desktop, xp-luna, nextstep, amiga-workbench,
   dos-cga, brutalist-swiss, brutalist-concrete, newspaper,
   medieval-parchment, imperial-seal, fallout-pipboy, fallout-vault,
   source-console, source-chapter, wiki-plain, card-catalog), each defining
   layout/font pairing/palette/texture/ornament/alignment/interactive-bg as
   data. Mechanism (static site): explicit data-template wins; else hash of
   post id/data-seed picks the template (stable, a new post never defaults
   to one fixed look); adjacency rule bumps repeats; RE-ROLL TEMPLATES button
   re-rolls per session. Headless test: first 10 posts applied 10 distinct
   templates (geocities, scrapbook, teletext, textbook, brutalist-swiss,
   xp-luna, source-chapter, card-catalog, gloss-aero, medieval-parchment).
   Screenshots: notes.png / notes-mobile.png show templated posts.
8. FALLOUT 1/2 — PASS. work/frontier.html full Pip-Boy treatment (green CRT
   monochrome + amber accents, scanlines, rivet dots, stat-block rows) +
   fallout-pipboy and fallout-vault registry templates. Original homage
   styling only, no copied assets/logos.
9. SOURCE ENGINE — PASS. work/muse-pc.html (gray/orange menu UI, Hammer
   grid, console ornament, chapter rule) + source-console and source-chapter
   registry templates. Homage only.
10. MORE ELEMENTS — PASS. Added per page (approx, from pass2.css + toys):
    home +6 (android HUD x2, ring, dialogue choices, bubble tank, section
    doors), CTS +3 (clock, mines grid, window chrome), Muse PC +2 (console
    toy, console ornament), Frontier +2 (Pip-Boy toy, rivets), Story +1
    (draggable frames), every work page +1-3 (stat/ornament rules, ghost
    rules, texture overlays). No page lost elements.
11. INTERACTIVE BACKGROUNDS — PASS. assets/interactive-bg.js, one canvas,
    pointer-events:none, caps 46 desktop / 22 mobile, hidden when tab
    hidden, disabled under prefers-reduced-motion:
    - Home: bubbles — float up, wobble, pushed by cursor, click pops nearest
      (respawns 2 small), draggable while pointer held.
    - Frontier (Fallout): drifting ash, cursor repel, click burst.
    - Dowser (medieval): rising embers, cursor repel.
    - Muse PC (Source): orange dust, slow drift, click burst.
    - Notes (Teletext): mosaic blocks that light up near the cursor.
    Test log: __bgTest mode=bubbles count=46 on home; positions sampled
    before/after pointer move changed. Templates can name an ibg type
    (registry field `ibg`).
12. INTERACTIVE TOYS — PASS. assets/toys.js, interaction-tested headless:
    - Home bubble tank: MAKE A BUBBLE button + size slider, DOM bubbles
      draggable + click-pop (log: bubble-make/bubble-pop via test hooks).
    - CTS Win95 desktop: draggable windows (title-bar drag), live clock,
      5x5 mini-mines grid (click reveals, 3 mines).
    - Muse PC Source console: type help/chapters/status/clear — responds
      from the page's own chapter labels/facts only.
    - Frontier Pip-Boy: STAT/DATA/MAP buttons switch readout from the
      page's own index-card facts, RAD dial increments.
    - Story sticker wall: photo frames draggable, bring-to-front.
    Toys are in-flow panels; they never block page links. Touch drag via
    pointer events. Escape blurs console input.
13. SITE SECTIONS — PASS. 3 separate areas, nav + home doors link all three:
    - News (news.html, newspaper): ONLY personal writing — Story chapters
      (Right now / How I work / Off the clock / The backstory), Study,
      Field Notes index. No project/business content moved in.
    - Project Updates (updates.html): WildClash, Deal Snipers, Bookvera,
      Backseat, Dowser, Continuous AI, Muse PC, Frontier, NeverRetTeach —
      status lines copied from the home readout, case-file links.
    - Businesses (businesses.html): Andola (gloss + latest job line from
      home) and Carolina Trade Sites (its own page gloss), mailto hire path.
    Existing URLs untouched; nothing deleted. No copy invented: headlines
    and lines are copied from existing pages. FLAGGED: news.html section
    glosses are functional labels only; any personal essay text for the
    News page proper needs Darek's own words.
14. DETROIT ANDROID HERO — PASS (rig; face = Darek's locked pick).
    - Base photo (locked by Darek): ~/workspace/user/files/1000008735_123_0nq9.jpg.
      AI edit removed the phone/hand and replaced the bathroom background
      with a pale studio void; face/hair verified unchanged against the
      original (assets/photos/android-darek.jpg, cropped from the edit).
      Multi-angle references (111/114 profiles, 110/113 fronts) noted for
      the rig; layered-photo animation shipped (no AI video: face accuracy).
    - Full-viewport hero, nav usable above it, rest of page below.
    - Gaze follows mouse (clamped, lerped too-slow at 0.035 = uncanny by
      request), idle look-around after 3s, asymmetric blink (right lid
      +90ms), head tilt 2.4deg (a degree too far), 2.5D bg/face parallax.
    - POKE (amended, no talking): click/tap pokes that point — gaze snap,
      startle blink, recoil, HUD status flickers blue->yellow->red->blue,
      ripple at poke point. Headless poke test log: poke:left-cheek,
      poke:nose, poke:shoulder, poke:right-cheek (4 distinct zones).
    - NO temple ring/LED on the face (removed per amendment); nothing is
      drawn on his face except eyelid/mouth-free overlays — lids only.
    - Reduced motion: static portrait + HUD. Mobile: tap = poke.
    - FACE NOTE: the 115-122 files in ~/workspace/user/files are room-sale
      jacket photos, NOT Darek; they were not used. Earlier prototype used
      110_unrx; final uses the locked 123_0nq9 edit.

## Screenshots (redesign-previews/pass2/)
Desktop: index, index-android, notes, study, cts-win95, frontier-fallout,
musepc-source, snipers-dos, news, updates, businesses, dowser, story,
resume, backseat-macos9, continuous-next, andola, bookvera, never-amiga,
wildclash. Mobile (390px): index-mobile, notes-mobile, frontier-mobile,
study-mobile. Caveat: sandbox browser font fetching worked via agent-browser
(local Chromium); Google Fonts links additionally verified via API.

## Deploy verification
Filled in after merge + deploy (see final section appended below).

## Deploy verification (LIVE)
- Merged redesign-web2 -> main (merge commit 2080312, authored darek225) and
  pushed; Vercel git integration auto-deployed.
- Fetched https://www.darekanderson.me/ at 2026-12-01 20:40 ET (01:40 UTC):
  HTTP 200, bytes contain pass2.css, android-hero.js, interactive-bg.js.
- notes.html live: post-templates.js present. work/frontier.html live:
  pass2.css present. news.html live: Playfair/newspaper markers present.
  businesses.html live: Andola present. updates.html live: interactive-bg.js.
- assets/photos/android-darek.jpg live: HTTP 200, 139,757 bytes.
