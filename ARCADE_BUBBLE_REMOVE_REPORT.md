# ARCADE BUBBLE TANK REMOVAL — report (Dec 3, 2026)

Darek (Dec 3, 00:03 ET): "You can get rid of the bubble game on the arcade section."

Shipped: feature commit `9036cd0` on main (pushed HEAD:main, ls-remote confirmed). Production `arcade.html` and `assets/arcade.js` sha256-identical to the shipped files (Python requests, matched on the second poll).

## What was removed

- `arcade.html`: the Bubble Tank Toy Shelf slot (the `data-toy="bubble-tank"` mount div and its caption "FROM THE HOME PAGE // MAKE A BUBBLE, DRAG IT, POP IT"). The slot element is gone entirely, so the shelf grid has no empty gap: 3 slots in the existing 2-column grid (1 column at mobile).
- `arcade.html`: shelf note copy "Four toys lifted from other pages of the site" → "Three toys lifted from other pages of the site" (the count was the only copy tied to the toy).
- `assets/arcade.js`: the `mount("bubble-tank", window.__toys.bubbleTank())` line. The other three mounts (minesweeper, dev-console, pipboy) untouched.
- `minesweeper-smoke.js`: the arcade shelf-count assertion updated 4 → 3 toys mounted, so the page's own smoke encodes the new shelf.

No showcase card existed for the Bubble Tank (it was a shelf toy only), so no card removal was needed.

## What references the toy elsewhere (audit)

- `assets/toys.js` is **untouched**. `buildBubbleTank`, its `window.__toys.bubbleTank` export, and the `t-gloss` auto-mount all remain, per the removal scope (arcade wiring only; the file is shared by Minesweeper, Developer Console, and Pip-Boy).
- Pages loading `assets/toys.js`: arcade.html, index.html, story.html, work/carolina-trade-sites.html, work/frontier.html, work/muse-pc.html. The bubble auto-mount fires only on a `t-gloss` body; of the pages that load toys.js, only index.html is `t-gloss`, and index.html has no `main`/`.page` mount point, so that auto-mount was already a documented silent no-op (see ARCADE_REPORT.md). Net effect of this removal: the Bubble Tank no longer appears anywhere live on the site, but its code is intact and one line (a mount point or an arcade-style mount call) would bring it back. Flagging in case Darek wants the builder deleted from toys.js too; that was outside this order.
- Site search index (`assets/search-index.json`): contains no bubble-toy reference (grep clean), so no regeneration was needed.
- Deliberately left alone: the Living Background showcase card copy on arcade.html mentions "real soap bubbles drifting in it" — that describes the home page background (interactive-bg.js), not the Bubble Tank toy. Observation for the parent: that card copy may itself be stale since the background bubbles were removed Dec 2, but it is outside this task's scope.
- Not touched, per orders: Minesweeper, Developer Console, Pip-Boy Panel, the Arcade fish tank instance, the CD room, the home fish tank / fishtank.js (the fish sim, a different thing from the bubble toy), WildClash.

## Verification (headless Chromium, local server, worktree tree)

New `arcade-bubble-remove-smoke.js` — **20/20 PASS**:

- No page errors; no same-origin request failures. (Two external requests, Google Fonts and Apple CDN album art, fail through this sandbox's egress proxy with ERR_TUNNEL_CONNECTION_FAILED; that is the known headless-Chrome egress artifact, present on unmodified pages too, and the smoke logs-and-ignores external hosts.)
- No `data-toy="bubble-tank"` slot, no "BUBBLE TANK" title, no bubble-toy caption anywhere on the page; exactly 3 toy slots; `__arcadeTest.toysMounted()` = 3.
- Minesweeper: 81 cells, first click changes game state. Developer Console: "help" answered and logged. Pip-Boy: panel press updates the readout and logs.
- Fish tank instance: 13 fish, sim running.
- 390×844: scrollWidth 390 = innerWidth 390 (zero horizontal overflow), 3 toys mounted, no bubble slot.
- Retained-code proof: on index.html, `window.__toys.bubbleTank()` still builds a working toy section seeding 3 starter bubbles.

Regression suites: `minesweeper-smoke.js` ALL PASS (with the updated count); `tank-harness.js` 11/11 PASS. `node --check` clean on arcade.js.
