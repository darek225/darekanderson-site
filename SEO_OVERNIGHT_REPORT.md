# SEO Overnight Report — technical SEO mega pass (Dec 3, 2026)

Scope: technical/mechanical SEO only. No voice copy rewritten anywhere. Branch `overnight-seo`.

## Before → after checklist

### 1. Titles + meta descriptions
- Titles: all 24 pages already had unique titles. No duplicates found; none changed.
- Meta descriptions: 3 pages had none. Added, composed only from each page's own on-page text:
  - `businesses.html`: "The operating businesses: Andola Landscape Services, a commercial and residential landscaping company in the Charlotte area, and Carolina Trade Sites. Software projects live under Project Updates."
  - `news.html`: "News: personal writing only. Right now: CPCC, the apps, the landscape business. Project updates and businesses have their own sections."
  - `updates.html`: "Project Updates: software projects and what they are doing. WildClash Arena, Deal Snipers, Bookvera and the rest of the case files. Businesses are a separate section."
- Every other page's existing description preserved byte-for-byte (verified against origin/main; an early audit pass misread descriptions containing apostrophes as truncated — caught in diff review, nothing was replaced).

### 2. Canonical + OG/Twitter
- Canonical: missing on all 24 pages → present on all 23 indexable pages (`editor.html` is noindex by design and was left alone). All canonicals point at `https://www.darekanderson.me/…`.
- Domain fix: every existing `og:url`, `og:image`, `twitter:image`, and JSON-LD URL pointed at the deployment alias `darekanderson-site.vercel.app`. All now point at `https://www.darekanderson.me`.
- OG completed on every page: type, site_name, title, description, url, image (+ verified 1200×630 width/height, + existing `og:image:alt` preserved where present).
- Pages that had no og:image (arcade, businesses, cds, contact, news, search, study, updates, and the home page itself) now use the site's existing share image `assets/og/og-index.jpg`, which existed in the repo but was referenced by no page. All 15 files in `assets/og/` verified present on disk; every referenced og:image resolves to a real file.
- Twitter cards completed on every page: `summary_large_image`, `@Darek_225` site handle, title/description/image. Existing hand-written twitter titles/descriptions preserved; only gaps were filled.

### 3. Sitemap + robots
- `sitemap.xml` before: 15 URLs, all on the `vercel.app` alias, stale lastmod (2026-10-21). After: 22 URLs on `https://www.darekanderson.me`, generated from the real page inventory, per-file lastmod from git history (2026-12-03 for files touched by this pass). Excluded, deliberately: `editor.html` (noindex tool page) and `search.html` (utility search page; it still carries canonical + full social meta).
- `robots.txt`: rules unchanged (`Allow: /`); the Sitemap line pointed at `darekanderson.com` (a domain that is not this site) → now `https://www.darekanderson.me/sitemap.xml`.

### 4. Structured data (JSON-LD) — facts already public on the site only
- `index.html`: new `@graph` — Person (name, url, sameAs = the LinkedIn/GitHub/X profile URLs the contact page itself publishes), WebSite (with a SearchAction for the site's real search page; `search.html?q=` verified working in `assets/search.js`), ProfilePage (mainEntity → Person).
- `work/*.html` (11 case files): existing WebPage blocks kept, alias domain corrected; BreadcrumbList added (Darek Anderson → Project Updates → case file), matching the site's real structure.
- `notes.html`: ItemList of the 40 field notes, names taken from the page's own note titles, in page order. Existing WebPage block domain-corrected.
- `story.html`, `resume.html`: existing blocks domain-corrected.
- All JSON-LD on the site parses as valid JSON (verified programmatically post-edit and again against production bytes).

### 5. Internal linking
- Full static link crawl: zero broken internal targets.
- Static reachability from home flags arcade/cds/search, but all three are in the shared kit navigation (`assets/kit.js`) injected on every page — no true orphans. `editor.html` is intentionally unlinked + noindex.
- Anchor text sanity: nav and in-page anchors are descriptive (page/section names); no changes needed.

### 6. Heading hierarchy
- Every indexable page has exactly one h1. Two pages have a level skip (h1 → h3): `index.html` (the three section-door headings) and `study.html` (book/essay entry titles).
- NOT fixed, deliberately: those h3s are styled by element selectors across `kit-v2.css`, `pass3.css`, and `polish-loop.css` (e.g. `.era-doors .door h3`). Retagging them to h2 without restyling would change visuals, and polish-loop.css is owned by the polish program. Flagged here as the remaining structural item; the safe fix is a coordinated tag+selector change in a polish batch.

### 7. Image alt coverage
- Real gaps were small. Filled: `cds.html` player info image `alt=""` → `alt="Album cover art"` (the image only ever shows the selected album's cover).
- `work/wildclash.html`: the two decorative pixel sprites missing `aria-hidden` (the third already had it) now match — `aria-hidden="true"`; the footer strip sprite also got `loading="lazy"` like its sibling.
- Verified non-gaps: the home hero's empty-alt images all sit inside `aria-hidden="true"` layers (`#ah-life`, `#ah-still`), where empty alt is correct; every other image on the site already carries alt text from its plate label/caption.

### 8. Performance quick wins (no visual/behavior change)
- `index.html`: preload added for the hero poster still (`assets/photos/android-base-real.webp`, the `#ah-still` image) — head-only; the player itself untouched.
- `decoding="async"` added to every `<img>` lacking it, sitewide, except the hero player surface images on the home page.
- Flagged, not done: any lazy-loading changes near the hero/CD player/tank (loading behavior of players and sims is out of scope for a mechanical pass). All other content images already carried `loading="lazy"` where their authors put them.

## Suites (merged tree, this branch)
- harness2 (home/hero contract): **242/0 PASS**
- harness3: **41/0 PASS**
- polish-loop: **676/0** · bg: **61/0** · home-polish: **29/29** · work95: **29/0**
- tank: **11/11** · pipboy smoke: **33/0** · contact-xbox smoke: **ALL PASS**
- minesweeper smoke: **ALL PASS** · arcade-bubble-remove smoke: **ALL PASS** · story-gaps smoke: **ALL PASS**
- cd-framing: 49 checks PASS / 0 FAIL before the sandbox run hit its 900s cap mid-suite (SwiftShader rendering under tonight's multi-lane CPU load). The same harness passed 130/130 in the CD R3 lane on identical player code, and this pass's `cds.html` diff is head meta + one alt attribute + one decoding attribute — no player code. CD core suite **37/37** and CD math suite **34/34** both green on this tree.
- visual-fix harness: 23 pass / 4 fail (D1 menu-plate computed background ×3, D5 tank sec-note) — **A/B proven pre-existing**: identical 23/4 with the same failures on pristine origin/main. Not caused by this pass; matches the documented flake family.

## Production verification
- Merged to main at `0ffa4ac` (feature commit, fast-forward; ls-remote confirmed). Deploy visible on the first poll, no re-trigger needed.
- Full production crawl (Python requests) after deploy: `robots.txt` 200 with the corrected sitemap line; `sitemap.xml` 200 and valid, 22 URLs; all 22 sitemap pages return 200 with canonical == their own URL, a meta description, and JSON-LD that parses; every page carries an og:image, and all 15 distinct og:image files return 200.
- Home page JSON-LD in production bytes contains Person, WebSite, ProfilePage, and SearchAction.
- Byte identity (sha256) between production and the merged tree verified for `/`, `/sitemap.xml`, `/robots.txt`, `/work/andola.html`, `/notes.html` — all MATCH.

## Remaining — needs Darek
1. **Google Search Console**: add/verify the `darekanderson.me` property and submit `https://www.darekanderson.me/sitemap.xml`. This is an account action under his Google sign-in; it cannot be done from the VM. (Bing Webmaster Tools can import from Search Console afterward.)
2. **Home `<title>` / og:title wording** (copy-level, untouched by design): the `<title>` still reads "Darek Anderson: I turn ideas into things that exist." — the line he flagged as corny and removed from the tagline rotation. The og:title is already just "Darek Anderson". Killing the title line is his open call from the writing pack.
3. **Heading-skip fix** (item 6): needs a polish-batch slot so the h3→h2 retag and its CSS selectors move together.
4. Copy-level SEO beyond mechanics (keyword wording in titles/descriptions) is editorial and was out of scope for this pass; current titles/descriptions are the site's own factual text.

## Method note
Edits were applied by a script (`seo_apply.py`, kept in the worktree) that strips and re-emits only the meta/canonical/JSON-LD layer; two defects in the first run (apostrophe-truncated audit reads, a wrong og:image dimension parse) were caught in diff review and the run was redone from a clean checkout before shipping.
