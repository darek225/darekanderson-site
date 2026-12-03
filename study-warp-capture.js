#!/usr/bin/env node
/* STUDY WARP capture tool: serves this worktree to sandboxed Chromium
   via Fetch interception (Google Fonts rewired to /tmp/fonts woff2 files),
   screenshots study.html (front full-page, opened book entry, 390px,
   reduced-motion) and dumps computed-style facts.
   Usage: node study-psych-capture.js */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "study-warp-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff2": "font/woff2" };

let FONTCSS = "";
try {
  FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8")
    .replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m));
} catch (e) { console.log("no local font css:", e.message); }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-warp"],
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

(async () => {
  fs.mkdirSync("/tmp/chr-warp", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  /* ---- desktop ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/study.html" });
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(`!!(document.querySelector(".chapter-title") && document.fonts && document.fonts.status === "loaded")`);
    if (ready) break; await sleep(400);
  }
  await sleep(900);
  /* capture hygiene: dismiss the kit field-notice popup, then step-scroll
     the whole page so IntersectionObserver reveals fire before shooting */
  const veilLeft = await dismissPop();
  console.log("popup dismissed, veil remaining:", veilLeft);
  await evalJs(`(async () => { const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 450)); }
    window.scrollTo(0, 0); return true; })()`);
  await sleep(800);
  let facts = await evalJs(FACTS);
  fs.writeFileSync(path.join(OUT, "desktop-facts.json"), JSON.stringify(facts, null, 2));
  console.log("desktop: overflow=" + facts.docOverflow + " shrikhand=" + facts.shrikhandLoaded + " drawerHiddenOnLoad=" + facts.drawerHiddenOnLoad);
  await fullShot("desktop-front.png");

  /* opened book entry: scroll into view, click consult, viewport shot */
  await evalJs(`(() => { document.getElementById("entry-book").scrollIntoView({ block: "start" }); return true; })()`);
  await sleep(500);
  await evalJs(`(() => { document.querySelector("#entry-book .consult-btn").click(); return true; })()`);
  await sleep(700);
  const opened = await evalJs(`(() => { const d = document.getElementById("drawer-book");
    return { drawerHidden: d.hidden }; })()`);
  console.log("book drawer after click: hidden=" + opened.drawerHidden);
  const shot2 = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "desktop-entry-open.png"), Buffer.from(shot2.data, "base64"));

  /* ---- reduced motion frame ---- */
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Page.navigate", { url: "http://site.local/study.html" });
  await sleep(1200);
  await dismissPop();
  const rmFacts = await evalJs(`(() => { const el = document.querySelector(".scrap");
    const cs = getComputedStyle(el); const d = document.querySelector(".drawer");
    return { scrapTransform: cs.getPropertyValue("transform"),
             drawerAnim: getComputedStyle(d).getPropertyValue("animation-name"),
             titleFilter: getComputedStyle(document.querySelector(".chapter-title")).getPropertyValue("filter"),
             titleAnim: getComputedStyle(document.querySelector(".chapter-title")).getPropertyValue("animation-name"),
             bookAnim: getComputedStyle(document.querySelector(".book3d")).getPropertyValue("animation-name"),
             bookTilt: getComputedStyle(document.querySelector(".book-tilt")).getPropertyValue("transform"),
             liquidAnim: getComputedStyle(document.querySelector(".opener"), "::before").getPropertyValue("animation-name"),
             rvOpacity: (() => { const s = document.querySelector(".scrap"); return getComputedStyle(s).getPropertyValue("opacity"); })() }; })()`);
  fs.writeFileSync(path.join(OUT, "reduced-facts.json"), JSON.stringify(rmFacts, null, 2));
  console.log("reduced: scrapTransform=" + rmFacts.scrapTransform + " drawerAnim=" + rmFacts.drawerAnim);
  const shot3 = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "reduced-front.png"), Buffer.from(shot3.data, "base64"));
  await send("Emulation.setEmulatedMedia", { features: [] });

  /* ---- 390px ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://site.local/study.html" });
  await sleep(1200);
  await dismissPop();
  await evalJs(`(async () => { const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 450)); }
    window.scrollTo(0, 0); return true; })()`);
  await sleep(600);
  facts = await evalJs(FACTS);
  fs.writeFileSync(path.join(OUT, "mobile-facts.json"), JSON.stringify(facts, null, 2));
  console.log("mobile: overflow=" + facts.docOverflow + " consultH=" + (facts.consultBtn ? facts.consultBtn.rect.height : "?"));
  await fullShot("mobile-front.png");
  const shot4 = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "mobile-viewport.png"), Buffer.from(shot4.data, "base64"));

  console.log("captures written to " + OUT);
  child.kill(); process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
