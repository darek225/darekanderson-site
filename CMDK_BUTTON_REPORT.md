# CMDK BUTTON REMOVAL — Report

Date: 2026-12-05. Order: Darek (Dec 5) — remove the visible ⌘K button next to CONTACT; the keyboard shortcut keeps working.

## What was removed

- `assets/cmd-k.js`: the entire `addTrigger()` injection and its call in `init()` are deleted. That one function injected both visible triggers:
  - the nav button (textContent `⌘K`, appended to `.site-nav .nav-links` / `.kit-top nav`, next to CONTACT/SEARCH), and
  - the home footer variant (`⌘K` + "Jump anywhere" button in `footer .term ul`).
  Both are gone; they were the same injection, so removing it cleanly takes both. The now-unused `isHome` variable went with it. Header comment updated: palette is keyboard-only.
- `assets/cmd-k.css`: the trigger-only rules are deleted (`.cmdk-trigger` and `button.cmdk-foot-btn`, under the old "nav trigger" comment). All palette/veil/skin CSS untouched.

## What still works (the point of the change)

- Cmd+K / Ctrl+K opens and toggles the palette on every page, exactly as before — the global keydown handler, `open()`/`close()`, index warm-up, focus trap, and focus return are untouched.
- WildClash exception unchanged: no overlay, no trigger, Ctrl+K is a plain navigation to search.html.

## Other references checked

- `assets/kit.js`: loads cmd-k on every page; no trigger references. Untouched.
- `assets/study-fallout.css` (line ~64): the study page layer hides `.site-nav .cmdk-trigger` among the other strip items it suppresses. Left in place — it is a `display:none` on an element that no longer exists, so it is inert; noted here per the brief. Removing it would mean editing the study page layer for zero effect.
- No static HTML anywhere contains trigger markup (grep across the tree: only cmd-k.js/css, study-fallout.css, and the smoke referenced it).

## Harness contract updated honestly

`cmd-k-smoke.js` asserted the trigger existed. Updated, not weakened:

- "home/notes: header/nav trigger present" → "no visible ⌘K trigger rendered" (asserts `!document.querySelector('.cmdk-trigger')`).
- The pre-open focus target is now the first real nav link instead of the trigger, and the Esc check asserts focus returns to that exact pre-open element.
- WildClash "no trigger added" check kept as-is.

## Verification

Local smoke (worktree, headless Chromium, real Ctrl+K keyboard events): **27/27 ALL PASS** — no trigger on home/notes, palette opens by keyboard on glass/win95/xbox/pipboy/psych skins, query + Enter navigation, album jump, focus trap, Esc focus return, WildClash no-overlay + Ctrl+K → search.html, 390px sheet.

Production: verified after deploy via Python requests (see ship record below).

## Ship record

- Change commit: `1d95ca5` on branch `cmdk-button`; merged to main at `9c59a8d` (two merge rounds — the polish lane advanced main twice during the push; ls-remote confirmed `origin/main = 9c59a8d`).
- Production byte check (Python requests, `https://www.darekanderson.me/assets/cmd-k.js`): stale for ~6 min across 18 polls (known webhook lag), then matched the shipped file byte-for-byte (sha256 prefix `87324c72…`). Production body: `cmdk-trigger` refs 0, `addTrigger` refs 0, global keydown handler present.
