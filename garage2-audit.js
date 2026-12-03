#!/usr/bin/env node
/* GARAGE2 glitch-audit capture: serves this worktree to sandboxed Chromium
   via Fetch interception, screenshots story.html across widths, moods and
   interaction states, and dumps layout facts for the audit.
   Usage: node garage2-audit.js [outdir-name] */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, process.argv[2] || "garage2-audit-before");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff2": "font/woff2" };
let FONTCSS = "";
try {
  FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8")
    .replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m));
} catch (e) { console.log("no local font css:", e.message); }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-garage2"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (u.hostname === "fonts.googleapis.com") { body = Buffer.from(FONTCSS).toString("base64"); ct = "text/css"; }
  else if (u.hostname === "site.local" && u.pathname.startsWith("/__fonts/")) {
    try { const data = fs.readFileSync(path.join("/tmp/fonts", path.basename(u.pathname))); body = data.toString("base64"); ct = "font/woff2"; }
    catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
  } else if (u.hostname === "site.local") {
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
async function dismissPop() {
  for (let i = 0; i < 16; i++) { const seen = await evalJs(`!!document.querySelector(".pop-card")`); if (seen) break; await sleep(300); }
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click();
    const v = document.querySelector(".pop-veil"); if (v) v.remove();
    const c = document.querySelector(".pop-card"); if (c) c.remove(); return true; })()`);
  await sleep(250);
}
async function shot(name, clip) {
  const params = { format: "png" };
  if (clip) { params.captureBeyondViewport = true; params.clip = clip; }
  const s = await send("Page.captureScreenshot", params);
  fs.writeFileSync(path.join(OUT, name), Buffer.from(s.data, "base64"));
}
async function fullShot(name) {
  const metrics = await send("Page.getLayoutMetrics", {});
  const size = metrics.cssContentSize;
  await shot(name, { x: 0, y: 0, width: Math.ceil(size.width), height: Math.ceil(size.height), scale: 1 });
  return size;
}
async function load(width, height, mobile) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: !!mobile });
  await send("Page.navigate", { url: "http://site.local/story.html" });
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(`!!(document.getElementById("garage") && document.fonts && document.fonts.status === "loaded")`).catch(() => false);
    if (ready) break; await sleep(400);
  }
  await sleep(700);
  await dismissPop();
  await evalJs(`(async () => { const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 250)); return true; })()`);
}
const FACTS = `(() => {
  const R = sel => { const el = document.querySelector(sel); if (!el) return null;
    const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return { x: Math.round(b.x), y: Math.round(b.y + window.scrollY), w: Math.round(b.width), h: Math.round(b.height),
             display: cs.display, vis: cs.visibility }; };
  const board = document.querySelector(".board"), garage = document.querySelector(".garage");
  const gb = garage.getBoundingClientRect(), bb = board ? board.getBoundingClientRect() : null;
  return {
    innerW: window.innerWidth, overflow: document.documentElement.scrollWidth - window.innerWidth,
    garageW: Math.round(gb.width), boardW: bb ? Math.round(bb.width) : null,
    gutterL: bb ? Math.round(bb.left - gb.left) : null, gutterR: bb ? Math.round(gb.right - bb.right) : null,
    shelf: R(".gr-shelf"), tools: R(".gr-tools"), crates: R(".gr-crates"),
    bulb: R(".gr-bulb"), chain: R(".gr-chain"), floor: R(".gr-floor"), bench: R(".bench"),
    sheets: document.querySelectorAll(".garage .sheet").length,
    garageTest: window.__garageTest || null
  };
})()`;

(async () => {
  fs.mkdirSync("/tmp/chr-garage2", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  const facts = {};

  /* ---- desktop 1440 bright ---- */
  await load(1440, 950);
  facts.w1440 = await evalJs(FACTS);
  await fullShot("w1440-bright-full.png");
  await shot("w1440-bright-top.png");
  /* bench + floor zone */
  await evalJs(`document.querySelector(".bench").scrollIntoView({block:"center"}); true`);
  await sleep(500); await shot("w1440-bench.png");
  /* dim mood */
  await evalJs(`window.scrollTo(0,0); document.getElementById("gr-chain").click(); true`);
  await sleep(900); await shot("w1440-dim-top.png");
  facts.dim = await evalJs(`window.__garageTest ? window.__garageTest.dim() : "?"`);
  await evalJs(`document.querySelector(".bench").scrollIntoView({block:"center"}); true`);
  await sleep(400); await shot("w1440-dim-bench.png");
  await evalJs(`document.getElementById("gr-chain").click(); window.scrollTo(0,0); true`);
  await sleep(700);
  /* sway mid-animation: dispatch pointerenter on the saw, shoot fast */
  await evalJs(`(() => { const t = document.querySelector(".tool-saw");
    t.scrollIntoView({block:"center"});
    t.dispatchEvent(new PointerEvent("pointerenter", { bubbles: true })); return true; })()`);
  await sleep(280); await shot("w1440-sway-mid.png");
  await sleep(1400);
  /* parallax pushed to a corner: decor translate vs room */
  await evalJs(`(() => { const g = document.getElementById("garage"); const r = g.getBoundingClientRect();
    g.dispatchEvent(new PointerEvent("pointermove", { clientX: r.right - 4, clientY: r.top + 200, bubbles: true })); return true; })()`);
  await sleep(350); await shot("w1440-parallax-corner.png");
  await evalJs(`(() => { const g = document.getElementById("garage");
    g.dispatchEvent(new PointerEvent("pointerleave", { bubbles: true })); return true; })()`);
  await sleep(300);
  /* drawer closed state (story.js starts keepsakes open; close via its button) */
  await evalJs(`(() => { const b = document.querySelector('[aria-controls="keep-landscaper"].keepsake-btn'); if (b) b.click(); return true; })()`);
  await sleep(600);
  await evalJs(`document.getElementById("toolbox").scrollIntoView({block:"center"}); true`);
  await sleep(400); await shot("w1440-drawer-shut.png");
  facts.drawerAfterClose = await evalJs(`window.__garageTest.drawerOpen()`);
  await evalJs(`document.getElementById("toolbox-lid").click(); true`);
  await sleep(600); await shot("w1440-drawer-open.png");
  facts.drawerAfterLid = await evalJs(`window.__garageTest.drawerOpen()`);
  /* sheet reader */
  await evalJs(`(() => { const t = document.querySelector("#tl-band .sheet-read"); if (t) t.click(); return true; })()`);
  await sleep(600); await shot("w1440-reader.png");
  await evalJs(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); true`);
  await sleep(300);

  /* ---- 1280 (board shrinks, shelf hides, tools flip left) ---- */
  await load(1280, 900);
  facts.w1280 = await evalJs(FACTS);
  await shot("w1280-top.png");
  /* ---- 1100 (tools hidden zone) ---- */
  await load(1100, 900);
  facts.w1100 = await evalJs(FACTS);
  await shot("w1100-top.png");
  /* ---- 900 ---- */
  await load(900, 900);
  facts.w900 = await evalJs(FACTS);
  await shot("w900-top.png");
  /* ---- 390 ---- */
  await load(390, 844, true);
  facts.w390 = await evalJs(FACTS);
  await fullShot("w390-full.png");
  await shot("w390-top.png");

  fs.writeFileSync(path.join(OUT, "facts.json"), JSON.stringify(facts, null, 2));
  console.log(JSON.stringify(facts, null, 1));
  console.log("captures written to " + OUT);
  child.kill(); process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
