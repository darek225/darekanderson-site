# TOPBAR REPORT — the sitewide ticker is now external AI/crypto news

Dec 5, 2026. Darek's direction, in two steps: (1) stop promoting small
projects (he named Deal Snipers and WildClash, plus "the latest shop patio
extension look") in sitewide spots; the top bar should carry meaningful,
real news. (2) Amendment, superseding the site-news draft before it ever
merged: not the site's own news either — the biggest AI news of the day
and what is trending on X/Twitter within his interests (AI, cryptography).

## 1. The top bar as found

One ticker exists sitewide: the status marquee injected by
`assets/kit.js` (`.kit-marquee`, inserted after the nav on every page that
loads kit.js — 23 of 25 pages; basement.html and editor.html do not load
kit.js). Deliberate exceptions left untouched: study.html hides the
marquee at the page layer (study-fallout.css), and print styles hide it
everywhere. No page carries its own variant of the ticker items (grep for
the item text across all pages and scripts: kit.js was the only source).

Old items, verbatim (kit.js `LINES`, pre-fix):

1. `<b>WILDCLASH ARENA</b> // TWO NEW SHORTS TODAY, 09:00 + 17:00 ET`
2. `<b>DEAL SNIPERS</b> // ONLY DEALS VERIFIED AGAINST PRICE HISTORY GET POSTED`
3. `<b>ANDOLA</b> // LATEST JOB: PATIO EXTENSION, OCT 2026`
4. `<b>FIELD NOTES</b> // NEWEST NOTE: NOV 2026`
5. `<b>BACKSEAT</b> // V0.9.14 IS THE CURRENT BUILD`

Items 1–2 are the small-project promo Darek named, item 3 is the patio
trivia he quoted, item 4 is a content-free pointer, item 5 is a version
number. All five are gone.

## 2. What shipped

**Data-driven ticker.** `assets/kit.js` no longer carries baked-in lines.
It renders `assets/ticker-news.json` with the same mechanics and styling
as before (same `.kit-marquee` / `.kit-marquee-track` markup, ★
separators, duplicated-half loop, bold label before `//`). One CSS rule
was added in web2.css (`.kit-marquee a{color:inherit;text-decoration:none}`)
so linked items keep the bar's exact look on every era skin.

**Format (for the daily cron that rewrites the file):**

```json
[
  {"text": "LABEL // HEADLINE IN THE BAR'S TERSE STYLE", "url": "https://source.example/story"},
  ...
]
```

- A plain JSON array of objects with exactly two string fields: `text`, `url`.
- `text` is `LABEL // HEADLINE`; the part before the first ` // ` renders
  bold. An item without ` // ` renders as a plain headline.
- `url` must start with `http://` or `https://` or the item renders
  unlinked. Items render as links (new tab, `rel="noopener"`,
  `tabindex="-1"` — the bar is decorative `aria-hidden` chrome, so its
  links stay out of the tab order, as the old spans were).
- Text is HTML-escaped at render; no markup in the JSON.
- Keep it short: 4–8 items. Order = scroll order.

**Fallback.** kit.js carries `TICKER_FALLBACK` (the seed items below) and
builds the bar from it immediately, so the bar never renders empty. The
fetch (`cache: "no-cache"`) swaps the track only on a successful parse of
a non-empty array; a failed fetch, a 404, bad JSON, or an empty array
leaves the fallback in place.

**Seed items (Dec 5, 2026, from news + social search that day):**

1. `CRYPTO // BITCOIN CRASHED BELOW $42,000 ON POST-QUANTUM FEARS, REBOUNDED TO $44,600 AS OPENAI + ANTHROPIC DOWNPLAYED THE THREAT`
   → https://www.coindesk.com/markets/2026/12/05/bitcoin-rebounds-to-usd44-600-as-openai-anthropic-downplay-encryption-threat
2. `CRYPTOGRAPHY // NSA + EIGHT TECH GIANTS ACCELERATE POST-QUANTUM MIGRATION; CHROME DROPS P-256 CA KEYS MAR 15, 2027`
   → https://thecontext.dev/en/briefing/2026-12-05/
3. `ON X // MUSK: NO IMMEDIATE RISK TO CRYPTO FROM AI; SAYLOR CALLS THE SCARE GUERRILLA MARKETING`
   → https://newisty.com/blog/elon-musk-says-ai-poses-no-immediate-risk-to-bitcoin-as-developers-plan-quantum-proof-upgrades
4. `AI RESEARCH // OPENAI POSTS A CLAIMED DISPROOF OF THE SMOOTH 4D POINCARÉ CONJECTURE`
   → https://aiweekly.co/ai-news-today/edition/2026-12-05
5. `AI MODELS // ALIBABA RELEASES QWEN4-35B-A3B: 3B ACTIVE, 1M-TOKEN CONTEXT, APACHE 2.0`
   → https://dev.to/magnus_ferm/dev-news-digest-5-dec-2026-0600-4ood
6. `AI LABS // ANTHROPIC PUBLISHES ITS PRETRAINING LOSS CURVES, PUSHES BACK ON OPENAI'S PACING METRIC`
   → https://aiweekly.co/ai-news-today/edition/2026-12-05

The day's dominant story was the AI × cryptography crossover itself: the
Dec 2 NSA/CISA/White House post-quantum advisory and AI-found weaknesses
in deployed cryptography crashed Bitcoin under $42,000 (lowest since
Jan 2024, ~$4.5B liquidated per CoinDesk/CoinGlass) before the rebound as
OpenAI and Anthropic downplayed the threat; the X conversation (Musk,
Saylor, the refuted Shkreli P=BQP claim) is item 3. Items 4–6 are the
day's biggest pure-AI stories. Every headline is drawn from the cited
source; nothing invented.

## 3. Inventory: other Deal Snipers / WildClash placements (NO changes made)

Sitewide / global surfaces:

| Placement | What it does | Scope |
|---|---|---|
| updates.html, top two rows | Status rows: "WILDCLASH ARENA — Publishes two Shorts daily, at 09:00 and 17:00 ET" and "DEAL SNIPERS — Watches price history daily; posts only verified deals", each linking its case file. They sit above Bookvera/Backseat/Dowser on the Project Updates page. | One page, but it is the site's status page |
| kit.js `QUICK` map | Deal Snipers quick-view modal entry ("PIPELINE PAUSED…") injected on its home-grid card. WildClash has no entry (no-popups rule). | Home only |
| kit.js `SOURCES.systems` | Home stat source popup names "Deal Snipers, WildClash Arena" among the ten software systems. | Home only |
| kit.js `NOTICES` | A field notice on work/deal-snipers.html itself ("Only verified deals get posted" + OPEN THE HUB). No WildClash notice exists, by rule. | Own page only |
| Cmd+K palette + search index | Both case files are indexed like every page (navigation, generated by the nav/search builder). | Sitewide index |
| editor.html page list | Lists both case files (internal tool page). | Internal |
| Shared nav (kit-injected and static) | No Deal Snipers / WildClash links. Nav is WORK / NOTES / STUDY / STORY / RESUME / CONTACT + SEARCH / CD RACK / ARCADE appends. | — |
| Home footer badges | No project names (HAND-BUILT IN MATTHEWS, NC ★ EVERY PAGE A DIFFERENT DESIGN ★ NO TRACKING ★ EST. 2026). | — |

Page content (listed per the brief; not restructured):

- index.html: full case-file cards for DEAL SNIPERS and WILDCLASH ARENA in the work grid.
- arcade.html: the WildClash band (T2 arcade screen), a "RUN A SCAN" button to work/wildclash.html, and a footer link to it.
- notes.html: per-note "About:" links to the Deal Snipers case file on 2 notes and the WildClash case file on 2 notes.
- businesses.html: no Deal Snipers / WildClash cards.

## 4. Page themes (for Darek's wrong-theme rulings; NO changes made)

| Page | Live theme |
|---|---|
| index.html | Multi-era home: Detroit android hero, Frutiger Aero gloss band, PS3 XMB wave background; era bands — Win95 doors, Valve Source machines, XP Luna work grid, broadsheet Field Notes, medieval Study scraps, Pip-Boy Three Doors, Swiss brutalist counters, Ceefax teletext footer |
| arcade.html | Neon arcade cabinet (mirror-chrome marquee type, cyan/magenta on black); WildClash band runs as a T2 arcade screen |
| basement.html | Liminal / Dreamcore (hidden page; no kit.js, no ticker) |
| businesses.html | Skeuomorphism + Constructivist poster layer (shares the Andola skin) |
| cds.html | Y2K chrome hi-fi + 3D listening room |
| contact.html | OG Xbox dashboard |
| editor.html | None — unskinned internal tool |
| news.html | Newspaper editorial (shares the Bookvera skin) |
| notes.html | Win95 chrome (notes95) over a starfield; each post renders in one of 31 randomized era templates |
| resume.html | Typewriter document × 1970s mainframe fanfold |
| search.html | Frutiger Aqua (+ rain canvas) |
| story.html | Scrapbook + GeoCities |
| study.html | Fallout-style cassette-futurism desk terminal (ticker deliberately hidden here) |
| updates.html | Home gloss skin + Source-engine readout rows |
| work/andola.html | Skeuomorphism + Constructivist poster layer |
| work/backseat.html | Mac OS 9 Platinum |
| work/bookvera.html | Newspaper editorial |
| work/carolina-trade-sites.html | Windows 95 desktop |
| work/continuous-ai.html | NeXTSTEP |
| work/deal-snipers.html | DOS / CGA terminal |
| work/dowser.html | Medieval parchment & heraldry |
| work/frontier.html | Fallout Pip-Boy CRT (imperial remnants leak: calligraphy, red seal) |
| work/muse-pc.html | Valve Source engine menu |
| work/neverreteach.html | Amiga Workbench (card-catalog remnants leak) |
| work/wildclash.html | T-800 Terminator HUD over a 2007 YouTube/Flash base; no popups |

## 5. Ship record

- Branch `topbar` (worktree `~/workspace/darekanderson-site-wt/topbar`), commits as darek225: `ad66e9b` (site-news draft, superseded by the amendment before merge), `9387311` (data-driven ticker + seed JSON + CSS rule), merge `170b469`, pushed to origin/main (`c0c6553..170b469`, ls-remote confirmed).
- Live verification (Python requests): home 200; production `assets/ticker-news.json` byte-identical to the shipped file; production `assets/kit.js` contains `ticker-news.json` + `TICKER_FALLBACK` and none of the five old items; production kit.js byte-identical to origin/main's kit.js (main advanced after this push — a dedupe lane changed one unrelated study-notice line in kit.js; the ticker code is byte-identical in both).
- `node --check` passes on kit.js; the JSON parses; the render function was unit-exercised in node (label bolding, HTML escaping, non-http URLs left unlinked).
