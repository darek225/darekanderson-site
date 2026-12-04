# OVERNIGHT QA REPORT — Dec 3, 2026

Branch `overnight-qa` off origin/main `282768f`. Method: static audits
(link/asset/anchor crawls over all 24 pages + CSS + JS), every suite in
the repo run on this tree, and a purpose-built all-pages browser sweep
(`overnight-qa-sweep.js`: desktop console/page errors + same-origin
request failures, 390px overflow, no-JS completeness, tab-walks).

## Bugs found and fixed

| # | Page / scope | Defect | Evidence | Fix |
|---|---|---|---|---|
| 1 | Site-wide (15 files) | Every absolute URL in og:url, og:image, twitter:image and JSON-LD pointed at the staging host `darekanderson-site.vercel.app`, not the real domain | grep: 69 occurrences across notes, resume, story, editor + all 11 work/* pages; all 14 OG images exist locally under assets/og/ | Host swap to `https://www.darekanderson.me` (batch 1). Zero vercel.app references remain in any HTML |
| 2 | robots.txt | Sitemap line pointed at `https://darekanderson.com/sitemap.xml` — wrong TLD (.com, not .me) | robots.txt line 4 on arrival | Now `https://www.darekanderson.me/sitemap.xml` |
| 3 | sitemap.xml | Wrong host (vercel.app), stale lastmod (Oct/Nov), and 8 public pages missing: arcade, businesses, cds, contact, news, search, study, updates | sitemap on arrival: 15 URLs, all vercel.app | Rebuilt: 23 URLs on www.darekanderson.me (editor.html excluded, it is noindex), lastmod per file from git history, existing changefreq/priority values preserved, new pages slotted by kind |
| 4 | businesses.html, news.html, updates.html | No meta description (every other public page has one) | head audit of all 24 pages | Description added to each, taken verbatim from the page's own lede — no new copy written |
| 5 | visual-fix-harness.js (test defect, not a site defect) | 4 failures on pristine main: D1 asserted the pre-XMB navy glass plate + backdrop blur on `.ah-menu`; D5 asserted the tank sec-note line | XMB UI lane de-plated the hero menu by design; Tank V3 removed both tank label bars by design (hint is the tank's only text) | Harness honestly re-contracted, following the project's prior pattern: D1 now locks the de-plated menu (bg image none, backdrop-filter none), D5 locks the hint-only tank. 23 pass / 4 fail → **27 pass / 0 fail** |

## Improvements (unambiguous only)

- **Dead colophon CSS removed** from the three linked sheets that carried
  it (alive.css, web2.css, pass3.css): the `.colophon` / `.colophon-stamp`
  elements were cut site-wide by the no-colophon lane; the rules matched
  nothing (verified: the classes appear in zero HTML and zero JS
  templates). Grouped rules kept their live branches (`.project-stamp`,
  `.foot-nav a`). All three sheets re-validated (balanced braces) and the
  full sweep + suites re-run green after the change.
- **Alt-text audit:** zero images missing `alt`. The 7 empty alts are all
  deliberate: hero poster/life layers (aria-hidden composite), WildClash
  decorative sprites, and the CD panel's JS-populated album art. No change.
- **Lazy-loading audit:** already disciplined — the only images without
  `loading` are above-fold hero/strip art, which should stay eager. No change.
- **Focus-visible audit:** every `outline:none` in the linked sheets pairs
  with a visible replacement state on the same rule (color inversion,
  background change). No gap found. No change.

## Browser sweep results

Final run of `overnight-qa-sweep.js` on the finished tree: **0 defects,
exit 0** — 24 pages × (desktop errors/requests, 390px overflow, no-JS,
tab-walk on the 5 interactive pages). Zero uncaught page errors, zero
same-origin request failures, zero HTTP ≥400, zero persistent 390px
overflow, every page readable with JS disabled, focus walks clean.

First-run findings that were investigated and are NOT defects (kept here
so nobody re-chases them):
- 24 console "errors" were `ERR_TUNNEL_CONNECTION_FAILED` resource loads
  of external hosts — the sandbox egress artifact documented by earlier
  lanes; the sweep now attributes console errors by location and counts
  these separately.
- 4 no-JS H1 flags were an instrument error (string containment in a
  truncated innerText sample). Direct probe: all four H1s (resume,
  andola, frontier, wildclash) render display:block, visible, opacity 1
  with real geometry and JS disabled. The sweep now checks the H1's own
  rendered state.
- Tab "stalls" were identical class signatures on distinct links
  (A.nav-link ×10). The sweep now tracks focus by per-element identity.
- bookvera 390px overflow (504) reproduced only as a transient in a
  desktop→mobile resize sequence (505 → 390 within 500ms); fresh mobile
  loads read 390 in 16/16 samples, the marquee is clipped
  (overflow:hidden) and html carries overflow-x:clip. Not a page defect;
  the sweep now re-measures after a settle wait and only reports
  persistent overflow.

## Suites — every harness in the repo, run on this tree

| Suite | Result |
|---|---|
| bg-harness.js | 61 pass / 0 fail |
| tank-harness.js | 11 / 11 pass |
| polish-loop-harness.js | 676 pass / 0 fail |
| clipv3/harness2.js | 242 pass / 0 fail |
| clipv3/harness3.js | 42 pass / 0 fail |
| scripts/test-cd-player.js | 37 pass / 0 fail |
| scripts/test-cd3d.js | 34 pass / 0 fail |
| visual-fix-harness.js | 27 pass / 0 fail (after re-contract, bug #5) |
| home-polish-harness.js | 29 pass / 0 fail |
| work95-harness.js | 29 pass / 0 fail |
| cd-framing-harness.js | PARTIAL — too slow for this sandbox: two runs timed out (500s, 1200s) at 23 and 49 PASS with **0 FAIL** both times, reaching the second of five viewports; the CD R3 lane's own full run recorded 130/130, and the CD core suites above (37/0, 34/0) plus the sweep's cds.html passes are green. No failure observed; a full local re-run needs a faster box |
| tank-smoke.js | SMOKE PASS |
| contact-xbox-smoke.js | ALL PASS (37 checks, 0 fail) |
| minesweeper-smoke.js | ALL PASS (22 checks, 0 fail) |
| pipboy-smoke.js | 33 pass / 0 fail |
| story-gaps-smoke.js | ALL CHECKS PASS (36 checks, 0 fail) |
| arcade-bubble-remove-smoke.js | ALL PASS (exit 0) |

Static audits: internal link crawl over 24 pages + CSS url() + JS asset
strings = **0 missing local references**; same-page and cross-page
anchors = 0 bad; search index (187 entries) = 0 dead URLs; every JSON-LD
block parses; every JS file passes `node --check`; every JSON parses;
notes.xml is valid and current (37 items, newest matches notes.html);
no duplicate IDs on any page. Tonight's new builds (clip-family hero,
Xbox contact, garage story, warped study, arcade WildClash, CD room)
were swept like everything else — no defects found in them; fixes-only
fence held, no redesigns, polish-loop files untouched.

## Merge addendum (same night)

While this lane ran, a parallel SEO lane landed the same class of fixes
on main — the canonical host swap, the robots sitemap line, a rebuilt
sitemap, and fuller meta descriptions for businesses/news/updates —
plus canonical link tags on 23 pages (flag #1 below is therefore already
resolved). The merge took main's versions of all 18 contested files;
the audit after resolving: **zero vercel.app references remain anywhere,
all three section pages carry descriptions (main's fuller texts won),
wildclash's og block is intact on the correct host, and main's sitemap
covers 22 URLs** — it excludes search.html, which is standard practice
for internal search pages, so that difference from this lane's 23-URL
version was accepted. This lane's batch-1 commit stands in history as
the same fixes made independently; everything else in this report
(CSS cleanup, harness re-contract, sweep, suites) merged cleanly.
The merged tree was then re-verified: static link crawl clean and the
full sweep re-run in three chunks — **0 defects on all 24 pages**.

## Flags for Darek (not fixed — his call or another lane's)

1. **No canonical link tag on any page.** — RESOLVED by the parallel
   SEO lane during the merge (canonicals now on 23 pages); see addendum.
2. **og:image missing on 9 public pages** (index, arcade, businesses,
   cds, contact, news, search, study, updates). assets/og/ holds only
   the 14 page-specific images; the home page has no OG image at all.
   Needs an asset decision, not a mechanical fix.
3. **index `<title>` / og:title still carry "I turn ideas into things
   that exist."** — the line he called corny; already an open item in
   the writing pack. Untouched per the no-copy fence.
4. **Six orphaned stylesheets** are referenced by no page and no script:
   kit-v2.css (36.8 KB), main-v20.css (44.2 KB), main-v4.css (20.8 KB),
   main-v5.css (20.9 KB), main-v6.css (21.6 KB), notes-v4.css (6.7 KB)
   — ~151 KB in the repo. Zero runtime cost (nothing loads them);
   deletion is a hygiene call, flagged rather than done.
5. editor.html's "Open live page" link rode along in fix #1 (it pointed
   at vercel.app); it now opens the real domain.
