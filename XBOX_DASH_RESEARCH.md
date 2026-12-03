# XBOX DASH RESEARCH — the real 2001 Xbox dashboard (MS Dash)

Phase 1 dossier for the contact-page fidelity rebuild. Every claim below
carries a source. Captures referenced live in `xbox-refs/` in this worktree.

## Sources

- **[CAP-1]** `xbox-refs/og-dash.jpg` — genuine main-menu capture, 625×350,
  via the Xbox Wiki (Fandom) file `Og-xbox-dash.jpg`
  (https://xbox.fandom.com/wiki/Xbox_Dashboard, image served from
  static.wikia.nocookie.net). Colors below are pixel samples from this file.
- **[WIKI]** Xbox Wiki, "Xbox Dashboard" — menu set/order, Memory/Music/
  Live/Settings behaviour. https://xbox.fandom.com/wiki/Xbox_Dashboard
- **[CM]** ConsoleMods Wiki, "Xbox: Microsoft Dashboard" — blocks math,
  dash file structure (fonts `Xbox.xtf`, `XBox Book.xtf`), Settings/EEPROM.
  https://consolemods.org/wiki/Xbox:Microsoft_Dashboard
- **[XDW]** XboxDevWiki, "Dashboard" + "Exploits" — the dash is built from
  `.xip` scene files (`mainmenu5.xip`); selecting a menu item plays a
  **zoom animation** into the sphere before the sub-screen appears; the
  music visualizer's fullscreen mode shows "the wireframe spinning globe
  seen encompassing the main dashboard background".
  https://xboxdevwiki.net/Dashboard
- **[MEM]** Retro Game Magazine capture description of the Memory screen
  (Facebook post, 2026-11-03): central sphere with the console inside,
  CONTROLLER 1–4 connection points, TOTAL/AVAILABLE blocks panel,
  A SELECT / B BACK corner prompts.
- **[SET]** Capture-walkthrough descriptions of the Settings hub
  (Instagram walkthroughs by ecco.archive / zonearchives / HJposting):
  Settings list shows each item with its current value (CLOCK 12:15PM
  12/10/00, VIDEO Normal, LANGUAGE English, AUDIO Stereo, PARENTAL
  CONTROL); scrolling the list displays the selected item's current value.
- **[MUS]** Screen-recording description of the Music screens (Facebook,
  Donald Owens): list selection shows a detail readout for the highlighted
  item (track count, total time); "the visualizer orb animating on the
  left" persists inside sub-screens.
- **[BOOT]** bennyborn/xbox-boot-re — BIOS boot blob reconstruction:
  the 2001 Pipeworks blob is a real-time mesh with bulges and dripping
  drops under a translucent surface, inside a chamber. This is the BOOT
  animation (excluded from the page by Darek's standing order), cited
  only because the dash orb is the same visual family: a translucent
  green volume with living internal structure.
  https://github.com/bennyborn/xbox-boot-re

## 1. The background scene

- A dark green-black void. Over it, a faint **irregular triangulated
  wireframe web** — a low-poly net of thin green lines, not a square
  grid — covers the whole screen and gives the scene its depth [CAP-1].
- The same wireframe forms a spinning globe in the music visualizer,
  described as "encompassing the main dashboard background" [XDW] — the
  web is the dash's space, everywhere.
- Sampled void colors from [CAP-1]: `#0c2b05` (left mid), `#103008`
  (top-left), `#16430d` (top-right), `#14390a` (bottom-right). The void
  is green, never neutral black.

## 2. The orb (the "reactor blob")

- Left-of-center sits the giant sphere: the Xbox orb. It is
  **translucent green glass over a blinding yellow-green core** —
  sampled core `#f9ff6d`, upper shell `#5ca534`, right rim `#a1c30f`
  [CAP-1]. The light comes from *inside* the sphere.
- The metallic silver-green **X** is carved across its face [CAP-1].
- Inside and around the shell are **cellular blobs** — smaller spheres
  and bubble-like cells clustered in the volume, the feature that makes
  it read as a reactor, not a marble [CAP-1][BOOT].
- Thin **orbital ring arcs** sweep around the sphere, tilted, like a
  gyroscope [CAP-1].
- Smaller satellite orbs float near it — the node orbs of the menu
  chain are the same glass-green sphere form, miniaturized [CAP-1].
- The sphere is alive: the boot-family blob churns (bulges, drops)
  [BOOT]; on the dash the orb glows and its cells drift. It is the
  centerpiece of every screen — sub-screens keep a smaller orb
  animating at the left [MUS], and the Memory screen puts the console
  model *inside* the central sphere [MEM].

## 3. The main menu

- Item set and order (post-Live dash): **MEMORY, MUSIC, XBOX LIVE,
  SETTINGS** [WIKI][CAP-1]. The 2001 launch dash shipped with the first
  three minus Xbox Live; the Live tab was added when the service
  launched and is part of the canonical dash image [WIKI][CM].
- Geometry: the menu hangs on the **right of the orb**. Each item is a
  long horizontal **bar** of translucent green gradient — brightest at
  its left end, dissolving toward the right — with a **chamfered,
  angled tail** [CAP-1].
- Each bar hangs from a **node chain**: a vertical string of small
  glass-green orbs (one per item) linked by a thin line, sitting
  between the big orb and the bars; a short connector joins each node
  to its bar [CAP-1].
- **Selection treatment: the selected bar turns yellow-chartreuse**
  (sampled body `#7d9106` mid-bar over the capture's compression; the
  hue family is yellow-green, far yellower than the unselected bars)
  **and its text goes dark green-black**. Unselected text is pale
  green-white on the translucent green bar [CAP-1]. The selected item's
  node also lights up (sampled `#72a414` vs `#1e480a` unselected).
- Typography: all-caps, a wide techno sans with squared curves — the
  dash ships two proprietary fonts, `Xbox.xtf` and `XBox Book.xtf`
  [CM]. Text sits left-aligned inside the bar, starting just right of
  the node.
- A controller prompt lives at the bottom right: a green **A button
  glyph + "SELECT"** [CAP-1-era captures][MEM].

## 4. Transitions

- Selecting a main-menu item plays a **camera zoom into the sphere**;
  the sphere fills the center of the screen, then the sub-screen
  resolves [XDW]. (The boot sequence is a different, excluded thing —
  this is the in-dash screen-change gesture.)

## 5. The Memory screen (the model for our channel readout)

- Center: the translucent sphere again, now holding a 3D model of the
  Xbox console [MEM].
- Around it, four connection points labeled **CONTROLLER 1–4**, each
  drawn as a **pair of glowing green ovals** (the memory-unit slots in
  the controller ports) [MEM].
- Below, a translucent readout panel in the dash type:
  `MEMORY UNIT — XBOX CONSOLE / TOTAL MEMORY: 10000 Blocks /
  AVAILABLE MEMORY: 6000 Blocks` [MEM]. Storage is counted in blocks
  (1 block = 16 KB cluster; the dash famously reports "50000+ blocks")
  [CM].
- Drilling in lists the saves on the selected unit, each with its size
  in blocks and last-modified time; the readout follows the selection
  [WIKI].
- Bottom corners carry the prompts: **B BACK** (left), **A SELECT**
  (right) [MEM].

## 6. Settings and list screens

- Settings is a list in the same bar language; each row shows the
  setting and its **current value** (CLOCK with the live date/time,
  VIDEO Normal, AUDIO Stereo, LANGUAGE English, PARENTAL CONTROL)
  [SET]. Scrolling the list displays the selected row's current option
  — the readout-follows-selection pattern again [WIKI].
- The Music screens do the same: highlight a soundtrack and the screen
  shows its track count and total time [MUS].

## 7. Palette (sampled from [CAP-1] unless noted)

| Role | Value | Note |
|---|---|---|
| Void | `#0a2405`–`#16430d` | green-black, gradient |
| Wireframe web | faint green over void | irregular triangles |
| Orb core | `#f9ff6d` | near-white yellow-green |
| Orb shell | `#5ca534` / rim `#a1c30f` | translucent green glass |
| Bar (unselected) | translucent green gradient, `#0a2b07`→dissolve | dark over void |
| Bar (selected) | yellow-chartreuse, sampled mid `#7d9106` | brightest at node end |
| Text (unselected) | pale green-white | on translucent bar |
| Text (selected) | dark green-black | on the yellow bar |
| Node (selected) | `#72a414` | vs `#1e480a` idle |

## 8. What this means for contact.html (mapping)

| Real dash element | Contact page element |
|---|---|
| Wireframe web void | full-page background web (SVG triangulation) |
| The orb + cells + rings + X | animated WebGL reactor orb, left of the menu, CSS-fallback still |
| Node chain | the A/B/C/D channel nodes, chained, lighting with selection |
| Menu bars (MEMORY…SETTINGS) | the four channel bars: EMAIL / LINKEDIN / GITHUB / X |
| Yellow bar + dark text | the selected channel's treatment, exactly |
| Zoom-into-sphere transition | subtle orb push + readout swap when selection changes |
| Memory readout panel | the channel detail panel under the menu: slot, name, value, note — follows selection |
| Controller-port oval pairs | decorative slot markers flanking the readout (slots A–D) |
| A SELECT / B BACK prompts | bottom prompt bar: A = "Email me", B = "Read the resume", identity line as the memory-panel readout ("Darek Anderson // Matthews, NC") |
| Settings value-follows-selection | same readout pattern (already the page's model) |

## 9. Honest limits

- The dash fonts are proprietary XTFs; the page uses Orbitron (already
  the site's techno display face, arcade page) as the closest free
  letterform. Letterforms will be cousins, not twins.
- The real orb is a 3D scene (glass sphere, inner cell meshes, ring
  geometry). The page orb is a fragment-shader sphere with fbm cell
  churn + SVG X and ring arcs: a close portrait, not the scene itself.
- Captures of the Memory/Settings screens at press quality are scarce;
  their structure here rests on the sourced descriptions above
  ([MEM][SET][MUS]), while all color/geometry claims rest on [CAP-1].
