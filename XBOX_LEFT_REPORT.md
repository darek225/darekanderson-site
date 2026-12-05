# XBOX LEFT — reactor orb removed, Memory panel fills the left (2026-12-05)

Darek's order (Dec 5): "the Xbox reactor just needs to go, it doesn't
make sense" — and the left side of the screen should be filled with
something that does. The WebGL reactor orb is deleted entirely; the
left ~half of the contact page is now a big OG-Xbox MEMORY-screen
panel holding the contact channels as save blocks.

## What changed

- **Orb deleted, completely.** `assets/contact-xbox-orb.js` removed;
  the orb wrap (GL canvas, CSS fallback orb, rings SVG, X SVG) and the
  three satellite spheres removed from `contact.html`; every orb /
  rings / X / satellite rule removed from `assets/contact-xbox.css`.
  No WebGL runs on the page anymore. The wireframe-web void backdrop
  stays.
- **The Memory panel (`.xb-mem`)** sits in the left column of a new
  two-column stage (panel ~51%, node-chain menu right):
  - Header strip: `MEMORY` / `MEMORY UNIT`.
  - Four save blocks (2×2 grid), one per channel, each a real link
    showing the slot letter (A–D, matching the menu's node letters),
    the channel label, and its real value:
    Email `darek.m.anderson@gmail.com`, LinkedIn
    `linkedin.com/in/darek-anderson-012110329`, GitHub
    `github.com/darek225`, X `@Darek_225`.
  - The old separate Memory-style readout is folded into the same
    panel as its detail section (CHANNEL / Slot readout head, channel
    name big at 25px, value, note). One panel, not two.
- **Selection drives everything, both ways.** Hovering or focusing a
  menu bar OR a save block moves the dash's yellow-chartreuse
  selection (dark text) on both the bar and the block, and the panel
  detail follows. ArrowUp/ArrowDown still walk the selection from
  either the menu or the blocks. The orb "push" pulse is gone with
  the orb; the readout swap flicker stays.
- **Layout un-indented.** Head, stage, and the A/B prompt bar now use
  the full width (the 410px left margin existed only to clear the
  orb). ≤820px the stage stacks, menu first, panel below.

## Facts contract — held

- The lede is byte-identical: "Open to founder partnerships, business
  development, and AI automation work. The fastest route is email."
- Both A/B prompt actions unchanged ("Email me", "Read the resume").
- Status/identity line carries ONLY "Darek Anderson // Matthews, NC".
- No invented stats or numbers anywhere: no fake block counts, no
  "Est." dates, nothing added. The only panel labels are MEMORY,
  MEMORY UNIT, CHANNEL, and the pre-existing Slot A–D designations.
- No boot animation. All four contact values are in the static HTML:
  no-JS renders the complete page (blocks and menu are plain links).

## Verification — `contact-xbox-smoke.js`, ALL PASS (49 checks)

Contracts updated honestly where the orb was asserted: the two orb
checks became "no orb elements anywhere" plus Memory-panel checks
(4 blocks, Email block selected by default, block B value, panel
fills the left of the stage); new checks prove block↔menu selection
sync in both directions. Reduced-motion checks now assert the
panel renders with transitions effectively off (≤1ms — web2.css's
site-wide RM rule caps all transitions at .001s !important; that is
the site's "off", and the check documents it). Contrast: all AA
pairs pass, including the new block pairs (ink 8.52:1, value 7.62:1
on the composited block background; selected ink 7.09:1 on yellow).
Zero page errors at desktop and under reduced motion; no horizontal
overflow at 1280 or 390 (scrollWidth = 390). Captures in
`contact-xbox-fidelity-captures/` (dashboard-1280, memory-panel-1280,
selection-linkedin-1280, dashboard-390).

## Ship record

- Branch `xbox-left`, build commit `5860f05`; merged to main
  (merge `ca201b6`, plus main-race re-merges) and pushed; the build
  commit is an ancestor of origin/main `4213fa1` (main was moving
  under concurrent lanes throughout the ship).
- Live-verify (Python requests, Dec 5): production `contact.html`
  contains `xb-mem` and no `xb-orb` markup; production
  `assets/contact-xbox.css` contains the block rules and no orb
  rules; `assets/contact-xbox-orb.js` returns 404. First poll still
  served the old page; second poll verified — LIVE.
