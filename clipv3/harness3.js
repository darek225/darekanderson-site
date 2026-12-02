/* Hero-feel harness: input discipline (stress), smooth gaze, zone
   entry + cooldown, ambient weights/cooldown/no-repeat, glitch rules.
   Run: node clipv3/harness3.js */
"use strict";
const fs = require("fs"), vm = require("vm");
const ROOT = require("path").join(__dirname, "..");
let PASS = 0, FAIL = 0;
function ok(cond, name) { if (cond) { PASS++; } else { FAIL++; console.log("FAIL:", name); } }
function eq(a, b, name) { ok(a === b, name + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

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
function classList(el) {
  const s = new Set((el._cls || "").split(/\s+/).filter(Boolean));
  return { add: c => { s.add(c); el._cls = [...s].join(" "); },
           remove: c => { s.delete(c); el._cls = [...s].join(" "); },
           contains: c => s.has(c), _set: s };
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
const WIN = { left: 0, top: 0, width: 1280, height: 800, right: 1280, bottom: 800 };
function buildWorld() {
  const els = {};
  const win = makeEl("div"); win._rect = WIN; els["ah-window"] = win;
  const screen = makeEl("div"); screen._rect = WIN; els["ah-screen"] = screen;
  const gaze = makeEl("div"); els["ah-gaze"] = gaze;
  const va = makeEl("video"); va._src = "assets/video/hero-clips/idle.mp4"; va.readyState = 4; va.duration = 3; va._cls = "ah-vid ah-on"; va.classList = classList(va); els["ah-vid-a"] = va;
  const vb = makeEl("video"); vb._cls = "ah-vid"; vb.classList = classList(vb); els["ah-vid-b"] = vb;
  const still = makeEl("img"); els["ah-still"] = still;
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
  const winListeners = {};
  const sandbox = {
    document: documentStub, window: null, navigator: {},
    setTimeout: fakeSetTimeout, clearTimeout: fakeClear, setInterval: fakeSetInterval, clearInterval: fakeClear,
    requestAnimationFrame: () => 0, Date: { now: () => now }, Math, console
  };
  sandbox.window = {
    matchMedia: () => ({ matches: false }),
    addEventListener(t, f) { (winListeners[t] = winListeners[t] || []).push(f); },
    fireWindow(t, ev) { for (const f of (winListeners[t] || []).slice()) f(ev); },
    location: locationStub, innerWidth: 1280, innerHeight: 800
  };
  sandbox.window.window = sandbox.window;
  vm.createContext(sandbox);
  return { els, win, screen, gaze, va, vb, still, dialog, links, locationStub, sandbox };
}
function loadPlayer(w) {
  const src = fs.readFileSync(ROOT + "/assets/android-hero.js", "utf8");
  vm.runInContext(src, w.sandbox, { filename: "android-hero.js" });
  return w.sandbox.window.__androidTest;
}
const FWD = 1500;
let errors = 0;
function guard(fn) { try { fn(); } catch (e) { errors++; console.log("ERROR:", e && e.message); } }

/* ================= world 1: stress + gaze + zone + glitch ================= */
now = 0; timers = [];
let w = buildWorld();
let T = loadPlayer(w);
let S = () => T.state();
advance(4600); /* preload -> clipsReady */

/* --- STRESS: 30 rapid clicks + 200 pointermoves in one burst --- */
for (let i = 0; i < 30; i++) {
  guard(() => w.win.fire("pointerdown", { target: { closest: () => null }, clientX: 563, clientY: 400 }));
}
eq(S().spokesStarted, 1, "stress: exactly 1 spoke started from 30 rapid clicks");
eq(S().dropped, 28, "stress: 28 clicks dropped (queue depth 1 buffers exactly one)");
eq(S().queued, "poke-left", "stress: the second click is buffered, not dropped");
ok(w.screen.classList.contains("ah-dip"), "stress: transition dip applied at bridge start");
for (let i = 0; i < 200; i++) {
  const x = Math.floor(Math.random() * 1280), y = Math.floor(Math.random() * 800);
  guard(() => w.win.fire("pointermove", { target: { closest: () => null }, clientX: x, clientY: y }));
  guard(() => w.sandbox.window.fireWindow("pointermove", { clientX: x, clientY: y }));
}
guard(() => T.step(3));
eq(errors, 0, "stress: zero JS errors across 30 clicks + 200 moves");
advance(FWD);
eq(S().current, "poke-left", "stress: the single spoke is the first click's poke");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "poke-left", "stress: the buffered poke plays right after the first");
eq(S().spokesStarted, 2, "stress: exactly 2 spokes total from 30 clicks (1 played + 1 buffered)");
eq(S().queued, null, "stress: buffer drained");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "idle", "stress: back to idle, no backlog fired");
eq(S().spokesStarted, 2, "stress: still exactly 2 spokes after settling");

/* --- GAZE: lerp is smooth, bounded, converges --- */
w.sandbox.window.fireWindow("pointermove", { clientX: 0, clientY: 400 }); /* tx -> -1 */
let prev = T.gaze().x, maxStep = 0, mono = true, firstStep = 0, lastStep = 0;
const d0 = Math.abs(-1 - prev);
for (let i = 0; i < 80; i++) {
  T.step(1);
  const gx = T.gaze().x;
  const st = Math.abs(gx - prev);
  if (i === 0) firstStep = st;
  lastStep = st;
  maxStep = Math.max(maxStep, st);
  if (gx > prev + 1e-9) mono = false;
  prev = gx;
}
ok(mono, "gaze: monotone approach to target (no jumps/snapping)");
ok(maxStep <= 0.08 * d0 + 0.002, "gaze: per-frame step bounded by the 0.08 lerp (max " + maxStep.toFixed(3) + " vs bound " + (0.08 * d0).toFixed(3) + ")");
ok(lastStep < firstStep, "gaze: steps decay geometrically (first " + firstStep.toFixed(4) + ", last " + lastStep.toFixed(5) + ")");
ok(T.gaze().x < -0.99, "gaze: converges to cursor target (got " + T.gaze().x.toFixed(3) + ")");
const rotY = parseFloat(((w.gaze.style.transform || "").match(/rotateY\((-?[0-9.]+)deg\)/) || [])[1] || "0");
ok(rotY <= -2.49 && rotY >= -2.51, "gaze: wrapper transform reaches the -2.5deg rotateY cap (got " + rotY + ")");
w.sandbox.window.fireWindow("pointermove", { clientX: 640, clientY: 400 });
for (let i = 0; i < 80; i++) T.step(1);
ok(Math.abs(T.gaze().x) < 0.01, "gaze: recenters smoothly");

/* --- ZONE ENTRY: fires once on entry, cooldown blocks instant refire --- */
function endActive() { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); advance(FWD); }
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 640, clientY: 400 });
T.step(1); /* cursor to center first: the zone test below must be an ENTRY */
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 100, clientY: 400 }); /* fx .078 -> look-left zone */
T.step(1);
advance(FWD);
eq(S().current, "look-left", "zone: entering far-left fires look-left");
const droppedBefore = S().dropped;
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 1200, clientY: 400 }); /* jump to far-right */
T.step(2);
eq(S().current, "look-left", "zone: no refire while a look plays / inside cooldown");
endActive();
eq(S().current, "idle", "zone: back to idle");
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 640, clientY: 400 });
T.step(1); /* leave the zone so the next entry is an entry */
advance(1300); /* let the 1.2s zone cooldown lapse */
w.win.fire("pointermove", { target: { closest: () => null }, clientX: 1200, clientY: 400 });
T.step(1);
advance(FWD);
eq(S().current, "look-right", "zone: re-entry after cooldown fires look-right");
endActive();

/* --- GLITCH: fires on a window, cleans up, suppressed during reach --- */
advance(400); /* let any transition-ride glitch from the last bridge clear */
/* the randomized glitch LOOP may itself be mid-burst at this instant
   (glitchBusy) — retry across a few hundred ms before judging */
let gf = false;
for (let i = 0; i < 12 && !gf; i++) { gf = T.glitch(); if (!gf) advance(250); }
eq(gf, true, "glitch: fires while idle");
ok(w.dialog.classList.contains("ah-glitch"), "glitch: class applied to a window");
advance(300);
ok(!w.dialog.classList.contains("ah-glitch"), "glitch: class removed after the burst");
w.links[1].fire("click", clickEv(w.links[1])); /* start a reach */
advance(FWD);
eq(S().current, "reach-poke", "glitch test: reach running");
eq(T.glitch(), false, "glitch: suppressed during reach-poke");
endActive();
advance(500);
eq(w.locationStub._href, "news.html", "glitch test: reach still navigates cleanly");

/* ================= world 2: ambient (deterministic clock) =================
   Fresh world: total fake time stays under the ambient timer's first
   possible fire (init arm is 20-40s out; each finishSpoke re-arms), so
   no timer-fired ambient can race the manual checks. */
now = 0; timers = [];
w = buildWorld(); T = loadPlayer(w); S = () => T.state();
advance(4600); /* preload */
advance(6000); /* t=10600: past the 5s post-spoke cooldown baseline */
const p1 = T.ambientNow();
ok(p1 !== null, "ambient: fires after cooldown");
advance(FWD);
eq(S().current, p1, "ambient: pick plays");
endActive();
eq(T.ambientNow(), null, "ambient: blocked inside post-spoke cooldown");
advance(6000);
const p2 = T.ambientNow();
ok(p2 !== null && p2 !== p1, "ambient: never the same clip back-to-back (p1 " + p1 + ", p2 " + p2 + ")");
endActive();

/* --- AMBIENT WEIGHTS: laugh is rarest, <= 1 in 5 --- */
let laugh = 0; const N = 4000, counts = {};
const excluded = S().lastAmbient; /* pickAmbient always excludes the last-played clip */
for (let i = 0; i < N; i++) { const p = T.pickAmbient(); counts[p] = (counts[p] || 0) + 1; if (p === "laugh") laugh++; }
eq(counts[excluded] || 0, 0, "ambient weights: last-played clip excluded from picks");
ok(laugh / N <= 0.2, "ambient weights: laugh share <= 1/5 (got " + (laugh / N).toFixed(3) + ")");
ok(excluded === "laugh" || laugh > 0, "ambient weights: laugh does occur (unless it is the excluded last-played clip)");
["look-down", "look-up", "smirk", "stare", "cock", "nod"].filter(k => k !== excluded).forEach(k => ok(counts[k] > laugh, "ambient weights: " + k + " commoner than laugh"));

console.log("PASS " + PASS + " FAIL " + FAIL);
process.exit(FAIL ? 1 : 0);
