#!/usr/bin/env node
/* WILDCLASH ARCADE capture/check tool: serves this worktree to sandboxed
   Chromium via Fetch interception (fonts rewired to /tmp/fonts), then
   screenshots work/wildclash.html (desktop full + hero clip, 390px,
   no-JS) and dumps DOM facts: popups, panels, reticle, overflow.
   Usage: node wc-arcade-capture.js */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "wc-arcade-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff2": "font/woff2" };

let FONTCSS = "";
try {
  FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8")
    .replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m));
} catch (e) { console.log("no local font css:", e.message); }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-wcarcade"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (u.hostname === "fonts.googleapis.com") {
    body = Buffer.from(FONTCSS).toString("base64"); ct = "text/css";
  } else if (u.hostname === "site.local" && u.pathname.startsWith("/__fonts/")) {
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

const FACTS = `(() => {
  const t = window.__wcTermTest;
  const fig = document.querySelector(".wc-hero-art");
  const ret = document.querySelector(".wc-reticle");
  const hud = document.querySelector(".wc-gamehud-top");
  return {
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    popupsDom: document.querySelectorAll(".hire-pill, .pop-veil").length,
    testSurface: t ? { panels: t.panelsVisible(), popups: t.popups(), reticle: t.reticle(), targets: t.targets } : null,
    hudPresent: !!hud, hudText: hud ? hud.textContent.replace(/\\s+/g, " ").trim() : null,
    hudBottomText: (document.querySelector(".wc-gamehud-bottom") || {}).textContent ?
      document.querySelector(".wc-gamehud-bottom").textContent.replace(/\\s+/g, " ").trim() : null,
    reticleParked: ret ? { left: getComputedStyle(ret).left, top: getComputedStyle(ret).top } : null,
    aimClass: fig ? fig.classList.contains("wc-aim") : null,
    energyBars: document.querySelectorAll(".wc-energy").length,
    vsBadge: !!document.querySelector(".wc-vs"),
    stageLabels: [".case-label"].map(() => Array.from(document.querySelectorAll(".case-label")).map(el =>
      getComputedStyle(el, "::before").content)),
    readoutFont: getComputedStyle(document.getElementById("wc-readout")).fontFamily,
    readoutText: document.getElementById("wc-readout").textContent.replace(/\\s+/g, " ").trim().slice(0, 80)
  };
})()`;

async function fullShot(name) {
  const metrics = await send("Page.getLayoutMetrics", {});
  const size = metrics.cssContentSize;
  const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: Math.ceil(size.width), height: Math.ceil(size.height), scale: 1 } });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(shot.data, "base64"));
  return size;
}

(async () => {
  fs.mkdirSync("/tmp/chr-wcarcade", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  /* ---- desktop ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/work/wildclash.html" });
  await sleep(2600);
  let facts = await evalJs(FACTS);
  console.log("desktop facts:", JSON.stringify(facts, null, 1));

  /* reticle follow test: move the mouse over the plate, read reticle pos */
  const box = await evalJs(`(() => { const r = document.querySelector(".wc-hero-art").getBoundingClientRect();
    return { x: r.left + r.width * 0.3, y: r.top + r.height * 0.3 }; })()`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.x, y: box.y });
  await sleep(350);
  const retAfter = await evalJs(`(() => { const ret = document.querySelector(".wc-reticle");
    return { left: ret.style.left, top: ret.style.top }; })()`);
  console.log("reticle after pointermove:", JSON.stringify(retAfter));

  await evalJs(`window.scrollTo(0,0)`);
  await sleep(300);
  const heroShot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "desktop-hero.png"), Buffer.from(heroShot.data, "base64"));
  await fullShot("desktop-full.png");

  /* ---- 390px ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://site.local/work/wildclash.html" });
  await sleep(2000);
  const f390 = await evalJs(`({ scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    popups: document.querySelectorAll(".hire-pill, .pop-veil").length })`);
  console.log("390 facts:", JSON.stringify(f390));
  await fullShot("mobile-390.png");

  /* ---- no-JS ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setScriptExecutionDisabled", { value: true });
  await send("Page.navigate", { url: "http://site.local/work/wildclash.html" });
  await sleep(1500);
  const nojs = await evalJs(`(() => {
    const panels = Array.from(document.querySelectorAll(".tab-panel"));
    return {
      panels: panels.length,
      panelsVisible: panels.filter(p => getComputedStyle(p).display !== "none" && !p.hidden).length,
      hudPresent: !!document.querySelector(".wc-gamehud-top"),
      coinVisible: getComputedStyle(document.querySelector(".wc-gh-coin")).opacity,
      readout: document.getElementById("wc-readout").textContent.trim().slice(0, 60),
      bodyTextLen: document.body.innerText.length,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    };
  })()`);
  console.log("no-JS facts:", JSON.stringify(nojs, null, 1));
  const njShot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "nojs-hero.png"), Buffer.from(njShot.data, "base64"));

  fs.writeFileSync(path.join(OUT, "facts.json"), JSON.stringify({ desktop: facts, retAfter, f390, nojs }, null, 2));
  child.kill();
  process.exit(0);
})().catch(e => { console.error("CAPTURE FAILED:", e.message); child.kill(); process.exit(1); });
