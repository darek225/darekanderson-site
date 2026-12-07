#!/usr/bin/env node
/* MOBILE CHROME verification: proves the three fixes at 390 + 360.
   Usage: node mc-verify.js [label] */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const LABEL = process.argv[2] || "after";
const OUT = path.join(ROOT, "mobile-chrome-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
const DIR = "/tmp/chr-mcv-" + LABEL; fs.mkdirSync(DIR, { recursive: true });
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=" + DIR],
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
const sleep = ms => new Promise(s => setTimeout(s, ms));
async function ev(expr) {
  const res = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw new Error("eval: " + JSON.stringify(res.exceptionDetails).slice(0, 500));
  return res.result.value;
}
async function shot(name) {
  const res = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(res.data, "base64"));
}
let fails = 0;
function ok(name, cond, extra) { console.log((cond ? "PASS  " : "FAIL  ") + name + (extra ? "  [" + extra + "]" : "")); if (!cond) fails++; }

(async () => {
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Page.addScriptToEvaluateOnNewDocument", { source: "try{sessionStorage.setItem('w2-welcome','1')}catch(e){}" });

  for (const W of [390, 360]) {
    const H = W === 390 ? 844 : 740;
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 2, mobile: true });
    await send("Page.navigate", { url: "http://site.local/index.html" });
    await sleep(3200);

    const overflow = await ev(`document.documentElement.scrollWidth - window.innerWidth`);
    ok(W + " no horizontal overflow", overflow <= 0, "overflow=" + overflow);

    /* ---- defect 1: park every gloss-band interactive under the badge ---- */
    const parks = await ev(`(async () => {
      const sleep = ms => new Promise(s => setTimeout(s, ms));
      const badge = document.querySelector('.p3-orbit');
      const band = document.querySelector('.hero.era-gloss');
      const targets = Array.from(band.querySelectorAll('a, button'));
      const out = [];
      for (const t of targets) {
        const br0 = badge.getBoundingClientRect();
        const docTop = t.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, docTop - br0.top - 4);
        await sleep(2100);
        const br = badge.getBoundingClientRect(), r = t.getBoundingClientRect();
        const ox = Math.min(br.right, r.right) - Math.max(br.left, r.left);
        const oy = Math.min(br.bottom, r.bottom) - Math.max(br.top, r.top);
        if (ox <= 2 || oy <= 2) { out.push({ el: t.textContent.trim().slice(0, 22), skipped: 'no-overlap-here' }); continue; }
        const cx = (Math.max(br.left, r.left) + Math.min(br.right, r.right)) / 2;
        const cy = (Math.max(br.top, r.top) + Math.min(br.bottom, r.bottom)) / 2;
        const at = document.elementFromPoint(cx, cy);
        out.push({ el: t.textContent.trim().slice(0, 22), ox: Math.round(ox), oy: Math.round(oy),
          op: parseFloat(getComputedStyle(badge).opacity), cleared: badge.classList.contains('p3-chrome-clear'),
          pe: getComputedStyle(badge).pointerEvents,
          atPoint: at === t || t.contains(at) ? 'target' : (at ? String(at.className).slice(0, 24) : 'none') });
      }
      return out;
    })()`);
    for (const p of parks) {
      if (p.skipped) { console.log("SKIP  " + W + " park " + p.el + " (target never reaches the badge corner)"); continue; }
      ok(W + " badge ghosts over " + p.el, p.cleared && p.op <= 0.15, "op=" + p.op + " clear=" + p.cleared + " overlap=" + p.ox + "x" + p.oy);
      ok(W + " click passes through to " + p.el, p.pe === "none" && p.atPoint === "target", "pe=" + p.pe + " at=" + p.atPoint);
    }

    /* ---- defect 1b: continuous sweep — no opaque badge over any band interactive ---- */
    const sweep = await ev(`(async () => {
      const sleep = ms => new Promise(s => setTimeout(s, ms));
      const badge = document.querySelector('.p3-orbit');
      const band = document.querySelector('.hero.era-gloss');
      const targets = Array.from(band.querySelectorAll('a, button'));
      const bandTop = band.getBoundingClientRect().top + window.scrollY;
      let bad = 0, checks = 0;
      for (let dy = -460; dy <= 560; dy += 40) {
        window.scrollTo(0, bandTop + dy);
        await sleep(210);
        const br = badge.getBoundingClientRect(), op = parseFloat(getComputedStyle(badge).opacity);
        for (const t of targets) {
          const r = t.getBoundingClientRect();
          const ox = Math.min(br.right, r.right) - Math.max(br.left, r.left);
          const oy = Math.min(br.bottom, r.bottom) - Math.max(br.top, r.top);
          if (ox > 2 && oy > 2) { checks++; if (op > 0.15) bad++; }
        }
      }
      return { bad, checks };
    })()`);
    ok(W + " sweep: badge never opaque over a band interactive", sweep.bad === 0, JSON.stringify(sweep));

    /* ---- defect 2 + 3: screenshot state, computed paint checks ---- */
    await ev(`(() => { const b = document.querySelector('.hero.era-gloss'); const top = b.getBoundingClientRect().top + window.scrollY; window.scrollTo(0, top - 285); })()`);
    await sleep(1600);
    const paint = await ev(`(() => {
      const before = getComputedStyle(document.querySelector('.era-gloss'), '::before');
      const blend = getComputedStyle(document.querySelector('.ah-blend'));
      return { orbBg: before.backgroundImage, blendBg: blend.backgroundImage };
    })()`);
    ok(W + " gloss ::before has no radial orbs", !/radial-gradient/.test(paint.orbBg), paint.orbBg.slice(0, 80));
    ok(W + " ah-blend no longer fades to light cyan", !/143, 212, 255/.test(paint.blendBg), paint.blendBg.slice(0, 90));
    await shot(LABEL + "-" + W + "-band.png");

    /* ---- hero at rest (defect 3 closed-nav / rest appearance) ---- */
    await ev(`window.scrollTo(0, 0)`);
    await sleep(1200);
    await shot(LABEL + "-" + W + "-hero-rest.png");
  }

  /* ---- reduced motion: badge spin is on the kill list ---- */
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  await sleep(2500);
  const rm = await ev(`(() => {
    const svg = document.querySelector('.p3-orbit svg');
    const cs = getComputedStyle(svg);
    return { name: cs.animationName, dur: cs.animationDuration };
  })()`);
  ok("reduced-motion kills the badge spin", rm.name === "none" || rm.dur === "0.001s" || rm.dur === "0s", JSON.stringify(rm));
  await send("Emulation.setEmulatedMedia", { features: [] });

  console.log(fails === 0 ? "ALL PASS" : fails + " FAILURES");
  child.kill("SIGKILL");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error("ERR", e.message); child.kill("SIGKILL"); process.exit(1); });
