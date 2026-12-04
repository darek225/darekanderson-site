/* Clip v3.1 + hero-ui harness (repo copy). Run: node clipv3/harness2.js */
"use strict";
/* Clip v3.1 harness: bridge architecture + full-bleed layout + tagline.
   Executes the REAL assets/android-hero.js against stub DOM + fake clock. */
const fs = require("fs"), vm = require("vm"), cp = require("child_process");
const ROOT = process.env.CLIP_ROOT || require("path").join(__dirname, "..");
let PASS = 0, FAIL = 0;
function ok(cond, name) { if (cond) { PASS++; } else { FAIL++; console.log("FAIL:", name); } }
function eq(a, b, name) { ok(a === b, name + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

/* ---------- fake clock ---------- */
let now = 0, timers = [], tid = 0;
function fakeSetTimeout(fn, ms) { const t = { id: ++tid, fn, at: now + (ms || 0), iv: 0 }; timers.push(t); return t.id; }
function fakeSetInterval(fn, ms) { const t = { id: ++tid, fn, at: now + (ms || 0), iv: ms || 0 }; timers.push(t); return t.id; }
function fakeClear(id) { timers = timers.filter(t => t.id !== id); }
function advance(ms) {
  const end = now + ms;
  for (;;) {
    timers.sort((a, b) => a.at - b.at);
    const t = timers[0];
    if (!t || t.at > end) break;
    now = t.at; timers.shift();
    if (t.iv) { t.at = now + t.iv; timers.push(t); }
    t.fn();
  }
  now = end;
}

/* ---------- DOM stubs ---------- */
function classList(el) {
  const s = new Set((el._cls || "").split(/\s+/).filter(Boolean));
  return {
    add: c => { s.add(c); el._cls = [...s].join(" "); },
    remove: c => { s.delete(c); el._cls = [...s].join(" "); },
    contains: c => s.has(c), _set: s
  };
}
function makeEl(tag) {
  const el = {
    tagName: (tag || "div").toUpperCase(), children: [], dataset: {},
    style: { setProperty(k, v) { this[k] = v; } },
    _listeners: {}, _cls: "", textContent: "", paused: true, currentTime: 0,
    duration: 3, readyState: 0, loop: false, _src: "", _attrs: {},
    addEventListener(t, f) { (el._listeners[t] = el._listeners[t] || []).push(f); },
    removeEventListener(t, f) { el._listeners[t] = (el._listeners[t] || []).filter(x => x !== f); },
    fire(t, ev) { const e2 = ev || { target: el }; for (const f of (el._listeners[t] || []).slice()) { f(e2); if (e2._sip) break; } },
    appendChild(c) { el.children.push(c); c.parentNode = el; return c; },
    remove() { if (el.parentNode) el.parentNode.children = el.parentNode.children.filter(x => x !== el); },
    play() { el.paused = false; return Promise.resolve(); },
    pause() { el.paused = true; },
    removeAttribute(n) { delete el._attrs[n]; },
    setAttribute(n, v) { el._attrs[n] = v; },
    getAttribute(n) { return n === "src" ? (el._src || null) : (n in el._attrs ? el._attrs[n] : null); },
    closest() { return null; },
    getBoundingClientRect() { return el._rect || { left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0 }; },
    scrollIntoView(o) { el._scrolled = o; },
    click() { el.fire("click", clickEv(el)); },
    querySelector() { return null; }, querySelectorAll() { return []; }
  };
  el.classList = classList(el);
  Object.defineProperty(el, "src", { get() { return el._src; }, set(v) { el._src = v; } });
  Object.defineProperty(el, "currentSrc", { get() { return el._src; } });
  return el;
}
function clickEv(target) {
  return { target, preventDefault() { this._pd = true; }, stopImmediatePropagation() { this._sip = true; }, stopPropagation() {} };
}

/* full-bleed geometry: window = viewport 1280x800 at (0,0) */
const WIN = { left: 0, top: 0, width: 1280, height: 800, right: 1280, bottom: 800 };
function buildWorld() {
  const els = {};
  const win = makeEl("div"); win._rect = WIN; els["ah-window"] = win;
  const screen = makeEl("div"); screen._rect = WIN; els["ah-screen"] = screen;
  const va = makeEl("video"); va._cls = "ah-vid"; va.classList = classList(va); els["ah-vid-a"] = va;
  const vb = makeEl("video"); vb._cls = "ah-vid"; vb.classList = classList(vb); els["ah-vid-b"] = vb;
  const still = makeEl("img"); still._src = "assets/photos/android-base-real.webp"; still._cls = "ah-on"; still.classList = classList(still); els["ah-still"] = still;
  /* still-life: the living stack mirrors the shipped markup */
  const life = makeEl("div"); els["ah-life"] = life;
  const lifeBg = makeEl("img"); lifeBg._src = "assets/photos/android-backdrop.webp"; els["ah-life-bg"] = lifeBg;
  const lifeSubj = makeEl("div"); els["ah-life-subj"] = lifeSubj;
  const lifeBreath = makeEl("div"); els["ah-life-breath"] = lifeBreath;
  const lifeGlow = makeEl("div"); els["ah-life-glow"] = lifeGlow;
  /* hero-ui: ah-status / ah-mode elements no longer exist in index.html;
     getElementById returns null for them, as in production */
  const line = makeEl("p"); els["ah-line"] = line;
  const dialog = makeEl("div"); dialog.style.display = "none";
  const work = makeEl("section"); els["work"] = work;
  const hrefs = ["#work", "news.html", "updates.html", "businesses.html", "notes.html", "story.html", "resume.html", "#"];
  const links = hrefs.map((h, i) => {
    const a = makeEl("a");
    a._attrs.href = h; if (i === 7) a._attrs["data-contact"] = "";
    a._rect = { left: 26, top: 441.6 + i * 35.3, width: 210, height: 35.3, right: 236, bottom: 441.6 + i * 35.3 + 35.3 };
    a.getAttribute = n => (n in a._attrs ? a._attrs[n] : null);
    return a;
  });
  win.querySelectorAll = sel => sel === ".ah-menu a" ? links : [];
  const documentStub = {
    getElementById: id => els[id] || null,
    querySelector: sel => sel === ".ah-dialog" ? dialog : sel === "#work" ? work : null,
    querySelectorAll: () => [],
    createElement: tag => makeEl(tag),
    body: makeEl("body"), hidden: false
  };
  const locationStub = { _href: "", set href(v) { this._href = v; this._n = (this._n || 0) + 1; }, get href() { return this._href; } };
  const sandbox = {
    document: documentStub, window: null, navigator: {},
    setTimeout: fakeSetTimeout, clearTimeout: fakeClear, setInterval: fakeSetInterval, clearInterval: fakeClear,
    requestAnimationFrame: () => 0, Date: { now: () => now }, Math, console
  };
  sandbox.window = {
    matchMedia: () => ({ matches: false }), addEventListener() {},
    location: locationStub, innerWidth: 1280, innerHeight: 800,
    __setLoc(l) { sandbox.window.location = l; }
  };
  sandbox.window.window = sandbox.window;
  vm.createContext(sandbox);
  return { els, win, va, vb, still, line, dialog, work, links, locationStub, sandbox };
}
function loadPlayer(w) {
  const src = fs.readFileSync(ROOT + "/assets/android-hero.js", "utf8");
  vm.runInContext(src, w.sandbox, { filename: "android-hero.js" });
  return w.sandbox.window.__androidTest;
}
const FWD = 1500; /* > still-in 460 + canplay fallback 450 + bridge clear 470 (hero-feel 450ms crossfades) */

/* ================= world 1: main flow ================= */
now = 0; timers = [];
let w = buildWorld();
let T = loadPlayer(w);
let S = () => T.state();

/* tagline: TAGLINE_LINES is EMPTY by Darek's order (Dec 2, the
   robot-dogs line removed) — the slot hides and the log records
   tagline:hidden(empty). That hiding is the designed behavior
   (see the TAGLINE_LINES contract in android-hero.js); the
   empty-list contract is what is asserted here. */
eq(w.dialog.style.display, "none", "tagline slot hidden with empty list (Darek's removal)");
eq(w.line.children.length, 0, "tagline line renders nothing with empty list");
ok(T.log().join(" ").includes("tagline:hidden(empty)"), "tagline log records tagline:hidden(empty)");

/* init */
eq(S().current, "idle", "init current=idle");
advance(4600); /* preload fallback timers -> clipsReady */
ok(T.log().join(" ").includes("spokes-preloaded"), "spokes preloaded");

/* hero-straight contracts (supersede hero-best's, which restored
   the held photograph): Darek's verdict — the photo rest "is
   still again" and the FIRST-generation idle (wide2, from the
   straight generated still) "was fine... use that one for all
   of them". REST_SEQ is the single wide2 ping-pong idle; the
   gate is ON; the rest is the playing clip, and the straight
   poster + its still-life stack are the load-in face, the
   reduced-motion rest and the clip-failure fallback (the stack's
   at-still behaviour is proven in the browser by
   still-audit/life-smoke.js). Ambient spacing is unchanged. */
const CALM = T.calm();
eq(CALM.seq.length, 1, "family: REST_SEQ is the single unified rest segment (hero-straight)");
eq(CALM.seq.join(","), "idle", "family: the rest segment is the wide2 idle (hero-straight)");
eq(CALM.ambientMin, 75000, "calm: ambient spacing min is 75s");
eq(CALM.ambientMax, 150000, "calm: ambient spacing max is 150s");
/* hero-animated: the gaze is retired — the calm surface no longer
   reports gaze fields (behavioral hover-inert block below) */
eq(CALM.gazeRot, undefined, "calm: gaze rotation field retired from the test surface (hero-animated)");
eq(CALM.gazeTrans, undefined, "calm: gaze translate field retired (hero-animated)");
eq(CALM.gazeLerp, undefined, "calm: gaze lerp field retired (hero-animated)");
eq(S().stillOn, false, "rest: the still is down over the playing idle (hero-straight)");
eq(S().playing, true, "rest: the idle clip is playing at rest (hero-straight)");
eq(S().stillSrc, "android-darek-straight-poster.webp", "rest: still is the straight poster (hero-straight)");
ok(S().onA !== S().onB, "rest: exactly one video is on at rest (hero-straight)");
eq(S().hubSeg, "idle", "rest: hub segment is the plain idle state (hero-best)");
eq(S().restIdx, 0, "rest: rotation index never advances for a one-segment sequence (hero-straight)");

/* still-life contract under the unified rest: while a clip is
   the face, the stack is DOWN and its amplitude is frozen out —
   the stack belongs to the still states (load-in, reduced
   motion, clip-failure fallback), where it composites the
   straight poster (browser-proven by still-audit/life-smoke.js
   under reduced-motion emulation). */
ok(T.life && typeof T.life === "function", "life: test hook exposed");
eq(T.life().el, true, "life: stack element found");
eq(T.life().on, false, "life: stack is down while the idle clip plays (hero-straight)");
T.step(120);
ok(T.life().amp < 0.1, "life: amplitude frozen out while a clip is the rest (got " + T.life().amp + ")");
ok(T.life().breath >= 0 && T.life().breath <= 1, "life: breath phase within [0,1] (got " + T.life().breath + ")");
eq(T.life().parX, 0, "life: parallax retired with the gaze — subject offset is zero (hero-animated)");
eq(T.life().parY, 0, "life: parallax retired with the gaze — backdrop offset is zero (hero-animated)");

/* hero-animated hover-inert: pointer movement over any part of the
   window — including every former look zone — starts nothing.
   Only clicks react (the zone block further down proves clicks). */
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 100, clientY: 400 });
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 1200, clientY: 60 });
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 640, clientY: 790 });
T.step(30);
eq(S().current, "idle", "hover: pointer sweeps across every former zone start no look");
eq(S().spokesStarted, 0, "hover: no spoke of any kind from pointer movement");
eq(T.life().on, false, "hover: the video rest is undisturbed by pointer movement (stack stays down)");

/* hero-ui ambient light: sampler guards + contrast clamp */
ok(T.ambient && typeof T.ambient.clamp === "function", "ambient clamp exposed");
eq(T.ambient.sample(), null, "ambient sample no-ops without canvas 2d (stub env)");
eq(T.ambient.state(), null, "ambient state null before first sample");
[[255,255,255,255,255,255],[0,0,0,0,0,0],[255,0,0,255,0,0],[0,0,255,0,0,255],
 [223,233,242,223,233,242],[20,200,90,20,200,90],[250,220,40,250,220,40]].forEach(function(x){
  const c = T.ambient.contrast(x[0],x[1],x[2],x[3],x[4],x[5]);
  ok(c >= 4.5, "plate contrast AA at scene extreme rgb("+x.slice(0,3)+") (got "+c+")");
  const cl = T.ambient.clamp(x[0],x[1],x[2],x[3],x[4],x[5]);
  ok(/^#[0-9a-f]{6}$/.test(cl.edge), "clamp edge is a hex color");
  ok(cl.glow >= 0.55 && cl.glow <= 1, "clamp glow within [0.55,1] (got "+cl.glow+")");
});

/* bridge entry: look */
T.look("left");
eq(T.life().on, false, "life: stack leaves the moment a bridge starts (still-life)");
eq(S().stillOn, true, "bridge: still fades in on look request");
eq(S().current, "idle", "bridge: still idle during fade-in");
advance(FWD);
eq(S().current, "look-left", "bridge: look-left playing after swap");
eq(S().src, "look-left-pp.mp4", "bridge: ping-pong file");
eq(S().stillOn, false, "bridge: still faded out over spoke");
eq(S().bridging, false, "bridge: bridge complete");
T.step(90);
ok(T.life().amp < 0.1, "life: amplitude frozen out while a spoke plays (got " + T.life().amp + ")");
eq(T.life().on, false, "life: stack stays down while a spoke plays");
/* spoke end -> bridge home */
w.sandbox.window.__activeEl = null;
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
eq(S().stillOn, true, "exit bridge: still in at spoke end");
advance(FWD);
eq(S().current, "idle", "exit bridge: back on idle");
eq(T.life().on, false, "life: stack stays down — the idle clip is the rest the spoke returns to (hero-straight)");
eq(S().playing, true, "rest: the idle clip is playing again after the spoke (hero-straight)");
eq(S().stillOn, false, "rest: the still is down again after the spoke (hero-straight)");

/* hero-regen state machine: one spoke at a time; a poke during a
   spoke BUFFERS (queue depth 1) and plays the moment the spoke ends;
   anything past the one buffer drops. Reach still preempts all. */
T.look("right"); advance(FWD);
eq(S().current, "look-right", "look-right playing");
eq(T.poke("left"), true, "poke during a look buffers (queue depth 1)");
eq(S().current, "look-right", "look uninterrupted by buffered poke");
eq(S().queued, "poke-left", "buffer holds the poke");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "poke-left", "buffered poke plays when the look ends");
eq(S().queued, null, "buffer drained on play");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "idle", "return to idle after buffered poke");
T.poke("left"); advance(FWD);
eq(S().current, "poke-left", "poke from idle plays");
eq(T.poke("right"), true, "second poke buffers behind the playing poke");
eq(T.poke("nose"), false, "third poke drops (queue depth 1 full)");
eq(S().queued, "poke-right", "buffer holds exactly one poke");
ok(S().dropped >= 1, "drops counted (got " + S().dropped + ")");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "poke-right", "buffered poke-right plays after poke-left");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "idle", "return to idle after the buffered chain");

/* zones at full-bleed 1280x800 */
function pd(x, y) { w.win.fire("pointerdown", { target: { closest: () => null }, clientX: x, clientY: y }); }
function endActive() { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); advance(FWD); }
pd(640, 160); advance(FWD); eq(S().current, "poke-top", "forehead zone -> poke-top"); endActive();
pd(627, 400); advance(FWD); eq(S().current, "poke-nose", "nose box -> poke-nose"); endActive();
pd(563, 400); advance(FWD); eq(S().current, "poke-left", "screen-left cheek -> poke-left"); endActive();
pd(717, 400); advance(FWD); eq(S().current, "poke-right", "screen-right cheek -> poke-right"); endActive();

/* ambient via bridge (hero-calm: ambient stays disarmed for the
   FULL 75s spacing window after a poke, plus the 5s post-spoke
   cooldown). The ambient TIMER (random 75-150s) may legitimately
   fire during the long advance and start an ambient spoke on its
   own; if so, drain that spoke and re-arm past the cooldown
   before the direct call. */
advance(80000);
for (let i = 0; i < 4 && S().bridging; i++) advance(1200); /* settle any in-flight bridge (family rotation / timer-fired ambient) */
if (S().current !== "idle") { endActive(); advance(6000); }
for (let i = 0; i < 4 && S().bridging; i++) advance(1200); /* settle the bridge home from the drain */
const pick = T.ambientNow();
ok(["look-down", "look-up", "look-left", "look-right", "smirk", "stare", "cock", "nod", "laugh"].includes(pick), "ambient pick valid (hero-straight pool: the full nine, all straight-base)");
advance(FWD); eq(S().current, pick, "ambient plays via bridge");
eq(T.ambientNow(), null, "ambient blocked while busy");
endActive();

/* hero-straight rest state: the hub is the playing idle loop.
   It loops natively, so no "ended" handler rides it: a stray
   "ended" event on either element changes nothing (the loop
   neither advances nor parks), and the rotation index stays
   pinned at 0 for the one-segment sequence. */
eq(S().hubSeg, "idle", "rest: hub segment is the plain idle state (got " + S().hubSeg + ")");
eq(S().playing, true, "rest: the idle clip is playing at rest (hero-straight)");
ok(S().onA !== S().onB, "rest: exactly one video on at rest (hero-straight)");
eq(S().restIdx, 0, "rest: rotation index stays 0 for a one-segment sequence (got " + S().restIdx + ")");
eq(S().stillOn, false, "rest: the still is down over the idle loop (hero-straight)");
eq(S().stillSrc, "android-darek-straight-poster.webp", "rest: still is the straight poster");
const segBefore = S().hubSeg, idxBefore = S().restIdx;
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().hubSeg, segBefore, "rest: a stray 'ended' does not move the hub");
eq(S().current, "idle", "rest: logical state stays idle in hub");
eq(S().restIdx, idxBefore, "rest: rotation index unchanged by stray 'ended'");
eq(S().stillOn, false, "rest: still stays down after stray 'ended'");
eq(S().playing, true, "rest: the loop keeps playing after stray 'ended'");

/* aim table at full-bleed geometry */
const expectZ = [1.36, 1.46, 1.57, 1.67, 1.78, 1.88, 1.98, 2.09];
w.links.forEach((a, i) => {
  const s = T.aimFor(a);
  ok(s && Math.abs(s.z - expectZ[i]) < 0.011, "aim Z item " + (i + 1) + " (got " + (s && s.z) + ")");
});

/* menu: anchor item flow */
let kitHits = 0;
w.links[7].addEventListener("click", () => { kitHits++; });
w.links[1].fire("click", clickEv(w.links[1]));
advance(FWD); /* bridge swap; start hook fires */
eq(S().current, "reach-poke", "menu click -> reach-poke via bridge");
advance(1800);
ok(w.links[1].classList.contains("ah-pressed"), "pressed fires at contact timestamp");
w.links[1].fire("click", clickEv(w.links[1])); /* extra click ignored */
endActive();
advance(400);
eq(w.locationStub._href, "news.html", "page item navigates after poke");
eq(w.locationStub._n, 1, "exactly one navigation");
ok(w.els["ah-window"] !== null, "sanity");

/* world 2: anchor + contact flows */
now = 0; timers = [];
w = buildWorld(); T = loadPlayer(w); S = () => T.state();
advance(4600);
w.links[0].fire("click", clickEv(w.links[0]));
advance(FWD);
eq(S().current, "reach-poke", "anchor click -> reach-poke");
endActive();
ok(w.work._scrolled && w.work._scrolled.behavior === "smooth", "anchor smooth-scrolls after poke");
eq(w.locationStub._n || 0, 0, "anchor does not navigate");
/* contact: kit handler suppressed during reach, replayed after */
let kit2 = 0;
w.links[7].addEventListener("click", () => { kit2++; });
w.links[7].fire("click", clickEv(w.links[7]));
eq(kit2, 0, "contact: kit handler suppressed during reach");
advance(FWD); endActive();
eq(kit2, 1, "contact: click replayed into kit handler after poke");

/* world 3: clips not ready -> fade-only fallback */
now = 0; timers = [];
w = buildWorld(); T = loadPlayer(w); S = () => T.state();
w.links[1].fire("click", clickEv(w.links[1]));
advance(400);
eq(w.locationStub._href, "news.html", "fallback: fade-only navigation when clips not ready");

/* ================= world 4: hero-regen contracts =================
   Live-watch evidence (Dec 2, Darek's Chrome): ghost frame, look-up
   chaining after pokes, dead left cheek, invisible reach-poke. */
now = 0; timers = [];
w = buildWorld(); T = loadPlayer(w); S = () => T.state();
advance(4600); /* preload -> clipsReady */
function endActive4() { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); advance(FWD); }
function pd4(x, y) { w.win.fire("pointerdown", { target: { closest: () => null }, clientX: x, clientY: y }); }

/* GHOST: video visibility is binary — at no sampled instant are both
   videos on; the swap happens under the opaque still; the outgoing
   video is frozen from the moment the bridge starts */
T.poke("left");
eq(S().stillOn, true, "ghost: still rises at bridge start");
eq(S().playing, false, "ghost: outgoing video frozen at bridge start");
ok(!(S().onA && S().onB), "ghost: never both videos on (bridge start)");
advance(500);
ok(!(S().onA && S().onB), "ghost: never both videos on (mid-bridge)");
advance(1000);
eq(S().current, "poke-left", "ghost: poke playing after swap");
ok(S().onA !== S().onB, "ghost: exactly one video on after swap");
eq(S().stillOn, false, "ghost: still settled over the incoming clip");
eq(S().outPaused, true, "ghost: outgoing video stays paused after swap");
endActive4();
eq(S().current, "idle", "ghost: clean return to idle");

/* REPLAY + UNIFIED REST: a poke returns through the poster
   bridge to the idle loop — the bridge still it crosses is the
   straight poster and the loop it lands on is the straight
   base's own neutral frame, so the return lands on the same
   face it left (the family build landed on a rotating redrawn
   variant instead; that landing was Darek's "shifting and
   fading back"). A stray "ended" at rest is a no-op (the hub
   loops natively and carries no ended handler); ambient may
   not fire inside the full 75s post-poke spacing window and
   re-arms after it */
T.poke("left"); advance(FWD);
eq(S().current, "poke-left", "replay: poke plays from the hub");
endActive4();
eq(S().hubSeg, "idle", "replay: post-poke hub is the plain idle state (hero-best)");
eq(S().playing, true, "replay: the idle loop resumes after the poke (hero-straight)");
ok(S().onA !== S().onB, "replay: exactly one video on after poke (hero-straight)");
eq(S().stillOn, false, "replay: the still is down after the poke (hero-straight)");
eq(S().stillSrc, "android-darek-straight-poster.webp", "replay: the bridge still is the straight poster (hero-straight)");
eq(S().restIdx, 0, "replay: rotation index stays 0 (got " + S().restIdx + ")");
const rSeg = S().hubSeg, rIdx = S().restIdx;
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().hubSeg, rSeg, "replay: a stray 'ended' does not move the hub");
eq(S().stillOn, false, "replay: still stays down after stray 'ended'");
eq(S().restIdx, rIdx, "replay: rotation index unchanged by stray 'ended'");
eq(T.ambientNow(), null, "replay: ambient disarmed inside the post-poke spacing window");
advance(80000); /* spacing window lapses */
for (let i = 0; i < 4 && S().bridging; i++) advance(1200); /* settle any in-flight bridge (family rotation / timer-fired ambient) */
if (S().current !== "idle") { endActive4(); advance(6000); } /* drain a timer-fired ambient if one raced in */
for (let i = 0; i < 4 && S().bridging; i++) advance(1200); /* settle the bridge home from the drain */
const pick4 = T.ambientNow();
ok(pick4 !== null, "replay: ambient re-arms after the spacing window");
advance(FWD);
eq(S().current, pick4, "replay: ambient plays after the window");
endActive4();
eq(S().current, "idle", "replay: back to the calm hub after ambient");

/* LEFT CHEEK: a click landing during a playing look buffers and the
   poke plays when the look ends (the dead-cheek watch scenario).
   Hero-animated: hover no longer starts the look, so the scenario
   stages it through the test surface; the buffer mechanism it
   proves is unchanged. */
T.look("left"); advance(FWD);
eq(S().current, "look-left", "cheek: look playing (staged via the test surface)");
pd4(563, 400); /* screen-left cheek coords */
eq(S().queued, "poke-left", "cheek: click during the look buffers as poke-left");
eq(S().current, "look-left", "cheek: look finishes first");
endActive4();
eq(S().current, "poke-left", "cheek: buffered poke-left plays after the look");
endActive4();
eq(S().current, "idle", "cheek: back to idle");

/* REACH: a menu click during an in-flight bridge preempts it (the
   reach starts fast, not seconds later), and navigation is gated on
   the contact timestamp */
T.look("left"); /* start a spoke bridge and do not let it settle */
eq(S().bridging, true, "reach: a bridge is in flight at click time");
const clickAt = now;
w.links[1].fire("click", clickEv(w.links[1]));
advance(1000);
eq(S().current, "reach-poke", "reach: reach clip starts promptly despite the in-flight bridge");
ok(S().reach.startedAt > 0 && S().reach.startedAt - clickAt <= 1000, "reach: clip start <=1s after click (got " + (S().reach.startedAt - clickAt) + "ms)");
eq(S().reach.contactAt - S().reach.startedAt, 1800, "reach: contact anchored to clip start + 1800ms");
eq(w.locationStub._n || 0, 0, "reach: no navigation before contact");
advance(1800);
ok(w.links[1].classList.contains("ah-pressed"), "reach: pressed fires at the contact timestamp");
eq(w.locationStub._n || 0, 0, "reach: still no navigation at contact (clip not ended)");
endActive4();
advance(400);
eq(w.locationStub._href, "news.html", "reach: navigation proceeds after contact + clip end");
ok(now >= S().reach.contactAt, "reach: navigation timestamp is at/after the contact timestamp");

/* ================= static checks: files, durations, CSS, HTML ================= */
const clips = ["idle", "idle-b", "idle-c", "look-left-pp", "look-right-pp", "poke-left", "poke-right", "poke-nose", "poke-top", "look-down", "look-up", "smirk", "reach-poke", "laugh", "stare", "cock", "nod"];
clips.forEach(c => ok(fs.existsSync(ROOT + "/assets/video/hero-clips/" + c + ".mp4"), "file exists " + c));
function dur(f) { return parseFloat(cp.execSync("ffprobe -v error -show_entries format=duration -of csv=p=0 " + f).toString()); }
clips.forEach(c => {
  if (c === "idle" || c === "idle-b" || c === "idle-c") return; /* hub files: not spokes, the ~3s spoke cap does not apply (sane-duration checks below) */
  const d = dur(ROOT + "/assets/video/hero-clips/" + c + ".mp4");
  ok(d <= 3.55, "duration cap " + c + " (got " + d + ")");
});
/* hero-straight: idle is the live rest — the wide2 ping-pong
   build, a 20s native loop whose wrap is frame-identical. The
   real-base idle builds (idle-b / idle-c) stay on disk dormant;
   their durations just need to stay sane. */
(function () { const d = dur(ROOT + "/assets/video/hero-clips/idle.mp4"); ok(d > 19 && d <= 21, "rest: the unified idle is the 20s ping-pong loop (got " + d + ")"); })();
["idle-b", "idle-c"].forEach(c => {
  const d = dur(ROOT + "/assets/video/hero-clips/" + c + ".mp4");
  ok(d > 3 && d <= 6.5, "dormant real-base build duration sane " + c + " (got " + d + ")");
});
/* hero-straight: the resting still's contract — the aligned
   straight poster is the bridge still, the load-in face and
   the fallback rest (asserted in the HTML/JS checks below),
   and it exists. */
ok(fs.existsSync(ROOT + "/assets/photos/android-darek-straight-poster.webp"), "rest: the straight poster exists (it is the resting still)");
const css = fs.readFileSync(ROOT + "/assets/pass3.css", "utf8");
ok(css.includes("width:100vw"), "CSS: hero window 100vw full-bleed");
ok(css.includes("max-width:none"), "CSS: pagew cap overridden");
ok(css.includes("#ah-still"), "CSS: poster bridge still rule");
ok(css.includes(".ah-blend"), "CSS: bottom blend strip");
ok(css.includes("@property --ah-edge"), "CSS: ambient edge var registered");
ok(css.includes("clip-path:polygon(16px 0"), "CSS: menu chamfered clip-path");
ok(css.includes("clip-path:polygon(0 0,calc(100% - 16px) 0"), "CSS: dialog mirrored chamfer");
ok(css.includes("backdrop-filter:blur(10px)"), "CSS: glass backdrop blur (visual-fix 10px)");
ok(css.includes("brightness(.52)"), "CSS: backdrop brightness carries the darkening (transparent plates)");
ok(css.includes("#ah-gaze"), "CSS: smooth-gaze wrapper rule");
ok(css.includes("ah-glitch-anim"), "CSS: micro-glitch keyframes");
ok(css.includes(".ah-dip"), "CSS: transition dip rule");
ok(css.includes("opacity .45s"), "CSS: 450ms crossfades");
const vidRule = (css.match(/\.ah-vid\{[^}]*\}/) || [""])[0];
ok(!vidRule.includes("transition"), "CSS: .ah-vid has NO opacity transition (binary visibility — no video->video crossfade, hero-regen)");
const stillRule = (css.match(/#ah-still\{[^}]*\}/) || [""])[0];
ok(stillRule.includes("opacity .45s"), "CSS: #ah-still keeps the 450ms fade (the only crossfade in the player)");
ok(css.includes("--sheen-x"), "CSS: specular sheen vars");
ok(css.includes("drop-shadow(0 0 6px"), "CSS: luminous edge glow follows clip");
ok(!css.includes(".ah-hud"), "CSS: no ah-hud rules remain");
ok(css.includes("z-index:5"), "CSS: overlays above video/still");
ok(css.includes(".ah-tag-link"), "CSS: tagline link affordance");
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
ok(html.includes('id="ah-still"'), "HTML: still img present");
ok(html.includes('id="ah-still" class="ah-on" src="assets/photos/android-darek-straight-poster.webp"'), "HTML: the straight poster is the resting layer, up by default (hero-straight)");
ok(!html.includes('src="assets/video/hero-clips/idle.mp4"'), "HTML: markup loads no rest clip (idle-likeness)");
ok(html.includes('id="ah-gaze"'), "HTML: gaze wrapper present");
ok(html.includes('poster="assets/photos/android-darek-straight-poster.webp"'), "HTML: video poster is the straight poster (hero-straight)");
ok(html.includes('class="ah-blend"'), "HTML: blend div present");
ok(!html.includes('id="ah-status"'), "HTML: STATUS readout removed");
ok(!html.includes('id="ah-mode"'), "HTML: MODE readout removed");
ok(!html.includes("ah-hud"), "HTML: no ah-hud plates remain");
ok(!html.includes("DAREK ANDERSON // EST. 2026</div>"), "HTML: name plate removed");
ok(!html.includes('<p id="ah-line">I turn ideas'), "HTML: killed tagline out of the slot");
ok(!html.includes("'I turn ideas into things that"), "HTML: killed line out of headline rotation");
const js = fs.readFileSync(ROOT + "/assets/android-hero.js", "utf8");
ok(!js.includes('getElementById("ah-status")') && !js.includes('getElementById("ah-mode")'), "JS: no reads of removed readouts");
ok(js.includes("clampAmbient") && js.includes("sampleAmbient"), "JS: ambient sampler present");
ok(js.includes("AMBIENT_MIN_MS=75000") && js.includes("AMBIENT_MAX_MS=150000"), "JS: ambient spacing constants are 75s/150s (hero-calm)");
ok(js.includes("AMBIENT_MIN_MS+Math.random()*(AMBIENT_MAX_MS-AMBIENT_MIN_MS)"), "JS: ambient arm draws from the 75-150s window");
ok(!js.includes("glitchLoop"), "JS: the randomized glitch scheduler is gone (hero-calm)");
ok(!js.includes("Math.random()<0.3"), "JS: no glitch rides bridge transitions (hero-calm)");
ok(js.includes('REST_SEQ=["idle"]'), "JS: REST_SEQ is the single unified segment (hero-straight)");
ok(js.includes("FAMILY_ON=true"), "JS: the video rest gate is ON — the unified idle plays (hero-straight)");
ok(js.includes('AMBIENT=[["look-down",3],["look-up",3],["look-left",3],["look-right",3],["smirk",3],["stare",2],["cock",2],["nod",2],["laugh",1]]'), "JS: ambient pool is the full nine, all straight-base (hero-straight)");
ok(js.includes('"look-up",3'), "JS: look-up is back in the ambient pool (hero-straight)");
ok(js.includes('new:"assets/photos/android-darek-straight-poster.webp"'), "JS: bridge/rest still is the straight poster (hero-straight)");
ok(js.includes("TAGLINE_LINES"), "JS: TAGLINE_LINES list present");
ok(!js.includes("armed robot dogs in Haiti"), "JS: removed tagline line absent (Darek's removal)");
ok(/var TAGLINE_LINES=\[\s*\];/.test(js), "JS: TAGLINE_LINES is the empty list (Darek's removal)");
ok(/TAGLINE_LINES\.length\)\{[^}]*display="none"/.test(js.replace(/\s+/g, " ")), "JS: empty list hides slot");
ok(fs.existsSync(ROOT + "/assets/photos/android-darek-straight-poster.webp"), "poster file exists");
/* still-life statics: the layer files exist, the markup carries the
   stack inside #ah-gaze, the CSS carries the layer rules, and the
   JS carries the life module (1.020 breath ceiling, 8s breath;
   the gaze-driven parallax is retired at zero offset,
   hero-animated). hero-straight: the layers are the straight
   poster's own split (same method), so the stack composites the
   straight still, never the photograph. */
ok(fs.existsSync(ROOT + "/assets/photos/android-straight-backdrop.webp"), "life: straight backdrop plate exists");
ok(fs.existsSync(ROOT + "/assets/photos/android-straight-subject.webp"), "life: straight subject cutout exists");
ok(html.includes('id="ah-life"'), "HTML: living stack present");
ok(html.includes('id="ah-life-bg" src="assets/photos/android-straight-backdrop.webp"'), "HTML: backdrop layer wired");
ok(html.includes('src="assets/photos/android-straight-subject.webp"'), "HTML: subject layer wired");
ok(css.includes("#ah-life"), "CSS: living stack rule");
ok(css.includes("#ah-life-breath"), "CSS: breath layer rule (low origin)");
ok(js.includes("function setLife") && js.includes("function lifeStep"), "JS: life module present");
ok(js.includes("0.02*lifeAmp"), "JS: breath ceiling is 1.020 (hero-life strengthened)");
ok(!js.includes("gz.") && !js.includes("function evalZone") && !js.includes("GAZE_ROT") && !js.includes("zoneCand"), "JS: gaze state, zone-entry eval and gaze constants are deleted (hero-animated)");
ok(js.includes("lifePar stays {0,0}"), "JS: life parallax retired at zero offset (hero-animated)");
ok(js.includes("setLife(false)") && js.includes("setLife(true)"), "JS: bridges drop the stack, rest restores it");

console.log("PASS " + PASS + " FAIL " + FAIL);
process.exit(FAIL ? 1 : 0);
