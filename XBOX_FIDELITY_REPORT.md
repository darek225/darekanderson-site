# CONTACT XBOX FIDELITY — Report (xbox-fidelity lane, Dec 3, 2026)

Darek's verdict on the first build: "it just looks Xbox colored. It
doesn't really look like the real Xbox UI or operating system… you need
to do more research on what that actually looks like… Like they have
that reactor blob thing." This lane did the research first
(`XBOX_DASH_RESEARCH.md`, committed before any building, `2a0d66e`),
then rebuilt contact.html from the dossier.

## What the research established (dossier summary)

- The dash's space is a **green-black void covered by an irregular
  triangulated wireframe web** — not a square grid (genuine capture,
  Xbox Wiki file `Og-xbox-dash.jpg`, kept in `xbox-refs/`; all colors
  below are pixel samples from it).
- The centerpiece is **the orb**: translucent green glass over a
  near-white yellow-green core (`#f9ff6d` sampled), cellular blobs
  inside the volume, orbital ring arcs, the metallic X across its
  face, small satellite orbs of the same glass.
- The main menu hangs **right of the orb**: MEMORY / MUSIC / XBOX LIVE
  / SETTINGS (launch dash: the first three; Live added 2002), each a
  translucent green **bar with a chamfered tail**, hanging from a
  **vertical node chain** of small glass orbs. **Selection = the bar
  turns yellow-chartreuse and its text goes dark.** Fonts are the
  proprietary `Xbox.xtf` / `XBox Book.xtf`.
- Screen changes are a **camera zoom into the sphere**.
- The **Memory screen** (the model for our readout): the console inside
  the central sphere, CONTROLLER 1–4 port-oval pairs around it, and a
  readout panel under it (TOTAL / AVAILABLE blocks). Settings and Music
  screens share the pattern: **a list whose detail readout follows the
  selection**, current values shown inline.
- Prompts live in the corners: **A SELECT / B BACK**.

## What shipped (feature `251c203`, on main at `a9733ce`)

- **The reactor orb, animated**: a WebGL fragment-shader sphere
  (`assets/contact-xbox-orb.js`) — voronoi cells churning slowly inside
  green glass, an inner core burning `#f9ff6d`, fresnel rim, one
  specular kiss — with the metallic X and two tilted ring arcs over it
  and three satellite orbs drifting nearby. Fallbacks: reduced motion
  draws one still frame; no WebGL leaves a CSS-gradient orb in the
  same place. It is background only; nothing depends on it.
- **The wireframe web**: an inline SVG triangulation across the whole
  void, generated to the capture's irregular net.
- **The menu as the dash built it**: the four channels as bars on a
  node chain (A/B/C/D nodes on a spine, connector to each bar),
  translucent green gradients dissolving right, chamfered tails,
  Orbitron caps (the dash fonts are proprietary XTFs; Orbitron is the
  site's existing techno face). **The selected bar is yellow with dark
  text and its node lights yellow** — the first build's green-glow
  selection is gone.
- **All UI moved right of the orb** (title block included), the way the
  dash composes its screen; on small screens the orb becomes a dimmed
  backdrop and the column goes full width.
- **Memory-screen readout**: the channel panel under the menu, flanked
  by controller-port oval pairs, following the selection (slot, name,
  value, note) with a swap flicker; selection also gives the orb a
  small push — the dash's zoom gesture at page scale.
- **A/B prompt bar**: bottom of the screen — identity readout
  ("Darek Anderson // Matthews, NC", the memory-panel line's job) and
  the two actions as controller prompts: A "Email me", B "Read the
  resume".
- **No boot animation** (standing amendment). Facts and copy are
  byte-identical to the previous page — verified programmatically
  against `origin/main:contact.html` (title, description, H1, lede, all
  hrefs, all data attributes; the only additions are font links).

## Element mapping (dash → page)

| Real dash | contact.html |
|---|---|
| Triangulated wireframe void | `.xb-web` SVG net over the green void |
| Reactor orb + cells + rings + X | WebGL orb canvas + SVG rings/X + CSS-orb fallback |
| Satellite/node orbs | the A–D menu nodes + three drifting satellites |
| Menu bars (MEMORY…SETTINGS) | EMAIL / LINKEDIN / GITHUB / X bars |
| Yellow bar + dark text | `.xb-sel` treatment, node included |
| Zoom-into-sphere transition | orb push + readout swap on selection change |
| Memory readout panel | channel readout (slot/name/value/note follows selection) |
| Controller-port oval pairs | readout flank markers |
| A SELECT / B BACK prompts | A "Email me" / B "Read the resume" prompt bar |
| Settings value-follows-selection | the same readout pattern |

## Defects found and fixed during the build

- **The scene collapsed to 0 height on first capture.** pass2.css
  carries `body > :not(#bg-canvas) { position: relative; z-index: 1 }`
  at ID-level specificity, which silently overrode the background
  layer's `position: fixed` — the first build's corner orb had been
  living in the same collapsed layer. Fixed with an ID selector
  (`body.t-xbox > #xb-space`), documented in the CSS.
- The first layout put the title block over the orb's bright core;
  the whole UI column moved right of the orb instead (also the dash's
  real composition).
- First-pass cells read as hard panels; the voronoi was re-scaled and
  softened into drifting blobs under the glass.

## Verification

- **contact-xbox-smoke.js: ALL PASS (37 checks)** — 4 entries, Email
  selected by default, hover → LinkedIn (readout follows: name, Slot B,
  value), ArrowDown/ArrowUp walk, selected bar's yellow gradient +
  dark text asserted from computed styles, orb mode `gl` live and
  `still` under reduced-motion emulation, zero page errors, no boot
  element, **390px scrollWidth = 390**, no-JS page contains every
  channel + lede + location.
- **Contrast (palette over composited backgrounds):** ink on bar 5.47:1,
  value on bar 4.89:1, readout note 10.0:1, readout value 14.2:1,
  kicker/identity 10.7:1, selected ink on yellow 7.1:1, selected value
  5.6:1 — AA everywhere.
- **harness2: PASS 235 FAIL 0** — unaffected.
- Captures in `contact-xbox-fidelity-captures/` (dashboard-1280,
  selection-linkedin-1280, orb-1280, dashboard-390), side-by-side with
  the reference in `xbox-refs/og-dash.jpg`.

## Live proof

Dec 3, 2026, minutes after the push to main (`a9733ce`): production
serves all four shipped files **byte-identical** to the merged tree
(Python requests, sha256): `contact.html` `c223c2bdad…`,
`assets/contact-xbox.css` `e3d334c751…`, `assets/contact-xbox.js`
`3cbfb6ebcb…`, `assets/contact-xbox-orb.js` `b2c84140c7…`.

## Honest limits

- The dash's fonts are proprietary; Orbitron is a cousin, not a twin.
- The real orb is a 3D scene; ours is a shader portrait of it — the
  read (glass, cells, core, rim) is the dash's, the geometry is faked
  in the fragment shader.
- Memory/Settings screen structure rests on the sourced descriptions
  in the dossier (press-quality captures of those screens are scarce);
  every color and main-menu geometry claim rests on the genuine
  capture.
