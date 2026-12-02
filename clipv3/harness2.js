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
  const va = makeEl("video"); va._src = "assets/video/hero-clips/idle.mp4"; va.readyState = 4; va.duration = 20; va._cls = "ah-vid ah-on"; va.classList = classList(va); els["ah-vid-a"] = va;
  const vb = makeEl("video"); vb._cls = "ah-vid"; vb.classList = classList(vb); els["ah-vid-b"] = vb;
  const still = makeEl("img"); els["ah-still"] = still;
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

/* tagline: seeded line renders as a link, slot visible */
eq(w.dialog.style.display, "", "tagline slot visible with seeded line");
eq(w.line.children.length, 1, "tagline line has one child (the link)");
const tagA = w.line.children[0] || {};
eq(tagA.tagName, "A", "tagline renders as <a>");
eq(tagA.href, "https://x.com/nayibbukele/status/2121033839468306541", "tagline href exact");
eq(tagA.target, "_blank", "tagline opens in new tab");
eq(tagA.textContent, "They're deploying armed robot dogs in Haiti", "tagline text exact");
ok((tagA.className || "").includes("ah-tag-link"), "tagline link class ah-tag-link");

/* init */
eq(S().current, "idle", "init current=idle");
advance(4600); /* preload fallback timers -> clipsReady */
ok(T.log().join(" ").includes("spokes-preloaded"), "spokes preloaded");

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
eq(S().stillOn, true, "bridge: still fades in on look request");
eq(S().current, "idle", "bridge: still idle during fade-in");
advance(FWD);
eq(S().current, "look-left", "bridge: look-left playing after swap");
eq(S().src, "look-left-pp.mp4", "bridge: ping-pong file");
eq(S().stillOn, false, "bridge: still faded out over spoke");
eq(S().bridging, false, "bridge: bridge complete");
/* spoke end -> bridge home */
w.sandbox.window.__activeEl = null;
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
eq(S().stillOn, true, "exit bridge: still in at spoke end");
advance(FWD);
eq(S().current, "idle", "exit bridge: back on idle");

/* hero-feel state machine: hard lock — requests during a spoke are
   DROPPED, never queued, never interrupting (reach-poke excepted) */
T.look("right"); advance(FWD);
eq(S().current, "look-right", "look-right playing");
eq(T.poke("left"), false, "poke during a look is dropped");
eq(S().current, "look-right", "look uninterrupted by dropped poke");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "idle", "return to idle after look");
T.poke("left"); advance(FWD);
eq(S().current, "poke-left", "poke from idle plays");
eq(T.poke("right"), false, "poke during poke dropped, not queued");
eq(S().queued, null, "queue stays empty (drops, not queues)");
ok(S().dropped >= 2, "drops counted (got " + S().dropped + ")");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().current, "idle", "return to idle after spoke (no queued spoke fires)");

/* zones at full-bleed 1280x800 */
function pd(x, y) { w.win.fire("pointerdown", { target: { closest: () => null }, clientX: x, clientY: y }); }
function endActive() { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); advance(FWD); }
pd(640, 160); advance(FWD); eq(S().current, "poke-top", "forehead zone -> poke-top"); endActive();
pd(627, 400); advance(FWD); eq(S().current, "poke-nose", "nose box -> poke-nose"); endActive();
pd(563, 400); advance(FWD); eq(S().current, "poke-left", "screen-left cheek -> poke-left"); endActive();
pd(717, 400); advance(FWD); eq(S().current, "poke-right", "screen-right cheek -> poke-right"); endActive();

/* ambient via bridge (advance past the post-spoke cooldown first).
   The ambient TIMER (random 20-40s) may legitimately fire during the
   advances above and start an ambient spoke on its own; if so, drain
   that spoke and re-arm past the cooldown before the direct call. */
advance(6000);
if (S().current !== "idle") { endActive(); advance(6000); }
const pick = T.ambientNow();
ok(["look-down", "look-up", "smirk", "stare", "cock", "nod", "laugh"].includes(pick), "ambient pick valid (weighted pool)");
advance(FWD); eq(S().current, pick, "ambient plays via bridge");
eq(T.ambientNow(), null, "ambient blocked while busy");
endActive();

/* hero-cuts rest cycle: hub segments chain on "ended", no looping;
   the bridge still wears the incoming segment's base */
eq(S().hubSeg, "idle", "rest: starts on idle segment");
eq(S().stillSrc, "android-neutral.jpg", "rest: still wears new base on idle");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().hubSeg, "look-down", "rest: idle end advances to look-down");
eq(S().src, "look-down.mp4", "rest: look-down file playing");
eq(S().current, "idle", "rest: logical state stays idle in hub");
eq(S().stillSrc, "android-neutral-wide2.jpg", "rest: still swaps to old base for old segment");
(function () { const a = w.va.classList.contains("ah-on") ? w.va : w.vb; a.fire("ended"); })();
advance(FWD);
eq(S().hubSeg, "idle", "rest: look-down end advances back to idle");
eq(S().src, "idle.mp4", "rest: idle file playing again");
eq(S().stillSrc, "android-neutral.jpg", "rest: still swaps back to new base");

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

/* ================= static checks: files, durations, CSS, HTML ================= */
const clips = ["idle", "look-left-pp", "look-right-pp", "poke-left", "poke-right", "poke-nose", "poke-top", "look-down", "look-up", "smirk", "reach-poke", "laugh", "stare", "cock", "nod"];
clips.forEach(c => ok(fs.existsSync(ROOT + "/assets/video/hero-clips/" + c + ".mp4"), "file exists " + c));
function dur(f) { return parseFloat(cp.execSync("ffprobe -v error -show_entries format=duration -of csv=p=0 " + f).toString()); }
clips.forEach(c => {
  const d = dur(ROOT + "/assets/video/hero-clips/" + c + ".mp4");
  if (c === "idle") ok(Math.abs(d - 6.21) < 0.15, "idle segment 6.21s splice (hero-cuts rest cycle) (got " + d + ")");
  else ok(d <= 3.55, "duration cap " + c + " (got " + d + ")");
});
/* hero-cuts rest cycle: idle -> look-down -> idle -> look-up ->
   look-left -> look-right must run >= 15s before anything repeats */
const cyc = 2 * dur(ROOT + "/assets/video/hero-clips/idle.mp4")
  + dur(ROOT + "/assets/video/hero-clips/look-down.mp4")
  + dur(ROOT + "/assets/video/hero-clips/look-up.mp4")
  + dur(ROOT + "/assets/video/hero-clips/look-left-pp.mp4")
  + dur(ROOT + "/assets/video/hero-clips/look-right-pp.mp4");
ok(cyc >= 15, "rest cycle >= 15s before repeat (got " + cyc.toFixed(2) + "s)");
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
ok(css.includes("--sheen-x"), "CSS: specular sheen vars");
ok(css.includes("drop-shadow(0 0 6px"), "CSS: luminous edge glow follows clip");
ok(!css.includes(".ah-hud"), "CSS: no ah-hud rules remain");
ok(css.includes("z-index:5"), "CSS: overlays above video/still");
ok(css.includes(".ah-tag-link"), "CSS: tagline link affordance");
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
ok(html.includes('id="ah-still"'), "HTML: still img present");
ok(html.includes('id="ah-gaze"'), "HTML: gaze wrapper present");
ok(html.includes("android-neutral.jpg"), "HTML: neutral poster used");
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
ok(js.includes("TAGLINE_LINES"), "JS: TAGLINE_LINES list present");
ok(js.includes("armed robot dogs in Haiti"), "JS: seeded tagline present");
ok(/TAGLINE_LINES\.length\)\{[^}]*display="none"/.test(js.replace(/\s+/g, " ")), "JS: empty list hides slot");
ok(fs.existsSync(ROOT + "/assets/photos/android-neutral.jpg"), "poster file exists");

console.log("PASS " + PASS + " FAIL " + FAIL);
process.exit(FAIL ? 1 : 0);
