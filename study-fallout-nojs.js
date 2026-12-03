#!/usr/bin/env node
/* STUDY FALLOUT nojs tool: serves this worktree to sandboxed Chromium
   via Fetch interception (Google Fonts rewired to /tmp/fonts woff2 files),
   screenshots study.html (front full-page, opened book entry, 390px,
   reduced-motion) and dumps computed-style facts.
   Usage: node study-psych-capture.js */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "study-fallout-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff2": "font/woff2" };

let FONTCSS = "";
try {
  FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8")
    .replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m));
} catch (e) { console.log("no local font css:", e.message); }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-falloutnojs"],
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
/* the kit field-notice popup opens on a 1100ms timer; wait for it, then close it */
async function dismissPop() {
  for (let i = 0; i < 16; i++) {
    const seen = await evalJs(`!!document.querySelector(".pop-card")`);
    if (seen) break; await sleep(300);
  }
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click();
    const v = document.querySelector(".pop-veil"); if (v) v.remove();
    const c = document.querySelector(".pop-card"); if (c) c.remove(); return true; })()`);
  await sleep(300);
  return evalJs(`!!document.querySelector(".pop-veil")`);
}

const FACTS = `(() => {
  const g = (sel, props) => { const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el); const o = { rect: el.getBoundingClientRect().toJSON() };
    props.forEach(p => o[p] = cs.getPropertyValue(p)); return o; };
  const gp = (sel, pseudo, props) => { const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el, pseudo); const o = {};
    props.forEach(p => o[p] = cs.getPropertyValue(p)); return o; };
  const letter = document.querySelector("#study-title .l");
  return {
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    docOverflow: document.documentElement.scrollWidth - window.innerWidth,
    fontsReady: document.fonts ? document.fonts.status : "?",
    shrikhandLoaded: document.fonts ? document.fonts.check("16px Shrikhand") : "?",
    title: g(".chapter-title", ["font-family", "font-size", "color", "-webkit-text-fill-color", "filter"]),
    titleLetter: letter ? { n: document.querySelectorAll("#study-title .l").length,
      transform: getComputedStyle(letter).getPropertyValue("transform") } : null,
    gloss: g(".chapter-gloss", ["color", "font-family", "background-color", "border-top-left-radius"]),
    openerNo: g(".opener .entry-no", ["color", "background-color"]),
    pageFrameTop: gp(".page", "::before", ["background-image"]),
    pageFrameSide: gp(".page", "::after", ["background-image"]),
    medallion: gp(".scrap", "::before", ["content", "background-image"]),
    bookH3: g("#entry-book h3", ["font-family", "color", "filter", "-webkit-text-stroke-width"]),
    bookTilt: g(".book-tilt", ["transform"]),
    bookCover: g(".book-cover", ["transform"]),
    bookStage: g(".book-stage", ["perspective"]),
    essaysH3: g("#entry-essays h3", ["font-family", "color", "filter"]),
    bodyP: g("#entry-essays p", ["font-family", "color"]),
    caption: g(".photo-caption", ["color", "font-size"]),
    navActive: g(".nav-link.active", ["color", "background-color"]),
    navLink: g(".nav-link", ["border-top-width", "background-color"]),
    consultBtn: g(".consult-btn", ["color", "border-top-color"]),
    footNav: g(".foot-nav", ["background-color"]),
    footNavLink: g(".foot-nav a", ["color"]),
    drawerHiddenOnLoad: document.getElementById("drawer-book").hidden,
    scrapTransform: g(".scrap", ["transform"]),
    subhead: g(".subhead", ["font-family", "color", "display"]),
    warpHook: !!(window.__studyWarpTest && window.__studyWarpTest.parallax)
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
const EXTRACT = `(() => {
  const clone = document.body.cloneNode(true);
  clone.querySelectorAll("script, style, svg").forEach(n => n.remove());
  const links = [];
  clone.querySelectorAll("a[href]").forEach(a => links.push(a.getAttribute("href")));
  const stream = clone.textContent.replace(/\\s+/g, "");
  const views = {};
  document.querySelectorAll("[data-view]").forEach(v => {
    const r = v.getBoundingClientRect();
    views[v.getAttribute("data-view")] = { hidden: v.hidden, rendered: r.height > 0 };
  });
  const drawers = {};
  document.querySelectorAll(".drawer").forEach(d => drawers[d.id] = d.hidden);
  const ex = document.querySelector(".drawer-quote.excerpt p:not(.excerpt-label)");
  return {
    stream, links,
    excerptLen: ex ? ex.textContent.length : -1,
    views, drawers,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    falloutHook: !!window.__studyFalloutTest,
    studyHook: !!window.__studyTest
  };
})()`;

(async () => {
  fs.mkdirSync("/tmp/chr-falloutnojs", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Emulation.setScriptExecutionDisabled", { value: true });
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

  await send("Page.navigate", { url: "http://site.local/fallout-baseline.html" });
  await sleep(2500);
  const base = await evalJs(EXTRACT);
  await send("Page.navigate", { url: "http://site.local/study.html" });
  await sleep(2500);
  const next = await evalJs(EXTRACT);

  const FURN = "STATUSINPROGRESSFORMBOOKEXCERPT724CHARACTERSSOURCETHERESEARCHER";
  let fails = 0;
  const ok = (c, name) => { console.log((c ? "PASS " : "FAIL ") + name); if (!c) fails++; };
  ok(next.stream.includes(FURN), "nojs: spec furniture present once");
  ok(next.stream.replace(FURN, "") === base.stream, "nojs: DOM text stream identical to baseline after furniture strip (" + next.stream.length + " vs " + base.stream.length + ")");
  if (next.stream.replace(FURN, "") !== base.stream) {
    const a = next.stream.replace(FURN, ""), b = base.stream;
    let i = 0; while (a[i] === b[i]) i++;
    console.log("first diff at", i, JSON.stringify(a.slice(i - 30, i + 40)), "VS", JSON.stringify(b.slice(i - 30, i + 40)));
  }
  ok(JSON.stringify(next.links) === JSON.stringify(base.links), "nojs: links identical (" + next.links.length + ")");
  ok(next.excerptLen === 724 && base.excerptLen === 724, "nojs: excerpt 724 in both");
  ok(!next.falloutHook && !next.studyHook, "nojs: no JS hooks ran (scripts truly disabled)");
  Object.keys(next.views).forEach(k => ok(!next.views[k].hidden && next.views[k].rendered, "nojs: view visible: " + k));
  Object.keys(next.drawers).forEach(k => ok(next.drawers[k] === false, "nojs: drawer ships open: " + k));
  ok(next.overflow <= 0, "nojs: no horizontal overflow (scrollW-innerW = " + next.overflow + "; negative is the scrollbar artifact)");
  const size = await fullShot("nojs-front.png");
  console.log("nojs shot done, content size:", JSON.stringify(size), "| fails:", fails);
  child.kill(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error("ERR", e.message || e); process.exit(1); });
