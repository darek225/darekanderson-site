# AESTHETICS MAP — darekanderson.me

What design language every page and band actually runs, which named
aesthetics they are, where unused aesthetics would fit, and the
highest-leverage authenticity fixes. Compiled 2026-12-02 from the repo
at origin/main (842a8c5).

**Catalog:** full trait lists, eras, registers, and canonical examples
for every aesthetic named here live in the design wiki:
`~/workspace/research_notes/wiki/aesthetics-and-eras.md`. This doc does
not repeat them; it maps them onto the site.

**Read this first — the cascade.** Three CSS layers load in order
(web2.css → pass2.css → pass3.css), and pass2 *reinterprets* several
page themes wholesale. The body class name often names the web2 theme,
not the live one. Live truth:

| Class | web2 theme (mostly dead) | LIVE theme (pass2/pass3) |
|---|---|---|
| t-y2k (Backseat) | Y2K chrome liquid type | Mac OS 9 Platinum |
| t-xp (CTS) | Windows XP Luna | Windows 95 desktop |
| t-aqua (Continuous AI) | Mac Aqua pinstripe | NeXTSTEP |
| t-wiki (Deal Snipers) | Wikipedia skin | DOS/CGA terminal |
| t-imperial (Frontier) | Chinese imperial red/gold | Fallout Pip-Boy CRT |
| t-aero (Muse PC) | Vista Aero glass | Valve Source engine menu |
| t-catalog (NeverReteach) | Library card catalog | Amiga Workbench (hybrid, see conflicts) |
| t-textbook (Study) | Textbook / LMS | Swiss brutalist |
| t-forum (Notes) | phpBB subsilver forum | Teletext / Ceefax |

Anyone editing web2.css alone for those pages changes almost nothing
visible. WildClash loads a fourth layer (wildclash-terminator.css) that
overrides its t-flash base. Notes posts additionally run a 26-template
randomized system (post-templates.js) independent of the page skin.

---

## 1. Inventory — what is actually on the site

### Home (index.html, t-gloss), band by band

| Band | Aesthetic as implemented |
|---|---|
| Android hero | **Detroit clinical futurism.** Full-bleed video portrait; chamfered clip-path glass plates (menu, tagline, scroll cue) with backdrop blur; plate edge/tint/glow driven by sampling the playing video's light every 500ms; cursor sheen; IBM Plex Mono labels; deliberate 120–180ms slice-glitch on one plate every 9–20s. No ring/marker on the face (Darek's rule). |
| Hero/gloss band | **Frutiger Aero / Web 2.0 Gloss.** Azure-to-white gradient, Nunito, rotating starburst badge ("EST. 2026 ★ MATTHEWS, NC"), glass stat pills, soap-bubble canvas with spherical lens magnification (bubble-realism pass), pink bloom top-left + green settle at bottom modeled on the PS3-style ambient loop reference. |
| Tank band (era-aero) | **Frutiger Aero glass + PS2-era 3D.** Glass pill title; low-poly textured 3D fishtank (13 fish, 6 species, behavior sim) feathered into the band, no window chrome. Content is a murky river, not Aero's clean tropical water (see Aqua, §2). |
| Section doors (era-doors) | **Windows 95.** Teal desktop ground, gray outset-bevel windows, navy gradient title bars with caption glyphs, Tahoma. |
| Machines (era-source) | **Valve Source engine menu.** Dark gray panels, orange #f60 accent rail and hover slide, Verdana menu rows, "~ console" footer, CRT scanline texture inside the readout. |
| Work (era-xp) | **Windows XP Luna.** Bliss-style sky-to-hill gradient, white cards in blue Luna frames, Tahoma, green Start-era active tab. Each card's interior is its own project's skin + a real texture file (leather, ledger, blueprint, radar rings, scope reticle, halftone, topo, concrete, brushed metal, linen). |
| Field Notes (era-news) | **Broadsheet newspaper.** Playfair masthead, double rules, two-column body with column rule, drop cap, paper grain. |
| Study (era-medieval) | **Medieval parchment.** IM Fell English, parchment scraps with double-rule borders, wax-seal medallion on each scrap, red stamps. |
| Three Doors (era-fallout) | **Pip-Boy CRT.** Green phosphor IBM Plex Mono on green-black, full-band scanline overlay, rivet dots on panels, amber buttons. |
| Counters (era-brutal) | **Swiss brutalist.** Arial/Helvetica, 3px black rules, huge tight numerals, exactly one red numeral, zero decoration. |
| Footer (era-teletext) | **Ceefax teletext.** Primary-color mosaic strip, double blue border, mono type on black, shell-prompt contact block (`darek@matthews:~$`). |

Global chrome on all pages: floating glass nav dock (backdrop blur,
era-skinned via vars), hire pill, rotating orbit badge, kit.js popups
(except WildClash, which has none by standing rule).

### Pages

| Page | Live aesthetic as implemented |
|---|---|
| work/andola.html + businesses.html (t-skeuo) | **Skeuomorphism.** Stitched-leather index card (dashed inner outline), brushed-metal nav and stamps, hazard-stripe photo frames, brass/gold on dark brown. Pass2 adds a Constructivist poster layer (rotated Oswald title, offset masonry cards). |
| work/backseat.html (t-y2k) | **Mac OS 9 Platinum** (live). Platinum grays, sidebar tab layout, Charcoal/Geneva. Leaks from the dead Y2K layer: 20px pill radii, frosted translucent panels, oversaturated photos. The chrome-liquid title exists only in dead web2 code (pass2 explicitly kills it). |
| work/bookvera.html + news.html (t-news) | **Newspaper editorial.** Playfair/Old Standard, centered masthead opener, double rules, drop caps, two-column body, zero border radius, no shadows. |
| work/carolina-trade-sites.html (t-xp) | **Windows 95 desktop** (live). Teal ground, gray outset windows in an offset stack, Silkscreen title bars with ✕ button, blueprint texture inside windows. |
| work/continuous-ai.html (t-aqua) | **NeXTSTEP** (live). Concrete-gray panels, square outset bevels, right-side dock tab bar, Space Grotesk/Helvetica. Leaks from the dead Aqua layer: pill buttons (18px radius, inset gloss shadows), pinstripe panel texture. |
| work/deal-snipers.html (t-wiki) | **DOS/CGA terminal** (live). Black, VT323 green, magenta/yellow accents, full-bleed page, "[EDIT.EXE]" label joke. Pass3 lays a CRT scanline texture on its panels (DOS text mode has no scanlines — small authenticity nit). |
| work/dowser.html (t-medieval) | **Medieval parchment & heraldry.** UnifrakturMaguntia blackletter display, IM Fell body, illuminated drop caps, wax-seal stamp, ember particles in the background canvas. |
| work/frontier.html (t-imperial) | **Pip-Boy CRT** (live, pass2): phosphor green, scanlines, riveted panels, ash-fall particles. **Imperial remnants leak through** (see conflicts): vertical Ma Shan Zheng calligraphy on the opener, red seal stamp styling, gold/red vars in the colophon. |
| work/muse-pc.html (t-aero) | **Valve Source engine** (live). #2b2b2b gray, orange accents, Hammer-editor grid background, left-rail panels, "~ console" card footer. Same language as the home Machines band. |
| work/neverreteach.html (t-catalog) | **Amiga Workbench** (live, pass2): #0055aa blue desktop, gray #aab panels, white keylines, orange accent, hard drop shadows. **Card-catalog layer leaks through**: ledger ruling texture on the index card (pass3) and the brass catalog header bar (web2). |
| work/wildclash.html (t-flash + t-terminator) | **T-800 Terminator HUD** over a 2007 YouTube/Flash base. Red-on-black, Silkscreen pixel type, targeting brackets, Targeting Computer scanner, scanlines confined to chrome (never over copy), dithered palette, 5 generated homage plates. No popups. |
| notes.html (t-forum) | **Teletext/Ceefax chrome** (live): black, VT323, primary colors, double blue borders; Win98 warp starfield canvas behind. Each of the 37+ posts renders in one of **26 randomized era templates** (gloss-aero, typewriter, fanfold, scrapbook, geocities, textbook, teletext, subsilver, leather-metal, macos9, win95, xp-luna, nextstep, amiga, dos-cga, brutalist-swiss, brutalist-concrete, newspaper, medieval, imperial, pipboy, vault, source-console, source-chapter, wiki, card-catalog), hash-assigned, adjacency rule prevents repeats. |
| resume.html (t-paper) | **Typewriter document × 1970s mainframe fanfold.** Special Elite/Courier on cream, green-bar fanfold bands tiled full-width, tractor-hole dotted page borders, alternating offset job entries, red circular stamps. |
| story.html (t-scrap) | **Scrapbook + GeoCities.** Caveat/Patrick Hand, taped tilted photo frames, kraft tile, dashed timeline with pushpin dots; pass2 adds offset alternating frames and a "BEST VIEWED AT 800x600" footer joke. |
| study.html (t-textbook) | **Swiss brutalist** (live). Arial, black on white, red accent, exposed 3px grid, huge uppercase title, all shadows/radii zeroed. The web2 textbook/LMS skin underneath is dead. |
| search.html + updates.html (t-gloss) | Home gloss skin; updates adds the Source readout with scanlines. |
| cds.html (t-chrome) | **Y2K chrome hi-fi + 3D listening room.** Brushed silver, smoked plastic, dot-matrix LCD, CSS-3D discs with pointer-tracked conic diffraction (2D fallback); primary experience is a Three.js room: Kenwood/Fisher-idiom component deck (fictional SOUNDWAVE KV-9000 badge), motorized tray, drag-and-drop discs. |
| editor.html | No theme class. Unskinned internal tool page. |

---

## 2. Mapping — per aesthetic

Format: **Here** (where it lives, how faithfully) / **Apply** (where it
would fit semantically) / **Improve** (concrete moves for ones present).

### Frutiger Aero
- **Here:** Home gloss band + tank band + gloss post template. Faithful
  on gloss, bubbles, azure palette, rounded type. Missing Aero's
  *nature* layer almost entirely: no grass/sky photography, no leaves,
  no globe; the fish exist but live in a murky river tank, not clean
  Aero water.
- **Improve:** (1) add one photographic nature element to the gloss
  band (grass/sky plate in the hero art slot — Aero is photo-led, the
  band is currently all gradient); (2) a leaf/droplet motif in the
  section-title pill system; (3) let the tank band's *frame* (title
  pill, band gradient) go cleaner Aero blue while the tank water
  itself stays murky — frame and content don't need the same register.

### Frutiger Eco
- **Here:** nowhere.
- **Apply:** Andola is the semantic match (a landscaping company is
  literally the green business), but its leather skeuomorphism is
  trade-authentic and stronger; do not reskin Andola. Eco's real home
  is the CTS client-template shelf: lawn/landscaping/solar clients are
  exactly who Eco was built for. Catalog note, no site change.

### Frutiger Aqua
- **Here:** near-miss only. The tank band wears Aero glass, but the
  tank itself is a murky green-brown river (Darek's stated direction)
  — Aqua is tropical, clean, reef-colored. Calling the tank "Aqua"
  would be wrong.
- **Verdict:** no change. The tank is its own thing (PS2 river diorama
  in an Aero frame), and that split is fine.

### Frutiger Metro
- **Here:** nowhere (no Metro post template either).
- **Apply:** the notes template registry — Metro's flat vector youth
  energy suits music/pop posts. Low priority.

### Cyber Y2K / Chromecore
- **Here:** cds.html is the real home (brushed chrome, diffraction
  discs, silver-blue palette) and it is faithful. Backseat was
  *supposed* to be this (class name, chrome title in dead code) and
  is not, live.
- **Improve (CD page):** the 3D deck is matte-black hi-fi realism;
  one liquid-chrome accent (the SOUNDWAVE badge in chrome script, a
  chrome trim strip) would tie the page's 2D chrome skin to the 3D
  room. Small.
- **Apply:** nowhere else without a fight; chrome on Backseat would
  require un-Platinum-ing it (see conflict B).

### McBling
- **Here:** nowhere. **Apply:** nowhere on this site — no project is
  celebrity-luxury kitsch, and the register fights Darek's
  receipts-and-numbers voice. Catalog only.

### Vaporwave
- **Here:** nowhere.
- **Apply:** considered for Story (childhood nostalgia) and rejected:
  vaporwave is ironic and melancholic, Story is sincere. Register
  clash. Catalog only.

### Synthwave / Outrun
- **Here:** nowhere as a skin. The WildClash home card art (purple-
  pink gradient) is the only adjacent pixel.
- **Apply:** no current project is a night-drive subject. The CD
  rack's 80s metal catalog is the closest semantic neighbor, but the
  listening room's realism is its strength; a synthwave poster on its
  wall would be decoration, not identity. Skip.

### Cassette Futurism
- **Here:** in spirit — the Source consoles (Muse PC, home Machines
  band), the DOS terminal (Deal Snipers), and the Pip-Boy bezels are
  all its descendants, but none is the thing itself (no beige, no
  chunky toggles, no tape media).
- **Apply:** the honest fit is hardware-adjacent Muse PC, but Source
  is semantically perfect there (a PC gaming engine's menu for a PC
  control tool) and already coherent. Leave. Cassette Futurism is
  the right brief the day a page is about physical media or retro
  hardware itself.

### Raygun Gothic / Atompunk
- **Here:** Atompunk only as Fallout's source world (the Pip-Boy
  pages inherit it). Raygun Gothic nowhere; the gloss band's
  starburst badge is a Googie motif doing quiet duty.
- **Apply:** no current project. Frontier is a territory strategy
  game, not a space game, so Raygun would be a costume without a
  subject. Catalog for a future space project.

### Space Age / Googie
- **Here:** fragments — starburst badge (home gloss), star ornaments
  in templates. Never a full skin.
- **Apply:** Businesses is the thematic candidate (roadside-service
  energy, a landscaping company *is* a truck-and-sign business), but
  leather owns that page. Verdict: keep Googie as seasoning (badges,
  bursts), not a skin.

### Mid-Century Modern
- **Here:** nowhere as a skin; its discipline shows up inside the
  Swiss and Rams-adjacent pages.
- **Apply:** Resume is the candidate (MCM is the respectable
  professional register), but the fanfold resume is more distinctive
  and already a favorite format. Skip.

### Swiss International
- **Here:** study.html (as brutalist Swiss) and the home counter
  band. Faithful on grid, rules, one-accent discipline, huge type.
  Missing: objective photography (both are type-only), and study's
  flush-left hierarchy is undercut by centered textbook habits in
  the shared components.
- **Improve (study):** see Utopian Scholastic below — the bigger
  question is whether Swiss is the right skin there at all.

### 60s Psychedelia
- **Here:** nowhere.
- **Apply:** the notes template registry (a psychedelic template for
  music/culture posts). Page-skinning anything in psychedelia would
  fight readability rules site-wide. Template-only.

### 70s Groovy / Earth Tones
- **Here:** as temperature, not as a skin: Andola's browns/golds,
  Story's kraft, the fanfold resume's green-bar paper (70s data
  processing is the fanfold's actual era). No page runs the groovy
  type system (rounded tight display type, arcs, sunbursts).
- **Apply:** Andola could take one groovy trait without leaving
  leather: harvest-gold/avocado accent pair in the job-card system.
  Optional, low priority; the leather already reads warm.

### Memphis Design
- **Here:** nowhere. (Corporate Memphis is also absent — different
  thing, see below.)
- **Apply:** notes template registry (Memphis template for playful
  posts). A Memphis page skin would fight every project's subject.
  Template-only.

### 80s Chrome / Neon / Airbrush
- **Here:** absorbed into Chromecore (CD page) and the Terminator
  HUD's chrome accents. The airbrush *script* specifically is
  nowhere live (it died with Backseat's chrome title).
- **Apply:** the CD room is the one place an airbrushed chrome script
  wordmark belongs (album-era hi-fi). See Chromecore improve.

### 90s Grunge
- **Here:** nowhere.
- **Apply:** notes template registry, and it is a genuinely good fit:
  Field Notes are screeds, and a Carson-style distressed template
  matches the voice of the angrier posts better than half the
  current registry. Template-only; a grunge page skin would break
  the contrast/readability floors.

### 90s Rave / Acid Graphics
- **Here:** nowhere.
- **Apply:** WildClash's off-site Shorts graphics are the natural
  home (acid palette + smiley energy fits animal-battle chaos);
  on-site, Terminator owns that page by Darek's direction. Skip
  on-site.

### Skeuomorphism
- **Here:** Andola + Businesses (leather/metal/hazard), and in
  details everywhere: wax seals, rubber stamps, brass catalog
  header, typewriter keys. The Andola implementation is one of the
  site's most faithful skins.
- **Improve:** (1) the pass2 Constructivist layer on Andola (rotated
  Oswald, offset cards) argues with the leather — pick the leather
  as the page's one idea and demote the poster moves to the title
  only; (2) skeuo pages carry the site's oldest-audience risk
  (landscaping customers) — the palette page's rules (18px body,
  no text over texture) should be re-checked on the job cards,
  where leather texture sits closest to copy.

### Web 2.0 Gloss / Aqua
- **Here:** the gloss band *is* this (see Frutiger Aero — on this
  site the two are the same band). Mac Aqua proper survives only in
  dead code (Continuous AI's web2 layer).

### Vista Aero Glass
- **Here:** as a technique, not a page: hero glass plates, floating
  nav dock, tank title pill. Muse PC's full Aero page is dead code
  under its Source skin.
- **Improve:** none. The technique is well-placed; the class name
  t-aero lying about Muse PC is a docs problem, not a design one.

### Windows XP Luna
- **Here:** home Work band (faithful: Bliss gradient, blue frames,
  Tahoma, green tab) — but the cards are frameless white boxes with
  blue borders; real Luna windows have a title bar with caption
  buttons, which only CTS's dead web2 layer and the home *doors*
  band (Win95) actually draw.
- **Improve:** give each Work card a Luna title bar (project name +
  the three caption glyphs, red close) — the single most recognizable
  XP trait the band is missing. (Darek asked for "even more XP" on
  Dec 2; a bands lane is already working this band — this is the
  trait to land.)
- **Also here:** Win95 is Luna's sibling and fully present (CTS page,
  doors band) with title bars done right — the Work band can copy
  its own site's homework.

### PS3 XMB Minimalism
- **Here:** as a stated reference, not a skin: the home background's
  target is explicitly "PS3 moving background" (interactive-bg.js),
  and the hero's numbered mono menu echoes the XMB's calm axes.
- **Improve:** make the reference literal in one trait — the XMB's
  signature is *ambient state*: background hue by month, brightness
  by time of day, sparkle particles over a single flowing ribbon.
  The home bg has the ribbon and the sparkle; it does not yet shift
  with time. One hue/brightness function keyed to local time is the
  whole move.

### Utopian Scholastic
- **Here:** nowhere as a skin — but its *vocabulary* is already on
  the site: notes posts use specimen plates, ledger diagrams, and
  "specimen" captions; the Study band is literally about a book and
  essays.
- **Apply:** **study.html.** The page's content (his book, essays,
  long-form thinking) is encyclopedic and optimistic — Scholastic's
  exact register — while its live skin is Swiss brutalist wearing a
  "textbook" class name, i.e. the right shelf, wrong book. A
  Scholastic reskin (cream ground, classical serif, specimen
  diagrams, labeled plates) fits the content better than both the
  dead LMS skin and the live brutalist one. Top recommendation.

### Dark Academia
- **Here:** adjacent, not present: Dowser's medieval parchment
  shares the paper/leather/wax material family but runs bright
  heraldic red/gold, not moody brown/oxblood candlelight.
- **Apply:** the only candidate was Study, and Scholastic beats it
  there — Darek's book thesis is systems-optimistic, not melancholic.
  Verdict: no home. Also flagged: Dowser's *page* (parchment
  medieval, a dowsing-rod pun) does not match Dowser the *product's*
  locked palette (amber `#f5a524` on near-black, per the wiki palette
  page). The pun is good; the mismatch is worth a conscious decision,
  not a silent one.

### Liminal Space / Dreamcore
- **Here:** nowhere.
- **Apply:** no page — every page here is populated and purposeful,
  the opposite of liminal. One honest candidate: a dreamcore notes
  template for the personal posts. Template-only, low priority.

### Kidcore
- **Here:** nowhere. **Apply:** nowhere — no children's subject on
  the site, and the register would read as irony Darek didn't ask
  for. Catalog only.

### Corporate Memphis (cautionary)
- **Here:** nowhere, correctly. The site uses zero flat-vector people
  illustration; all imagery is photography, generated plates, or
  era texture. Keep it that way — this style is the visual dialect
  of the corporate slop the site defines itself against.

### Neo-Brutalism / Web Brutalism
- **Here:** study.html (Swiss-brutalist dialect), home counter band,
  Deal Snipers' DOS page as a raw cousin. What's missing vs the
  neo-brutalist canon: the signature hard offset shadow (4px 4px 0,
  zero blur) — the counter band's cells are flat with rules only,
  and study zeroes shadows entirely (that's *web* brutalism, the
  rawer parent).
- **Improve (counter band):** add hard offset shadows to the stat
  cells and one more saturated zone fill; the band becomes
  neo-brutalist instead of only Swiss, and stops duplicating
  study's dialect on the same page-scroll. Optional; the band works
  as-is.

### Braun / Rams Functionalism
- **Here:** nowhere. The CD deck is Rams-adjacent by ancestry (Braun
  made the hi-fi) but styled as Kenwood/Fisher.
- **Apply:** editor.html — the one unskinned page, and an internal
  tool is exactly what Rams is for (quiet grid, one signal color,
  labels tight to controls). Also the right brief for any future
  settings/docs surface. No public page needs it.

### Detroit Clinical Futurism
- **Here:** the hero, and it is the site's most engineered skin
  (ambient light sampling, gaze lerping, reach-poke). Faithful to
  the reference's rules: UI floats over the world, never drawn on
  the face.
- **Improve:** none from the catalog side; the hero's open problems
  are clip-level (drift, cuts), already owned by other lanes.

### CRT Terminal (Pip-Boy class)
- **Here:** Frontier page (fullest), home Fallout band, WildClash
  scanner chrome. Frontier is faithful: scanlines, rivets, phosphor
  glow, stat-block rows.
- **Improve:** (1) Frontier: remove the imperial remnants (below) —
  the CRT read is 90% there and the leaks are the last 10%;
  (2) home Fallout band: catalog traits it lacks are chromatic
  aberration on the phosphor type and bloom blowout on highlights
  (Darek named both on Dec 2; a bands lane is already on this band);
  (3) Deal Snipers: drop the scanline texture from its panels — DOS
  text is pixel-sharp; scanlines belong to the CRT pages only.

### DOS / ANSI
- **Here:** Deal Snipers page (VT323, 16-color palette, full-bleed),
  footer shell prompt, teletext band's block mosaic as a cousin.
- **Improve:** one trait would sell it: box-drawing/ANSI-block
  ornament (▒░ shading, ══ rules) in the page's section headers —
  currently the DOS read rests on font and palette alone.

---

## 3. Conflicts — where eras fight on the same page

The site's premise is one design per page, and bands on the home page
are *meant* to collide (that's the era journey; the Detroit→gloss
blend is a designed transition, and the XP band's per-project card
skins are the stated concept). These are the collisions that are
*not* the concept — two full themes leaking into each other inside
one page skin:

- **A. Frontier (worst).** Pip-Boy CRT (pass2) vs Chinese imperial
  (web2 remnants): vertical calligraphy text on the opener, red seal
  stamp, gold/red colophon vars. A visitor reads two pages at once.
  Fix is deletion, not design: strip the imperial remnants.
- **B. Backseat.** Three eras in one page: Mac OS 9 Platinum (live
  layout), Y2K (class name, dead chrome title), and live leaks from
  the Y2K layer (pill radii, frosted panels, saturated photos).
  Mostly coherent by luck. Fix: commit to Platinum — square the
  radii, drop the backdrop blur, desaturate photos to Platinum's
  register — or restore Y2K wholesale. Half-measures are the
  current state.
- **C. Continuous AI.** NeXTSTEP concrete (pass2) vs Aqua gloss
  (web2 leaks): 18px pill buttons with inset gloss shadows sitting
  on square beveled gray panels. Two decades of Apple-vs-NeXT
  history in one button. Fix: square the buttons, kill the
  pinstripe, keep the dock tabs.
- **D. NeverReteach.** Amiga Workbench (pass2) vs card catalog
  (web2 brass header + pass3 ledger ruling on the index card). The
  product *is* a memory wiki — the catalog is the better metaphor
  and the Amiga layer is the intruder. Fix: retire the Amiga layer
  on this page, keep catalog, add drawer-cabinet framing.
- **E. Andola.** Skeuomorphic leather vs Constructivist poster moves
  (rotated display title, aggressively offset cards). Mild: both are
  print-era, warm, and physical, so it reads as one loud page rather
  than two pages — but the leather is the idea; the poster layer
  should serve it, not compete.
- **F. Notes.** Teletext page chrome vs 26 different post templates
  is the concept (a specimen drawer), but it is the site's maximum-
  chaos surface: VT323 chrome, a gloss-aero post, and a medieval
  post share one scroll. It works because posts carry full
  backgrounds. Flagged so it's a decision, not an accident.
- **G. Naming debt (not visual).** t-aero is Source, t-imperial is
  Pip-Boy, t-wiki is DOS, t-y2k is Platinum, t-textbook is Swiss.
  Every future lane that trusts class names will mis-brief itself.
  A rename or a comment block at the top of pass2.css is cheap
  insurance.

Non-conflict worth stating: Dowser's medieval page vs Dowser the
product's amber-on-black palette (§2, Dark Academia) is a brand
question, not an era fight.

---

## 4. Ranked recommendations

1. **Frontier: finish the Pip-Boy commit.** Delete the imperial
   remnants (opener calligraphy, seal stamp, gold/red vars). One
   page, pure deletion, biggest coherence win on the site.
2. **Study: reskin to Utopian Scholastic.** Cream ground, classical
   serif, specimen plates and labeled diagrams for the book/essay
   content. Replaces a mislabeled brutalist skin with the aesthetic
   whose register (earnest, encyclopedic, optimistic) matches what
   the page is actually about.
3. **NeverReteach: retire Amiga, commit to the card catalog.** The
   product is a memory wiki; a catalog drawer is its perfect
   metaphor. Kills conflict D and gives the page a skin no other
   page has.
4. **Continuous AI: finish the NeXTSTEP commit.** Square the Aqua
   pill buttons, remove pinstripe and gloss shadows. Small CSS,
   ends conflict C.
5. **Backseat: commit to Mac OS 9 Platinum.** Square radii, drop
   frosted blur, calm the photos. Ends conflict B without throwing
   away the live layout. (Alternative — restoring Y2K chrome — is
   more work for a look the CD page already owns.)
6. **Home Work band: real Luna title bars on the cards.** Caption
   buttons + title text per card, copied from the site's own Win95
   homework. The missing signature trait of the band Darek already
   asked to push further.
7. **Notes registry: add the missing one-off aesthetics as
   templates** — Grunge (best fit; matches the screed voice),
   Psychedelia, Memphis, Frutiger Metro, Dreamcore. The registry is
   the designed home for aesthetics that should never own a page.
8. **Home background: XMB ambient state.** Hue by month, brightness
   by time of day over the existing ribbon/sparkle bg. One function;
   makes the site's most-seen surface quietly alive in the exact
   way its reference is.

Not recommended: McBling, Vaporwave, Kidcore, Liminal, Raygun
Gothic, Mid-Century Modern as page skins — no project on the site is
their subject, and forcing them would be costume without a wearer.
Corporate Memphis stays banned.
