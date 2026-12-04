#!/usr/bin/env node
/* STUDY FALLOUT capture tool: serves this worktree to sandboxed Chromium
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
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-fallout"],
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
  const views = {};
  document.querySelectorAll("[data-view]").forEach(v => views[v.getAttribute("data-view")] = !v.hidden);
  const ex = document.querySelector(".drawer-quote.excerpt p:not(.excerpt-label)");
  return {
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    docOverflow: document.documentElement.scrollWidth - window.innerWidth,
    fontsReady: document.fonts ? document.fonts.status : "?",
    shareTechLoaded: document.fonts ? document.fonts.check('16px "Share Tech Mono"') : "?",
    oswaldLoaded: document.fonts ? document.fonts.check('16px Oswald') : "?",
    bodyClass: document.body.className,
    termCurrent: window.__studyFalloutTest ? window.__studyFalloutTest.current() : "NO HOOK",
    viewsVisible: views,
    backBtns: document.querySelectorAll(".term-back").length,
    title: g(".unit .chapter-title", ["font-family", "font-size", "color", "text-transform"]),
    gloss: g(".unit .chapter-gloss", ["font-family", "color", "background-color"]),
    screen: g(".screen", ["background-color", "color", "font-family", "border-top-left-radius"]),
    unitCase: g(".unit", ["background-image", "border-top-left-radius"]),
    navActiveLamp: gp(".nav-link.active", "::before", ["background-image"]),
    lampIndex: g(".lamp-index", ["animation-name"]),
    knob: g(".knob", ["transform"]),
    rollbar: g(".rollbar", ["animation-name", "display"]),
    contentsName: g(".contents-rows .c-name", ["font-family", "color", "font-size"]),
    bookTitle: g("#entry-book h3", ["font-family", "color"]),
    bodyP: g("#entry-essays p", ["font-family", "color", "font-size", "line-height"]),
    excerptLen: ex ? ex.textContent.length : -1,
    specRows: document.querySelectorAll(".spec-table li").length,
    figTag1: gp(".fig-book .fig-tag", "::before", ["content"]),
    figDimTop: gp(".book-wrap", "::before", ["content"]),
    figDimLeft: gp(".book-wrap", "::after", ["content"]),
    figTag2: gp(".fig-photo .fig-tag", "::before", ["content"]),
    photoDimTop: gp(".fig-imgwrap", "::before", ["content"]),
    captionCallout: gp(".photo-caption", "::after", ["content"]),
    bookTilt: g(".book-tilt", ["transform"]),
    bookStage: g(".book-stage", ["perspective"]),
    consultBtn: g(".consult-btn", ["color", "background-color"]),
    drawerBookHidden: document.getElementById("drawer-book").hidden,
    footerBand: g(".ch-contact", ["background-color", "color"]),
    footNavLink: g(".foot-nav a", ["color", "background-color"]),
    contactTitle: g(".ch-contact .chapter-title", ["font-family", "color"])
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
async function viewShot(name) {
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(shot.data, "base64"));
}

(async () => {
  fs.mkdirSync("/tmp/chr-fallout", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  /* ---- desktop: INDEX state ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/study.html" });
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(`!!(document.querySelector(".chapter-title") && document.fonts && document.fonts.status === "loaded")`);
    if (ready) break; await sleep(400);
  }
  await sleep(900);
  const veilLeft = await dismissPop();
  console.log("popup dismissed, veil remaining:", veilLeft);
  let facts = await evalJs(FACTS);
  fs.writeFileSync(path.join(OUT, "desktop-facts.json"), JSON.stringify(facts, null, 2));
  console.log("desktop INDEX: overflow=" + facts.docOverflow + " current=" + facts.termCurrent +
    " shareTech=" + facts.shareTechLoaded + " backBtns=" + facts.backBtns + " excerptLen=" + facts.excerptLen);
  console.log("views visible:", JSON.stringify(facts.viewsVisible));
  await fullShot("desktop-index.png");

  /* ---- open the book entry from the index ---- */
  await evalJs(`(() => { document.querySelector('.contents-rows a[href="#entry-book"]').click(); return true; })()`);
  await sleep(700);
  facts = await evalJs(FACTS);
  fs.writeFileSync(path.join(OUT, "entry-facts.json"), JSON.stringify(facts, null, 2));
  console.log("ENTRY book: current=" + facts.termCurrent + " views=" + JSON.stringify(facts.viewsVisible) +
    " figTag1=" + (facts.figTag1 && facts.figTag1.content) + " dimTop=" + (facts.figDimTop && facts.figDimTop.content) +
    " dimLeft=" + (facts.figDimLeft && facts.figDimLeft.content) + " specRows=" + facts.specRows);
  await evalJs(`(() => { document.querySelector(".unit").scrollIntoView({ block: "start" }); return true; })()`);
  await sleep(500);
  await viewShot("desktop-entry-book.png");

  /* consult the entry: drawer + excerpt open inside the entry */
  await evalJs(`(() => { document.querySelector("#entry-book .consult-btn").click(); return true; })()`);
  await sleep(700);
  const opened = await evalJs(`(() => { const d = document.getElementById("drawer-book");
    const ex = document.querySelector(".drawer-quote.excerpt");
    const r = ex.getBoundingClientRect();
    return { drawerHidden: d.hidden, excerptVisible: r.height > 0 }; })()`);
  console.log("book drawer after consult: hidden=" + opened.drawerHidden + " excerptVisible=" + opened.excerptVisible);
  await evalJs(`(() => { document.querySelector(".drawer-quote.excerpt").scrollIntoView({ block: "center" }); return true; })()`);
  await sleep(500);
  await viewShot("desktop-entry-excerpt.png");

  /* back via the RETURN key */
  await evalJs(`(() => { document.querySelector("#entry-book .term-back").click(); return true; })()`);
  await sleep(500);
  const back = await evalJs(`window.__studyFalloutTest.current()`);
  console.log("after RETURN: current=" + back + " hash=" + JSON.stringify(await evalJs(`window.location.hash`)));

  /* Esc returns from an entry */
  await evalJs(`(() => { document.querySelector('.contents-rows a[href="#entry-essays"]').click(); return true; })()`);
  await sleep(500);
  await evalJs(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
  await sleep(400);
  console.log("after Esc: current=" + await evalJs(`window.__studyFalloutTest.current()`));

  /* deep link: #entry-offtheclock opens that entry (FIG. 2) */
  await send("Page.navigate", { url: "http://site.local/study.html#entry-offtheclock" });
  await sleep(1200);
  await dismissPop();
  facts = await evalJs(FACTS);
  console.log("DEEP LINK offtheclock: current=" + facts.termCurrent + " figTag2=" + (facts.figTag2 && facts.figTag2.content) +
    " photoDimTop=" + (facts.photoDimTop && facts.photoDimTop.content) + " callout=" + (facts.captionCallout && facts.captionCallout.content));
  await evalJs(`(() => { document.querySelector(".fig-photo").scrollIntoView({ block: "center" }); return true; })()`);
  await sleep(500);
  await viewShot("desktop-entry-photo.png");

  /* ---- reduced motion ---- */
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Page.navigate", { url: "http://site.local/study.html" });
  await sleep(1200);
  await dismissPop();
  const rmFacts = await evalJs(`(() => {
    const cs = sel => getComputedStyle(document.querySelector(sel));
    return {
      rollbarDisplay: cs(".rollbar").getPropertyValue("display"),
      rollbarAnim: cs(".rollbar").getPropertyValue("animation-name"),
      lampAnim: cs(".lamp-index").getPropertyValue("animation-name"),
      bookAnim: cs(".book3d").getPropertyValue("animation-name"),
      knobTransform: cs(".knob").getPropertyValue("transform"),
      burstAnim: getComputedStyle(document.querySelector(".page"), "::after").getPropertyValue("animation-name"),
      rowTransition: cs(".contents-rows a").getPropertyValue("transition-duration"),
      current: window.__studyFalloutTest ? window.__studyFalloutTest.current() : "NO HOOK"
    }; })()`);
  fs.writeFileSync(path.join(OUT, "reduced-facts.json"), JSON.stringify(rmFacts, null, 2));
  console.log("reduced: rollbar=" + rmFacts.rollbarDisplay + "/" + rmFacts.rollbarAnim + " lamp=" + rmFacts.lampAnim +
    " book=" + rmFacts.bookAnim + " knob=" + rmFacts.knobTransform + " current=" + rmFacts.current);
  await viewShot("reduced-front.png");
  await send("Emulation.setEmulatedMedia", { features: [] });

  /* ---- 390px ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://site.local/study.html" });
  await sleep(1200);
  await dismissPop();
  facts = await evalJs(FACTS);
  fs.writeFileSync(path.join(OUT, "mobile-facts.json"), JSON.stringify(facts, null, 2));
  console.log("mobile INDEX: overflow=" + facts.docOverflow + " current=" + facts.termCurrent);
  await fullShot("mobile-index.png");
  await viewShot("mobile-viewport.png");
  await evalJs(`(() => { document.querySelector('.contents-rows a[href="#entry-book"]').click(); return true; })()`);
  await sleep(700);
  facts = await evalJs(FACTS);
  console.log("mobile ENTRY book: overflow=" + facts.docOverflow + " figTag1=" + (facts.figTag1 && facts.figTag1.content) +
    " dimTopDisplay=" + (facts.figDimTop ? "present" : "absent"));
  await evalJs(`(() => { document.querySelector(".fig-book").scrollIntoView({ block: "center" }); return true; })()`);
  await sleep(500);
  await viewShot("mobile-entry-book.png");

  console.log("captures written to " + OUT);
  child.kill(); process.exit(0);
})().catch(e => { console.error("CAPTURE FAILED:", e.message); try { child.kill(); } catch (_) {} process.exit(1); });
