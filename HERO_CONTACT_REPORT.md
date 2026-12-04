# HERO CONTACT LINK — hero menu CONTACT now navigates to contact.html

Follow-up documented in CONTACT_XBOX_REPORT.md, unblocked once the hero lane landed. Shipped to main and live-verified.

## The change (commit `2f02268`, 2 files, 3 lines)

- `index.html` — the hero menu's CONTACT item was `<a href="#" data-contact>`; it is now `<a href="contact.html">` (item 08, markup otherwise untouched). That one line routes it through the player's existing page-item handling, exactly like NEWS / PROJECT UPDATES / etc.:
  - `assets/android-hero.js` click handler: `isContact` is now false and the href is not an anchor, so a click plays the reach-poke with the usual aim/press choreography and, at the natural contact moment (clip end via `onReachEnd`), calls `navFade("contact.html")` — the ~400ms fade, then navigation. Clips-not-loaded path also goes to `navFade(href)`; reduced-motion / data-saver path does no interception, so the plain anchor navigates natively.
  - `assets/kit.js` binds its contact popup to `[data-contact]` elements; with the attribute gone from this item, the popup no longer hijacks it. The popup itself is untouched and still serves the HIRE ME pill and any other `[data-contact]` context.
- `assets/android-hero.js` — comment-only edit: the menu-click doc no longer says "CONTACT replays the click into kit.js's popup"; it now records CONTACT as a page item (contact.html). No code lines changed; the player's generic `data-contact` replay mechanism remains intact (it is part of the harness contract — harness2's synthetic contact world still exercises it).

No other menu item, clip, or behavior changed.

## Verification

- **Harness2: PASS 230 / FAIL 8** — identical to the pre-change baseline on pristine origin/main; all 8 fails are the pre-existing tagline checks owned by polish batch 15. (One post-merge run flaked 228/10 on two ambient random-draw checks; three consecutive re-runs and the pristine-main run both give 230/8 — flake, not a regression.)
- **Harness3: PASS 39 / FAIL 0** — baseline.
- **Click-through proof** (sandboxed Chromium serving the worktree, real clips): **8/8 PASS**, run three times incl. on the final merged tree. Clicking the CONTACT item → `reach:contact.html` logged → `play:reach-poke` (the clip plays) → no kit popup during the reach → browser lands on `contact.html` (title "Contact: Darek Anderson"). The item was also asserted to carry no `data-contact` attribute.
- **Live proof:** production `assets/android-hero.js` sha256 `12eb112b65111b78…` is byte-identical to the shipped file; production `index.html` serves `<a href="contact.html"><span class="ah-mi">08</span>CONTACT</a>` and contains zero `data-contact`. The deploy lagged ~45 min behind the merge (the Vercel queue was working through a burst of lane pushes; an empty darek225 re-trigger commit `22b47bc` is on main from the wait — same remedy as the hero-animated lane's incident).

## Ship record

- Branch `hero-contact-link`, worktree `~/workspace/darekanderson-site-wt/herocontact`; change commit `2f02268` (darek225 identity), merged forward over the notes-95 / story-garage / tank-window / work-95 landings, pushed to main; main head at live-verify time `22b47bc`.
