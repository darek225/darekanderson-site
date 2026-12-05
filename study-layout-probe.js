#!/usr/bin/env node
/* STUDY LAYOUT probe: serves this worktree to sandboxed Chromium via
   Fetch interception (Google Fonts rewired to /tmp/fonts), screenshots
   study.html at 1440/1280/390 in CONTENTS + open-entry states, and
   dumps geometry facts for overlap/clipping diagnosis. */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "study-layout-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff2": "font/woff2" };

let FONTCSS = "";
try {
  FONTCSS = fs.readFileSync("/tmp/fonts/fonts.css", "utf8")
    .replace(/https:\/\/fonts\.gstatic\.com\/[^)]+/g, m => "http://site.local/__fonts/" + path.basename(m));
} catch (e) { console.log("no local font css:", e.message); }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-studylayout"],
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

async function shot(name, full) {
  const params = { format: "png" };
  if (full) {
    const m = await send("Page.getLayoutMetrics");
    const cs = m.cssContentSize || m.contentSize;
    params.captureBeyondViewport = true;
    params.clip = { x: 0, y: 0, width: cs.width, height: cs.height, scale: 1 };
  }
  const s = await send("Page.captureScreenshot", params);
  fs.writeFileSync(path.join(OUT, name), Buffer.from(s.data, "base64"));
}

const GEOM = `(() => {
  const R = el => { if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y + window.scrollY), w: Math.round(b.width), h: Math.round(b.height), top: Math.round(b.top + window.scrollY), bottom: Math.round(b.bottom + window.scrollY), left: Math.round(b.left), right: Math.round(b.right) }; };
  const pseudo = (el, which) => { if (!el) return null; const cs = getComputedStyle(el, which); return { content: cs.content, width: cs.width, height: cs.height, top: cs.top, left: cs.left, right: cs.right, bottom: cs.bottom, fontSize: cs.fontSize, display: cs.display, position: cs.position }; };
  const q = s => document.querySelector(s);
  const out = {};
  out.viewport = { w: innerWidth, h: innerHeight, scrollW: document.scrollingElement.scrollWidth, scrollH: document.scrollingElement.scrollHeight };
  out.page = R(q(".page")); out.nav = R(q(".site-nav")); out.unit = R(q(".unit"));
  out.opener = R(q(".unit .opener")); out.title = R(q(".unit .chapter-title"));
  out.gloss = R(q(".unit .chapter-gloss")); out.doubleRule = R(q(".unit .double-rule"));
  out.openerAfter = pseudo(q(".unit .opener"), "::after");
  out.pageBefore = pseudo(q(".page"), "::before"); out.pageAfter = pseudo(q(".page"), "::after");
  out.bezel = R(q(".screen-bezel")); out.screen = R(q(".screen"));
  out.contact = R(q(".ch-contact")); out.contactTitle = R(q(".ch-contact .chapter-title"));
  out.caseFoot = R(q(".case-foot"));
  // what sits at the atom's centre and the starburst's centre?
  const page = q(".page").getBoundingClientRect();
  const atomCx = page.right - 14 - 48, atomCy = page.top + 6 + 48;
  out.atomTopEl = (() => { const el = document.elementFromPoint(atomCx, atomCy); return el ? (el.tagName + "." + (el.className.baseVal !== undefined ? "" : el.className)) : null; })();
  // elements sticking out of the screen box (screen clips: overflow hidden)
  const scr = q(".screen").getBoundingClientRect();
  out.screenSpill = [];
  q(".screen").querySelectorAll("*").forEach(el => {
    const b = el.getBoundingClientRect();
    if (!b.width && !b.height) return;
    if (b.left < scr.left - 0.5 || b.right > scr.right + 0.5 || b.top < scr.top - 0.5 || b.bottom > scr.bottom + 0.5) {
      const cs = getComputedStyle(el);
      out.screenSpill.push({ sel: el.tagName + "." + String(el.className).split(" ")[0], l: Math.round(b.left - scr.left), r: Math.round(b.right - scr.right), t: Math.round(b.top - scr.top), b: Math.round(b.bottom - scr.bottom), vis: cs.visibility, disp: cs.display });
    }
  });
  // elements sticking out of the viewport horizontally
  out.viewSpill = [];
  document.querySelectorAll("body *").forEach(el => {
    const b = el.getBoundingClientRect();
    if (!b.width) return;
    if (b.left < -0.5 || b.right > innerWidth + 0.5) {
      out.viewSpill.push({ sel: el.tagName + "." + String(el.className).split(" ")[0], l: Math.round(b.left), r: Math.round(b.right), vw: innerWidth });
    }
  });
  out.viewSpill = out.viewSpill.slice(0, 14);
  // book + photo figure facts (only meaningful when their view is open)
  out.figBook = R(q(".fig-book")); out.bookStage = R(q(".book-stage")); out.bookWrap = R(q(".book-wrap"));
  out.book3dBefore = pseudo(q(".book3d"), "::before");
  out.figPhoto = R(q(".fig-photo")); out.figImgwrap = R(q(".fig-imgwrap"));
  out.captionAfter = pseudo(q(".photo-caption"), "::after");
  // injected chrome census
  out.injected = Array.from(document.querySelectorAll("[class*='p3-'],[class*='kit-'],.cmdk-trigger")).map(el => el.className + "@" + (el.closest(".site-nav") ? "nav" : el.parentElement.tagName)).slice(0, 20);
  out.bodyClasses = document.body.className;
  return out;
})()`;

async function load(url) {
  await send("Page.navigate", { url });
  await sleep(2600);
  // close the kit field-notice popup if it opened
  await evalJs(`(() => { const v = document.querySelector(".pop-veil"); if (v) { document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); const b = v.querySelector("button"); if (b) b.click(); v.remove(); } return !!v; })()`).catch(() => {});
  await sleep(400);
}

(async () => {
  const targets = await send("Target.getTargets");
  const page = targets.targetInfos.find(t => t.type === "page");
  const att = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
  sessionId = att.sessionId;
  await send("Page.enable"); await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  const widths = [[1440, 900], [1280, 800], [390, 844]];
  const facts = {};
  for (const [wd, ht] of widths) {
    await send("Emulation.setDeviceMetricsOverride", { width: wd, height: ht, deviceScaleFactor: 1, mobile: wd < 500 });
    await load("http://site.local/study.html");
    await shot(`before-${wd}-contents-full.png`, true);
    await shot(`before-${wd}-contents-view.png`, false);
    facts[wd + "-contents"] = await evalJs(GEOM);
    await load("http://site.local/study.html#entry-book");
    await shot(`before-${wd}-book-full.png`, true);
    facts[wd + "-book"] = await evalJs(GEOM);
    await load("http://site.local/study.html#entry-offtheclock");
    await shot(`before-${wd}-offtheclock-full.png`, true);
    facts[wd + "-offtheclock"] = await evalJs(GEOM);
  }
  fs.writeFileSync(path.join(OUT, "facts-before.json"), JSON.stringify(facts, null, 1));
  console.log("done");
  child.kill();
  process.exit(0);
})().catch(e => { console.error(e); child.kill(); process.exit(1); });
