# REDESIGN REPORT — Web 2.0 Mixtape (branch `redesign-web2`)

Built 2026-12-01. Not merged to main, not deployed to production.
One shared system (`assets/web2.css`, ~62KB, variable-driven) + a rewritten
`assets/kit.js` shell. Every page keeps its URL, filename, facts, and the
enhance.js hooks (tabs, filters, share, chapters). The neon FIELD KIT CSS
(`kit-v2.css`) is no longer loaded by any redesigned page.

## Per-page style assignments (16 pages, 16 different designs)

| Page | Style | Signature elements |
|---|---|---|
| index.html | **Glossy Web 2.0 / Frutiger Aero** | Sky-gradient background, aqua gel buttons, glass panels, rotating starburst badge, video band, counter strip, footer badges |
| resume.html | **Paper / typewriter document** | Ruled paper, red margin line, Special Elite + Courier Prime, punched-hole dots, mono data sheet |
| story.html | **Scrapbook photo album** | Kraft paper, washi-tape strips on rotated photo frames, Caveat handwriting heads, pushpin timeline dots |
| study.html | **Textbook / LMS** | PT Serif body, Libre Franklin heads, chapter-number chips, highlighter marks, margin rules |
| notes.html | **Forum / phpBB subsilver** | Blue gradient forum header, Verdana/Tahoma, table-row notes with author column, post icons |
| work/andola.html | **Skeuomorphic leather + metal** | Stitched leather panels, brushed-metal gradients, hazard-stripe divider, embossed labels |
| work/backseat.html | **Y2K chrome + frosted plastic** | Chrome-gradient display text, Orbitron labels, translucent panels, scanline sheen |
| work/bookvera.html | **Newspaper editorial** | Playfair/Old Standard, drop caps, double rules, dateline, column rules |
| work/carolina-trade-sites.html | **Windows XP window chrome** | Desktop-blue background, Luna blue title bars with red close-box on panels and popups |
| work/continuous-ai.html | **Mac OS X Aqua pinstripe** | Pinstripe background, Lucida stack, blue gel buttons, brushed-metal nav |
| work/deal-snipers.html | **Utilitarian wiki** | White content box on gray, [edit] section labels, contents box, footnote rules |
| work/dowser.html | **Medieval parchment** | UnifrakturMaguntia blackletter, IM Fell English, parchment gradient, wax-seal status stamp, ghost word SIGIL |
| work/frontier.html | **Chinese imperial** | Red/gold lattice background, Noto Serif SC, seal-stamp status, vertical text accent, ghost word MAP |
| work/muse-pc.html | **Vista Aero glass** | Dark aurora gradient, frosted-glass panels with backdrop blur, glass nav |
| work/neverreteach.html | **Library card catalog** | Ruled catalog cards, brass label-holder header, Special Elite stamps |
| work/wildclash.html | **2007 video portal (Flash-era)** | Light portal gray, star ratings, glossy red accents. NO popup (standing rule kept) |

Every work page also gets a giant outline "ghost word" behind its title
(FIELD, BRIDGE, LEDGER, DRAFT, TICK, SCOPE, SIGIL, MAP, LINK, WIKI, VERSUS).

## Animation + ornament layer (the "more of everything" pass)

- Keyframes: scrolling marquee, starburst spin, badge bob, status blink,
  shimmer sweep, popup pop-in, page fade-in, card entrance.
- Gloss sweeps on every button hover; cards lift + tilt-shadow on hover;
  nav links get sliding underlines; photo frames get a moving sheen.
- Ornament density: marquee strip on every page, stamps, ribbons, seals,
  counter strip, footer badge row, hire-me pill, ghost words, drop caps,
  hazard/highlighter/lattice/pinstripe patterns per theme.
- `prefers-reduced-motion` disables the animation layer. All ornament is
  CSS; the only new media file is the 923KB home video.

## Popup inventory

| Popup | Where | Trigger |
|---|---|---|
| Welcome popup | Home only | Once per session, ~1s after load |
| Quick View modal | Home project grid | "QUICK VIEW" button injected on 10 of 11 cards (all but WildClash); summary text is the card's own copy, links to the case page |
| Contact / hire-me | Site-wide | "✉ HIRE ME" pill (bottom right), CONTACT nav item, welcome popup button. Real email/LinkedIn/GitHub/X from the existing footers |
| Source popups | Home stats | Unchanged from before (tap a number, get its source) |
| Per-page notices | 10 pages (8 case files, notes, study, resume) | Once per session; same factual copy as the old FIELD NOTICE popups |
| WildClash | — | NO popup of any kind, per standing rule. No quick-view button either |

All popups dismiss via ✕, backdrop click, or Escape. None blocks content
permanently.

## Video inventory

- Repo inventory first: **zero video files existed** in the repo, and no
  work page had real project footage. Per spec, ONE abstract ambient loop
  was generated (Frutiger Aero glass bubbles/droplets, chrome swooshes),
  compressed to `assets/video/ambient-loop.mp4` (10s, 960px, 923KB,
  faststart) and placed in a labeled video band on the home page:
  caption reads "AMBIENT LOOP // DECORATION, NOT A PROJECT".
- No project footage was fabricated. Work pages get video only when real
  footage lands in the repo later.

## Copy changes (facts, numbers, dates unchanged everywhere)

The copy was already mostly Darek's own voice; the AI-phrase hits were thin.
Every change:

- **index.html** — og/twitter descriptions: "with AI as the leverage" →
  "with AI as the builder" (×2). Door I: "I do it with AI leverage that
  most teams haven't figured out how to use" → "I build with AI in a way
  most teams have not figured out yet." Rotating headline: "Real business.
  Real revenue. AI leverage." → "Real business. Real revenue. Receipts
  included." ("Receipts" is his word from Door II.) Colophon updated to
  describe the new design. New welcome-popup and counter-strip text uses
  only numbers already on the page (11 files, 1 business, 10 systems,
  2 Shorts/day).
- **story.html** — "I had leveraged AI a ton since it came out" → "I had
  used AI a ton since it came out."
- **resume.html** — "Ran safety and performance evals with direct feedback
  that kept rescue readiness and protocol adherence high." → "Ran safety
  and performance evals and gave direct feedback." (Same job, same duties;
  the corporate tail was cut.)
- **All pages** — the boilerplate colophon line (it claimed the site is
  "Set in VT323, Press Start 2P, and Space Mono on a black field") was
  replaced per page with the fonts that page actually uses. The claims
  "built by hand / no frameworks / no stock photography / no tracking"
  were kept verbatim.
- **notes.html, study.html, all work/*.html** — no body-copy changes.
  The notes are his field logs and the case-file glosses are his approved
  copy; nothing in them tripped the AI-phrase pass beyond the items above.

## Flagged for Darek to reword in his own words (NOT changed)

1. **story.html, closing paragraph** — "The thesis isn't that human labor
  disappears. It's that the bottleneck moves…" First-person belief copy.
  It reads fine, but per the site authoring rule it's his to keep or cut.
2. **work/continuous-ai.html, work/muse-pc.html, work/frontier.html
  openers** — his own essay-style ledes (e.g. "I have been thinking about
  what comes after the chat box"). Left verbatim on purpose; flagging
  only so he knows they were reviewed, not rewritten.
3. **index.html Door III** — "the moat is one guy who actually ships."
  His line, kept. Listed here because it's the strongest claim on the
  home page and he may want it exactly as is.

## Verification

- Screenshots in `redesign-previews/`: home (desktop + mobile), Dowser
  (medieval), Frontier (imperial), Resume mobile (paper), Carolina Trade
  Sites mobile (XP). Taken with headless Chromium against a local server.
- Caveat: the sandbox browser could not fetch Google Fonts, so the
  screenshots render fallback serif/sans where display fonts apply
  (blackletter on Dowser, Nunito on home, etc.). The font links were
  verified live against the Google Fonts API; on a real device they load.
- Popups verified firing in screenshots (welcome on home, notices on
  Dowser / CTS / Resume). Quick-view + contact popups share the same
  code path.
- `editor.html` still loads the old kit-v2.css/kit.js classes and was left
  untouched (out of scope); it still works because kit.js kept the popup
  class names, but its styling is the old shell's. Worth a pass later.

## Commits on redesign-web2

1. `956d3e4` — web2.css system + kit.js rewrite + ambient loop video
2. `e79818d` — main pages (home, resume, story, study, notes)
3. `26e4aec` — 11 case pages + notes colophon
4. Final commit — share/scroll component styling, previews, this report
