/* Detroit-screen android hero (Pass 3 + Clip v3): HUB-AND-SPOKE CLIP PLAYER.
   Every clip was generated from the same still and starts AND ends on the
   identical neutral front frame. Clip v3.1 seam strategy (the reset was
   still visible with plain crossfades, so the boundary is now bridged):
   - POSTER BRIDGE: #ah-still is a still image extracted from idle.mp4's
     own first frame (pixel-identical source). Every transition fades
     the still IN over whatever is playing (~250ms), swaps the clip
     underneath it, then fades the still OUT over the new clip's neutral
     first frames. No cut is ever visible; the eye only ever sees the
     poster cross-blend with near-identical frames.
   - COLOR MATCH: every spoke was re-encoded with a per-channel gain
     (lutrgb) measured so its neutral frame's mean RGB matches the
     poster's numerically (worst raw delta was 2.0/255; now ~0).
   - idle.mp4 is the hub and is itself PING-PONG (forward + reverse),
     so even its loop point has no cut at all.
   - Exception: a poke interrupts a look immediately (250ms blend) —
     pokes outrank looks. Queue depth is 1; further pokes replace the
     queued one.
   Clip v3 changes:
   - look-left / look-right are PING-PONG files (look-left-pp.mp4):
     forward to ~45% (~30 degrees, never the full profile) then the same
     frames reversed back to frame 0, so the return leg is frame-exact.
   - New spokes: look-down, look-up, smirk, poke-top (a real clip for
     the forehead zone, replacing the old poke-nose + CSS-duck hack).
   - Idle variety: every ~20-40s (randomized, never back-to-back, never
     the same clip twice in a row) the hub plays look-down, look-up or
     smirk as an ambient event, entering via the poster bridge.
   - Menu clicks: any Detroit menu item plays reach-poke as a
     top-priority spoke (interrupts anything, never queued, extra
     clicks ignored). The screen aim-shifts so his fingertip lands
     exactly on the clicked item (calibrated contact point + solved
     zoom/translate, see computeAim), the item gets its pressed
     highlight at the contact timestamp (1800ms), then: page items
     (CONTACT included: contact.html) fade out (~400ms) and navigate,
     anchor items smooth-scroll. Destination pages
     fade in via the shared pass3.css body animation. Reduced motion /
     data-saver: no interception at all. Clip not loaded: fade only.
   Triggers:
   - Cursor sustained ~600ms in the hero's left/right third -> look spoke.
     Center third -> stay on idle.
   - Click/tap zones on the face: left third poke-left, right third
     poke-right, center/nose box poke-nose, forehead/top band poke-top.
   - ALL direction names are SCREEN-relative (verified frame-by-frame,
     see CLIP_V3_REPORT.md): "poke-left" is the reaction whose snap/gaze
     goes toward screen-left, regardless of the anatomical label used
     when the clip was generated. Mode text reads in screen terms too.
   - Every spoke's played length is capped at ~3s (trimmed reaction
     core; the 250ms neutral-boundary crossfade covers the settle).
   - Pokes flash a ripple on the screen (no talking, ever). Subtle
     mouse-follow transform rides on top of the whole screen.
   - Hero UI (hyperfuture glass): the STATUS / MODE readouts and the
     name plate were removed at Darek's direction (22:28 ET). The
     remaining windows (menu, tagline plate, scroll cue) are angular
     glass panels lit by the scene itself: the player samples the
     playing video (~500ms, 8x8) and drives --ah-edge / --ah-tint /
     --ah-glow on #ah-window, and the smoothed cursor rakes a sheen
     (--sheen-x/--sheen-y) across them. The sampler clamps its output
     so the plate base stays deep navy and menu text keeps AA contrast
     at any scene extreme (see clampAmbient + plateContrast).
   Reduced motion or data-saver: poster still only; a tap still plays a
   poke spoke if the clips have loaded. Ambient light is sampled once,
   statically; no sheen tracking.
   Hero-feel pass (Darek 22:37-22:38 ET: "very glitched and choppy",
   "tons of cuts", "easy to overload"):
   - INPUT DISCIPLINE: a strict state machine (IDLE / SPOKE / REACH).
     One spoke at a time under a hard lock; clicks during a spoke are
     DROPPED, never queued. pointermove only records; all evaluation
     happens once per rAF frame. Ambient never fires during a spoke or
     reach and sits out a post-spoke cooldown.
   - SMOOTH GAZE: cursor following is a lerped 3D transform on the
     #ah-gaze wrapper (rotateY/rotateX <= 2.5deg, translate <= 6px,
     lerp 0.08/frame), NOT clip swaps. Discrete look clips fire only
     on zone ENTRY (far left/right/up/down) with a >=1.2s cooldown.
   - TRANSITION MASKING: poster bridge kept, crossfades lengthened to
     ~450ms, plus a mid-transition dip (blur 2px + brightness 1.04)
     on #ah-screen that hides pose micro-jumps. All spokes re-trimmed
     by min-diff search (+/-10 frames) against the poster.
   - NEW CLIPS: eyes-open idle (ping-ponged in the encode), laugh,
     cold stare, head cock, slow nod, new smirk — ambient rotation is
     weighted, laugh rarest.
   - GLASS: plates are more transparent (~.36 alpha, visual-fix) with
     backdrop blur(10px) + brightness(.55) doing the darkening, so the
     contrast contract (plateContrast) still holds AA.
   - GLITCH: every 9-20s one hero window gets a 120-180ms micro-glitch
     (slice jitter + RGB fringe); occasionally one rides a transition.
     Never during a reach, never under reduced motion.
   Hero-cuts pass (Dec 2, Darek: "my face loops very quickly and has
   very noticeable cuts" + "it doesn't really look like me anymore"):
   the hub is a chained REST CYCLE (see the block at SRC), the base
   was re-anchored to his real photo, bridge stills are per-base, and
   the worst clip tails were rebuilt as ping-pong constructions.
   Full record: HERO_CUTS_REPORT.md. (The v3.1 notes above predate
   this: idle no longer loops or ping-pongs, and no lutrgb gain pass
   is used — hero-feel dropped it.)
   Hero-regen pass (Dec 2, live-watch evidence, HERO_REGEN_REPORT.md):
   - GHOST FRAME killed at the mechanism: the two videos no longer
     crossfade (their .45s opacity transition is gone — visibility is
     binary). Only the poster still fades, over pose-matched neutral
     frames; the outgoing clip is frozen the moment a bridge starts
     so the still never dissolves over a MOVING posed head.
   - REPLAY killed: a poke returns to the plain idle segment and a
     10s post-poke quiet window suppresses rest-cycle look segments
     and ambient, so a reaction never chains into look-up/look-down.
     A stall watchdog (duration + 6s) force-advances any segment or
     spoke whose "ended" never arrives — no frozen holds.
   - QUEUE DEPTH 1: one poke may buffer behind a playing spoke and
     plays the moment it ends (a click during a hover-look is no
     longer silently dead); further clicks still drop. Reach never
     buffers and still preempts — it now also cancels an in-flight
     bridge instead of queueing behind it, and navigation is gated
     on the contact timestamp, not on a click-relative fallback.
   Hero-calm pass (Dec 2, Darek: "too animated, always moving around
   like crazy — not calm like Detroit: Become Human"; "it should
   just be like me chilling for the most part"):
   - REST = ONE SEGMENT. The 22s rest cycle is deleted: chaining a
     new pose every ~5s WAS the "always moving" machine. idle.mp4
     was rebuilt from the longest clean span of the real-base idle
     raw (f140-f196: eyes open, head level, pose drift <= 2.7 MAD),
     ping-ponged so both loop joins are frame-matched, slowed to
     0.85x (~5.6s loop), and the hub element loops it NATIVELY — at
     rest there are no bridges, no segment changes, no events at
     all. Full record: HERO_CALM_REPORT.md (clipv3/build_calm.py).
   - AMBIENT IS RARE: one event per 75-150s (was 20-40s), never
     back-to-back, look-class at most once per window, and after a
     poke ambient stays disarmed for the full 75s minimum window.
   - GAZE IS A WHISPER: rotate <= 0.8deg, translate <= 2px, lerp
     0.04, a centre dead zone, decay to zero after 300ms of pointer
     stillness, and no gaze layer at all on touch devices.
   - GLITCHES OFF: the 9-20s plate slice-jitter loop and the glitch
     that rode ~30% of transitions are removed — "glitched" was
     Darek's word for the whole problem. The bridge dip (a fade)
     stays. Everything else from hero-regen stands: binary video
     visibility, queue depth 1, reach contact gating, stall
     watchdog on spokes, per-base bridge stills.
   Idle-likeness pass (Dec 2, Darek: of the resting idle, "it doesnt
   look like me"): the provenance audit (IDLE_LIKENESS_REPORT.md)
   proved the calm idle was the right family (real-photo base, not
   wide2) but that the video generation re-renders his face well
   away from the photo (shift-aligned face MAD 32 vs the photo;
   the photo re-encode control is 3), lightens his hair, and swings
   his lid aperture across the loop (heavy-lidded at the head,
   wide-eyed and mouth-parted at the turn) — the "looking and
   blinking" he saw. A regeneration from the photo base drifted the
   same way (lightened eyes, desaturated grade, sculpted hair;
   face MAD 30-41). So the resting state is now the PHOTOGRAPH
   itself: #ah-still wears assets/photos/android-base-real.webp
   (his real photo, framing-only edits) and is simply held — no
   rest clip loads, nothing plays, nothing loops, no blink exists.
   Motion happens only while a spoke plays; bridges fade the still
   out over the spoke's neutral head and back in over its tail
   through the unchanged bridge machinery. idle.mp4 stays in the
   repo, unloaded at rest; SRC.idle / REST_SEQ keep the name
   "idle" for the rest state and its new-base bookkeeping.
   Hero-animated amendment (Dec 2, Darek: "hovering my mouse
   around shouldnt make me react only clicks"): ALL cursor-driven
   reaction is removed. The lerped gaze-follow transform on
   #ah-gaze is gone (the wrapper is never transformed), the
   discrete look clips no longer fire on pointer zone ENTRY
   (evalZone and the zone pointermove listener are deleted), and
   the #ah-screen cursor drift is gone (the screen keeps only its
   static framing scale and the click-driven aim tween). Clicks
   and taps are the only pointer input that makes him react:
   pointerdown pokes (zoneOf) and menu clicks (reach-poke) are
   unchanged, and the ambient family still fires looks on the
   calm schedule. The cursor still drives CHROME only: the glass
   sheen vars (--sheen-x/--sheen-y) keep tracking it, and the
   ambient light sampler still reads the scene, never the cursor.
   The still-life layer is reconciled with the gaze's retirement:
   its parallax was driven by the same gaze state, so the parallax
   is retired with it (the subject/backdrop layers sit at zero
   offset, where the composite IS the photograph); the stack's
   time-driven breathing and light drift remain its rest life
   while the photograph is the rest state. Full record:
   HERO_ANIMATED_REPORT.md.
   Clip-family pass (Dec 3, Darek: "there should be multiple clips
   of the idle, and there should be a look up look down look left
   look right that are smooth and built in"): the rest state is an
   IDLE FAMILY on video again — three near-neutral idle clips built
   from the best-scoring generated material of both likeness rounds
   (ranked inventory in CLIP_FAMILY_REPORT.md; every one still
   grades above the old ≤10 bar — Darek directed building from the
   best available anyway, and the grading is reported, not hidden).
   The hub plays one family segment (ping-pong build, natively
   looped), and every 30-50s rotates to a different variant through
   the poster bridge, shuffled, never the same variant twice in a
   row. The photograph + still-life stack remain the poster, the
   reduced-motion / data-saver rest, and the fallback: if a family
   clip errors, the player parks back to the held photograph for
   the rest of the session. ALL FOUR looks (up / down / left /
   right) are in the ambient family now — the look class is four
   clips, still at most one look per ambient window, still on the
   calm 75-150s schedule, never cursor-driven. A fresh real-base
   look-up generation was refused by the generation tool in this
   lane (not retried, per the standing refusal practice), so
   look-up keeps its wide2-base build behind the per-base bridge
   still — the family's weakest slot, flagged in the report.
   Clicks/pokes are byte-for-byte the shipped behaviour (Darek:
   "pretty good as is").
   Hero-memory pass (Dec 3, Darek-approved overnight edit): the
   android REMEMBERS the visitor — client-side only. A localStorage
   record counts home visits; on a RETURN visit the first ambient
   cycle shifts (short-end delay, look-weighted pick — a glance
   that reads as recognition), then the scheduler is exactly the
   shipped one. First visits and storage-less visits are byte-for-
   byte the shipped behaviour. Nothing is displayed: no counter,
   no copy — it is felt, not shown. Full record:
   HERO_MEMORY_REPORT.md. */
(function(){
"use strict";
var win=document.getElementById("ah-window"); if(!win) return;
var screen=document.getElementById("ah-screen"),
    vids=[document.getElementById("ah-vid-a"), document.getElementById("ah-vid-b")],
    still=document.getElementById("ah-still");
/* ---------- still-life: the resting photograph, breathing ----------
   #ah-life re-composites the photograph from a backdrop plate and a
   subject cutout (split offline; at zero offset the composite IS the
   photograph, recomposite MAD 0.14 at 156x88). At rest it fades in
   over #ah-still and carries the rest life: it breathes
   1.000->1.020 on an 8s ease about a low origin (the chest), with
   a matching ~3.5px rise, and a screen-blend glow drifts the
   light on a 23s cycle with a breath-synced lift (opacity
   0.01->0.11, a ~3-5% light swing). (Hero-life, Dec 2: the
   original 1.008 / ~1px / ~1-2% amplitudes were measured LIVE in
   production — the layer was animating exactly as designed, but
   at trough->peak the face region moved MAD 2.26 against a 0.43
   same-phase control, below the threshold where a viewer reads
   it as life; Darek: "my face was still." The amplitudes above
   are the strengthened values; the mechanism — one rigid subject
   layer scaling about the chest, no warp, no redraw — is
   unchanged. See HERO_LIFE_REPORT.md.) (The original build also drifted the
   subject a few px against the backdrop on the gaze state;
   hero-animated retired the gaze, and the parallax with it — the
   layers now sit at zero offset permanently.) Every bridge calls
   setLife(false) FIRST: the stack fades out and its amplitude eases
   to zero while the plain still is still up, so the still<->clip
   boundary that follows is byte-for-byte the shipped one. Under
   prefers-reduced-motion frameStep never runs, so the stack can be
   visible but never moves (frozen photograph); under save-data it
   never appears at all (two extra images is exactly what the mode
   exists to skip). */
/* hero-straight: the stack's layers were rebuilt from the
   aligned straight poster by the still-life lane's own method
   (quadratic backdrop fit + residual mask): #ah-life-bg wears
   android-straight-backdrop.webp and the subject wears
   android-straight-subject.webp, so the composite the stack
   breathes IS the straight still (recomposite MAD 0.115 at
   156x88, the photo stack's own class). The mechanism, the
   amplitudes and the bridge discipline are byte-for-byte the
   HERO LIFE build — only the face it carries changed. */
var lifeEl=document.getElementById("ah-life"),
    lifeBg=document.getElementById("ah-life-bg"),
    lifeSubj=document.getElementById("ah-life-subj"),
    lifeBreath=document.getElementById("ah-life-breath"),
    lifeGlow=document.getElementById("ah-life-glow");
var lifeOn=false, lifeAmp=0, lifeBreathV=0, lifePar={x:0,y:0};
function setLife(on){
  if(!lifeEl) return;
  if(saveData) on=false;
  on=!!on;
  if(on===lifeOn) return;
  lifeOn=on;
  if(on) lifeEl.classList.add("ah-on"); else lifeEl.classList.remove("ah-on");
  log.push(on?"life:on":"life:off");
}
function lifeStep(){
  if(!lifeEl) return;
  var now=Date.now();
  var atRest=lifeOn && !bridging && pstate===S_IDLE && current==="idle" && heroVisible && !document.hidden;
  lifeAmp += ((atRest?1:0)-lifeAmp)*0.03;
  if(!atRest && lifeAmp<0.002) lifeAmp=0;
  var b=(Math.sin((now%8000)/8000*Math.PI*2-Math.PI/2)+1)/2; /* 0..1, 8s breath */
  lifeBreathV=b;
  if(lifeBreath) lifeBreath.style.transform="translateY("+(-3.5*lifeAmp*b).toFixed(2)+"px) scale("+(1+0.02*lifeAmp*b).toFixed(4)+")";
  /* hero-animated: the gaze-driven parallax is retired (the layers
     sit at zero offset; lifePar stays {0,0} so the test surface
     keeps reporting the truth). Breathing + glow above are
     time-driven and remain the stack's rest life. */
  if(lifeGlow) lifeGlow.style.opacity=(lifeAmp*(0.045+0.035*Math.sin(now/23000*Math.PI*2)+0.03*b)).toFixed(3);
}
if(!vids[0]) return;
var SRC={idle:"assets/video/hero-clips/idle.mp4","look-left":"assets/video/hero-clips/look-left-pp.mp4","look-right":"assets/video/hero-clips/look-right-pp.mp4","poke-left":"assets/video/hero-clips/poke-left.mp4","poke-right":"assets/video/hero-clips/poke-right.mp4","poke-nose":"assets/video/hero-clips/poke-nose.mp4","poke-top":"assets/video/hero-clips/poke-top.mp4","look-down":"assets/video/hero-clips/look-down.mp4","look-up":"assets/video/hero-clips/look-up.mp4",smirk:"assets/video/hero-clips/smirk.mp4","reach-poke":"assets/video/hero-clips/reach-poke.mp4",laugh:"assets/video/hero-clips/laugh.mp4",stare:"assets/video/hero-clips/stare.mp4",cock:"assets/video/hero-clips/cock.mp4",nod:"assets/video/hero-clips/nod.mp4"};
/* ================= HERO-CUTS PASS (Dec 2) =================
   - REST CYCLE (SUPERSEDED by hero-calm, below): the hub chained
     segments (REST_SEQ) through the poster bridge, ~23s before the
     sequence repeated. Darek's verdict was that the chain itself
     read as constant motion, so hero-calm collapsed it to the
     single idle segment, natively looped. The per-base stills and
     ping-pong constructions from this pass still stand.
   - RE-ANCHORED BASE: idle.mp4 and look-left-pp.mp4 were regenerated
     from a still rebuilt out of Darek's real photo (the wide2 AI
     still had drifted: darker sculpted hair, chiseled jaw). The
     poster / #ah-still (android-neutral.jpg) is the NEW base's
     frame. Remaining clips still derive from the wide2 base, so the
     bridge still is PER-BASE: it fades in wearing the OUTGOING
     clip's base still, swaps to the INCOMING clip's base still
     under the dip, then fades out. Cross-base bridges hold the dip
     longer (900ms) to cover the still swap. Old-base still:
     android-neutral-wide2.jpg. See HERO_CUTS_REPORT.md.
   - CUTS: look-down / look-up / poke-left / poke-nose / poke-right /
     poke-top were rebuilt as ping-pong / hold constructions from
     their raws so every tail lands on the same near-neutral frame
     as its head (worst tail was 11.89, now <= ~4.7).
   - HERO-REGEN (Dec 2): look-right-pp, poke-left, poke-right,
     poke-nose, poke-top and look-down were REGENERATED from the
     real-photo base (NEW_FILES above) — frame-judged spans only
     (the raws' full-profile turns, crying grimaces, drowsy tails
     and phantom-hand frames were cut; two pokes are splices that
     excise the hand the generator drew). The batch rendered ~4%
     larger than the poster framing, so each clip carries a fitted
     scale/offset alignment (k=0.96, look-down 0.95) onto a
     blur-padded self-frame; boundaries measure 2.9-3.3 vs the new
     poster. Still wide2-base: look-up, smirk, laugh, stare, cock,
     nod, reach-poke (batch 2). See HERO_REGEN_REPORT.md. */
/* hero-calm: REST_SEQ was a single segment, and idle-likeness then
   made that segment the poster photograph itself, held on
   #ah-still (no clip at rest). CLIP-FAMILY (Dec 3) supersedes the
   rest-state half of both: REST_SEQ is the idle FAMILY — three
   near-neutral idle clips (see the header note) — and the hub
   plays them on video again, rotating variant every 30-50s
   through the poster bridge, never the same variant twice in a
   row. bridgeTo("idle") plays the current segment when the family
   is enabled; when it is not (reduced motion / data-saver, or a
   family clip has errored) bridgeTo("idle") parks both videos
   and keeps the still up — the photograph stays the fallback
   rest, exactly as idle-likeness left it. */
/* hero-straight (Dec 3): REST_SEQ is ONE segment again — the
   wide2 ping-pong idle (see the family gate note below). The
   real-base idle builds (idle.mp4 ex-real2, idle-b, idle-c) are
   out of SRC entirely; their files stay on disk, unreferenced. */
var REST_SEQ=["idle"];
var restIdx=0, hubSeg="idle", curFile=SRC.idle;
/* clip-family: rotation + fallback state. REST_ROTATE_* is the
   variant dwell: long enough that rotation reads as variety, not
   as the old rest cycle's churn (segments also loop natively
   between rotations — a ping-pong loop point is frame-identical,
   so the only visible joins are the bridged rotations). */
var REST_ROTATE_MIN_MS=30000, REST_ROTATE_MAX_MS=50000;
var restTimer=null, familyBroken=false;
/* hero-best (Dec 3, Darek's verdict on the family rest: "the
   animations regress... I'm like mouth breathing and shit"): the
   idle family is GATED OFF. Every generated idle grades above
   the likeness bar (span face MAD means 15.59 / 17.28 / 16.87
   against a bar of <=10, re-graded this lane — see
   HERO_BEST_REPORT.md), and its mouth/lid motion is the visible
   complaint. With the gate off, bridgeTo("idle") takes the
   idle-likeness path: the rest state is the PHOTOGRAPH plus the
   still-life breathing stack, exactly the version Darek compared
   the family against unfavourably. The family machinery (rotation,
   fallback) stays in place below the gate so a future generation
   that actually passes the bar can re-enable it with this one
   constant — nothing else in the player changes. */
/* hero-straight (Dec 3, Darek's next verdict, same day: the
   photograph rest "is still again", and "the first generation
   of the idle was fine... the image where you generated it so
   my head was straight my shoulders were straight, that had
   the best results — use that one for all of them"): the gate
   is ON again, but what it gates has changed. The rest is the
   FIRST-generation idle — the wide2 ping-pong build of the
   clip-v3.1 pass, generated from the straight still
   (android-darek-straight.jpg) — as a single natively-looped
   segment, and EVERY slot (looks, pokes, laugh, reach) now
   plays straight-base material, so no bridge ever crosses to
   another face. His lived verdict outranks the grader here:
   the wide2 idle's span grades ~46 against the real photo
   because it was never generated from the photo; against its
   OWN base its boundaries measure 1.7-5.9 (face) — the
   tightest seams in the building. The rotation machinery
   stays but is inert for a one-segment sequence (see
   armRestRotation). Full record: HERO_STRAIGHT_REPORT.md. */
var FAMILY_ON=true;
function familyEnabled(){ return FAMILY_ON && !reduce && !saveData && !familyBroken; }
function nextRestIdx(){
  if(REST_SEQ.length<2) return restIdx;
  var n=restIdx;
  while(n===restIdx) n=Math.floor(Math.random()*REST_SEQ.length);
  return n;
}
function clearRestRotation(){ if(restTimer){ clearTimeout(restTimer); restTimer=null; } }
function armRestRotation(){
  clearRestRotation();
  if(!familyEnabled()) return;
  /* hero-straight: a one-segment sequence has nothing to rotate
     to — arming the timer would bridge the hub to itself every
     30-50s (a pointless still flash over a playing loop). The
     segment loops natively; rotation stays armed only for a
     multi-variant family. */
  if(REST_SEQ.length<2) return;
  restTimer=setTimeout(function(){
    restTimer=null;
    if(pstate!==S_IDLE || current!=="idle" || bridging || document.hidden){ armRestRotation(); return; }
    restIdx=nextRestIdx();
    bridgeTo("idle");
    log.push("family:rotate->"+REST_SEQ[restIdx]);
  }, REST_ROTATE_MIN_MS+Math.random()*(REST_ROTATE_MAX_MS-REST_ROTATE_MIN_MS));
}
/* a family clip failed to load/play: park to the held photograph
   for the rest of the session (the idle-likeness rest). The
   still-life stack comes back with it via setLife(true). */
function hubClipFailed(){
  if(familyBroken) return;
  familyBroken=true;
  clearRestRotation();
  bridgeGen++; bridging=false; bridgeNext=null;
  if(watchdogTimer) clearTimeout(watchdogTimer);
  for(var i=0;i<2;i++){
    var v=vids[i];
    if(v._spokeH){ v.removeEventListener("ended",v._spokeH); v._spokeH=null; }
    v.pause(); v.classList.remove("ah-on");
  }
  if(still){ if(still.getAttribute("src")!==STILLS.new) still.src=STILLS.new; still.classList.add("ah-on"); }
  current="idle"; hubSeg=REST_SEQ[restIdx%REST_SEQ.length]; curFile=SRC[hubSeg];
  busy=false; pstate=S_IDLE;
  setLife(true);
  log.push("family:clip-failed(still-rest)");
}
/* lastPokeEnd stamps the end of the most recent poke; ambient stays
   disarmed for AMBIENT_MIN_MS after it (see fireAmbient) — a
   reaction can never chain into an ambient event. */
var lastPokeEnd=0;
/* clip-family: the bridge state vars are declared HERE (above the
   init branch) on purpose, same trap as AMBIENT_MIN_MS below: the
   init branch now calls bridgeTo("idle") during initial execution
   to start the idle family, and a var assignment further down the
   file would reset the bridge state mid-flight. */
var bridging=false, bridgeNext=null, bridgeGen=0, watchdogTimer=null;
/* hero-calm ambient spacing, declared HERE (above the init branch)
   on purpose: armAmbient() runs during initial execution, and a
   var assignment further down the file would still be undefined
   at that point — the init arm's delay came out NaN before this
   move (self-healed by the first blocked fire, but sloppy). */
var AMBIENT_MIN_MS=75000, AMBIENT_MAX_MS=150000;
/* ================= HERO-MEMORY PASS (Dec 3) =================
   The visit record, declared and resolved HERE (above the init
   branch, same trap as AMBIENT_MIN_MS): armAmbient runs during
   initial execution, so the flags must already hold their values.
   The record is localStorage "ah-visits" = {n, last}: n counts
   home-page visits (this load included), last is the visit date.
   RETURN visit = n>=2. Any failure — no localStorage, a throw on
   access (blocked storage), a corrupt record — resolves to a
   first visit, and a first visit is exactly the shipped player.
   memFirstCycle is the one-shot modifier the scheduler below
   consults: while it stands, the first ambient arm draws from the
   short end of the calm range and the first pick is weighted
   toward the look family; fireAmbient clears it on the first
   successful pick, after which nothing in this block has any
   effect for the rest of the session.
   Hero-best pass (Dec 3, Darek: "the animations regress... I'm
   like mouth breathing and shit... some of the animations are
   really quick and you can see me like shifting and fading back
   to the original animation... find what the best ones are"):
   every clip re-graded with the calibrated grader plus a
   boundary/seam instrument (HERO_BEST_REPORT.md). Verdicts:
   - REST: no generated idle passes the likeness bar (best span
     mean 15.59 vs bar <=10) and the family rotation made the
     poke's landing target a different redrawn face every time —
     the visible shift/fade on return. The family is gated OFF
     (FAMILY_ON=false at the family block above); rest is the
     photograph + still-life breathing stack again, and a poke
     now returns through the poster bridge to the SAME
     photograph it left.
   - AMBIENT: only the three real-base looks (boundary face MAD
     3.5-11.9) plus the laugh (kept by Darek's word) remain;
     look-up and the wide2 character clips (boundaries 44-47)
     are out of the pool.
   - POKES: unchanged clips (all real-base, boundaries 5.0-8.0,
     zero measured shift); the seam fix is the landing target,
     not the clips. */
var visitCount=1, returnVisit=false, memFirstCycle=false;
try{
  var ahRec=null;
  try{ ahRec=JSON.parse(window.localStorage.getItem("ah-visits")||"null"); }catch(e0){ ahRec=null; }
  if(ahRec && typeof ahRec.n==="number" && isFinite(ahRec.n) && ahRec.n>=1) visitCount=Math.floor(ahRec.n)+1;
  returnVisit=visitCount>=2;
  memFirstCycle=returnVisit;
  window.localStorage.setItem("ah-visits", JSON.stringify({n:visitCount,last:new Date().toISOString().slice(0,10)}));
}catch(e){ visitCount=1; returnVisit=false; memFirstCycle=false; }
var POKE_NAMES=["poke-left","poke-right","poke-nose","poke-top"];
/* hero-straight: NEW_FILES now names the STRAIGHT-base set —
   every file the player can load derives from the one generated
   still, so baseOfFile() returns "new" for all of them and the
   per-base bridge machinery collapses to a single still: the
   aligned poster (android-darek-straight.jpg reframed into the
   clips' own geometry — the raw export sat +10/+5px off the
   clip framing, a ~10px face jump at every return; the poster
   file corrects scale 1.022 / shift (8,8) and measures at the
   clips' own boundary class). STILLS.old points at the same
   poster: there is no second base left to bridge to. The
   real-photo files (idle ex-real2 builds, the regen pokes and
   looks) were replaced at their paths by the wide2/wide3
   builds or left the player entirely. */
var NEW_FILES={"idle.mp4":1,"look-left-pp.mp4":1,"look-right-pp.mp4":1,"poke-left.mp4":1,"poke-right.mp4":1,"poke-nose.mp4":1,"poke-top.mp4":1,"look-down.mp4":1,"look-up.mp4":1,"smirk.mp4":1,"reach-poke.mp4":1,"laugh.mp4":1,"stare.mp4":1,"cock.mp4":1,"nod.mp4":1};
var STILLS={new:"assets/photos/android-darek-straight-poster.webp", old:"assets/photos/android-darek-straight-poster.webp"};
function baseOfFile(f){ return NEW_FILES[(f||"").split("/").pop()] ? "new" : "old"; }
function hubSegName(){
  /* hero-calm: the rest state is a single segment, always "idle" */
  return REST_SEQ[restIdx%REST_SEQ.length];
}
function hubFile(){ return SRC[hubSegName()]; }
function advanceRest(){
  /* legacy entry point, kept for the test surface: the hub loops
     natively now, so nothing calls this in the live player */
  bridgeTo("idle");
}
if(typeof Image!=="undefined") [STILLS.new,STILLS.old].forEach(function(s){ var im=new Image(); im.src=s; });
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var saveData=!!(navigator.connection && navigator.connection.saveData);
var log=[], cur=0, current="idle", pending=null, queued=null, busy=false, clipsReady=false;
/* interaction state machine: IDLE -> SPOKE -> IDLE, IDLE -> REACH -> IDLE.
   Hard lock: while pstate is not IDLE, spoke requests are dropped. */
var S_IDLE=0, S_SPOKE=1, S_REACH=2, pstate=S_IDLE;
var spokesStarted=0, droppedReqs=0, lastSpokeEnd=0;
/* ================= TAGLINE_LINES =================
   Darek supplies the lines; edit ONLY this list. One entry is picked
   at random per page load. Entries are { text, href? }: a line with
   href renders as a link (opens in a new tab, underline on hover);
   without href it renders as plain text. Empty list = the tagline
   slot stays hidden. No placeholder lines, ever. */
var TAGLINE_LINES=[
];
(function tagline(){
  var slot=document.querySelector(".ah-dialog"), line=document.getElementById("ah-line");
  if(!slot||!line) return;
  if(!TAGLINE_LINES.length){ slot.style.display="none"; log.push("tagline:hidden(empty)"); return; }
  var pick=TAGLINE_LINES[Math.floor(Math.random()*TAGLINE_LINES.length)];
  if(pick.href){
    var a=document.createElement("a");
    a.href=pick.href; a.target="_blank"; a.rel="noopener"; a.className="ah-tag-link";
    a.textContent=pick.text; line.appendChild(a);
  } else line.textContent=pick.text;
  slot.style.display="";
  log.push("tagline:"+(pick.href?"link":"text"));
})();
function active(){return vids[cur];} function idleEl(){return vids[1-cur];}
window.__androidTest={
  state:function(){return {current:current,busy:busy,pending:pending,queued:queued,bridging:bridging,pstate:pstate,spokesStarted:spokesStarted,dropped:droppedReqs,stillOn:!!(still&&still.classList.contains("ah-on")),onA:!!(vids[0]&&vids[0].classList.contains("ah-on")),onB:!!(vids[1]&&vids[1].classList.contains("ah-on")),outPaused:!!(vids[1-cur]&&vids[1-cur].paused),lastAmbient:lastAmbient,lastPokeEnd:lastPokeEnd,reach:{startedAt:reachStartedAt,contactAt:reachContactAt,ended:reachEnded},aim:{x:aimTgt.x,y:aimTgt.y,z:aimTgt.z,on:aimOn},playing:!active().paused,src:(active().currentSrc||"").split("/").pop(),restIdx:restIdx,hubSeg:hubSeg,stillSrc:still?String(still.getAttribute("src")||"").split("/").pop():""};},
  rest:function(){return {idx:restIdx,seg:hubSeg,seq:REST_SEQ.slice()};},
  calm:function(){return {seq:REST_SEQ.slice(),ambientMin:AMBIENT_MIN_MS,ambientMax:AMBIENT_MAX_MS};},
  memory:function(){return {visits:visitCount,returning:returnVisit,firstCycle:memFirstCycle};},
  log:function(){return log.slice();},
  poke:function(zone){ return requestSpoke(zone==="left"?"poke-left":zone==="right"?"poke-right":zone==="top"?"poke-top":"poke-nose", true); },
  look:function(dir){ return requestSpoke(dir==="left"?"look-left":dir==="up"?"look-up":dir==="down"?"look-down":"look-right", false); },
  ambientNow:function(){ return fireAmbient(); },
  pickAmbient:function(){ return pickAmbient(); },
  aimFor:function(el){ return computeAim(el); },
  life:function(){ return {on:lifeOn,amp:lifeAmp,breath:lifeBreathV,parX:lifePar.x,parY:lifePar.y,el:!!lifeEl}; },
  step:function(n){ for(var i=0;i<(n||1);i++) frameStep(); },
  glitch:function(){ return glitchOnce(150); },
  ambient:{ clamp:clampAmbient, contrast:plateContrast, sample:sampleAmbient,
            state:function(){ return ambState; } }
};
if(reduce||saveData){
  vids[0].removeAttribute("autoplay"); vids[0].pause();
  log.push((reduce?"reduced-motion":"data-saver")+": poster only");
  win.addEventListener("pointerdown",function(e){
    if(e.target.closest("a")) return;
    if(clipsReady){ var z=zoneOf(e); requestSpoke(z==="forehead"?"poke-top":z,true); }
    log.push("tap-static");
  });
  /* still preload spokes quietly so a tap can play one */
  preload(function(){clipsReady=true;});
  /* still-life: visible here only under reduced-motion, and frozen —
     frameStep never runs in this branch, so no transform is ever
     written. Under save-data setLife suppresses itself. */
  setLife(true);
  /* ambient light: one static sample from the poster frame, no tracking */
  setTimeout(sampleAmbient,700);
} else {
  /* idle-likeness, as amended by clip-family: the still + living
     stack are up from the markup, and the first bridge immediately
     starts the idle FAMILY on video (bridgeTo("idle") below) —
     the photograph remains the poster the bridge crosses, the
     fallback if a family clip fails, and (in the branch above)
     the reduced-motion / data-saver rest. The ambient sampler
     falls back to the still, so the glass takes the scene's light
     from the photograph until the first segment plays. */
  if(still) still.classList.add("ah-on");
  setLife(true); /* still-life: rest from the first frame */
  vids[0].pause(); vids[0].classList.remove("ah-on");
  preload(function(){clipsReady=true; log.push("spokes-preloaded");});
  armAmbient();
  bridgeTo("idle"); /* hero-best: the family is gated off — this lands on the held photograph + still-life stack */
  /* hero-straight: superseded — the gate is on again and this
     starts the wide2 idle loop; the poster + straight still-life
     stack are the load-in face and the failure fallback. */
  /* ambient light: sample the playing scene ~2fps while the hero is
     on screen and the tab is visible; the CSS glides between samples */
  setTimeout(sampleAmbient,700);
  setInterval(function(){ if(!document.hidden&&heroVisible) sampleAmbient(); },500);
}
function preload(done){
  var names=Object.keys(SRC), n=0;
  names.forEach(function(k){
    if(k==="idle"){ if(++n===names.length) done&&done(); return; }
    var v=document.createElement("video"); v.muted=true; v.preload="auto"; v.src=SRC[k];
    v.addEventListener("canplaythrough",function(){ if(++n===names.length) done&&done(); },{once:true});
    setTimeout(function(){ if(++n===names.length) done&&done(); },4000); /* don't hang on one clip */
  });
}
/* ---------- ambient light: the windows take on the scene's light ----------
   Every ~500ms the playing video is drawn to an 8x8 offscreen canvas;
   the average color sets the scene luminance and the saturation-
   weighted average sets the dominant hue. clampAmbient() turns those
   into CSS variables on #ah-window (--ah-edge luminous edge color,
   --ah-tint glass wash, --ah-glow edge-glow strength). The clamp is
   the readability contract: edge lightness is pinned at 0.66, tint
   saturation is capped, and the plate stack (visual-fix: ~.36-alpha
   near-black navy over a backdrop-filter brightness(.55) backdrop)
   keeps plateContrast() (worst case: plate composited over the
   sampled scene itself) at AA for the menu text at any scene
   extreme — asserted in the harness. Sampling pauses when the
   hero is off-screen (IntersectionObserver) or the tab is hidden.
   No canvas 2d (stub/old browser) = sampling silently disables and
   the CSS default variables carry the look. */
var ambState=null, ambCtx=null, ambCv=null, heroVisible=true;
try{
  ambCv=document.createElement("canvas"); ambCv.width=8; ambCv.height=8;
  if(ambCv.getContext) ambCtx=ambCv.getContext("2d",{willReadFrequently:true});
}catch(e){ ambCtx=null; }
if(window.IntersectionObserver){
  try{ new window.IntersectionObserver(function(es){ if(es&&es[0]) heroVisible=!!es[0].isIntersecting; },{threshold:.02}).observe(win); }catch(e){}
}
function rgbToHsl(r,g,b){
  r/=255; g/=255; b/=255;
  var mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, h=0, s=0;
  if(mx!==mn){
    var d=mx-mn; s=l>0.5? d/(2-mx-mn) : d/(mx+mn);
    if(mx===r) h=(g-b)/d+(g<b?6:0); else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4;
    h*=60;
  }
  return {h:h,s:s,l:l};
}
function hslToRgb(h,s,l){
  h=(((h%360)+360)%360)/360;
  if(s===0){ var v=Math.round(l*255); return [v,v,v]; }
  var q=l<0.5? l*(1+s) : l+s-l*s, p=2*l-q;
  function f(t){ if(t<0)t+=1; if(t>1)t-=1;
    if(t<1/6) return p+(q-p)*6*t; if(t<1/2) return q; if(t<2/3) return p+(q-p)*(2/3-t)*6; return p; }
  return [Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)];
}
function hex2(rgb){ return "#"+rgb.map(function(v){ return ("0"+v.toString(16)).slice(-2); }).join(""); }
function clampAmbient(ar,ag,ab,dr,dg,db){
  /* (ar,ag,ab) = scene average; (dr,dg,db) = saturation-weighted
     dominant color. Output is clamped so the glass can glow with the
     scene's hue but can never wash the plate out. */
  var dh=rgbToHsl(dr,dg,db);
  var lum=(0.2126*ar+0.7152*ag+0.0722*ab)/255;
  var sat=Math.max(.38,Math.min(.82,dh.s));
  var edge=hslToRgb(dh.h,sat,.66);
  var tint=hslToRgb(dh.h,Math.min(sat,.6),.55);
  return { edge:hex2(edge), tint:hex2(tint), edgeRgb:edge, tintRgb:tint,
           glow:Math.round((0.55+0.45*lum)*100)/100,
           lum:Math.round(lum*1000)/1000, hue:Math.round(dh.h) };
}
function relLum(r,g,b){
  function f(v){ v/=255; return v<=0.03928? v/12.92 : Math.pow((v+0.055)/1.055,2.4); }
  return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);
}
function plateContrast(ar,ag,ab,dr,dg,db){
  /* worst case, visual-fix plates: the glass is now ~.36 alpha over a
     backdrop the CSS darkens with backdrop-filter brightness(.55)
     (plus blur), then a .10 tint wash. Model exactly that: scene is
     dimmed to 55% by the backdrop filter, the near-black navy base
     (6,19,33) composites at .36 over it, tint wash at .10 on top.
     Text is the menu's #dceefb. Returns the WCAG contrast ratio. */
  var cl=clampAmbient(ar,ag,ab,dr,dg,db), t=cl.tintRgb;
  var pr=(6*.36+(ar*.55)*.64)*.90+t[0]*.10, pg=(19*.36+(ag*.55)*.64)*.90+t[1]*.10, pb=(33*.36+(ab*.55)*.64)*.90+t[2]*.10;
  var lt=relLum(220,238,251), lp=relLum(pr,pg,pb);
  return Math.round(((lt+0.05)/(lp+0.05))*100)/100;
}
function sampleAmbient(){
  if(!ambCtx) return null;
  var v=active(), src=null;
  if(v&&v.readyState>=2) src=v; else if(still) src=still;
  if(!src) return null;
  var d;
  try{ ambCtx.drawImage(src,0,0,8,8); d=ambCtx.getImageData(0,0,8,8).data; }catch(e){ return null; }
  var r=0,g=0,b=0,n=0,wr=0,wg=0,wb=0,ws=0;
  for(var i=0;i<d.length;i+=4){
    var pr=d[i],pg=d[i+1],pb=d[i+2]; r+=pr; g+=pg; b+=pb; n++;
    var mx=Math.max(pr,pg,pb), mn=Math.min(pr,pg,pb);
    var wgt=((mx-mn)/255)*((mx+mn)/510+.15); /* saturated, lit pixels steer the hue */
    wr+=pr*wgt; wg+=pg*wgt; wb+=pb*wgt; ws+=wgt;
  }
  if(!n) return null;
  var ar=r/n, ag=g/n, ab=b/n;
  var dr=ws>0.01? wr/ws : ar, dg=ws>0.01? wg/ws : ag, db=ws>0.01? wb/ws : ab;
  var res=clampAmbient(ar,ag,ab,dr,dg,db);
  ambState=res;
  if(win&&win.style){
    win.style.setProperty("--ah-edge",res.edge);
    win.style.setProperty("--ah-tint",res.tint);
    win.style.setProperty("--ah-glow",String(res.glow));
  }
  log.push("ambient:h"+res.hue+"/lum"+res.lum);
  return res;
}
/* ---------- switching: the poster bridge ----------
   bridgeTo(name): fade the poster still IN (~450ms) over the playing
   clip, swap clips underneath it, fade the still OUT over the new
   clip's neutral first frames. The swap itself is never seen. A dip
   (blur 2px + brightness 1.04 on #ah-screen, peaking mid-transition)
   hides the pose micro-jump between two generations of the same
   neutral frame. (Hero-calm removed the micro-glitch that used to
   ride ~30% of transitions.)
   HERO-REGEN: video visibility is BINARY (the .ah-vid opacity
   transition is gone in pass3.css). The outgoing clip is frozen the
   moment a bridge starts and cut off under the opaque still; the
   incoming clip cuts on under it too. The only crossfade anywhere
   is still<->video over pose-matched neutral frames — a video->video
   crossfade across different poses was the observed ghost frame.
   Bridges carry a generation counter: forceSpoke (reach) bumps it
   to CANCEL an in-flight bridge instead of queueing behind it. A
   stall watchdog (clip duration + 6s) force-advances any segment
   or spoke whose "ended" never arrives — no frozen holds.
   (The bridge state vars themselves are declared near the top of
   the file — see the clip-family note at lastPokeEnd.) */
function bridgeTo(name){
  /* still-life: the living stack leaves BEFORE anything else moves —
     it fades out over the plain still (which is up or rising on the
     shipped schedule) and lifeStep eases its amplitude to zero, so
     the boundary that follows is the shipped still<->clip one. */
  setLife(false);
  /* clip-family: leaving the hub for a spoke or reach ends the
     rotation dwell; the hub re-arms it when a segment next starts */
  if(name!=="idle") clearRestRotation();
  if(bridging){ bridgeNext={name:name}; return; }
  bridging=true;
  var gen=++bridgeGen;
  /* per-base bridge stills: fade in wearing the OUTGOING clip's base,
     swap to the INCOMING clip's base under the dip, fade out over it.
     Hub entries resolve their segment through the rest cycle (or the
     post-poke quiet window, which serves only the idle segment). */
  var segName=(name==="idle") ? hubSegName() : null;
  var inFile= segName ? SRC[segName] : SRC[name];
  var outBase=baseOfFile(curFile), inBase=baseOfFile(inFile), crossBase=(inBase!==outBase);
  if(still && still.getAttribute("src")!==STILLS[outBase]) still.src=STILLS[outBase];
  if(screen&&screen.classList){
    screen.classList.add("ah-dip");
    setTimeout(function(){ screen.classList.remove("ah-dip"); }, crossBase?900:300);
  }
  /* hero-calm: no glitch rides a transition any more (removed) */
  /* freeze the outgoing frame NOW: the still dissolving over a still-
     moving posed head smears into a ghost double-head; over a frozen
     frame the same dissolve reads clean */
  var outEl=active(); if(outEl) outEl.pause();
  var reveal=function(){
    if(gen!==bridgeGen) return; /* superseded by a reach preemption */
    if(name==="idle" && !familyEnabled()){
      /* idle-likeness fallback path — taken only when the clip
         family is off (reduced motion / data-saver) or broken (a
         family clip errored): returning to rest loads NO clip.
         Both videos park under the still (which faded in wearing
         the outgoing clip's base, as always), the still swaps to
         the photograph under the dip, and it STAYS up — the
         photograph is the resting state. No watchdog, no "ended"
         handler: nothing is playing, so nothing can stall. */
      var fromR=active(), toR=idleEl();
      if(fromR._spokeH){ fromR.removeEventListener("ended",fromR._spokeH); fromR._spokeH=null; }
      if(watchdogTimer) clearTimeout(watchdogTimer);
      fromR.pause(); fromR.classList.remove("ah-on");
      toR.pause(); toR.classList.remove("ah-on");
      if(still){ if(still.getAttribute("src")!==STILLS[inBase]) still.src=STILLS[inBase]; still.classList.add("ah-on"); }
      current="idle"; curFile=inFile; busy=false; pstate=S_IDLE; hubSeg=segName;
      log.push("play:idle(still)");
      /* still-life: the photograph is up and staying up — the living
         stack fades back in over it (its composite is the same
         photograph) and the breath eases back in via lifeAmp. */
      setLife(true);
      setTimeout(function(){
        if(gen!==bridgeGen) return;
        bridging=false;
        if(bridgeNext){ var bn=bridgeNext; bridgeNext=null; bridgeTo(bn.name); }
        else fireBuffered();
      },470);
      return;
    }
    var from=active(), to=idleEl();
    if(from._spokeH){ from.removeEventListener("ended",from._spokeH); from._spokeH=null; }
    from.pause(); from.classList.remove("ah-on");
    to.loop=(name==="idle"); /* hub segments loop natively (their ping-pong joins are frame-identical); spokes never loop */
    var start=function(){
      if(gen!==bridgeGen) return; /* superseded while loading */
      /* clip-family: a hub clip that already errored during the
         load wait never starts — fall back to the held photograph */
      if(name==="idle" && to.error){ hubClipFailed(); return; }
      to.currentTime=0;
      var p=to.play(); if(p&&p.catch) p.catch(function(){});
      to.classList.add("ah-on");
      cur=1-cur; current=name; curFile=inFile; busy=(name!=="idle");
      if(name==="idle"){ pstate=S_IDLE; hubSeg=segName; }
      else if(name==="reach-poke") pstate=S_REACH;
      else if(pstate!==S_REACH) pstate=S_SPOKE;
      log.push("play:"+name+(name==="idle"?("("+hubSeg+")"):""));
      if(name==="reach-poke"&&reachStartHook){ var hk2=reachStartHook; reachStartHook=null; hk2(); }
      /* stall watchdog: no SPOKE may hold a pose past its own
         duration + 6s; a lost "ended" force-advances instead. The
         hub segment needs neither: it loops natively and the
         rotation timer below is its advancer. */
      if(watchdogTimer) clearTimeout(watchdogTimer);
      if(name!=="idle"){
        var wd=(typeof to.duration==="number"&&isFinite(to.duration)&&to.duration>0)?to.duration:3;
        watchdogTimer=setTimeout(function(){
          log.push("watchdog:"+name);
          finishSpoke();
        }, Math.round((wd+6)*1000));
        var h=function(){ to.removeEventListener("ended",h); if(to._spokeH===h) to._spokeH=null; if(watchdogTimer) clearTimeout(watchdogTimer); finishSpoke(); };
        to._spokeH=h; to.addEventListener("ended",h);
      }
      if(name==="idle"){
        /* clip-family: the hub segment loops natively, so there is
           no "ended" to handle and no stall watchdog — the rotation
           timer armed here is the advancer. An error on the playing
           hub element falls back to the held photograph. */
        armRestRotation();
        var hubEl=to;
        hubEl.addEventListener("error",function(){
          if(hubEl===active() && current==="idle" && pstate===S_IDLE) hubClipFailed();
        });
      }
      if(still){ if(still.getAttribute("src")!==STILLS[inBase]) still.src=STILLS[inBase]; still.classList.remove("ah-on"); }
      setTimeout(function(){
        if(gen!==bridgeGen) return;
        bridging=false;
        if(bridgeNext){ var bn=bridgeNext; bridgeNext=null; bridgeTo(bn.name); }
        else fireBuffered();
      },470);
    };
    if((to.getAttribute("src")||"").indexOf(inFile)===-1 || to.readyState<2){
      to.src=inFile;
      var done=false;
      to.addEventListener("canplay",function h(){ to.removeEventListener("canplay",h); if(!done){done=true;start();} });
      setTimeout(function(){ if(!done){done=true;start();} },450);
    } else start();
  };
  if(still){ still.classList.add("ah-on"); setTimeout(reveal,460); }
  else reveal();
}
function fireBuffered(){
  /* queue depth 1: the one buffered poke plays the moment the stage
     is free (spoke done, bridge settled, no reach in flight) */
  if(!queued || pstate!==S_IDLE || bridging || reachBusy) return;
  var q=queued; queued=null;
  pstate=S_SPOKE; spokesStarted++;
  if(ambientTimer){ clearTimeout(ambientTimer); ambientTimer=null; }
  bridgeTo(q);
  log.push("req:"+q+"(buffered)");
}
function finishSpoke(){
  lastSpokeEnd=Date.now();
  if(POKE_NAMES.indexOf(current)>=0) lastPokeEnd=lastSpokeEnd;
  /* menu reach-poke has its own completion hook (navigate / scroll / contact) */
  if(current==="reach-poke" && reachEndCb){
    var cb=reachEndCb; reachEndCb=null; cb();
    armAmbient(); return;
  }
  /* a buffered poke (queue depth 1) plays immediately instead of the
     hub; anything past the one buffer was already dropped */
  if(queued){
    var q=queued; queued=null; spokesStarted++;
    bridgeTo(q); armAmbient();
    log.push("req:"+q+"(buffered)");
    return;
  }
  /* spoke ended on its neutral frame: bridge back to the hub, which
     re-enters at the plain idle segment inside the quiet window */
  bridgeTo("idle"); armAmbient();
}
/* ---------- menu reach-poke: he presses the item for you ---------- */
var CONTACT_MS=1800, reachBusy=false, reachBypass=false, reachEndCb=null, reachStartHook=null;
/* hero-regen: reach timing is anchored to the CLIP START (recorded by
   the start hook), never to the click — the old click-relative
   fallback let navigation fire seconds after the hand was due */
var reachStartedAt=0, reachContactAt=0, reachEnded=false;
function navFade(url){
  if(document.body&&document.body.classList) document.body.classList.add("p3-leaving");
  setTimeout(function(){ window.location.href=url; },400);
}
function forceSpoke(name){
  /* top priority: interrupt anything, drop pending/queued, silence the
     interrupted spoke's ended handler so it can't fire finishSpoke
     later. HERO-REGEN: also CANCELS any in-flight bridge (generation
     bump + take the bridge over) — the reach used to queue behind a
     rest-cycle bridge, which is why the hand showed up seconds late */
  pending=null; queued=null; bridgeNext=null;
  bridgeGen++; bridging=false;
  if(watchdogTimer) clearTimeout(watchdogTimer);
  pstate=S_REACH; if(ambientTimer){ clearTimeout(ambientTimer); ambientTimer=null; }
  var a=active();
  if(a._spokeH){ a.removeEventListener("ended",a._spokeH); a._spokeH=null; }
  if(current!=="idle") a.pause();
  bridgeTo(name);
}
function onReachEnd(cb){
  /* the action (navigate / scroll / contact replay) may only run
     once BOTH the clip has ended (or the fallback elapsed) AND the
     contact timestamp has passed — the hand lands BEFORE anything
     proceeds. The fallback is anchored to clip start + clip length,
     not to the click. */
  var done=false;
  var run=function(){
    if(done) return; done=true; cb();
    if(current==="reach-poke") bridgeTo("idle");
  };
  var tryRun=function(){
    if(!reachEnded) return;
    var wait=reachContactAt-Date.now();
    if(wait>0){ setTimeout(tryRun, wait); return; }
    run();
  };
  reachEndCb=function(){ reachEnded=true; tryRun(); };
  setTimeout(function(){ reachEnded=true; tryRun(); }, CONTACT_MS+4200);
}
/* ----- aim: land the fingertip exactly on the clicked item -----
   Fingertip calibrated from the encoded clip's contact plateau
   (t=1.85s frame, grounded): normalized (0.105, 0.424) in the 1248x704
   frame. The video is cover-fit into the screen (object-position
   50% 30%); the screen transform is translate+scale about the center.
   For a clicked item we solve for the minimal zoom Z (>=1.05) whose
   coverage headroom admits the translate T that puts the fingertip
   exactly on the item center: T = (itemC - C) - Z*(finger - C), with
   |T| <= ((Z*cw - W)/2, (Z*ch - H)/2). A permanent base zoom that fits
   the bottom item would need ~2.08x, so the zoom is transient: it
   eases in while he raises his hand and resets under the fade-out. */
var FINGER={x:0.105,y:0.424}, VIDW=1248, VIDH=704, BASE_SCALE=1.05;
var aimCur={x:0,y:0,z:BASE_SCALE}, aimTgt={x:0,y:0,z:BASE_SCALE}, aimOn=false;
function computeAim(a){
  if(!a||!a.getBoundingClientRect) return null;
  var wr=win.getBoundingClientRect(), ir=a.getBoundingClientRect();
  var W=wr.width, H=wr.height; if(!W||!H) return null;
  var icx=ir.left-wr.left+ir.width/2, icy=ir.top-wr.top+ir.height/2;
  var cs=Math.max(W/VIDW,H/VIDH), cw=VIDW*cs, ch=VIDH*cs;
  var fx=(W-cw)/2+FINGER.x*cw, fy=(H-ch)*0.30+FINGER.y*ch;
  var cx=W/2, cy=H/2, dx=fx-cx, dy=fy-cy, tx0=icx-cx, ty0=icy-cy;
  for(var Z=BASE_SCALE; Z<=2.40; Z+=0.01){
    var Tx=tx0-Z*dx, Ty=ty0-Z*dy;
    if(Math.abs(Tx)<=(Z*cw-W)/2 && Math.abs(Ty)<=(Z*ch-H)/2)
      return {x:Tx,y:Ty,z:Math.round(Z*100)/100};
  }
  return {x:tx0-2.40*dx, y:ty0-2.40*dy, z:2.40};
}
/* The shift is a timed ease-in-out tween across the whole arm-raise:
   it starts when the clip actually starts playing and the fingertip
   ARRIVES at the item center exactly at the contact timestamp, so it
   reads as him leaning in to aim, never as the video sliding over.
   The menu/HUD layer counter-shifts a few px for parallax depth. */
var aimAnim=null;
function easeIO(p){ return p<.5 ? 4*p*p*p : 1-Math.pow(-2*p+2,3)/2; }
function startAimTween(to,dur){
  aimAnim={fx:aimCur.x,fy:aimCur.y,fz:aimCur.z,tx:to.x,ty:to.y,tz:to.z,t0:Date.now(),dur:dur||900};
  aimTgt={x:to.x,y:to.y,z:to.z}; aimOn=true;
}
function applyAim(a){ var s=computeAim(a); if(s) startAimTween(s,CONTACT_MS); }
function resetAim(){ startAimTween({x:0,y:0,z:BASE_SCALE},900); }
var menuLinks=(win.querySelectorAll? win.querySelectorAll(".ah-menu a") : []);
Array.prototype.forEach.call(menuLinks,function(a){
  a.addEventListener("click",function(e){
    if(reachBypass) return;              /* replayed click: let the default / kit.js handler run */
    if(reduce||saveData) return;         /* no delay at all: default behavior */
    e.preventDefault(); if(e.stopImmediatePropagation) e.stopImmediatePropagation();
    if(reachBusy) return;                /* one reach at a time; extra clicks ignored */
    var href=a.getAttribute("href")||"";
    var isContact=(a.getAttribute("data-contact")!==null);
    var isAnchor=(href.charAt(0)==="#"&&href.length>1);
    if(!clipsReady){                     /* clip not loaded: fade only (or instant action) */
      if(isContact||isAnchor){ reachBypass=true; a.click(); reachBypass=false; }
      else if(href) navFade(href);
      return;
    }
    reachBusy=true;
    /* aim + press are clocked from the moment the clip really starts
       (bridgeTo's swap), not from the click */
    reachStartHook=function(){
      reachStartedAt=Date.now(); reachContactAt=reachStartedAt+CONTACT_MS; reachEnded=false;
      applyAim(a);
      setTimeout(function(){
        a.classList.add("ah-pressed");
        var ring=document.createElement("span"); ring.className="ah-press-ring";
        a.appendChild(ring); setTimeout(function(){ ring.remove(); },750);
      }, CONTACT_MS);
    };
    setTimeout(function(){ if(reachStartHook){ var hk=reachStartHook; reachStartHook=null; hk(); } },1200);
    forceSpoke("reach-poke");
    log.push("reach:"+href);
    onReachEnd(function(){
      a.classList.remove("ah-pressed");
      resetAim();
      if(isContact){ reachBusy=false; reachBypass=true; a.click(); reachBypass=false; }
      else if(isAnchor){
        var t=document.querySelector(href);
        if(t&&t.scrollIntoView) t.scrollIntoView({behavior:"smooth"});
        a.classList.remove("ah-pressed"); reachBusy=false;
      }
      else if(href){ navFade(href); }    /* reachBusy stays set: the page is leaving */
      else reachBusy=false;
    });
  });
});
/* ---------- idle variety: ambient spokes (weighted) ----------
   Weights (hero-best pool): the three real-base looks at 3, the
   laugh at 1 — rarest, ~1 in 10 picks, well under the 1-in-5
   cap. Never the same clip twice in a row. Ambient only fires
   from IDLE, never during a spoke or reach, and sits out a
   cooldown after any spoke ends. */
/* hero-straight: the pool is the full nine-entry table again
   (looks at 3, character clips at 2-3, the laugh rarest at 1).
   Hero-best cut it to the real-base looks + laugh because every
   other entry crossed a base seam; with every slot on the one
   straight base that reason is gone — boundaries vs the poster
   now measure 1.6-7.4 face MAD for the looks and the character
   clips ride the same base's bridge. */
var AMBIENT=[["look-down",3],["look-up",3],["look-left",3],["look-right",3],["smirk",3],["stare",2],["cock",2],["nod",2],["laugh",1]],
    lastAmbient=null, ambientTimer=null, AMBIENT_COOLDOWN_MS=5000;
/* hero-calm: ambient is RARE — one event per 75-150s window.
   Between events: the resting photograph.
   (AMBIENT_MIN_MS / AMBIENT_MAX_MS are declared near the top of
   the file — armAmbient runs during init, before this section.)
   hero-best (Dec 3): the pool is the three REAL-BASE looks plus
   the laugh. look-up is dropped — its only build is the wide2
   base (boundary face MAD 46.8 vs the photo, a different face
   for ~3s); smirk / stare / cock / nod are dropped with it —
   all four are wide2-base builds at the same 44-46 boundary
   distance, so every ambient event was crossing two seams to a
   drifted rendering and back. The laugh is wide2 too (44.8) but
   stays by Darek's direct word ("I look like patrick bateman
   laughting"); it remains the rarest pick. The family runs with
   fewer, clean clips instead of weak ones. Boundary grades:
   HERO_BEST_REPORT.md. */
var LOOK_CLASS={"look-down":1,"look-up":1,"look-left":1,"look-right":1};
function armAmbient(){
  if(reduce||saveData) return;
  if(ambientTimer) clearTimeout(ambientTimer);
  /* the handle is nulled by the callback itself when the timer
     genuinely fires — fireAmbient must NOT null it on entry: a
     manual/blocked call would orphan the pending timer and a
     second, unspaced timer would be armed alongside it */
  /* hero-memory: while a return visit's first cycle is pending,
     the delay draws from the SHORT END of the same calm window
     (the lower quarter of the span: 75s to ~94s). The shipped
     full-window draw is untouched and resumes the moment the
     first event fires (fireAmbient clears memFirstCycle). */
  var delay=memFirstCycle
    ? AMBIENT_MIN_MS+Math.random()*(AMBIENT_MAX_MS-AMBIENT_MIN_MS)*0.25
    : AMBIENT_MIN_MS+Math.random()*(AMBIENT_MAX_MS-AMBIENT_MIN_MS);
  ambientTimer=setTimeout(function(){ ambientTimer=null; fireAmbient(); }, delay);
}
/* hero-memory: the return-visit first-cycle look weight. While
   memFirstCycle stands, look-family entries weigh this many times
   their table weight, so the first ambient event of a return visit
   is very likely a glance (the look-down in the class reads as the
   nod). Inert whenever memFirstCycle is false — first visits pick
   with exactly the shipped weights. */
var MEM_LOOK_BOOST=4;
function pickAmbient(){
  /* hero-best: the look-class-wide exclusion is retired with the
     reduced pool. In the nine-entry pool it kept looks from
     chaining; with only the three looks + the laugh left, a look
     would exclude everything but the laugh and force the pool's
     weakest-boundary clip into every second event. The no-repeat
     rule (the last-played clip sits out) remains, and LOOK_CLASS
     still drives the hero-memory first-cycle boost below. */
  /* hero-straight: the pool is nine entries again, so the
     exclusion returns with it (the pre-hero-best body): after a
     look, the next pick comes from outside the look class. The
     no-repeat rule and the memory boost are unchanged. */
  var lastWasLook=!!LOOK_CLASS[lastAmbient];
  var pool=AMBIENT.filter(function(x){ return x[0]!==lastAmbient && !(lastWasLook&&LOOK_CLASS[x[0]]); });
  function wOf(x){ return x[1]*(memFirstCycle&&LOOK_CLASS[x[0]]?MEM_LOOK_BOOST:1); }
  var tot=0, i; for(i=0;i<pool.length;i++) tot+=wOf(pool[i]);
  var r=Math.random()*tot;
  for(i=0;i<pool.length;i++){ r-=wOf(pool[i]); if(r<=0) return pool[i][0]; }
  return pool[pool.length-1][0];
}
function fireAmbient(){
  /* ambientTimer is managed by armAmbient / the timer callback /
     requestSpoke — never nulled here (see armAmbient) */
  if(pstate!==S_IDLE||current!=="idle"||busy||bridging||document.hidden) return null;
  if(Date.now()-lastSpokeEnd<AMBIENT_COOLDOWN_MS){ armAmbient(); return null; }
  /* hero-calm: after a poke, ambient stays disarmed for the FULL
     spacing window (AMBIENT_MIN_MS) — nothing may chain behind a
     reaction, and finishSpoke's re-arm starts a fresh window */
  if(Date.now()-lastPokeEnd<AMBIENT_MIN_MS){ armAmbient(); return null; }
  var pick=pickAmbient();
  /* hero-memory: the first successful pick ends the return-visit
     first cycle — from here the scheduler is the shipped one. */
  if(memFirstCycle){ memFirstCycle=false; log.push("memory:first-cycle-done"); }
  lastAmbient=pick;
  requestSpoke(pick,false);   /* enters via the poster bridge */
  log.push("ambient:"+pick);
  return pick;
}
/* ---------- the state machine gate ----------
   IDLE: a request starts its spoke immediately (bridge covers entry).
   SPOKE: a POKE may BUFFER (queue depth 1) and plays the moment the
   playing spoke ends — hero-regen change: drop-all read as a dead
   face (a click landing during a hover-look produced no reaction).
   Looks never buffer. REACH: everything drops; the reach-poke menu
   flow is the only interrupt path and goes through forceSpoke. */
function requestSpoke(name, isPoke){
  if(pstate===S_IDLE && !bridging){
    pstate=S_SPOKE; spokesStarted++;
    if(ambientTimer){ clearTimeout(ambientTimer); ambientTimer=null; }
    bridgeTo(name);
    log.push("req:"+name+(isPoke?"(poke)":""));
    return true;
  }
  if(isPoke && pstate!==S_REACH && !queued){
    queued=name; log.push("buffer:"+name); return true;
  }
  droppedReqs++; log.push("drop:"+name); return false;
}
/* ---------- triggers ----------
   hero-animated (Darek: "hovering my mouse around shouldnt make me
   react only clicks"): pointer movement NEVER makes him react.
   The zone-entry look triggers and their pointermove listener are
   deleted; the only pointer input that starts a spoke is a CLICK
   (pointerdown -> zoneOf -> poke) or a menu click (reach-poke).
   Look clips now play only when the ambient scheduler or the test
   surface asks for them. */
function zoneOf(e){
  var r=win.getBoundingClientRect();
  var fx=(e.clientX-r.left)/r.width, fy=(e.clientY-r.top)/r.height;
  /* calibrated to the wide frame (face centered: nose ~(.49,.50),
     forehead band <.30, cheeks split at the nose). Nose box kept tight
     (v3 fix) so cheek clicks reach the side pokes instead of the nose. */
  if(fy<.30) return "forehead";
  if(fx>.46&&fx<.54&&fy>.42&&fy<.58) return "poke-nose";
  if(fx<.49) return "poke-left";
  if(fx>=.49) return "poke-right";
  return "poke-nose";
}
win.addEventListener("pointerdown",function(e){
  if(e.target.closest("a")) return;
  var z=zoneOf(e);
  ripple(e.clientX-win.getBoundingClientRect().left, e.clientY-win.getBoundingClientRect().top);
  if(z==="forehead"){
    requestSpoke("poke-top",true); log.push("poke:forehead(poke-top)");
  } else { requestSpoke(z,true); log.push("poke:"+z); }
});
/* ---------- dressing: ripple, screen follow, glass sheen ---------- */
function ripple(x,y){
  var r=document.createElement("span"); r.className="ah-ripple";
  r.style.left=x+"px"; r.style.top=y+"px"; win.appendChild(r);
  setTimeout(function(){r.remove();},650);
}
var tx=0,ty=0,cx=0,cy=0;
/* hero-animated: the smoothed cursor state below now feeds ONLY the
   glass sheen (chrome, not him). The gaze-follow transform on
   #ah-gaze, the gaze-driven screen drift, the stillness decay and
   the life parallax that used to read this state are all retired;
   #ah-gaze is never transformed again. Touch input never fed the
   sheen and still doesn't. */
var coarsePointer=!!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
window.addEventListener("pointermove",function(e){
  if(coarsePointer || (e&&e.pointerType==="touch")) return; /* sheen is a fine-pointer nicety */
  tx=(e.clientX/window.innerWidth-.5)*2; ty=(e.clientY/window.innerHeight-.5)*2;
});
function frameStep(){
  cx+=(tx-cx)*.045; cy+=(ty-cy)*.045;
  if(screen){
    var aiming=aimAnim||Math.abs(aimCur.x)>0.4||Math.abs(aimCur.y)>0.4||Math.abs(aimCur.z-BASE_SCALE)>0.004;
    if(aiming){
      /* aim mode: follow input is suspended so the geometry stays exact.
         The transform is tweened (ease-in-out), so the CSS transition on
         #ah-screen is disabled here or it would double-smooth the move. */
      if(aimAnim){
        var p=(Date.now()-aimAnim.t0)/aimAnim.dur; if(p>1) p=1;
        var e2=easeIO(p);
        aimCur.x=aimAnim.fx+(aimAnim.tx-aimAnim.fx)*e2;
        aimCur.y=aimAnim.fy+(aimAnim.ty-aimAnim.fy)*e2;
        aimCur.z=aimAnim.fz+(aimAnim.tz-aimAnim.fz)*e2;
        if(p===1) aimAnim=null;
      }
      screen.style.transition="none";
      screen.style.transform="translate("+aimCur.x+"px,"+aimCur.y+"px) scale("+aimCur.z+")";
      if(win&&win.style){
        var px=Math.max(-12,Math.min(12,-aimCur.x*0.045)), py=Math.max(-12,Math.min(12,-aimCur.y*0.045));
        win.style.setProperty("--aimpx",px.toFixed(1)+"px"); win.style.setProperty("--aimpy",py.toFixed(1)+"px");
      }
    } else {
      aimOn=false;
      screen.style.transition="";
      screen.style.transform="scale(1.05)"; /* static framing scale only — the cursor drift is retired (hero-animated) */
      if(win&&win.style){ win.style.setProperty("--aimpx","0px"); win.style.setProperty("--aimpy","0px"); }
    }
  }
  /* glass sheen: the smoothed cursor rakes light across the panels */
  if(win&&win.style){
    win.style.setProperty("--sheen-x",Math.round(50+cx*38)+"%");
    win.style.setProperty("--sheen-y",Math.round(26+cy*26)+"%");
  }
  lifeStep();
}
if(!reduce)(function loop(){ frameStep(); requestAnimationFrame(loop); })();
/* ---------- digital glitches on the hero windows: REMOVED ----------
   Hero-calm deleted the randomized plate glitch (a 120-180ms slice
   jitter + RGB fringe on one window every 9-20s) and the glitch
   that rode ~30% of bridge transitions. "Glitched" was Darek's
   word for the whole problem; the face and its windows now stay
   clean. glitchOnce() survives ONLY as the __androidTest.glitch
   hook (with its reach suppression intact) — nothing in the live
   player calls it. */
var glitchEls=[];
(function collectGlitch(){
  var m=document.querySelector(".ah-menu"); if(m) glitchEls.push(m);
  var d=document.querySelector(".ah-dialog"); if(d) glitchEls.push(d);
})();
var glitchBusy=false;
function glitchOnce(dur){
  if(reduce||saveData) return false;
  if(pstate===S_REACH||reachBusy) return false;
  if(glitchBusy||!glitchEls.length) return false;
  var el=glitchEls[Math.floor(Math.random()*glitchEls.length)];
  if(!el||!el.classList) return false;
  glitchBusy=true;
  el.style.animationDuration=(dur||150)+"ms";
  el.classList.add("ah-glitch");
  setTimeout(function(){ el.classList.remove("ah-glitch"); el.style.animationDuration=""; glitchBusy=false; },(dur||150)+30);
  log.push("glitch:"+(dur||150));
  return true;
}
/* hero-calm: the randomized glitch scheduler that used to live
   here is deleted outright — no timer, no loop, no rides. */
log.push("init:player");
})();
