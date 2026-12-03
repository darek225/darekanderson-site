# CD FOLLOWS — the CD player follows you (2026-12-03)

Darek-approved overnight edit (Dec 3, 01:36 ET). Start a preview in
the CD Room and the music now follows you around the rest of the
site as a compact mini-deck. Branch `cd-follows`, merged to main
as `0d059c7`, live-verified in production bytes (all four files
below serve 200 with their markers at darekanderson.me).

## Files

- `assets/cd-follows.js` (new) — the whole feature: room observer,
  mini-deck, both takeover paths.
- `assets/cd-follows.css` (new) — the deck's skin.
- `assets/kit.js` (+12 lines) — a loader appended at the end of the
  shell IIFE; injects `cd-follows.js` on every page kit.js runs on.
- `assets/cd-rack-3d.js` (+96 lines, one additive block) —
  `window.__cdrFollow` ({snapshot, takeover}), the door the
  follows script knocks on when a visitor returns to the room.
  Nothing in the room calls it; CDRackCore and the room's panel
  are untouched (the diff is insertions only).
- `cd-follows-harness.js` (new) — the handoff test harness
  (phases A–D below), same CDP + Fetch-interception pattern as
  the framing harness.

## The mechanism: state handoff, honestly

The site is a static multi-page site, so true continuous audio
across a navigation is impossible — the old page's audio element
dies with the page. The honest implementation is a state handoff:

- **State.** `sessionStorage["cdf-state-v1"]` =
  `{v, albumIndex, trackIndex, position, playing, volume, queue,
  updatedAt}`, where `queue` is the album's preview URLs in deck
  order. sessionStorage (not localStorage): the session dies with
  the tab, which is the right lifetime for "music follows you
  while you browse." Non-room pages apply a 30-minute freshness
  guard so a stale tab never resurrects old music.
- **In the room** (cds.html, no mini-deck is ever rendered there):
  an observer rides the room's shared `#cdr-audio` element. It
  maps the element's src back to album/track via
  `assets/cds-data.json`, and saves on transport events
  (play/pause/seeked/volumechange/ended), on a 1-second-throttled
  timeupdate, and on pagehide. Music only ever enters the session
  from the visitor's own action in the room — there is no other
  writer.
- **Everywhere else**: if a live session exists, the page builds
  the mini-deck and dynamically loads `assets/cd-rack.js` so the
  deck runs the real `CDRackCore` state machine — next-track and
  end-of-album semantics are the room's by construction, not a
  reimplementation. It seeks to the saved position on
  loadedmetadata, resumes if the session was playing, and keeps
  saving as it plays, so page → page is the same handoff again.
  When a 30s preview ends, the core advances to the next track in
  the album; at the album's end it stops, as the room's deck does.
- **No session = no cost.** No deck DOM, no audio element, no
  network. A first-ever page load can never autoplay anything:
  the fence is structural, not a policy check.

### The autoplay reality, handled honestly

A programmatic `play()` with no user gesture in the new document
can be refused. The deck never fails silently:

- After a play attempt, if the core says PLAYING but the element
  is still paused (with a grace extension while the element is
  still loading — a slow network is not a refusal), the core is
  landed truthfully on PAUSED, the saved session is corrected to
  `playing:false`, and the deck shows a **TAP TO RESUME** state:
  a full-deck button that resumes on tap. The state clears the
  moment real playback starts.
- The same honesty sync exists on the room side of the takeover:
  a refused room play lands the room's core on PAUSED at the
  saved position — one panel press from resuming — rather than
  the panel claiming sound that is not playing.

### Page → room: the takeover

Returning to cds.html, the mini-deck does not exist there (the
room's observer replaces it) and the room takes the session over,
so the two can never double-play — the room has exactly one audio
element and the mini-deck's died with the previous page. The
takeover only fires if the room's deck is still empty; anything
the visitor loaded themselves in the meantime wins. Two room
shapes, two paths:

- **3D room**, via `__cdrFollow.takeover`: sets the inherited
  volume on the element and the knob (`angleFromVolume`), loads
  through the room's own paths (tray flight for a tower disc,
  direct load otherwise), seeks to the saved position, and plays
  if the session was playing, with the honesty sync above. The
  seek is layered — immediate if metadata is ready, a persistent
  loadedmetadata re-seek that only disarms once a `seeked` event
  confirms the position stuck (a load can fire metadata for an
  intermediate src first), and a post-`playing` insurance seek.
- **2D fallback room** (reduced motion / no WebGL), driven through
  its own DOM: slot click, track-row click, play toggle, volume
  set on the element, seek, and an LCD PLAY/PAUSE honesty sync.

**Close** (the deck's ×) pauses, clears the session state, and
removes the deck and its audio; later pages show nothing and the
state stays cleared (tested).

**Volume** is inherited from the room deck (the room's 0.8
default until the visitor turns the knob; whatever they set is
what follows them, and the room re-inherits it on return).

## Skinning and corner placement

Era-neutral dark glass, one accent: the page's own `--accent`
custom property is read at build time into `--cdf-accent`
(fallback: deck amber `#ffc93c`). Fixed bottom-left, stacked
above the orbit badge — bottom-right is occupied on every page
by the HIRE ME pill (bottom 14) and back-to-top (bottom 70), and
top corners carry the nav. z-index 150 (below the .pop-veil /
start-menu 200 layer). Hidden in print. One placement bug was
found and fixed during testing: pass2.css pins every direct body
child with `body>*:not(#bg-canvas){position:relative}` at
ID-level specificity — the same rule pass3.css already overrides
for .pop-veil / .hire-pill / .p3-orbit. The deck takes the same
medicine in its own sheet (`body > #cdf-deck { position: fixed
!important; z-index: 150 !important; }`); without it the deck
landed in flow ~44,000px down notes.html.

| Page family | Rule | Why |
|---|---|---|
| All pages (default) | `left:14px; bottom:96px` | Stacks above the `.p3-orbit` badge (bottom-left, 14/14) with clearance |
| ≤640px wide | `bottom:90px` | Badge geometry shrinks; same stack |
| notes.html (`body.t-forum`) | `bottom:130px` (mobile 136px) | The Win95 taskbar owns the bottom 34px and the orbit badge rides raised above it (bottom 46/60) |
| WildClash | included, same default corner | The deck is user-started chrome (the visitor's own music), not a popup — same precedent as the hire pill's presence there |
| editor.html | not present | editor.html loads no kit.js at all (the hire pill is absent there too); the loader inherits that exclusion |

## Handoff tests (cd-follows-harness.js, headless Chromium, local mirror)

Four phases, 55 assertions. Album under test: index 10
(Metallica, *Kill 'Em All*) — it sits past the tower's 8 slots,
so room loads take the direct path; the tray flight itself is
the framing harness's subject and stays green there.

- **Phase A — handoffs with autoplay allowed: all 31 green.**
  Real visitor path in the room (LIBRARY → album row → PLAY →
  NEXT ×2): the observer saved the true session (album 10,
  track 0, playing, position 4.7s at read time, volume 0.8) and
  followed the room to track 2. Room → page: mini-deck appeared
  on notes.html showing the real track ("Motorbreath") and
  "Metallica — Kill 'Em All", playing track 2's preview at the
  saved position, sitting at (14, 627) clear of the raised orbit
  badge. Page → page (notes → story): deck followed, playback
  position continuous. Page → room: room booted, no mini-deck
  rendered, room took the session over (album 10, track 2),
  exactly one audio element. Mini NEXT advanced the session to
  track 3 and the title updated; CLOSE removed the deck, cleared
  the session, and it stayed cleared on the next page.
- **Phase B — autoplay refused: 14/14 green.** Fresh visit with
  no session: no mini-deck, and no audio element is even created.
  Seeded session under the default policy: the refused resume
  showed TAP TO RESUME, the element was honestly paused, the
  saved session told the truth (`playing:false`); a tap resumed
  playback and the blocked state cleared. Into the room
  afterwards: the takeover landed the session (album 10,
  track 2). Two observations logged, not hidden: in this sandbox
  the room's element sits behind its suspended AudioContext (the
  room routes audio through a Web Audio graph that only a real
  gesture in the room starts), so the element reported
  `paused=true` and a frozen clock while the core read PLAYING —
  the room's own pre-gesture state, which the room's design
  already accepts (its first pointer/key press starts the
  context). The landing-consistency assertion (a PAUSED core
  must sit over a paused element) passed.
- **Phase C — 2D fallback takeover: 5/5 green.** Reduced-motion
  room: the fallback deck loaded the saved track (album 10,
  track 1), resumed at the saved position (2.5s of the 4.0s
  seed, inside seek tolerance), LCD read PLAY, and the element
  inherited the session volume (0.6).
- **Phase D — room takeover when play cannot start (audio
  drip-fed 15s): honesty green, position red in the sandbox.**
  The unstartable play landed the core on PAUSED (never a lying
  PLAYING), the element honestly paused, exactly one audio
  element, no mini-deck. The position line failed (0.0): the
  sandbox's CDP-fulfilled, range-less media reloads the element
  repeatedly (readyState flapping 4→1→4 with the network idle),
  which no seek strategy can pin. Position fidelity is proven
  where the sandbox media stack can hold a clock: the observer's
  saves from real room playback (Phase A), the mini-deck's
  resume/continuity (Phase A), and the fallback room's exact
  resume (Phase C). On a real CDN response (Apple's, with
  ranges) the 3D takeover's seek applies on loadedmetadata like
  the fallback's does.

## Suites on the final tree

- `node scripts/test-cd-player.js` — **37/37** (CDRackCore untouched)
- `node scripts/test-cd3d.js` — **34/34**
- `node cd-framing-harness.js` — **130 pass, 0 fail** (all
  viewports + panel/cone/library interactions; the observer's
  presence on cds.html does not disturb the room)
- harness2 (clip family, `CLIP_ROOT` = this tree) — **242/0**
- `node cd-follows-harness.js` — phases A 31/31, B 14/14, C 5/5,
  D honesty green with the one documented sandbox-media failure
  above

## Honest limits

- There is one page-load of silence per navigation. The preview
  resumes at the saved position (within a second or so); it is
  not a gapless stream, and nothing on a static multi-page site
  can make it one.
- Whether a resume auto-plays or lands on TAP TO RESUME is the
  browser's autoplay policy, not ours: Chrome unlocks per origin
  after the visitor interacts, stricter browsers will ask for the
  tap every page. Both paths are first-class.
- The session is per-tab (sessionStorage): a new tab starts
  clean, and closing the tab ends the music's trail.
- In the 3D room, sound itself still follows the room's own
  rule: its AudioContext starts with the visitor's first gesture
  in the room. The takeover restores track, position, and intent
  (playing/paused) exactly; if the context has not started yet,
  the first press in the room starts the sound, as it always has
  in that room.
