# Tools improvement pass — Dec 18, 2026

Scope: the tools storefront (darekanderson.me/tools) and all 33 tool, collection,
and product pages behind it, per Darek's Dec 18 order: "keep improving the tools
page and the tools themselves." This is an improvement round on the Dec 12-17
build, not a rebuild.

## Where the tools actually live (read this first)

The tools are NOT pages in this repo. They are a separate Vercel project
(`tools`, source tree `~/workspace/tools-site`, production alias
tools-ashen-tau.vercel.app) proxied through the main domain by the rewrites in
this repo's vercel.json (`/tools/*` and one rewrite per tool slug). This repo's
own `tools.html` is the separate "Apps & Tools" developer-downloads page and was
out of scope. The only change in this repo is this report and its captures; all
code changes landed in `~/workspace/tools-site` and deployed with the Vercel CLI,
the Dec 17 route.

Method (the Dec 17 accepted method, repeated): before touching anything, all 34
production pages were fetched with Python requests and byte-compared against
`~/workspace/tools-site` — 34/34 identical, so the local tree IS production.
Screenshots were taken of the locally served tree (VM Chromium cannot reach
external sites through the egress proxy), at 390x844 and desktop for every page,
plus a 360px overflow sweep and console-error collection. The storefront was
captured mounted at `/tools/` so its absolute `/tools/assets/...` paths resolve
exactly as in production. Every page was read by eye from contact sheets
(`tools-improve-captures/sheet-before-1..6.png`).

Scoring bar (Darek's standing rules): (a) works the second it opens, functional
core in-page and interactive; (b) usable without scrolling at phone size,
nothing clipped; (c) its own branding/logo and design language, 2047 not 2020,
no jargon/JSON boxes; (d) a stranger would stay.

## Audit — all 34 pages, weakest first

| # | Page | Verdict | Specific finding |
|---|------|---------|------------------|
| 1 | QuoteSheet | DEFECT, fixed | 16px horizontal overflow at 360px wide: the sheet zone's min-content (~360px) blew out its grid column and the page scrolled sideways. Only page of 34 with any overflow at 360. |
| 2 | SettleUp (icons) | DEFECT, fixed | All four icon files (192/512/apple-touch/favicon) were the generic white diamond — the same shape as the store's own mark, differing only in background color. SettleUp's bespoke mark (ledger lines + payment arrow, `settleup/mark.svg`) was used nowhere in its icons. SettleUp is Featured card #1 on the storefront. |
| 3 | DomainDocket | DEFECT, fixed | The register table broke domain names mid-word at phone widths ("carolinat radesites .com", "darekande rson.me") because `.dom` used `overflow-wrap: anywhere`. |
| 4 | Storefront /tools | DEFECT, fixed | At 390px the seven category chips wrapped into seven stacked rows and pushed the Featured section to y≈620: the first phone screen was mostly filter chrome, no tools. (Desktop was fine.) |
| 5 | MileageMate | DEFECT, fixed | Header kicker carried the retired Logbook identity: "The logbook · Field ledger". Darek's standing rule is no Logbook identity on the tools. |
| 6 | Personal Logs and Trackers | DEFECT, fixed | Collection eyebrow carried the same identity: "Collection · The Logbook Shelf". |
| 7 | SubTally | Pass | Tally computed from the sample on open ($58.48/mo in first screen), no errors, no overflow. |
| 8 | ShiftSwap | Pass | Findings (3) with the limits form in the first screen. |
| 9 | OwedBoard | Pass | Aging board rendered on open, oldest invoice flagged, totals in first screen. |
| 10 | WhoHasIt | Pass | Tag board rendered on open; overdue tags lead. |
| 11 | RentSplit | Pass | Floor plan + math ledger in first screen; edit panel collapsed below the result. |
| 12 | PriceWatch | Pass | Cheapest-per-unit tag and history chart in first screen. |
| 13 | CrewDay | Pass | Day sheet rendered on open; print actions in first screen. |
| 14 | RotaFair | Pass | Fairness balance sheet + rota in first screen. (No Entry Nº in its header furniture — see backlog B2.) |
| 15 | PantryPar | Pass | Order ticket rendered on open. |
| 16 | WarrantyWallet | Pass | Wallet with value-at-risk in first screen. |
| 17 | FreezeList | Pass | Door list with eat-first order in first screen. |
| 18 | MeterRead | Pass | Usage line + per-period bars in first screen. |
| 19 | SleepShift | Pass | Night panel with bedtime spread in first screen. |
| 20 | StreakSheet | Pass | Streak board with rings in first screen. |
| 21 | GymLog | Pass | Scoreboard with totals in first screen. |
| 22 | FocusLedger | Pass | Stacked week in first screen. |
| 23 | Simple Accounting and Small Business | Pass (catalog page) | Download catalog by design; layout clean. Shared-mark weakness: backlog B1. |
| 24 | Bills and Utilities | Pass (catalog page) | Same as above. |
| 25 | Gig and Freelance Income | Pass (catalog page) | Same as above; thinnest collection (2 tools + GigLedger). |
| 26 | Creator Audio and Podcast | Pass (catalog page) | Waveform header is the strongest collection header. Shared-mark weakness stands (B1). |
| 27 | Writer's Manuscript Kit | Pass (catalog page) | Same as above. |
| 28 | Developer Toolbox | Pass (catalog page) | Terminal styling is its own; 38 download cards in a 2-col phone grid. |
| 29 | Study and Flashcards | Pass (catalog page) | Index-card styling is its own. Only 2 tools. |
| 30 | Schedules and Team Operations | Pass (catalog page) | Wall-chart styling is its own. |
| 31 | Data and CSV Tools | Pass (catalog page) | Terminal styling is its own. Only 2 tools + SpanStats. |
| 32 | BillOverlap | Pass (exhibit page) | Verified sample-run exhibit; readable. Header mark is the generic diamond — B1. |
| 33 | GigLedger | Pass (exhibit page) | Verified sample-run exhibit with the summary strip up top. Header mark — B1. |
| 34 | SpanStats | Pass (exhibit page) | The drawn span report leads; stats table follows. Header mark — B1. |

Functional spot-probes (all passed, before and after): storefront search
("rent" → RentSplit only) and the Schedules chip (→ CrewDay, ShiftSwap,
RotaFair); SettleUp edit-then-recompute with a fresh two-person list (Yara owes
$45.00, exact); DomainDocket with a custom two-domain list (register and radar
re-render). No page threw a console or page error at 390 or 360. No wrong-copy
defects were found; no claims, numbers, or facts were changed anywhere. The only
text changed is the two Logbook furniture lines in fixes 5-6 (identity removal
per Darek's standing rule, not copy editing). One borderline item left alone and
flagged here: OwedBoard's related-tools blurb calls MileageMate "a mileage
logbook" — the common noun, not the brand; not identity, not touched.

## Fixes landed (5)

1. **QuoteSheet 360px overflow** (`quotesheet/app.css`): grid children default
   to `min-width: auto`, so the sheet's min-content forced the column wide.
   Added `.layout > * { min-width: 0; }`. Overflow at 360: 16px → 0. Captures:
   `quotesheet-390-after.png`, `quotesheet-360-after.png`.
2. **SettleUp icons** (`settleup/icons/*.png`): regenerated all four from the
   tool's own mark geometry — green tile in the icon family's style, cream
   ledger lines, the payment arrow running from the ink dot to the cream dot,
   and the mark's red signal dot. Before/after:
   `settleup-icon-192-before.png` / `settleup-icon-192-after.png`; the new icon
   is also visible on the Featured card in `STORE-390-after.png`.
3. **DomainDocket register** (`domaindocket/index.html`, `app.css`): the row
   renderer now emits `<wbr>` after each dot and `.dom` uses
   `overflow-wrap: break-word`, so domains break at their dots, never mid-word.
   Under 560px the register drops the registrar and renews columns (both live
   in the by-registrar breakdown and the raw report below) and switches to
   fixed table layout with sized price/horizon columns; under 360px it drops
   the price column too. At 390 "carolinatradesites.com" now breaks as
   "carolinatradesites. / com" with all three columns and chips fully inside
   the card. Before/after: `domaindocket-register-390-before.png` /
   `domaindocket-register-390-after.png`, `domaindocket-register-360-after.png`.
4. **Storefront chip rail** (`assets/app.css`): at ≤560px the category chips
   become one horizontally swipeable rail (app-store pattern), 48px tall
   instead of ~380px of stacked rows. Featured heading: y≈620 → y=353 at
   390px. Filter behavior unchanged (re-probed). Before/after: `STORE-390.png`
   / `STORE-390-after.png`.
5. **Logbook identity out** (`mileagemate/index.html`,
   `personal-logs-and-trackers/index.html`): kickers now read "Field ledger"
   and "Collection · The Personal Shelf". (The word survives only in CSS
   comments, which no visitor sees.) After: `mileagemate-390-after.png`,
   `personal-logs-390-after.png`.

Service-worker caches are cache-first, so every touched tool's cache version
was bumped or returning visitors would keep the old files indefinitely:
settleup v4→v5, quotesheet v4→v5, domaindocket v4→v5, mileagemate v5→v6,
storefront tools-landing v6→v7.

## Verification

- Regression: full re-capture of all 34 pages at 390 after the fixes; metric
  diff vs before shows exactly one change — DomainDocket page height
  2923→2807 (the more compact register). No new console errors anywhere.
  360px overflow sweep after: zero pages (was: QuoteSheet 16px).
- Deploy: Vercel CLI from `~/workspace/tools-site`, deployment
  `tools-j4g69wwst-zenjong.vercel.app`, aliased to tools-ashen-tau.vercel.app.
- Live byte verification (Python requests against www.darekanderson.me):
  12/12 changed files byte-identical to the local tree — quotesheet/app.css,
  domaindocket/app.css + index.html, mileagemate/index.html,
  personal-logs-and-trackers/index.html, tools/assets/app.css,
  settleup icon-192 + icon-512, and the four bumped sw.js files.
- The main site's harness suite does not cover the tools project (separate
  deployment); this repo's change is this report only, so no main-site harness
  was applicable. The tools project has no harness of its own — the capture and
  probe suite above is the regression evidence.

## Backlog for the next pass (ranked)

- **B1. Collections and products still wear the store's mark.** All 10
  collection headers and the 3 product pages (BillOverlap, GigLedger,
  SpanStats — which have no `mark.svg` at all) use the generic diamond glyph
  recolored. Fix 2 closed this for the one tool whose own mark already
  existed. Bespoke marks for the other 13 are a design pass of its own;
  per Darek's standing gate, do one exemplar first (a collection, e.g.
  Creator Audio's waveform already points the way) and get his eye on it
  before rolling out.
- **B2. Entry-number furniture is inconsistent.** Duplicate Entry Nº across
  tools: 03 (ShiftSwap and RentSplit), 12 (PantryPar and FreezeList), 19
  (SleepShift and FocusLedger). MileageMate and RotaFair carry no number;
  QuoteSheet and CrewDay run a separate "Document Nº" series (01, 02). This
  needs a numbering decision against the catalog order in
  `assets/catalog.js` before anyone renumbers — not guess-fixed here.
- **B3. The Dec 15 raised bar is still unbuilt.** Pages share one layout
  skeleton (band, promise, result card, edit card, pillars, related). The
  bespoke 2047-grade per-tool UI with a named art philosophy per tool was
  exemplar-gated by Darek (SubSync v5 was the exemplar path) and remains the
  big open item from the Dec 17 report.
- **B4. Storefront list length.** ~10,000px at 390 for 33 cards. Search and
  the (now compact) chip rail mitigate. Collapsing each card's long third
  paragraph behind its existing Details button would roughly halve it, but
  that changes what a first-time visitor reads by default — a design call
  for Darek, not made unilaterally.
- **B5. MileageMate sample CSV wraps mid-line** in its textarea
  ("2025-01- / 06,business,..."), which makes the format harder to copy.
  A shorter sample or a non-wrapping textarea fixes it; cosmetic.
- **B6. Thin collections.** Gig and Freelance Income, Study and Flashcards,
  and Data and CSV Tools carry 2 tools each against Simple Accounting's 10
  and Developer Toolbox's 38. Either grow them or merge the shelves; a
  catalog-structure call for Darek.
