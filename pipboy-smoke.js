#!/usr/bin/env node
/* PIP-BOY UI smoke: serves this worktree to sandboxed Chromium via Fetch
   interception and drives the Fallout band's device interface with real
   CDP keyboard/mouse input: tab switching, list cursor walks, selection
   -> detail changes, the no-JS degradation state, 390px portrait, and
   reduced motion. Captures land in pipboy-captures/.
   Usage: node pipboy-smoke.js */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "pipboy-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };

/* the sandbox wrapper requires the profile dir to exist BEFORE spawn;
   it used to persist between runs, and a cleaned /tmp made every run
   exit silently — create it here, before the spawn below */
fs.mkdirSync("/tmp/chr-pip", { recursive: true });
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-pip"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (u.hostname === "site.local") {
    let rel = decodeURIComponent(u.pathname); if (rel.endsWith("/")) rel += "index.html";
    try { const data = fs.readFileSync(path.join(ROOT, rel)); body = data.toString("base64"); ct = MIME[path.extname(rel).toLowerCase()] || "application/octet-stream"; }
    catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
  } else { body = Buffer.from("").toString("base64"); ct = "text/css"; }
  send("Fetch.fulfillRequest", { requestId: p.requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: ct }], body }).catch(() => {});
}
r.on("data", chunk => {
  buf = Buffer.concat([buf, chunk]); let idx;
  while ((idx = buf.indexOf(0)) >= 0) {
    const msg = buf.slice(0, idx).toString("utf8"); buf = buf.slice(idx + 1);
    if (!msg.trim()) continue; const m = JSON.parse(msg);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
    else if (m.method === "Fetch.requestPaused") fulfill(m.params);
  }
});
async function evalJs(expr) {
  const out = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (out.exceptionDetails) throw new Error("page eval failed: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
  return out.result.value;
}
const sleep = ms => new Promise(r2 => setTimeout(r2, ms));
let pass = 0, fail = 0;
function ok(name, cond, extra) { if (cond) { pass++; console.log("PASS  " + name); } else { fail++; console.log("FAIL  " + name + (extra ? "  [" + extra + "]" : "")); } }
async function key(k, code, vk) {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code: code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code: code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await sleep(120);
}
async function clickEl(sel) {
  /* instant-center + rect-stability poll before clicking: the smooth
     scrollIntoView races the frame-starved compositor and a click at
     stale coordinates lands on whatever is passing by (intermittent
     "click row 0" failure, 2 of 3 runs) */
  await evalJs(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return false; const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2 + el.getBoundingClientRect().height / 2; window.scrollTo({ top: y, behavior: "instant" }); return true; })()`);
  let rect = null, prev = "";
  for (let i = 0; i < 10; i++) {
    await sleep(200);
    rect = await evalJs(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; const b = el.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })()`);
    if (!rect) break;
    const key = Math.round(rect.x) + "," + Math.round(rect.y);
    if (key === prev) break;
    prev = key;
  }
  if (!rect) throw new Error("no element " + sel);
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: rect.x, y: rect.y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: rect.x, y: rect.y, button: "left", clickCount: 1 });
  await sleep(200);
}
async function shot(name) {
  const s = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(s.data, "base64"));
}
/* instant jump for captures: the page's smooth scrollIntoView races the
   frame-starved sandbox compositor and shots land at the page top.
   Re-jump until the target's rect actually settles near the top —
   layout shifts (pane collapse, hero media) can move it after a jump. */
async function jumpTo(sel) {
  for (let i = 0; i < 6; i++) {
    const top = await evalJs(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); const y = el.getBoundingClientRect().top + window.scrollY - 60; window.scrollTo({ top: y, behavior: "instant" }); return el.getBoundingClientRect().top; })()`);
    await sleep(500);
    const now = await evalJs(`document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect().top`);
    if (Math.abs(now - 60) < 140) break;
  }
  await sleep(400);
}
const state = () => evalJs(`window.__pipTest ? window.__pipTest.state() : null`);

(async () => {
  fs.mkdirSync("/tmp/chr-pip", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(`!!(window.__pipTest && document.getElementById("pip-device"))`);
    if (ready) break; await sleep(500);
  }
  await sleep(800);
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`);
  await evalJs(`document.getElementById("doors").scrollIntoView()`);
  await sleep(500);

  /* --- initial state: STAT active, door I selected everywhere --- */
  let st = await state();
  ok("pip-on applied", st && st.on === true);
  ok("initial tab is STAT", st && st.tabName === "STAT", JSON.stringify(st));
  ok("initial door is 0", st && st.door === 0);
  ok("initial visible door is 0", st && st.visibleDoor === 0);
  ok("status bar names door I", st && /DOOR I/.test(st.status), st && st.status);
  ok("status clock is set", st && /\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}/.test(st.clock), st && st.clock);
  const panes0 = await evalJs(`["pip-pane-stat","pip-pane-items","pip-pane-data"].map(id => !document.getElementById(id).hidden)`);
  ok("only STAT pane visible", JSON.stringify(panes0) === "[true,false,false]", JSON.stringify(panes0));
  await jumpTo("#pip-device");
  await shot("01-stat.png");

  /* --- keyboard walk in the STAT list --- */
  await evalJs(`document.getElementById("pip-srow-0").focus()`);
  await key("ArrowDown", "ArrowDown", 40); st = await state();
  ok("STAT ArrowDown -> door 1", st.door === 1, JSON.stringify(st));
  const readout = await evalJs(`document.querySelector('.pip-readout-text:not([hidden])').textContent.slice(0, 40)`);
  ok("STAT readout follows selection", /founder partnerships/.test(readout), readout);
  await key("ArrowDown", "ArrowDown", 40); st = await state();
  ok("STAT ArrowDown -> door 2", st.door === 2);
  await key("ArrowUp", "ArrowUp", 38); st = await state();
  ok("STAT ArrowUp -> door 1", st.door === 1);
  await key("End", "End", 35); st = await state();
  ok("STAT End -> door 2", st.door === 2);
  await key("Home", "Home", 36); st = await state();
  ok("STAT Home -> door 0", st.door === 0);

  /* --- Enter in STAT opens the record in ITEMS --- */
  await evalJs(`document.getElementById("pip-srow-1").focus()`);
  await evalJs(`window.__pipTest.select(1)`);
  await evalJs(`document.getElementById("pip-srow-1").focus()`);
  await key("Enter", "Enter", 13); st = await state();
  ok("STAT Enter -> ITEMS tab", st.tabName === "ITEMS", JSON.stringify(st));
  ok("ITEMS keeps door 1 selected", st.door === 1 && st.visibleDoor === 1, JSON.stringify(st));
  const focusId = await evalJs(`document.activeElement && document.activeElement.id`);
  ok("focus moved to ITEMS row", focusId === "pip-row-1", focusId);
  await shot("02-items-door2.png");

  /* --- ITEMS list: arrows move the record; Enter focuses its CTA --- */
  await key("ArrowDown", "ArrowDown", 40); st = await state();
  ok("ITEMS ArrowDown -> door 2 record", st.door === 2 && st.visibleDoor === 2, JSON.stringify(st));
  await key("Enter", "Enter", 13);
  const focusTag = await evalJs(`document.activeElement && (document.activeElement.textContent || "").trim()`);
  ok("ITEMS Enter focuses the door CTA", focusTag === "FOLLOW ON X", focusTag);
  await shot("03-items-door3.png");

  /* --- mouse: click a row, click the DATA tab --- */
  await clickEl("#pip-row-0"); st = await state();
  ok("click row 0 -> door 0", st.door === 0 && st.visibleDoor === 0);
  await clickEl("#pip-tab-data"); st = await state();
  const panesD = await evalJs(`["pip-pane-stat","pip-pane-items","pip-pane-data"].map(id => !document.getElementById(id).hidden)`);
  ok("DATA tab shows only DATA pane", st.tabName === "DATA" && JSON.stringify(panesD) === "[false,false,true]", JSON.stringify(panesD));
  const logEntries = await evalJs(`document.querySelectorAll(".pip-entry").length`);
  ok("DATA log holds all 3 entries", logEntries === 3, "" + logEntries);
  await evalJs(`document.getElementById("pip-device").scrollIntoView()`);
  await sleep(300);
  await shot("04-data.png");

  /* --- tab keyboard: arrows across the tab row --- */
  await evalJs(`document.getElementById("pip-tab-data").focus()`);
  await key("ArrowLeft", "ArrowLeft", 37); st = await state();
  ok("tab ArrowLeft -> ITEMS", st.tabName === "ITEMS", JSON.stringify(st));
  await key("ArrowRight", "ArrowRight", 39); st = await state();
  ok("tab ArrowRight -> DATA", st.tabName === "DATA", JSON.stringify(st));
  await key("ArrowRight", "ArrowRight", 39); st = await state();
  ok("tab ArrowRight wraps -> STAT", st.tabName === "STAT", JSON.stringify(st));

  /* --- selection bar contrast spot-check (computed styles) --- */
  const selStyle = await evalJs(`(() => { const r = document.querySelector('.pip-row[aria-selected="true"]'); const cs = getComputedStyle(r); return { bg: cs.backgroundColor, fg: cs.color }; })()`);
  ok("selected row is bright bar / dark text", selStyle.bg === "rgb(125, 255, 138)" && selStyle.fg === "rgb(10, 18, 10)", JSON.stringify(selStyle));

  /* --- no-JS degradation: scripts disabled, everything stacked --- */
  await send("Emulation.setScriptExecutionDisabled", { value: true });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  for (let i = 0; i < 40; i++) {
    const there = await evalJs(`!!document.getElementById("pip-device")`).catch(() => false);
    if (there) break; await sleep(500);
  }
  await sleep(500);
  const nojs = await evalJs(`(() => ({
    on: document.getElementById("pip-device").classList.contains("pip-on"),
    panesHidden: ["pip-pane-stat","pip-pane-items","pip-pane-data"].map(id => document.getElementById(id).hidden),
    doorsHidden: [0,1,2].map(i => document.getElementById("pip-door-" + i).hidden),
    doorsVisible: [0,1,2].map(i => document.getElementById("pip-door-" + i).offsetParent !== null)
  }))()`);
  ok("no-JS: pip-on absent", nojs.on === false);
  ok("no-JS: no pane hidden", nojs.panesHidden.every(h => h === false), JSON.stringify(nojs.panesHidden));
  ok("no-JS: all doors visible", nojs.doorsVisible.every(v => v === true), JSON.stringify(nojs.doorsVisible));
  await send("Emulation.setScriptExecutionDisabled", { value: false });

  /* --- portrait 390px --- */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  for (let i = 0; i < 40; i++) { const ready = await evalJs(`!!window.__pipTest`); if (ready) break; await sleep(500); }
  await sleep(600);
  await evalJs(`(() => { const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`);
  const mob = await evalJs(`(() => { document.getElementById("doors").scrollIntoView(); const t = document.querySelector(".pip-tab"); return {
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    tabH: t.getBoundingClientRect().height,
    rowH: document.querySelector(".pip-row").getBoundingClientRect().height }; })()`);
  await sleep(400);
  ok("390px: no horizontal overflow", mob.overflow <= 0, "overflow=" + mob.overflow);
  ok("390px: tab target >= 44px", mob.tabH >= 43.5, "tabH=" + mob.tabH);
  ok("390px: row target >= 44px", mob.rowH >= 43.5, "rowH=" + mob.rowH);
  await jumpTo("#pip-device");
  await shot("05-portrait.png");

  /* --- reduced motion: clock set once, no transitions on rows --- */
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  for (let i = 0; i < 40; i++) { const ready = await evalJs(`!!window.__pipTest`); if (ready) break; await sleep(500); }
  await sleep(400);
  const rm = await evalJs(`(() => { const cs = getComputedStyle(document.querySelector(".pip-row")); return { td: cs.transitionDuration, clock: document.getElementById("pip-sb-clock").textContent }; })()`);
  ok("reduced motion: row transition collapsed (0s or the site-wide .001s cap in web2.css)", rm.td === "0s" || rm.td === "0.001s", rm.td);
  ok("reduced motion: clock still set", /\d{2}:\d{2}/.test(rm.clock), rm.clock);

  console.log("\nPIPBOY SMOKE: " + pass + " passed, " + fail + " failed");
  child.kill();
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
