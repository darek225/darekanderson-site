# Tools improvement round 2 — ship report (Dec 18, 2026)

Approved by Darek Dec 18: "Yes, ship MileageMate and roll the mark
direction out to all 13." Prepared work:
`~/workspace/proactivity/tools-round2-2026-12-18/REPORT.md` (B5 + B1
exemplar). B2 (entry numbering) was NOT approved and was not touched.

**Deploy:** Vercel CLI production deploy from `~/workspace/tools-site`,
deployment `tools-35etfr9d1-zenjong.vercel.app`, aliased to
tools-ashen-tau.vercel.app (the tools are a separate Vercel project
proxied through darekanderson.me, as in round 1).

**Live verification:** 69/69 changed files byte-identical between the
local tree and https://www.darekanderson.me via Python requests
(2 MileageMate files, 13 × mark.svg + 4 icons, catalog.js, landing
sw.js). Page rendering was verified on the identical local tree before
deploy (this VM's Chromium cannot reach production directly — egress
proxy tunnel failure, a known environment limit; round 1 verified the
same way).

## 1. B5 — MileageMate sample CSV wrap: SHIPPED

Applied exactly as prepared: `mileagemate/app.css` gained
`white-space: pre; overflow-x: auto;` on the textarea rule and
`mileagemate/sw.js` cache bumped v6 → v7. Shipped files are
hash-identical to the prep-verified copies.

Verified at 390 and 360 (local serve of the shipped tree, read by eye):
sample lines stay whole and clip at the right edge — "2025-01-06,
business,45210,45238,,Suppl…" — no mid-date wrap (before: "2025-01- /
06,…"). Totals from the live in-page run, unchanged: 283.5 total miles,
233.5 business miles, deduction 233.5 × $0.67 = **$156.45**; months
79.5/14, 87/18, 67/18; 10 valid trips, 0 errors, 0 warnings.
Captures: `tools-round2-captures/mm-390-textarea.png`,
`mm-360-textarea.png`, `mm-390-tall-crop.png` (totals panel).

## 2. B1 — Creator Audio mark: SHIPPED as approved

The approved level-bars exemplar was copied in unchanged:
`creator-audio-and-podcast/mark.svg` + the 4-icon set. Catalog entry
repointed to `/creator-audio-and-podcast/icons/icon-192.png`.

## 3. B1 rollout — 12 new bespoke marks: SHIPPED

Each mark is drawn from its own page's header grammar in its own CSS
palette, on the shared 96×96 tile convention, shipped as `mark.svg` +
icon-512 / icon-192 / apple-touch-icon (180) / favicon (32), with the
page's catalog icon repointed to its own `icons/icon-192.png`. Landing
service worker bumped `tools-landing-v7` → `v8` (catalog.js is in its
cache list). Collections and product pages have no service workers of
their own, so no other cache bumps applied. One build note: CSS var
names (`--dial` etc.) are illegal inside XML comments, so the shipped
SVGs' comments write them with single hyphens; geometry unaffected.

| Page | Mark | Grammar / palette source |
|---|---|---|
| Bills and Utilities | Radar dial: dashed + solid rings, amber sweep wedge and needle, cream blips on the dark instrument tile | The header's own `.dial-art` SVG; `--dial #211910`, `--dial-grid`, `--accent-bright #E07F2E`, `--dial-text` |
| Data and CSV Tools | Three CSV rows (name bar, comma dot, value bar) with in/out chips — green, red, green | The header's `.csv-art` (`frame, value, band`, one row `out`); `--signal #3ecf6e`, `--red #e06c4f`, `--amber` on `--ink-bg` |
| Developer Toolbox | Terminal window: title bar with amber/steel/slate dots, amber prompt chevron, steel block cursor | The bench-strip terminal (`$ ls ./toolbox`); `--bench`, `--line`, `--amber #E8A33D`, `--steel` |
| Gig and Freelance Income | Amber field ledger: three source rows with amount bars, one red fee flag, double total rule | The shelf's ledger grammar; `--accent #8A5A00`, `--accent-deep`, `--red` on `--card` |
| Personal Logs and Trackers | Log timeline: gold entry dots down a chalk rule, one ember entry, chalk log lines on the dark panel | The stat-strip gold (`--gold #E3B341`), `--ember-bright`, `--panel` |
| Schedules and Team Operations | Wall chart: navy day band with seven day ticks over a week grid of pastel shift blocks, one red block | The header week-strip washes + `--blue #2f4b7c`, `--red` |
| Simple Accounting | Receipt slip on ledger paper: item lines, green total rule, perforated zigzag foot, red stamp ring | Receipt/invoice grammar of the shelf; `--green #1E7A46`, `--red`, `--paper` |
| Study and Flashcards | Index card in the plum card file: drawer tab, tipped cream card, blue ruled lines, red margin line, brass dot | The card-file header; `--plum-deep`, `--drawer`, `--rule-blue`, `--margin-red`, `--brass` |
| Writer's Manuscript Kit | Manuscript page: text lines, red margin line, red editor's insertion caret, plum pilcrow | The manuscript desk grammar; `--ink-soft`, `--margin-red #B3402E`, `--plum` |
| BillOverlap | Two bill traces (amber, green) crossing twice over the overlap wash, red outlier dot at the peak | The exhibit's window-strip (`fill-a`/`fill-b`/`fill-overlap`); `--accent`, `--green`, `--red` |
| GigLedger | Printed statement: month strip with green active underlines and two red dead months, statement lines, green total | The exhibit's `.month-strip` (`.dead` spans); `--green`, `--red`, `--paper-deep` |
| SpanStats | Eight step blocks on the dark dial tile in the sample run's own in/out pattern (violet, red×3, violet, red×2, violet), coral excursion bracket | The drawn span report SVG; `--accent-bright #8b83e8`, `--red`, `--red-bright #e8735c`, `--dial` |

Review evidence (read by eye before deploy): all 13 marks at 192px on
light and dark grounds (`tools-round2-captures/marks-light.png`,
`marks-dark.png`), at favicon size (`marks-favicon.png` — every mark
still reads as its own tile), and in situ in every page header at 390px
(`pages-contact.png` + individual `page-<slug>.png` captures). No two
marks alike; no generic shapes; the diamond survives only in the
storefront's own landing assets, which are the store's mark, not a
collection's.

## Out of scope, untouched

B2 entry numbering (prepared, not approved), storefront list length
(B4), thin collections (B6), everything else in the round-1 backlog.
