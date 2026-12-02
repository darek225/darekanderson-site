# NAV + SEARCH REPORT — 2026-12-01 (nav-search pass)

Darek's ask (22:13 ET): better navigation — a project page should show the posts
about it (click Dowser → see Dowser posts) — plus a site search feature.
Status: **built, merged, deployed, live-verified 22:20 ET.**

## Post data findings

- The site's posts are the **Field Notes**: 37 `article.note` elements in
  `notes.html`, each with an id (`note-…`), date, title, body, and topical
  tags (`ai`, `systems`, `business`, `building`, `bookkeeping`, `automation`,
  `research`, `authorship`). Tags are topical, **not** per-project, so they
  cannot drive project association.
- `assets/post-templates.js` is the randomized template system that restyles
  those same articles on the Notes page (26 templates, hash-of-id assignment).
- `assets/linkedin-posts.json` is just 2 LinkedIn embed IDs — not post text.

## Association rule (Part 1)

A note belongs to a project when the project's **name (or established alias)
appears in the note's title or body text** (word-boundary match). No name, no
association; nothing invented, nothing stretched. Aliases: full names only,
plus `CTS` for Carolina Trade Sites (no standalone "CTS" actually occurs in
the notes — all 2 CTS matches are via the full name). "Frontier" is matched
case-sensitively; **zero notes mention Frontier, so Frontier gets no section**
— no empty box. Borderline contexts were spot-checked by hand (e.g. "continuous
auto-match" in a Bookvera note is a Bookvera feature, correctly NOT counted for
Continuous AI; the CTS launch note's Andola mention is substantive, counted).

### Per-project post counts (of 37 notes; 26 notes match ≥1 project)

| Project | Posts | Notes |
|---|---|---|
| Bookvera | 12 | incl. 4 title matches |
| Dowser | 7 | incl. ten-million + Form 5500 |
| Andola | 7 | incl. ops-layers, partner buyout |
| Backseat | 4 | 2 title matches |
| Deal Snipers | 3 | 2 title matches |
| WildClash | 3 | counted, **section not added — page excluded from edits** |
| Carolina Trade Sites | 2 | |
| Muse PC | 1 | Nov 2026 roundup |
| Continuous AI | 1 | Nov 2026 roundup |
| NeverReteach | 1 | title match |
| Frontier | 0 | no section |

## What was built

**Generator** — `scripts/build-nav-search.js` (Node, no deps, idempotent;
re-run it whenever notes change). It produces everything below from the real
notes data, between HTML markers so re-runs replace, never duplicate. The
record of associations is kept in `assets/project-posts.json`.

**Posts on project pages** — a "Posts about \<Project\>" section injected
before `</main>` on all 9 editable project pages with posts, plus a combined
"Posts about the businesses" section on `businesses.html` (Andola + CTS, 7
posts, each labeled with its project). Each entry: date, tags, title linked to
the note's anchor on the Notes page (`notes.html#note-…`), and a machine-cut
excerpt of the note's real text. **Pattern choice: static injection at build
time** (not client-side rendering) so the content is in the served HTML —
visible by default, works with JS off, and inherits each page's era via
`assets/project-posts.css`, which styles everything from the page's own theme
variables (`--ink`, `--panel`, `--line`, `--accent`, `--fd`, `--fb`).

**Back-links** — every matched note on the Notes page now carries an
"About: Dowser · Bookvera · …" line under its tags, linking to the project
pages (26 notes). This includes WildClash links — the link lives in
notes.html; `work/wildclash.html` itself was not touched.

**Search (Part 2)** —
- `scripts/build-nav-search.js` also emits `assets/search-index.json`:
  **184 entries, 162,362 bytes** — every page (page-level entry + one entry
  per h1–h3 section with the best anchor found), plus all 37 notes as
  individual entries (notes.html is not section-split; its notes are the
  entries). Excluded: `editor.html` (admin tool) and `search.html` itself.
  Excerpts are machine-cut from real page/note text; no copy written.
- `search.html` + `assets/search.js` + `assets/search.css`: the index is
  **fetched lazily, only when a search is actually run** (or `?q=` is
  present). AND-token ranking (title ×12, heading ×6, body occurrences,
  phrase bonus), results show kind (PAGE / SECTION / FIELD NOTE), heading
  breadcrumb, highlighted excerpt, and the note's projects. Keyboard:
  ↑/↓ move, Enter opens, Esc clears; `aria-live` status line announces
  result counts. Mobile: the search row wraps and stacks under 560px,
  results are a single fluid column (code-checked; no browser available
  to this agent for a screenshot).
- **Nav entry**: `assets/kit.js` (the shared shell every page loads) appends
  a plain **SEARCH** link to the page's existing nav (`.site-nav .nav-links`
  or the kit-injected `.kit-top nav`) — one shared change covering all pages.
  On WildClash it is only that link: no overlay, no popup (the page's purge
  guard only removes `.hire-pill`/`.pop-veil`, verified in its source).
  Home's nav is the hero menu (excluded, hero-player-owned), so there the
  link is appended to the footer contact list instead.

## Tests (Node harness against the real generated index, 10/10 PASS)

| Query | Expected | Actual |
|---|---|---|
| `Dowser` | case file + its posts | page + sections + all 7 Dowser notes |
| `goldmine` (post-only word) | Form 5500 note on top | note #1 of 2 results |
| `landscaping` (work-page word) | Andola page top | Andola page #1 |
| `Bookvera` | page + ≥5 notes | page + 10 notes in top 30 |
| `voxel terrain` | voxel note | found, #1 |
| `zxqwvbnm` | 0 results | 0 |
| `WildClash` | page + notes (page itself unedited) | page + 3 notes |

Builder idempotency verified (second run: still exactly 1 section per page,
26 back-link blocks). Tag balance checked on all injected pages. Merge
resolution: alive/bubble/polish lanes landed on main mid-pass; conflicts were
resolved by taking their page versions and re-running the builder on top —
their includes (e.g. `alive.css`) verified intact alongside the new sections.

## Live verification (22:20 ET, after push of merge 3a0b45f)

- `GET /assets/search-index.json` → 200, **162,362 bytes (byte-identical size
  to the local build)**
- `GET /work/dowser.html` → 200, contains "Posts about Dowser"
- `GET /work/bookvera.html` → "Posts about Bookvera"; `GET /businesses.html`
  → "Posts about the businesses"
- `GET /notes.html` → 26 `note-projects` back-link blocks
- `GET /search.html` → 200; `GET /assets/search.js` → 200; live
  `assets/kit.js` contains the `addSearchLink` nav injection

## Not done / notes for parent

- WildClash has 3 genuine posts but **no on-page section** (page excluded by
  the lane rules). Its posts are reachable via search and via the Notes
  back-links. If Darek wants the section there too, it's a one-line builder
  change (remove `noSection`) for whoever owns that page.
- Frontier has zero posts anywhere on the site — the honest count is 0.
- When new notes are published, re-run `node scripts/build-nav-search.js`
  and commit the regenerated files; sections, back-links, and the search
  index all update from the same source.
