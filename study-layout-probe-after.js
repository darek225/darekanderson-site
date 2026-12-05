#!/usr/bin/env node
/* STUDY LAYOUT probe, AFTER pass: same harness as study-layout-probe.js,
   plus the navClear veil protocol (wait for the kit FIELD NOTICE popup,
   Escape it, prove 1.6s of sustained absence before any capture) and a
   defect-assertion dump: nav position + entry-head coverage, decal vs
   rule/kicker intersections, atom vs nav intersection, starburst vs
   contact/bezel intersections, contact-plate background layers, seals,
   link count + per-view text hashes, a no-JS render, and a
   reduced-motion check. */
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

/* navClear: wait for the kit popup veil (it can arrive seconds after
   navigation), dismiss it, then prove sustained absence before returning. */
async function navClear() {
  let seen = false;
  for (let i = 0; i < 30; i++) {
    const v = await evalJs(`!!document.querySelector(".pop-veil")`).catch(() => false);
    if (v) { seen = true; break; }
    await sleep(200);
  }
  if (seen) {
    await evalJs(`(() => { const v = document.querySelector(".pop-veil"); if (!v) return; document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); const b = v.querySelector("button"); if (b) b.click(); })()`).catch(() => {});
    await sleep(300);
    await evalJs(`(() => { const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`).catch(() => {});
  }
  let absentFor = 0;
  while (absentFor < 1600) {
    const v = await evalJs(`!!document.querySelector(".pop-veil")`).catch(() => false);
    if (v) { absentFor = 0; await evalJs(`(() => { const v = document.querySelector(".pop-veil"); if (v) v.remove(); })()`).catch(() => {}); }
    else absentFor += 200;
    await sleep(200);
  }
}

async function load(url) {
  await send("Page.navigate", { url });
  await sleep(2200);
  await navClear();
}

const GEOM = `(() => {
  const R = el => { if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y + window.scrollY), w: Math.round(b.width), h: Math.round(b.height), top: Math.round(b.top + window.scrollY), bottom: Math.round(b.bottom + window.scrollY), left: Math.round(b.left), right: Math.round(b.right) }; };
  const pseudo = (el, which) => { if (!el) return null; const cs = getComputedStyle(el, which); return { content: cs.content, width: cs.width, height: cs.height, top: cs.top, left: cs.left, right: cs.right, bottom: cs.bottom, fontSize: cs.fontSize, display: cs.display, position: cs.position }; };
  const q = s => document.querySelector(s);
  const out = {};
  out.viewport = { w: innerWidth, h: innerHeight, scrollW: document.scrollingElement.scrollWidth, scrollH: document.scrollingElement.scrollHeight, scrollY: Math.round(window.scrollY) };
  out.page = R(q(".page")); out.nav = R(q(".site-nav")); out.unit = R(q(".unit"));
  out.navPos = getComputedStyle(q(".site-nav")).position;
  out.opener = R(q(".unit .opener")); out.title = R(q(".unit .chapter-title"));
  out.gloss = R(q(".unit .chapter-gloss")); out.doubleRule = R(q(".unit .double-rule"));
  out.openerAfter = pseudo(q(".unit .opener"), "::after");
  out.pageBefore = pseudo(q(".page"), "::before"); out.pageAfter = pseudo(q(".page"), "::after");
  out.bezel = R(q(".screen-bezel")); out.screen = R(q(".screen"));
  out.contact = R(q(".ch-contact")); out.contactTitle = R(q(".ch-contact .chapter-title"));
  const ccs = getComputedStyle(q(".ch-contact"));
  out.contactBg = { pos: ccs.backgroundPosition, layers: (ccs.backgroundImage.match(/url\\(/g) || []).length, size: ccs.backgroundSize };
  out.caseFoot = R(q(".case-foot"));
  const inter = (a, b) => { if (!a || !b) return -1; const x = Math.min(a.right, b.right) - Math.max(a.left, b.left); const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return (x > 0 && y > 0) ? Math.round(x * y) : 0; };
  // D2: decal box from the opener padding box + pseudo offsets
  const op = q(".unit .opener"), ob = op.getBoundingClientRect(), pa = getComputedStyle(op, "::after");
  const pw = parseFloat(pa.width), ph = parseFloat(pa.height);
  let decal = null;
  if (pa.display !== "none" && pw) {
    decal = { left: Math.round(ob.right - parseFloat(pa.right) - pw), right: Math.round(ob.right - parseFloat(pa.right)), top: Math.round(ob.top + window.scrollY + parseFloat(pa.top)), bottom: Math.round(ob.top + window.scrollY + parseFloat(pa.top) + ph), w: Math.round(pw), h: Math.round(ph) };
  }
  out.decal = decal;
  out.decalVsRule = inter(decal, out.doubleRule);
  out.decalVsGloss = inter(decal, out.gloss);
  // kicker text rect (entry-no), expanded 22px each side for the rivets
  const en = q(".unit .opener .entry-no");
  let kick = null;
  if (en && en.firstChild) { const rg = document.createRange(); rg.selectNodeContents(en); const kr = rg.getBoundingClientRect(); kick = { left: Math.round(kr.left - 22), right: Math.round(kr.right + 22), top: Math.round(kr.top + window.scrollY), bottom: Math.round(kr.bottom + window.scrollY) }; }
  out.kicker = kick;
  out.decalVsKicker = inter(decal, kick);
  // D3: atom box, derived from the pseudo's computed offsets + size
  const pg = out.page;
  const pb = getComputedStyle(q(".page"), "::before"), paw = parseFloat(pb.width) || 96;
  const atom = pg && pb.display !== "none" ? { left: Math.round(pg.right - parseFloat(pb.right) - paw), right: Math.round(pg.right - parseFloat(pb.right)), top: Math.round(pg.top + parseFloat(pb.top)), bottom: Math.round(pg.top + parseFloat(pb.top) + paw) } : null;
  out.atomBox = atom; out.atomVsNav = inter(atom, out.nav);
  // D4: starburst box, same derivation (104px)
  const pa2 = getComputedStyle(q(".page"), "::after"), pbw = parseFloat(pa2.width) || 104;
  const burst = pg && pa2.display !== "none" ? { left: Math.round(pg.left + parseFloat(pa2.left)), right: Math.round(pg.left + parseFloat(pa2.left) + pbw), top: Math.round(pg.top + parseFloat(pa2.top)), bottom: Math.round(pg.top + parseFloat(pa2.top) + pbw) } : null;
  out.burstBox = burst; out.burstVsContact = inter(burst, out.contact); out.burstVsBezel = inter(burst, out.bezel); out.burstVsUnit = inter(burst, out.unit);
  // D1: entry head coverage, viewport coordinates, in the open-entry state
  const tb = q("#entry-book .term-back"), et = q("#entry-book h3"), ek = q("#entry-book .entry-no");
  if (tb && et && getComputedStyle(q("#entry-book")).display !== "none") {
    const nv = q(".site-nav").getBoundingClientRect();
    const head = { left: Math.min(tb.getBoundingClientRect().left, et.getBoundingClientRect().left), right: Math.max(tb.getBoundingClientRect().right, et.getBoundingClientRect().right), top: Math.min(tb.getBoundingClientRect().top, ek.getBoundingClientRect().top), bottom: et.getBoundingClientRect().bottom };
    const nx = Math.min(nv.right, head.right) - Math.max(nv.left, head.left), ny = Math.min(nv.bottom, head.bottom) - Math.max(nv.top, head.top);
    out.navVsEntryHead = (nx > 0 && ny > 0) ? Math.round(nx * ny) : 0;
    const tc = et.getBoundingClientRect(), cx = tc.left + tc.width / 2, cy = tc.top + tc.height / 2;
    const hit = document.elementFromPoint(cx, cy);
    out.titleHit = hit ? (hit.tagName + "." + String(hit.className).split(" ")[0]) : null;
    const bb = tb.getBoundingClientRect(), bx = bb.left + bb.width / 2, by = bb.top + bb.height / 2;
    const hit2 = document.elementFromPoint(bx, by);
    out.backHit = hit2 ? (hit2.tagName + "." + String(hit2.className).split(" ")[0]) : null;
  }
  // spill scans (same as the BEFORE probe)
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
  out.viewSpill = [];
  document.querySelectorAll("body *").forEach(el => {
    const b = el.getBoundingClientRect();
    if (!b.width) return;
    if (b.left < -0.5 || b.right > innerWidth + 0.5) {
      out.viewSpill.push({ sel: el.tagName + "." + String(el.className).split(" ")[0], l: Math.round(b.left), r: Math.round(b.right), vw: innerWidth });
    }
  });
  out.viewSpill = out.viewSpill.slice(0, 14);
  out.figBook = R(q(".fig-book")); out.bookStage = R(q(".book-stage")); out.bookWrap = R(q(".book-wrap"));
  out.figPhoto = R(q(".fig-photo")); out.figImgwrap = R(q(".fig-imgwrap"));
  // seals + parity
  out.seals = {
    kitMarquee: (() => { const m = q(".kit-marquee"); return m ? getComputedStyle(m).display : "absent"; })(),
    kitTop: (() => { const m = q(".kit-top"); return m ? getComputedStyle(m).display : "absent"; })(),
    bodyCanvas: document.querySelectorAll("body > canvas").length,
    p3Progress: (() => { const m = q(".p3-progress"); return m ? getComputedStyle(m).display : "absent"; })()
  };
  out.linkCount = document.querySelectorAll("a[href]").length;
  out.viewText = {};
  document.querySelectorAll("[data-view]").forEach(v => {
    const t = (v.textContent || "").replace(/\\s+/g, " ").trim();
    let h = 0; for (let i = 0; i < t.length; i++) { h = ((h * 31) + t.charCodeAt(i)) >>> 0; }
    out.viewText[v.getAttribute("data-view")] = { len: t.length, hash: h.toString(16) };
  });
  out.injected = Array.from(document.querySelectorAll("[class*='p3-'],[class*='kit-'],.cmdk-trigger")).map(el => el.className + "@" + (el.closest(".site-nav") ? "nav" : el.parentElement.tagName)).slice(0, 20);
  out.bodyClasses = document.body.className;
  return out;
})()`;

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
    await shot(`after-${wd}-contents-full.png`, true);
    await shot(`after-${wd}-contents-view.png`, false);
    facts[wd + "-contents"] = await evalJs(GEOM);
    await load("http://site.local/study.html#entry-book");
    await shot(`after-${wd}-book-full.png`, true);
    await shot(`after-${wd}-book-view.png`, false);
    facts[wd + "-book"] = await evalJs(GEOM);
    if (wd === 390) {
      // scroll-parking timeline on a fresh deep-link load
      const samples = [];
      await send("Page.navigate", { url: "http://site.local/study.html#entry-book" });
      for (const wait of [300, 500, 700, 1000, 1500]) {
        await sleep(wait);
        samples.push(await evalJs(`(() => { const tb = document.querySelector("#entry-book .term-back"); return { y: Math.round(window.scrollY), headTop: tb ? Math.round(tb.getBoundingClientRect().top) : null, fonts: document.fonts ? document.fonts.status : "?" }; })()`));
      }
      facts["390-book-scroll-timeline"] = samples;
    }
    await load("http://site.local/study.html#entry-offtheclock");
    await shot(`after-${wd}-offtheclock-full.png`, true);
    facts[wd + "-offtheclock"] = await evalJs(GEOM);
  }
  // decal band spot checks: 800 + 620, contents only
  for (const wd of [800, 620]) {
    await send("Emulation.setDeviceMetricsOverride", { width: wd, height: 800, deviceScaleFactor: 1, mobile: false });
    await load("http://site.local/study.html");
    await shot(`after-${wd}-contents-full.png`, true);
    facts[wd + "-contents"] = await evalJs(GEOM);
  }
  // reduced motion: starburst static + rollbar gone
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await load("http://site.local/study.html");
  facts["reduced-motion"] = await evalJs(`(() => { const q = s => document.querySelector(s); return { burstAnim: getComputedStyle(q(".page"), "::after").animationName, rollbar: getComputedStyle(q(".rollbar")).display, navPos: getComputedStyle(q(".site-nav")).position }; })()`);
  await shot(`after-1440-reducedmotion-view.png`, false);
  await send("Emulation.setEmulatedMedia", { features: [] });
  // no-JS render: scripting off, all views stacked and readable
  await send("Emulation.setScriptExecutionDisabled", { value: true });
  for (const [wd, ht] of [[1440, 900], [390, 844]]) {
    await send("Emulation.setDeviceMetricsOverride", { width: wd, height: ht, deviceScaleFactor: 1, mobile: wd < 500 });
    await send("Page.navigate", { url: "http://site.local/study.html" });
    await sleep(2000);
    await shot(`after-${wd}-nojs-full.png`, true);
    facts["nojs-" + wd] = await evalJs(`(() => { const out = { views: {}, textLen: document.body.innerText.length, scrollW: document.scrollingElement.scrollWidth, vw: innerWidth }; document.querySelectorAll("[data-view]").forEach(v => { const cs = getComputedStyle(v); out.views[v.getAttribute("data-view")] = cs.display + "/" + cs.visibility; }); return out; })()`);
  }
  await send("Emulation.setScriptExecutionDisabled", { value: false });
  fs.writeFileSync(path.join(OUT, "facts-after.json"), JSON.stringify(facts, null, 1));
  console.log("done");
  child.kill();
  process.exit(0);
})().catch(e => { console.error(e); child.kill(); process.exit(1); });
