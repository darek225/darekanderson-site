#!/usr/bin/env node
/* NOTES 95 capture tool: serves this worktree to sandboxed Chromium via
   Fetch interception, screenshots notes.html at desktop + 390px, samples
   the bg canvas behind text for contrast facts, dumps computed styles.
   Usage: node notes95-capture.js <before|after> */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const LABEL = process.argv[2] || "after";
const OUT = path.join(ROOT, "notes95-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
fs.mkdirSync("/tmp/chr-n95-" + LABEL, { recursive: true });
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-n95-" + LABEL],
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
async function shot(name, clip) {
  const params = { format: "png" };
  if (clip) { params.clip = clip; params.captureBeyondViewport = false; }
  const res = await send("Page.captureScreenshot", params);
  fs.writeFileSync(path.join(OUT, name), Buffer.from(res.data, "base64"));
}
const FACTS = `(() => {
  const out = {};
  out.bgTest = window.__bgTest ? { mode: window.__bgTest.mode, count: window.__bgTest.count() } : null;
  out.overflowX = document.documentElement.scrollWidth - window.innerWidth;
  const fb = document.querySelector(".filter-btn");
  if (fb) { const cs = getComputedStyle(fb); out.filterBtn = { bg: cs.backgroundColor, color: cs.color, shadow: cs.boxShadow, border: cs.borderTopColor + "/" + cs.borderTopWidth, font: cs.fontFamily }; }
  const fbp = document.querySelector('.filter-btn[aria-pressed="true"]');
  if (fbp) { const cs = getComputedStyle(fbp); out.filterBtnPressed = { bg: cs.backgroundColor, color: cs.color, shadow: cs.boxShadow }; }
  const tb = document.querySelector(".n95-taskbar");
  out.taskbar = tb ? { h: tb.getBoundingClientRect().height } : null;
  const clk = document.getElementById("n95-clock");
  out.clock = clk ? clk.textContent : null;
  /* brightest bg-canvas pixel behind the chapter title + behind first note text */
  function brightest(sel) {
    const el = document.querySelector(sel); const cv = document.getElementById("bg-canvas");
    if (!el || !cv) return null;
    const rc = el.getBoundingClientRect();
    const c2 = document.createElement("canvas");
    c2.width = Math.max(2, Math.floor(rc.width)); c2.height = Math.max(2, Math.floor(rc.height));
    const g = c2.getContext("2d", { willReadFrequently: true });
    g.drawImage(cv, rc.left, rc.top, rc.width, rc.height, 0, 0, c2.width, c2.height);
    const d = g.getImageData(0, 0, c2.width, c2.height).data;
    let max = 0, sum = 0, n = 0; const lums = [];
    for (let i = 0; i < d.length; i += 4) { const lum = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; if (lum > max) max = lum; sum += lum; n++; lums.push(lum); }
    lums.sort((a, b) => a - b);
    return { maxLum255: Math.round(max), p999Lum255: Math.round(lums[Math.floor(lums.length * 0.999)]), meanLum255: Math.round(sum / n) };
  }
  out.behindTitle = brightest(".chapter-title");
  out.behindNote = brightest(".notes-list .note p");
  function relLum(r, g, b) { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
  function contrast(fg, bgLum255) { const L1 = relLum(fg[0], fg[1], fg[2]); const bg = bgLum255 / 255; const L2 = bg <= 0.03928 ? bg / 12.92 : Math.pow((bg + 0.055) / 1.055, 2.4); return Math.round(((Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05)) * 100) / 100; }
  if (out.behindTitle) { out.titleVsBrightestStar = contrast([255, 255, 0], out.behindTitle.maxLum255); out.titleVsP999 = contrast([255, 255, 0], out.behindTitle.p999Lum255); }
  if (out.behindNote) { out.noteTextVsBrightestStar = contrast([255, 255, 255], out.behindNote.maxLum255); out.noteTextVsP999 = contrast([255, 255, 255], out.behindNote.p999Lum255); }
  out.silverContrast = contrast([0, 0, 0], 192);
  return out;
})()`;
(async () => {
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  /* desktop */
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/notes.html" });
  await sleep(2600);
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); window.scrollTo(0, 0); return true; })()`);
  await sleep(300);
  await shot(LABEL + "-desktop.png");
  await shot(LABEL + "-stars-region.png", { x: 0, y: 0, width: 720, height: 460, scale: 1 });
  await evalJs(`(() => { const g = document.querySelector(".n95-group"); if (g) g.scrollIntoView({ block: "center" }); return true; })()`);
  await sleep(400);
  await shot(LABEL + "-group.png");
  let facts = await evalJs(FACTS);
  /* press a filter to check filtering still works + pressed state */
  await evalJs(`document.querySelector('.filter-btn[data-filter="ai"]').click(); "ok"`);
  await sleep(400);
  facts.afterFilterClick = await evalJs(`(() => { const vis = [...document.querySelectorAll(".note[data-tags]")].filter(n => !n.classList.contains("is-filtered-out")).length; const tot = document.querySelectorAll(".note[data-tags]").length; return { visible: vis, total: tot, status: (document.getElementById("notes-filter-status") || {}).textContent || "" }; })()`);
  await shot(LABEL + "-filtered.png");
  /* start menu (after only; harmless if absent) */
  await evalJs(`window.scrollTo(0, 0); "ok"`);
  await sleep(300);
  const menuState = await evalJs(`(() => { const b = document.getElementById("n95-start-btn"); if (!b) return null; b.click(); const m = document.getElementById("n95-start-menu"); return m ? { hidden: m.hidden, items: m.querySelectorAll("a").length } : null; })()`);
  facts.startMenu = menuState;
  if (menuState) { await sleep(300); await shot(LABEL + "-startmenu.png"); }
  /* mobile */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send("Page.navigate", { url: "http://site.local/notes.html" });
  await sleep(2200);
  await shot(LABEL + "-390.png");
  facts.mobile = await evalJs(`(() => ({ overflowX: document.documentElement.scrollWidth - window.innerWidth, taskbarH: (document.querySelector(".n95-taskbar") || { getBoundingClientRect: () => ({ height: 0 }) }).getBoundingClientRect().height }))()`);
  fs.writeFileSync(path.join(OUT, LABEL + "-facts.json"), JSON.stringify(facts, null, 2));
  console.log(JSON.stringify(facts, null, 2));
  child.kill();
  process.exit(0);
})().catch(e => { console.error("CAPTURE FAIL", e.message); child.kill(); process.exit(1); });
