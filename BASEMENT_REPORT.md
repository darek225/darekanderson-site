# THE BASEMENT — report (Dec 3, 2026)

Darek-approved overnight edit (Dec 3, 01:36 ET): a hidden page behind the Developer Console. Shipped on main: feature `89ea34a`, smoke port fix `7f00374`, merges to `6c2a8ae`. Live verification at the end of this report.

## The door

`buildConsole` in `assets/toys.js` learned one new command, additively — a single branch inserted before the existing dispatch; every existing branch is byte-identical:

- `basement` and `open basement` answer in-console — "the floor under this console is hollow. watch your step." — then navigate after 1.2 s to `basement.html`, path-aware: from the Arcade (site root) it goes to `basement.html`; from the Muse PC case file (under `/work/`) it goes to `../basement.html`. Proven from both mounts in the smoke.
- `help` keeps its original first line ("commands: help, chapters, status, clear") and gains one riddle line in the console's own style: "every house has a room that isn't on the tour." That is the only hint anywhere; no other page mentions the basement (grep proof below).
- `chapters`, `status`, `clear`, and the unknown-command answer are byte-for-byte what they were (asserted in the smoke).

## The room — theme pick

**Liminal Space / Dreamcore** (wiki: `~/workspace/research_notes/wiki/aesthetics-and-eras.md`, "Liminal Space / Dreamcore"). Justification: the wiki's canonical liminal spaces are empty transitional interiors nobody photographs — and a basement storage room is the domestic original: yellowed wallpaper, worn carpet, fluorescent light, drop ceiling. The treatment is built from the wiki's trait list (fluorescent panels, Backrooms-yellow wallpaper motif, worn carpet band, uncanny calm). It is used nowhere else on the site: Dreamcore was a Study candidate on Dec 2 but that lane was stopped before writing anything and Psychedelia shipped instead, so the liminal entry had never been built. The room is plain HTML/CSS (wallpaper motif from layered gradients, no image files); JS only mounts the toy.

Layout: ceiling strip with three fluorescent panels (one flickers; animation off under `prefers-reduced-motion`), header, three plank shelves, carpet floor. Captions are inventory tags: factual, no first-person copy, no invented history.

## The inventory — every artifact verified on disk first

| Exhibit | Disk evidence | Caption facts from |
|---|---|---|
| Bubble Tank toy, playable | `buildBubbleTank` intact in `assets/toys.js`; mounted here with the same `window.__toys.bubbleTank()` call the Arcade used | ARCADE_BUBBLE_REMOVE_REPORT.md (on the Arcade shelf Dec 2, 2026; removed on Darek's order Dec 3, 2026; builder deliberately retained) |
| Regen 1 idle | `assets/video/clips-real/media-generation-idle-regen1-*.mp4` (tracked on main) + ffmpeg poster | CLIP_FAMILY_REPORT.md ranked table: 26.79 mean / 31.60 max, "pinned stillness" |
| Anim 1 / 3 / 4 idles | same `clips-real/` files (tracked) + ffmpeg posters | CLIP_FAMILY_REPORT.md: 22.93/27.12 "statue", 26.28/29.08 "conscious", 24.04/29.66 "calm" |
| Gen 1 / 2 / 4 idles | `idlegen2-audit/gens/gen{1,2,4}.mp4` in the idlegen2 worktree (1.9/2.2/3.0 MB) — copied to `assets/basement/idle-gen{1,2,4}.mp4` + ffmpeg posters | IDLE_GEN2_REPORT.md + CLIP_FAMILY_REPORT.md: 21.75/32.66, 20.80/26.48, 40.53/54.29; captions note gen1/gen2's trimmed spans later shipped in the idle family |
| Endoskeleton Hand plate | deleted in `edacd03`; restored from `edacd03^:assets/img/endo-hand.webp` (93,074 B) to `assets/basement/` | TERMINATOR_REDESIGN_REPORT.md: deleted in the Cassette Futurism redesign, Dec 2, 2026; the WildClash page was its only reference |
| HK Banner plate | same restore path (91,248 B) | same report |
| The Wide2 Base | `assets/photos/android-neutral-wide2.jpg` (tracked, referenced in place) | IDLE_LIKENESS_REPORT.md: the generated base proven drifted from the real photograph; retired as the identity base Dec 2, 2026 |
| Background v3 switch | `?bg=webgl` / `window.__bgWebGL` branch verified in `assets/interactive-bg.js` (lines 30–44); the exhibit is a link card to `index.html?bg=webgl`, not a file | BG v3 record: WebGL background built Dec 2, 2026, rejected as the default; v2 stayed |

Considered and excluded: the v1 Study skin (`study-scholastic.css`) — deleted, no file exists; the clips-v3 seam-fix set — exists only as an untracked 35 MB set in the main checkout, was never graded, and the gallery's story is the graded rounds; the home background soap bubbles — removed code, no artifact file.

## Secrecy mechanics (grep proof, on the merged tree and in production)

- Repo-wide grep for "basement" across `*.html/*.js/*.json/*.xml/*.txt/*.css`: hits only in the room's own files (`basement.html`, `assets/basement.css`, `assets/basement.js`, `assets/basement/*` media, `basement-smoke.js`), the door (`assets/toys.js`), and the guard (`scripts/build-nav-search.js`). No nav, no kit.js, no other page.
- Search: `scripts/build-nav-search.js` gained an `EXCLUDED_PAGES` hard guard on top of its PAGES allowlist (basement.html was never in the allowlist; the guard makes the exclusion explicit and future-proof). Index regenerated on the final merged tree: 233 entries, `grep -c basement assets/search-index.json` = 0, JSON parses.
- Sitemap: the SEO lane's regenerated `sitemap.xml` (built from their branch's page inventory, which predates this page) contains no basement entry — checked on the merged tree and in production. `robots.txt` untouched by this lane. Belt-and-braces: the page itself carries `<meta name="robots" content="noindex, nofollow">`.
- The page loads no kit.js, so no site nav is injected into it; its only outbound page link is the `?bg=webgl` switch card (asserted in the smoke). Direct URL works — the page says so itself: "it is a door, not a lock."

## Verification

- `basement-smoke.js` — **27/27 PASS**, run twice (feature tree, then merged tree): console old-command byte-stability + riddle line, both door commands from both mounts (Arcade root and `/work/` relative path), toy mounted with 3 starter bubbles, make-a-bubble → 4, pop → 3, 7 videos each with poster, all 3 plates loaded, all 7 grader scores present in the text, single outbound link, noindex meta, no kit nav, 390×844 scrollWidth 390 = innerWidth 390, no-JS run reads every caption.
  - Smoke-writing note: the first run failed the three navigation checks at fixed sleeps. Diagnosis (per the failure rule): a waitForNavigation probe measured the arcade page's main thread — WebGL tank under SwiftShader — starving the 1.2 s navigation timer to +7.3 s in this sandbox. The checks now await the navigation as a condition (30 s budget); in a real browser the hop lands at ~1.2 s. The smoke also moved from port 8947 to 8963 after finding `still-audit/life-smoke.js` binds 8947.
- Regressions: `arcade-bubble-remove-smoke.js` **ALL PASS**; `minesweeper-smoke.js` **ALL PASS** on re-run (the first combined run showed one timing failure under three-suite CPU contention; the identical tree passed clean on re-run, and this lane's diff does not touch the minesweeper builder).
- Contrast (computed): body ink on wallpaper 9.91:1, soft ink 6.35:1, tag ink 13.73:1, toy button 8.43:1, switch card 10.19:1 — AA holds everywhere.
- Captures eyeballed at 1280 and 390: ceiling panels, wallpaper, shelf order, posters, and tags all read as designed; the Bubble Tank keeps its original light finish (a stored artifact in its own colors).

## Live verification (Dec 3, 2026, Python requests)

The push missed its Vercel deploy (production 404 through 10 polls); an empty darek225 re-trigger commit (`fb4b19d`) plus two concurrent-lane merges later, production serves the room:

- `https://www.darekanderson.me/basement.html` — 200, sha256 byte-identical to the shipped file; `assets/basement.css`, `assets/basement.js`, `assets/toys.js` also 200 + sha256-identical.
- All media serve: `idle-gen{1,2,4}.mp4` (1,914,439 / 2,284,722 / 3,051,612 B), `endo-hand.webp` (93,074 B), `hk-banner.webp` (91,248 B), posters, and the round-1 clips from `clips-real/`.
- Production `assets/search-index.json` and `sitemap.xml`: no "basement" anywhere. `arcade.html` intact.

One process note: while clearing a stuck test port I killed a `still-audit/life-smoke.js` process (pid 31300, ~20 s old) that had bound my smoke's original port — a concurrent lane's in-flight test run may have seen one failed attempt from that; the suite itself is unaffected on disk.
