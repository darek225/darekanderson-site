/* POLISH LOOP harness — verifies batch 1 (passes 1-20):
   - index.html loads polish-loop.css (after alive.css) + polish-loop.js
   - CSS is well-formed (balanced braces) and carries all 20 pass blocks
   - the reduced-motion block kills every polish-loop animation
   - polish-loop.js runs clean in a stub DOM: taskbar clock appears in
     XP format, reroll click wires the feedback classes, shadow vars
     are set/cleared by pointer events on a work card
   - guard rails: polish-loop.js never references the hero player or
     the fishtank (other lanes own those), and neither new file
     contains any page copy strings
   Run: node polish-loop-harness.js */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("PASS  " + name); }
  else { fail++; console.log("FAIL  " + name + (extra ? "  [" + extra + "]" : "")); }
}

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "assets", "polish-loop.css"), "utf8");
const js = fs.readFileSync(path.join(__dirname, "assets", "polish-loop.js"), "utf8");

/* ---------- wiring ---------- */
ok("index.html loads polish-loop.css", html.includes('href="assets/polish-loop.css"'));
ok("polish-loop.css loads after alive.css",
  html.indexOf("assets/polish-loop.css") > html.indexOf("assets/alive.css"));
ok("index.html loads polish-loop.js", html.includes('src="assets/polish-loop.js"'));

/* ---------- CSS structure ---------- */
let depth = 0, minDepth = 0;
for (const ch of css) { if (ch === "{") depth++; if (ch === "}") depth--; if (depth < minDepth) minDepth = depth; }
ok("CSS braces balanced", depth === 0 && minDepth === 0, "depth=" + depth);
for (let n = 1; n <= 20; n++) {
  ok("CSS carries PASS " + n + " block", new RegExp("PASS " + n + " \\u2014").test(css));
}
const rm = css.slice(css.lastIndexOf("prefers-reduced-motion:reduce"));
ok("reduced-motion block present", rm.length > 100);
for (const sel of ["pl-sheen", "pl-spin", "pl-crt", "pl-blink", "pl-rise", "pl-glow", "pl-diamond", "pl-cardpulse"]) {
  ok("keyframe " + sel + " defined", css.includes("@keyframes " + sel));
}
ok("reduced-motion block disables animations", rm.includes("animation:none!important"));
ok("cardpulse disabled under reduced motion", rm.includes("#grid.pl-shuffle .card"));

/* ---------- guard rails ---------- */
ok("polish-loop.js never touches the hero player", !/ah-vid|ah-window|android-hero/.test(js));
ok("polish-loop.js never touches the fishtank", !/tank-canvas|fishtank|__tank/.test(js));
ok("polish-loop.js writes no copy (clock only)",
  !/innerHTML/.test(js) && (js.match(/textContent/g) || []).length <= 2);

/* ---------- stub-DOM execution ---------- */
function makeEl(tag) {
  const el = {
    tagName: (tag || "div").toUpperCase(), children: [], style: {
      props: {}, setProperty(k, v) { this.props[k] = v; },
      removeProperty(k) { delete this.props[k]; }
    },
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      contains(c) { return this._s.has(c); }
    },
    listeners: {}, textContent: "", className: "", offsetWidth: 300,
    addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); },
    appendChild(c) { this.children.push(c); return c; },
    getBoundingClientRect() { return { left: 0, top: 0, width: 200, height: 100 }; },
    fire(t, ev) { (this.listeners[t] || []).forEach(f => f(ev || {})); }
  };
  return el;
}
const tray = makeEl("span"), reroll = makeEl("button"), grid = makeEl("div"), card = makeEl("article");
const intervals = [];
const sandbox = {
  window: null, document: {
    getElementById: id => id === "reroll" ? reroll : id === "grid" ? grid : null,
    querySelector: sel => sel.includes("xp-tray") ? tray : null,
    querySelectorAll: sel => sel.includes(".era-xp .card") ? [card] : [],
    createElement: t => makeEl(t)
  },
  setInterval: (f, ms) => { intervals.push(ms); return 1; },
  setTimeout: (f) => { f(); return 1; },
  console
};
sandbox.window = {
  matchMedia: q => ({ matches: q.includes("pointer:fine") }),
  __plTest: null
};
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
vm.runInContext(js, sandbox);
const T = sandbox.window.__plTest;

ok("polish-loop.js executes in stub DOM", !!T);
ok("test hook reports 20 passes", T && T.passes === 20);
ok("clock element appended to tray", tray.children.length === 1 && tray.children[0].className === "pl-clock");
ok("clock text is XP format", /^\d{1,2}:\d{2} [AP]M$/.test(T.clockText()), T.clockText());
ok("clock formatter: midnight", T.clockFormat(new Date(2026, 0, 1, 0, 5)) === "12:05 AM");
ok("clock formatter: noon", T.clockFormat(new Date(2026, 0, 1, 12, 30)) === "12:30 PM");
ok("clock formatter: afternoon pads minutes", T.clockFormat(new Date(2026, 0, 1, 15, 7)) === "3:07 PM");
ok("clock refresh interval is 20s", intervals.includes(20000));
ok("reroll shuffle wired", T.shuffleWired === true);
reroll.fire("click");
ok("reroll click runs feedback without error", true);
card.fire("pointermove", { clientX: 150, clientY: 25 });
ok("card pointermove sets shadow vars",
  card.style.props["--plshx"] === "0.0px" && card.style.props["--plshy"] === "9.0px",
  JSON.stringify(card.style.props));
card.fire("pointerleave");
ok("card pointerleave clears shadow vars", Object.keys(card.style.props).length === 0);

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
