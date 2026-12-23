# HIRE PASS — report (Dec 22, 2026)

Branch `hire-pass`, worktree `~/workspace/darekanderson-site-wt/hire-pass`. All five items shipped. Captures in `hire-pass-captures/`.

## A. Social card

**Where the line lived:** the meta tags were already clean (the Dec 5 cull removed "I turn ideas into things that exist" from `<title>`/og:title). The line Darek saw on Twitter is **baked into the image itself**: the old `assets/og/og-index.jpg` is a cream "THE LOGBOOK" card whose headline is the killed tagline, with the dead Logbook branding and the stale `darekanderson-site.vercel.app` domain printed at the bottom. It was also the default card for 10 pages.

**Fix:** new card `assets/og/og-index-v2.jpg` (1200×630, new URL so Twitter/Vercel caches cannot serve the old one), referenced by all 10 pages that used the old file (index, businesses, arcade, cds, contact, news, search, study, tools, updates). The old file is left on disk, unreferenced by those pages. Design: deep-navy PS3-wave ground with light beams and sparkle motes, his hero poster portrait in a chamfered cyan-edged Detroit plate, name in heavy display type. Every text line on the card is copy the site already carries, verbatim:

- Kicker: "MATTHEWS, NC // EST. 2026" (the gloss band's burst furniture, star glyph swapped for // because the mono font has no ★)
- "A 20-year-old running a real landscaping business and shipping real software." (existing og:description)
- "He does the physical work himself; AI is one tool he uses for the software." (existing og:description, second half)
- Footer: "15 CASE FILES — 12 SYSTEMS — 34 TOOL PAGES" (counts verified: 15 case files EXP-01..15; 12 software systems per the kit source popup's own list; 34 tools pages per the Dec 17 finish pass)

Verified by eye at full card size (`hire-pass-captures/og-card-final.jpg`).

## B. Hirer path

New band **THE SHORT LIST** on the home page, directly under the gloss hero (before the tank): four chamfered Detroit plates (new `assets/hire-pass.css`, static, no animation) plus resume/work CTAs. Nothing was removed or decluttered anywhere. Picks and their lines (all stitched from copy already on the site; flagged here for veto):

- ANDOLA, tag "OPERATING BUSINESS": "A commercial and residential landscaping company in the Charlotte area. Sales, quoting, scheduling, client work, and the books in QuickBooks Online." (card line + resume bullet, compressed)
- MUSE PC, tag "LIVE, OPEN SOURCE": "A desktop app that gives Muse hands on Darek's PC: command line, scripting, and GUI control over a relay that works from any network." (existing card line, verbatim)
- CONTINUOUS AI, tag "RESEARCH, IN DEVELOPMENT": "An AI that runs continuously instead of in turns, with persistent state. Servo exam, Dec 2026: 177 of 250 against a pass bar of 50." (card line + case-file servo verdict)
- SUBBOARD, tag "PRE-LAUNCH": "A B2B marketplace where Charlotte-area small businesses hire vetted subcontractors. Release build verified Nov 23, 2026 with 1,111 tests passing." (card line + resume entry)
- Band note: "The strongest proof, first. Everything else is in THE WORK below." (new furniture line)
- Buttons: "READ THE RESUME" → resume.html, "SEE ALL THE WORK" → #work.

Door II (employers) in the Pip-Boy gained a "READ THE RESUME" button in both copies (ITEMS detail and DATA log); it previously offered only EMAIL ME.

**Stale facts fixed on the home page while surfacing (all contradict the current record):**
- Case-file count 13 → **15** in the hero stat, the counter strip, the kit source popup ("Thirteen case files." → "Fifteen case files."), and the welcome popup ("13 case files" → "15 case files"). There are 15 case files, EXP-01 through EXP-15.
- WildClash stat "2 / DAY — WILDCLASH SHORTS PUBLISHED" → "129 — WILDCLASH VIDEOS PUBLISHED"; counter strip likewise; machines readout "Publishes two Shorts daily, at 09:00 and 17:00 ET" → "Publishing paused in December 2026; 129 videos stay on the channel" (matches the Dec 13 record: publishing paused).

Verified: probe at 1280 and 390, overflow 0 both, band renders as designed (`hire-pass-captures/band-1280.png`, `band-390.png`; the overlays in the captures are the site's own first-visit kit chrome in a fresh session).

## C. Resume completeness (resume.html)

**Added (Selected projects now 14 entries):**
- **Switchyard** — "In development, working MVP": "A universal connector for frontier AI models: several models run as parallel specialist lanes behind one registry, self-hosted on the user's own machines, with Tailscale as the default transport and an owner full-control tier. The gate ledger through L1.2 is closed with independent verification; not released." + case-file link.
- **Continuous AI** — "In development, open source": "A native AI that runs continuously instead of in turns, with persistent state; its first domain is driving a PC screen. On the Dec 12, 2026 servo exam it scored 177 of 250 against a pass bar of 50, after the diagnosis that transform amounts belong in a decode-time servo, not in the network's predictions." + case-file link.
- **Aibox** — "In progress": "A retired 2018 gaming PC (GTX 1070 Ti, Ryzen 7 1700X) rebuilt as a local AI test bed. Local model seats sit behind an orchestration daemon that routes sub-tasks (web reading, screen reading, classification, transcription) to the local models and reserves frontier calls for planning and judgment. A standing optimization program tests every technique before adopting it; the verified GPU overclock (+150 core, +500 memory) raised fast-seat decode from 30.95 to 32.54 tokens per second (+5.1%)."
- **Carolina Trade Sites** — "Live": "Productized website design for Charlotte home-service companies: $2,000 sites, built by AI and audited by humans. The hub launched Oct 15, 2026." + case-file link.
- **Apps & Tools** — "Live": "A storefront of free browser tools: 34 pages, each tool with its own design and mark, every calculation running locally in the browser. Built and shipped in December 2026." + live link.

**Corrected:**
- Deal Snipers: stamp "Live, automated" → "Retired Dec 2026"; body put in past tense and given its ending: "Retired in December 2026; it never produced an Amazon order."
- WildClash Arena: stamp "Live pipeline, proof of concept" → "Publishing paused Dec 2026"; "then posts 2 videos a day" → "then posted 2 videos a day; 129 videos are on the channel." (His line "I never touch it." kept.)
- OSHA 10 date: "earned Oct 26, 2026" → "earned Mar 26, 2026" (the record corrects this: card issued 03/26/2026; the October date was the known error).
- CPCC education entry gains: "DFT-170 computer-aided drafting: final packet regraded 100/100."
- Skills gains: "llama.cpp and local model serving and optimization".
- Andola dates line gains, per the current record: "· company closing out after December 2026". **Flagged for veto** (the Dec 18 lane deliberately left Andola status copy alone; this pass matched the record as the brief instructed).
- Meta description now names Switchyard and Continuous AI; og/twitter description likewise (and no longer lists retired Deal Snipers / WildClash as the builder credits).

**Deliberately NOT added:** the estate-sale LLC (standing rule: it stays off the site and LinkedIn unless Darek overrules) and the poker bot (not on the resume today; the brief said add only if already there). Life Time stays past tense throughout (ended June 2026), untouched.

Verified at 390 (`hire-pass-captures/resume-switchyard-390.png`), overflow 0, all 14 project heads present.

## D. Project organization

The home work grid's 3-way filter (ALL / BUSINESS / SOFTWARE / LIVE, single-category) is now a 7-way tag filter: **ALL, BUSINESS, SOFTWARE, GAMES, RESEARCH, OPEN SOURCE, LIVE**. Each card carries a `data-tags` list (a project can sit in several groups; e.g. LongRun Bench = software + research + open source + live), and the filter script matches on tags. Probe-verified counts: ALL 15, BUSINESS 3, SOFTWARE 14, GAMES 2 (Frontier, Excision), RESEARCH 2 (Continuous AI, LongRun Bench), OPEN SOURCE 4, LIVE 5. No-JS still shows all 15 cards (the filter only hides via JS inline styles). No popups added anywhere; WildClash surfaces untouched in behavior. Capture: `hire-pass-captures/work-games-1280.png`.

## E. Notes navigation

- **New BY PROJECT drawer** on notes.html, in the same filing-drawer language as the existing FILED UNDER month drawer, built by `assets/notes.js` from the live DOM (the per-note project chips), so counts never drift: ALL · 33, BOOKVERA · 11, DOWSER · 7, ANDOLA · 5, BACKSEAT · 4, DEAL SNIPERS · 3, WILDCLASH · 3, CAROLINA TRADE SITES · 2, LONGRUN BENCH · 2, CONTINUOUS AI · 1, MUSE PC · 1, NEVERRETEACH · 1. Picking a project narrows the straight feed in place; it composes with the tag filter and the month jump drawer, both untouched in look.
- **Bug found and fixed:** neither filter actually hid anything. The tag filter toggles `.is-filtered-out`, whose only `display:none` rule lives in `assets/main-v20.css`, a sheet notes.html has never loaded (production head verified: six sheets, none of them main-v20 or notes-v4). The feed never narrowed in production. Both narrow rules (`.is-filtered-out`, `.is-proj-out`) now live in `assets/notes95.css`, which the page loads. Measured in a real browser probe: 33 notes → tag #ai → 15 visible → plus project Bookvera → 9 visible → reset → 33. Capture: `hire-pass-captures/notes-drawer-390.png`.
- RSS (notes.xml) untouched; `scripts/build-nav-search.js` re-run on the merged tree: search index rebuilt (286 entries), project-posts sections unchanged, no builder drift on unrelated pages.

## Gates

- harness2: **249/0**. harness3: 41/0 on final run (its ambient-sequencing check is randomized and flakes identically on pristine origin/main; this pass does not touch the hero player).
- Overflow: 0 at 390 and 1280 on index, notes, resume (probe-measured).
- Content visible by default everywhere added; the Short List band is static (no animation to gate); reduced-motion unaffected.
- Production byte verification: see the live-check addendum below.

## Live verification addendum

Merged to main as `b7d819a` (the only merge conflict was the generated search index, resolved by re-running `scripts/build-nav-search.js` on the merged tree: 287 entries; origin/main had advanced mid-lane with the aibox-note merge, which this merge sits on top of). Production verified via Python requests, 18/18 PASS: og-index-v2.jpg byte-identical to the local build; home serves THE SHORT LIST, the 15 case-file stat, the v2 og:image, and the 129-videos WildClash stat; resume serves all five new entries plus the Deal Snipers / WildClash / Andola / OSHA corrections; notes95.css serves both filter rules; notes.js serves the project drawer; hire-pass.css live; search index contains the new resume text.
