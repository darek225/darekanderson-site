#!/usr/bin/env node
/* SECTION HEADER capture + verification tool: serves this worktree to
   sandboxed Chromium via Fetch interception, walks every home section,
   records the header theme + computed styles per section, computes
   per-theme link contrast from the computed colours, screenshots the
   header in every theme + the PS3 pills, checks portrait overflow,
   the no-section-header fallback (original pills), and reduced motion.
   Usage: node section-header-capture.js */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "section-header-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
let STRIP = false; // when true, serve index.html without the section-header tags

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-shx"],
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
    try {
      let data = fs.readFileSync(path.join(ROOT, rel));
      if (STRIP && rel.endsWith("index.html")) {
        data = Buffer.from(data.toString("utf8")
          .replace('<link rel="stylesheet" href="assets/section-header.css">', "")
          .replace('<script src="assets/section-header.js" defer></script>', ""), "utf8");
      }
      body = data.toString("base64"); ct = MIME[path.extname(rel).toLowerCase()] || "application/octet-stream";
    } catch (e) { code = 404; body = Buffer.from("nf").toString("base64"); }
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

/* WCAG contrast from computed colours. For a gradient bar, every stop
   is composited over black and over white (translucent bars) and the
   worst ratio against the text colour wins — the honest worst case. */
function parseRGB(s) { const m = /rgba?\(([^)]+)\)/.exec(s || ""); if (!m) return null; const p = m[1].split(",").map(x => parseFloat(x)); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
function lum(c) { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); }
function ratio(c1, c2) { const l1 = lum(c1), l2 = lum(c2); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }
function over(c, bg) { return { r: c.r * c.a + bg.r * (1 - c.a), g: c.g * c.a + bg.g * (1 - c.a), b: c.b * c.a + bg.b * (1 - c.a), a: 1 }; }
function worstRatio(text, barBgImage, barBgColor) {
  const stops = [];
  if (barBgImage && barBgImage !== "none") { const re = /rgba?\([^)]+\)/g; let m; while ((m = re.exec(barBgImage))) stops.push(parseRGB(m[0])); }
  const bc = parseRGB(barBgColor); if (bc && bc.a > 0) stops.push(bc);
  if (!stops.length) stops.push({ r: 255, g: 255, b: 255, a: 1 });
  let worst = Infinity;
  for (const s of stops) {
    for (const under of [{ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }]) {
      worst = Math.min(worst, ratio(text, over(s, under)));
    }
  }
  return Math.round(worst * 100) / 100;
}

const FACTS = `(() => {
  const g = (sel, props, pseudo) => { const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el, pseudo || null); const o = {};
    props.forEach(p => o[p] = cs.getPropertyValue(p)); return o; };
  const top = document.querySelector(".kit-top");
  const link = document.querySelector(".kit-top nav a");
  const linkCs = link ? getComputedStyle(link) : null;
  const barCs = top ? getComputedStyle(top) : null;
  return {
    theme: window.__sectionHeaderTest ? window.__sectionHeaderTest.theme() : "(no hook)",
    hookSections: window.__sectionHeaderTest ? window.__sectionHeaderTest.sections : null,
    topClass: top ? top.className : null,
    barBg: barCs ? barCs.getPropertyValue("background-image") : null,
    barBgColor: barCs ? barCs.getPropertyValue("background-color") : null,
    barRadius: barCs ? barCs.getPropertyValue("border-radius") : null,
    barBorder: barCs ? barCs.getPropertyValue("border-top-width") + " " + barCs.getPropertyValue("border-top-style") + " " + barCs.getPropertyValue("border-top-color") : null,
    linkColor: linkCs ? linkCs.getPropertyValue("color") : null,
    linkBg: linkCs ? linkCs.getPropertyValue("background-image") : null,
    linkBgColor: linkCs ? linkCs.getPropertyValue("background-color") : null,
    linkFont: linkCs ? linkCs.getPropertyValue("font-family") : null,
    wordColor: g(".kit-top .kit-word", ["color"]),
    clockDisplay: g(".kit-top .p3-clock", ["display"]),
    docOverflow: document.documentElement.scrollWidth - window.innerWidth
  };
})()`;

const PILL_FACTS = `(() => {
  const g = (sel, props, pseudo) => { const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el, pseudo || null); const o = {};
    props.forEach(p => o[p] = cs.getPropertyValue(p)); return o; };
  return {
    btn: g(".era-gloss .cta-row .btn", ["background-color", "background-image", "color", "font-family", "font-weight", "border-top-width", "box-shadow"]),
    btnBefore: g(".era-gloss .cta-row a[href='#doors']", ["background-color", "width", "height"], "::before"),
    btnBeforeMask: (() => { const el = document.querySelector(".era-gloss .cta-row a[href='#doors']"); const cs = getComputedStyle(el, "::before"); return (cs.getPropertyValue("-webkit-mask-image") || cs.getPropertyValue("mask-image") || "").slice(0, 60); })(),
    rerollBeforeMask: (() => { const el = document.querySelector(".era-gloss .cta-row .reroll"); const cs = getComputedStyle(el, "::before"); return (cs.getPropertyValue("-webkit-mask-image") || cs.getPropertyValue("mask-image") || "").slice(0, 60); })(),
    stat: g(".era-gloss .stats .stat", ["background-color", "display", "border-top-width", "box-shadow"]),
    statB: g(".era-gloss .stats .stat b", ["color", "font-family", "font-size"]),
    statSpan: g(".era-gloss .stats .stat span", ["color", "font-family"]),
    statBeforeMask: (() => { const el = document.querySelector(".era-gloss .stats .stat[data-pop='files']"); const cs = getComputedStyle(el, "::before"); return (cs.getPropertyValue("-webkit-mask-image") || cs.getPropertyValue("mask-image") || "").slice(0, 60); })(),
    wildBeforeMask: (() => { const el = document.querySelector(".era-gloss .stats .stat:not([data-pop])"); const cs = getComputedStyle(el, "::before"); return (cs.getPropertyValue("-webkit-mask-image") || cs.getPropertyValue("mask-image") || "").slice(0, 60); })()
  };
})()`;

const SECTIONS = [
  ["top", "window.scrollTo(0,0)", "detroit"],
  ["gloss", "document.querySelector('.hero.era-gloss').scrollIntoView()", "ps3"],
  ["tank", "document.querySelector('#tank').scrollIntoView()", "tank"],
  ["doors95", "document.querySelector('.era-doors').scrollIntoView()", "win95"],
  ["machines", "document.querySelector('#machines').scrollIntoView()", "source"],
  ["work", "document.querySelector('#work').scrollIntoView()", "xp"],
  ["notes", "document.querySelector('#notes').scrollIntoView()", "news"],
  ["study", "document.querySelector('#study').scrollIntoView()", "study"],
  ["fallout", "document.querySelector('#doors').scrollIntoView()", "fallout"],
  ["brutal", "document.querySelector('.era-brutal').scrollIntoView()", "brutal"],
  ["contact", "window.scrollTo(0, document.body.scrollHeight)", "teletext"]
];

/* the page smooth-scrolls, so a theme read must wait for the scroll to
   settle: poll until the hook reports the expected theme (or give up
   after ~6s and record what it actually says) */
async function waitTheme(expected) {
  for (let i = 0; i < 30; i++) {
    const t = await evalJs(`(() => window.__sectionHeaderTest ? window.__sectionHeaderTest.theme() : "(no hook)")()`).catch(() => "(err)");
    if (t === expected) { await sleep(950); return t; }
    await sleep(200);
  }
  return await evalJs(`(() => window.__sectionHeaderTest ? window.__sectionHeaderTest.theme() : "(no hook)")()`).catch(() => "(err)");
}
async function waitReady() {
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(`(() => !!(document.querySelector(".kit-top nav a") && window.__sectionHeaderTest))()`).catch(() => false);
    if (ready) break;
    await sleep(500);
  }
  await sleep(600);
}

(async () => {
  fs.mkdirSync("/tmp/chr-shx", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  const report = { themes: {}, contrast: {} };
  /* ---------- desktop walk ---------- */
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  await waitReady();
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`);
  await sleep(300);

  for (const [name, scrollJs, expected] of SECTIONS) {
    await evalJs(`(() => { ${scrollJs}; return true; })()`);
    const settled = await waitTheme(expected);
    const facts = await evalJs(FACTS);
    facts.expected = expected; facts.settledAs = settled;
    report.themes[name] = facts;
    const text = parseRGB(facts.linkColor);
    /* link sits on its own pill bg if it has one, else on the bar */
    const linkBg = parseRGB(facts.linkBgColor);
    let cr;
    if (linkBg && linkBg.a > 0.05) {
      const barStops = []; const re = /rgba?\([^)]+\)/g; let m;
      if (facts.barBg && facts.barBg !== "none") while ((m = re.exec(facts.barBg))) barStops.push(parseRGB(m[0]));
      const bc = parseRGB(facts.barBgColor); if (bc && bc.a > 0) barStops.push(bc);
      if (!barStops.length) barStops.push({ r: 255, g: 255, b: 255, a: 1 });
      let worst = Infinity, dark = Infinity;
      for (const s of barStops) for (const under of [{ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }]) {
        const rr = ratio(text, over(linkBg, over(s, under)));
        worst = Math.min(worst, rr);
        if (under.r === 0) dark = Math.min(dark, rr);
      }
      cr = Math.round(worst * 100) / 100;
      report.contrastDark = report.contrastDark || {};
      report.contrastDark[name] = Math.round(dark * 100) / 100;
    } else {
      cr = worstRatio(text, facts.barBg, facts.barBgColor);
    }
    report.contrast[name] = cr;
    const shot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, "theme-" + name + ".png"), Buffer.from(shot.data, "base64"));
    console.log(name + ": theme=" + facts.theme + " (want " + expected + ") overflow=" + facts.docOverflow + " linkContrast=" + cr + " clock=" + (facts.clockDisplay && facts.clockDisplay.display));
  }

  /* ---------- gloss pills close-up ---------- */
  await evalJs(`(() => { document.querySelector(".era-gloss .stats").scrollIntoView({ block: "center" }); return true; })()`);
  await waitTheme("ps3");
  report.pills = await evalJs(PILL_FACTS);
  const pshot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "pills-gloss.png"), Buffer.from(pshot.data, "base64"));
  console.log("pills: btn mask=" + report.pills.btnBeforeMask.slice(0, 30) + " stat display=" + report.pills.stat.display + " statB color=" + report.pills.statB.color);

  /* ---------- portrait ---------- */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  await waitReady();
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); return true; })()`);
  const pFacts = [];
  for (const [name, scrollJs, expected] of [["portrait-top", "window.scrollTo(0,0)", "detroit"], ["portrait-gloss", "document.querySelector('.hero.era-gloss').scrollIntoView()", "ps3"], ["portrait-work", "document.querySelector('#work').scrollIntoView()", "xp"]]) {
    await evalJs(`(() => { ${scrollJs}; return true; })()`);
    await waitTheme(expected);
    const f = await evalJs(FACTS);
    pFacts.push({ name, theme: f.theme, overflow: f.docOverflow });
    const shot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(shot.data, "base64"));
    console.log(name + ": theme=" + f.theme + " overflow=" + f.docOverflow);
  }
  report.portrait = pFacts;

  /* ---------- reduced motion: themes still swap, transitions die ---------- */
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  await waitReady();
  report.reducedMotion = await evalJs(`(() => {
    const top = document.querySelector(".kit-top");
    if (!top) return { error: "no .kit-top" };
    const cs = getComputedStyle(top);
    return { theme: window.__sectionHeaderTest ? window.__sectionHeaderTest.theme() : "(no hook)",
             transitionProperty: cs.getPropertyValue("transition-property"),
             transitionDuration: cs.getPropertyValue("transition-duration") };
  })()`);
  console.log("reduced-motion: theme=" + report.reducedMotion.theme + " transition=" + report.reducedMotion.transitionProperty + "/" + report.reducedMotion.transitionDuration);
  await send("Emulation.setEmulatedMedia", { features: [] });

  /* ---------- stripped: no section-header files = original pills ---------- */
  STRIP = true;
  await send("Page.navigate", { url: "http://site.local/index.html" });
  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(`(() => !!document.querySelector(".kit-top nav a"))()`).catch(() => false);
    if (ready) break;
    await sleep(500);
  }
  await sleep(600);
  report.stripped = await evalJs(`(() => {
    const top = document.querySelector(".kit-top");
    const cs = top ? getComputedStyle(top) : null;
    return { hasHook: !!window.__sectionHeaderTest, topClass: top ? top.className : null,
             theme: top ? top.getAttribute("data-sh-theme") : null,
             barRadius: cs ? cs.getPropertyValue("border-radius") : null,
             barBgColor: cs ? cs.getPropertyValue("background-color") : null };
  })()`);
  const sshot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, "stripped-original.png"), Buffer.from(sshot.data, "base64"));
  console.log("stripped: hook=" + report.stripped.hasHook + " class=" + report.stripped.topClass + " radius=" + report.stripped.barRadius);

  fs.writeFileSync(path.join(OUT, "facts.json"), JSON.stringify(report, null, 2));
  console.log("facts written to " + path.join(OUT, "facts.json"));
  child.kill();
  process.exit(0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
