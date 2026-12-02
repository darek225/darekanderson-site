# MINESWEEPER REPORT — Mini Mines replaced by classic Minesweeper

Direction (Darek via main chat, 2026-12-02 16:25 ET): "minimines should just be minesweeper."

## What replaced what

- `assets/toys.js`: `buildMiniMines()` (5×5 grid, 3 mines, click a square and it
  turned green or red — no numbers, no flags, no win/lose state) is deleted.
  In its place, `buildMinesweeper()`: the classic game, exported as
  `window.__toys.minesweeper` (the `miniMines` export is gone).
- The same builder serves both mount points, as before: the Arcade Toy Shelf
  and the Carolina Trade Sites page (body class `t-xp`) auto-mount.

## Board spec

- Beginner board, canonical: **9×9, 10 mines**. No size change was needed —
  at 30px cells the board is 276px wide inside its frame (~298px total),
  which fits the Arcade shelf slot (two-column grid, ~528px content width)
  and the CTS page flow, and stays playable at phone widths.
- Classic rules, no reinvention:
  - Left-click reveals; number clues 1–8 in the classic colors
    (blue, green, red, dark blue, maroon, teal, black, gray).
  - Empty (0) regions flood-reveal with their numbered border.
  - Right-click flags/unflags; a FLAG MODE toggle button covers touch, and a
    450ms long-press also flags (primary-button presses only, so a held
    right-click can't double-toggle).
  - Mines are placed **after** the first reveal, excluding the clicked cell
    and all its neighbors: the first click is always safe and always opens
    a region.
  - LED mine counter (counts down with flags, goes negative past 10) and
    LED timer (starts on first click, caps at 999), both red-on-black.
  - Smiley face button resets and reacts: 🙂 idle, 😮 while pressing,
    😵 on loss, 😎 on win.
  - Lose: the hit mine turns red, all unflagged mines are shown, wrong
    flags are shown as a mine crossed out in red, status reads GAME OVER.
  - Win: all 71 safe cells revealed, remaining mines auto-flag, counter
    goes to 000, status reads YOU WIN.
- Skin: Win95/XP register — silver `#c0c0c0` frame with outset bevel, sunken
  header and board wells, beveled unrevealed cells that flatten to a 1px
  ruled revealed cell. Styles ship as one guarded `<style>` block injected
  by the builder (`.ms-*` classes), so no shared stylesheet changed.
- Test hooks (tests only): `window.__toys.minesweeper({seed:n})` makes mine
  placement deterministic; each board section carries `__ms`
  (state / mines / counts / reveal / flag / reset / cell / face). No
  production caller passes a seed.

## Every reference updated

| Where | Change |
|---|---|
| `assets/toys.js` | builder replaced; `__toys.miniMines` → `__toys.minesweeper`; CTS auto-mount calls the new builder; section comment updated |
| `assets/arcade.js` | mounts `minesweeper` into the `minesweeper` slot |
| `arcade.html` | slot `data-toy="mini-mines"` → `"minesweeper"`; caption now "THE CLASSIC GAME: 9X9 GRID, 10 MINES IN IT" |
| Search index / project posts | checked: **zero references** — the arcade page is not in `assets/search-index.json` and toys are JS-injected, so nothing pointed at Mini Mines there; no regeneration needed |
| `ARCADE_REPORT.md`, `REDESIGN_REPORT_PASS2.md` | left as-is: historical records of what shipped then |

Repo-wide grep after the change: no `miniMines` / `mini-mines` / "MINI MINES"
remains in any .js, .html, .json, or .css file.

## Verification

`minesweeper-smoke.js` (committed, repo root) — headless Chromium
(puppeteer-core + chrome-headless-shell) against the real pages served
locally. **22/22 PASS**, including:

- Arcade: 4 toys mount; title MINESWEEPER; 81 cells; counter 010; face 🙂;
  mini-mines provably absent from DOM and `window.__toys`.
- Real mouse first click (centre cell): game starts, 10 mines placed,
  clicked cell not a mine, 51 cells flood-revealed, not game over.
- Real right-click on a known mine: 🚩 appears, counter 010 → 009;
  right-click again unflags, back to 010.
- Flag mode: toggle on, plain click flags instead of revealing.
- Seeded instance (seed 42): mines land at 15, 24, 35, 44, 46, 52, 56, 58,
  70, 72 — none inside the first-click exclusion zone (cell 40 + neighbors).
  Flood: one click on the centre opened 37 cells. Timer LED reaches 001.
- Scripted loss: clicking a known mine → over, not won, face 😵, hit cell
  red with 💣, status GAME OVER.
- Smiley reset: revealed 0, flags 0, mines unplaced, counter 010, timer
  000, face 🙂, cells blank.
- Scripted win: all 71 safe cells revealed → won, face 😎, YOU WIN,
  counter auto-flagged to 000.
- CTS page: the board auto-mounts there too, 81 cells, title MINESWEEPER.
- `tank-harness.js` re-run: 11/11 PASS (toys.js shares no code with the
  tank, confirmed unaffected).

Two smoke-harness bugs were found and fixed during verification (neither
was a game bug): the toy shelf sits below the headless fold, so mouse
coordinates needed the cells scrolled into view — and the site's smooth
scroll-behavior (polish pass 32) meant the scroll had to be `instant` to
measure immediately; and the flood assertion originally picked a zero cell
the first click's flood had already opened. A synthetic-click control in
the debug run proved the game logic before the harness was fixed.

## Live proof

Shipped on main at `e3bc8a0` (feature commit `96b0166` + merge over polish
batch 5). Verified 2026-12-02 21:46 UTC / 16:46 ET:

- Production `assets/toys.js`, `assets/arcade.js`, and `arcade.html` are
  sha256-identical to the shipped files on the merged tree.
- The live arcade page serves `data-toy="minesweeper"` and the caption
  "THE CLASSIC GAME: 9X9 GRID, 10 MINES IN IT"; `mini-mines` appears
  nowhere in it, and production `toys.js` contains `buildMinesweeper`.

Shipping note: three push attempts failed before this landed — one HTTP/2
stream cancellation on the flaky connection, and two non-fast-forward
rejections with a mundane cause: the merge worktree was a detached HEAD,
so `git push origin main` was pushing the stale local `main` branch
instead of HEAD. `git push origin HEAD:main` plus an `ls-remote` check is
the reliable sequence; the remote head was confirmed at `e3bc8a0` before
the production fetch.
