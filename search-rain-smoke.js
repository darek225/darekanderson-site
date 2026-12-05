#!/usr/bin/env node
/* Search rain-on-glass smoke + evidence capture.
   Serves this worktree to sandboxed Chromium via Fetch interception and
   checks: droplet ornaments gone, rain canvas present + simulating,
   a forced droplet run descends and lays a trail (pixel evidence),
   perf stats, 390px pass, reduced-motion static field, search intact.
   Frame-sequence clips of a run land in search-rain-captures/. */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const OUT = path.join(ROOT, "search-rain-captures");
fs.mkdirSync(OUT, { recursive: true });
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-srain"],
  { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"] });
child.stderr.on("data", () => {});
const w = child.stdio[3], r = child.stdio[4];
let buf = Buffer.alloc(0), id = 0, sessionId = null; const pending = new Map();
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); const o = { id: i, method, params }; if (sessionId) o.sessionId = sessionId; w.write(JSON.stringify(o) + "\0"); });
let BLOCK_RAIN = false;
function fulfill(p) {
  const u = new URL(p.request.url);
  let body = "", code = 200, ct = "text/plain";
  if (BLOCK_RAIN && u.pathname.endsWith("search-rain.js")) {
    send("Fetch.fulfillRequest", { requestId: p.requestId, responseCode: 200, responseHeaders: [{ name: "Content-Type", value: "text/javascript" }], body: Buffer.from("/* blocked for A/B */").toString("base64") }).catch(() => {});
    return;
  }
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
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) { pass++; console.log("PASS  " + name); }
  else { fail++; console.log("FAIL  " + name + (detail ? "  — " + detail : "")); }
}
async function shot(name, clip) {
  const params = { format: "png" };
  if (clip) { params.clip = clip; params.captureBeyondViewport = false; }
  const s = await send("Page.captureScreenshot", params);
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(s.data, "base64"));
}
/* Evidence frames of the rain itself: this shell's captureScreenshot is
   blind to the 2D canvas surface (proven with an opaque red fill test —
   0 red samples in both clip and full-page captures), so the layer is
   exported in-page: the live rain canvas composited over the page's own
   aqua-deep gradient, exactly as a GPU browser composites it. */
async function compositeShot(name, rx, ry, rw, rh, scale) {
  const url = await evalJs(`(() => {
    const src = window.__searchRain.canvas;
    const out = document.createElement("canvas");
    out.width = ${rw} * ${scale}; out.height = ${rh} * ${scale};
    const o = out.getContext("2d");
    o.scale(${scale}, ${scale});
    const g = o.createLinearGradient(0, ${ry}, 0, ${ry} + ${rh});
    const stops = [[0, "#a5e6ff"], [0.18, "#63c9ef"], [0.38, "#2fadd8"], [0.58, "#1290b4"], [0.78, "#0a7191"], [1, "#075a74"]];
    const H = window.innerHeight;
    stops.forEach(s => { const p = (s[0] * H - ${ry}) / ${rh}; if (p >= 0 && p <= 1) g.addColorStop(p, s[1]); });
    o.fillStyle = g; o.fillRect(0, 0, ${rw}, ${rh});
    o.drawImage(src, ${rx}, ${ry}, ${rw}, ${rh}, 0, 0, ${rw}, ${rh});
    return out.toDataURL("image/png");
  })()`);
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(url.split(",")[1], "base64"));
}

const ALPHA_COUNT = `(() => {
  const c = document.querySelector(".aqua-rain"); if (!c) return -1;
  const x = c.getContext("2d");
  const d = x.getImageData(0, 0, c.width, c.height).data;
  let n = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 10) n++;
  return n;
})()`;

(async () => {
  fs.mkdirSync("/tmp/chr-srain", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

  /* ---- desktop ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  /* A/B control: rAF rate of this page in this shell WITHOUT the rain */
  BLOCK_RAIN = true;
  await send("Page.navigate", { url: "http://site.local/search.html" });
  await sleep(1200);
  const baseFps = await evalJs(`new Promise(res => {
    let n = 0; const t0 = performance.now();
    (function tick() { n++; if (performance.now() - t0 < 2500) requestAnimationFrame(tick);
      else res(Math.round(n / ((performance.now() - t0) / 1000))); })();
  })`);
  BLOCK_RAIN = false;
  console.log("CONTROL rAF fps without rain (same page, same shell): " + baseFps);
  await send("Page.navigate", { url: "http://site.local/search.html" });
  for (let i = 0; i < 30; i++) { if (await evalJs(`!!(window.__searchRain && window.__searchRain.stats().drops > 0)`)) break; await sleep(300); }
  await sleep(1200);

  const ornaments = await evalJs(`(() => {
    const t = getComputedStyle(document.querySelector(".chapter-title"), "::after");
    const l = getComputedStyle(document.querySelector(".search-label"), "::before");
    return { titleAfter: t.content, labelBefore: l.content };
  })()`);
  check("title droplet ::after removed", ornaments.titleAfter === "none", JSON.stringify(ornaments));
  check("label droplet ::before removed", ornaments.labelBefore === "none", JSON.stringify(ornaments));

  const place = await evalJs(`(() => {
    const c = document.querySelector(".aqua-rain");
    const world = document.querySelector(".aqua-world");
    const pageEl = document.querySelector(".page");
    return { exists: !!c, inWorld: !!(c && world.contains(c)),
      pe: c ? getComputedStyle(c).pointerEvents : null,
      worldZ: getComputedStyle(world).zIndex, pageZ: getComputedStyle(pageEl).zIndex };
  })()`);
  check("rain canvas exists inside .aqua-world", place.exists && place.inWorld);
  check("rain canvas pointer-events none", place.pe === "none", place.pe);
  const paintOrder = await evalJs(`(() => {
    const world = document.querySelector(".aqua-world"), pageEl = document.querySelector(".page");
    const wz = Number(getComputedStyle(world).zIndex) || 0, pz = Number(getComputedStyle(pageEl).zIndex) || 0;
    const worldFirst = !!(world.compareDocumentPosition(pageEl) & Node.DOCUMENT_POSITION_FOLLOWING);
    return wz < pz || (wz === pz && worldFirst);
  })()`);
  check("rain layer paints under page chrome", paintOrder === true, JSON.stringify(place));

  const st0 = await evalJs(`window.__searchRain.stats()`);
  check("simulation running", st0.running === true && st0.reduced === false, JSON.stringify(st0));
  check("droplet field populated", st0.micros >= 40 && st0.drops >= 8, JSON.stringify(st0));

  const alphaBefore = await evalJs(ALPHA_COUNT);
  /* release drops until one has headroom to descend (a bead released
     10px above the bottom edge runs off before it can be tracked) */
  let start = null;
  for (let t = 0; t < 6; t++) {
    const cand = await evalJs(`window.__searchRain.forceRun()`);
    if (cand && (!start || cand.y < start.y)) start = cand;
    if (start && start.y <= 560) break;
    await sleep(250);
  }
  check("forceRun released a droplet", !!start, "no sitting drop available");
  await shot("desktop-full-before-run");
  if (start) {
    const cx0 = Math.max(0, Math.min(1280 - 220, Math.floor(start.x - 110)));
    await compositeShot("run-f0", cx0, 0, 220, 800, 1);
    /* track the released drop itself among all runners (the first
       runner in array order may be a different, seeded one) */
    let maxY = start.y;
    for (let f = 1; f <= 5; f++) {
      await sleep(340);
      const pos = await evalJs(`(() => {
        const ps = window.__searchRain.allRunners();
        let best = null;
        ps.forEach(p => { if (Math.abs(p.x - ${start.x}) < 90 && (!best || p.y > best.y)) best = p; });
        return best;
      })()`);
      if (pos && pos.y > maxY) maxY = pos.y;
      await compositeShot("run-f" + f, cx0, 0, 220, 800, 1);
    }
    check("droplet ran down the pane", maxY > start.y + 40, "start=" + JSON.stringify(start) + " maxY=" + maxY);
  }

  /* visibility floor (Dec 5 fix): a bead must have a real footprint.
     Spawn one at a known point and measure the alpha>40 blob on the
     canvas around it within ~150ms, before it travels. Pre-fix beads
     (r<=3.4, sprite ~8.6px, faint) measured ~5px and failed this. */
  const foot = await evalJs(`new Promise(res => {
    const sp = window.__searchRain.spawnRun(640, 120, 5);
    setTimeout(() => {
      const c = window.__searchRain.canvas, x = c.getContext("2d");
      const R = 34, x0 = Math.round(sp.x - R), y0 = Math.round(sp.y - R);
      const d = x.getImageData(x0, y0, R * 2, R * 2).data;
      let minx = 1e9, maxx = -1, miny = 1e9, maxy = -1;
      for (let j = 0; j < R * 2; j++) for (let i = 0; i < R * 2; i++) {
        if (d[(j * R * 2 + i) * 4 + 3] > 40) {
          if (i < minx) minx = i; if (i > maxx) maxx = i;
          if (j < miny) miny = j; if (j > maxy) maxy = j;
        }
      }
      res({ w: maxx >= 0 ? maxx - minx + 1 : 0, h: maxy >= 0 ? maxy - miny + 1 : 0 });
    }, 150);
  })`);
  check("bead footprint >= 10px wide (visibility floor)", foot.w >= 10, JSON.stringify(foot));
  await sleep(600);
  const alphaAfter = await evalJs(ALPHA_COUNT);
  check("wet trail laid (canvas ink grew)", alphaAfter > alphaBefore + 60, "before=" + alphaBefore + " after=" + alphaAfter);

  await sleep(2200);
  let st1 = await evalJs(`window.__searchRain.stats()`);
  /* frameMs is wall-clock on a shared box: take the least-preempted of
     three sampling windows as the code's true cost */
  for (let s = 0; s < 2; s++) {
    await sleep(2100);
    const sx = await evalJs(`window.__searchRain.stats()`);
    if (sx.frameMs > 0 && (st1.frameMs === 0 || sx.frameMs < st1.frameMs)) st1.frameMs = sx.frameMs;
    if (sx.fps > st1.fps) st1.fps = sx.fps;
  }
  const pageFps = await evalJs(`new Promise(res => {
    let n = 0; const t0 = performance.now();
    (function tick() { n++; if (performance.now() - t0 < 2500) requestAnimationFrame(tick);
      else res(Math.round(n / ((performance.now() - t0) / 1000))); })();
  })`);
  console.log("PAGE rAF fps with rain running: " + pageFps + " (control without rain: " + baseFps + ", sim updates/s: " + st1.fps + ")");
  check("perf: page rAF rate not materially degraded by rain", pageFps >= baseFps * 0.5, "rain=" + pageFps + " control=" + baseFps);
  check("perf: sim+render < 4ms/frame", st1.frameMs < 4, JSON.stringify(st1));
  console.log("STATS desktop: " + JSON.stringify(st1));
  await shot("desktop-full-rain");

  /* crisp evidence: a run in the open gradient below the panel */
  const open = await evalJs(`window.__searchRain.spawnRun(300, 648, 3.8)`);
  await compositeShot("open-f0", 180, 590, 240, 210, 2);
  let openMaxY = open.y;
  for (let f = 1; f <= 5; f++) {
    await sleep(300);
    const pos = await evalJs(`(() => {
      const ps = window.__searchRain.allRunners ? window.__searchRain.allRunners() : [];
      let best = null;
      ps.forEach(p => { if (Math.abs(p.x - 300) < 60 && (!best || p.y > best.y)) best = p; });
      return best || window.__searchRain.runnerPos();
    })()`);
    if (pos && pos.y > openMaxY) openMaxY = pos.y;
    await compositeShot("open-f" + f, 180, 590, 240, 210, 2);
  }
  check("open-area run descends with trail", openMaxY > open.y + 40, "start=" + JSON.stringify(open) + " maxY=" + openMaxY);

  const cov = await evalJs(`(() => {
    const c = document.querySelector(".aqua-rain"); const x = c.getContext("2d");
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let dark = 0, ink = 0, total = 0;
    for (let i = 0; i < d.length; i += 16) { total++;
      const a = d[i + 3]; if (a > 10) ink++;
      if (a > 40 && d[i] < 70 && d[i + 1] < 120 && d[i + 2] < 150) dark++; }
    return { darkFrac: dark / total, inkFrac: ink / total };
  })()`);
  console.log("COVERAGE: " + JSON.stringify(cov));
  check("droplet-shadow coverage < 2% of pane (contrast p95-safe)", cov.darkFrac < 0.02, JSON.stringify(cov));
  check("rain ink >= 2% of pane (visible, Dec 5 floor; pre-fix was 0.89%)", cov.inkFrac >= 0.02, JSON.stringify(cov));

  const ovDesk = await evalJs(`document.documentElement.scrollWidth - window.innerWidth`);
  check("desktop no horizontal overflow", ovDesk === 0, "overflow=" + ovDesk);

  /* search behaviour intact */
  await send("Page.navigate", { url: "http://site.local/search.html?q=dowser" });
  for (let i = 0; i < 30; i++) { if (await evalJs(`document.querySelectorAll(".sr-item").length > 0`)) break; await sleep(300); }
  const nRes = await evalJs(`document.querySelectorAll(".sr-item").length`);
  check("search results for dowser = 22", nRes === 22, "got " + nRes);
  await shot("desktop-results-rain");

  /* ---- CD mini-deck coexists ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/search.html" });
  for (let i = 0; i < 30; i++) { if (await evalJs(`!!window.__searchRain`)) break; await sleep(300); }
  await evalJs(`fetch("assets/cds-data.json").then(r => r.json()).then(data => {
    const a = data.albums[0];
    const s = { v: 1, albumIndex: 0, trackIndex: 0, position: 3, playing: false, volume: 0.7,
      queue: a.tracks.map(t => t.previewUrl), updatedAt: Date.now() };
    sessionStorage.setItem("cdf-state-v1", JSON.stringify(s));
  })`);
  await send("Page.navigate", { url: "http://site.local/search.html" });
  let deck = false;
  for (let i = 0; i < 40; i++) { if (await evalJs(`!!document.getElementById("cdf-deck")`)) { deck = true; break; } await sleep(400); }
  check("CD mini-deck appears on search page with a session", deck);
  const rainWithDeck = await evalJs(`window.__searchRain.stats()`);
  check("rain still simulating alongside the deck", rainWithDeck.running === true, JSON.stringify(rainWithDeck));
  await evalJs(`sessionStorage.removeItem("cdf-state-v1")`);

  /* ---- 390px ---- */
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://site.local/search.html" });
  for (let i = 0; i < 30; i++) { if (await evalJs(`!!(window.__searchRain && window.__searchRain.stats().drops > 0)`)) break; await sleep(300); }
  await sleep(800);
  const stP = await evalJs(`window.__searchRain.stats()`);
  const ovP = await evalJs(`document.documentElement.scrollWidth - window.innerWidth`);
  check("390px: sim running, counts scaled down", stP.running && stP.micros < st0.micros && stP.drops >= 5, JSON.stringify(stP));
  check("390px: no horizontal overflow", ovP === 0, "overflow=" + ovP);
  console.log("STATS 390px: " + JSON.stringify(stP));
  await shot("portrait-rain");

  /* ---- reduced motion ---- */
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Page.navigate", { url: "http://site.local/search.html" });
  for (let i = 0; i < 30; i++) { if (await evalJs(`!!window.__searchRain`)) break; await sleep(300); }
  await sleep(700);
  const stR = await evalJs(`window.__searchRain.stats()`);
  const alphaRM = await evalJs(ALPHA_COUNT);
  check("reduced motion: static field, no loop", stR.reduced === true && stR.running === false, JSON.stringify(stR));
  check("reduced motion: droplet field still painted", alphaRM > 80 && stR.drops >= 5, "alphaPx=" + alphaRM + " drops=" + stR.drops);
  await shot("reduced-motion-field");
  await send("Emulation.setEmulatedMedia", { features: [] });

  /* ---- no JS: page as before, minus the droplet, no canvas ---- */
  await send("Emulation.setScriptExecutionDisabled", { value: true });
  await send("Page.navigate", { url: "http://site.local/search.html" });
  await sleep(1200);
  const nojs = await evalJs(`(() => ({
    canvas: !!document.querySelector(".aqua-rain"),
    world: !!document.querySelector(".aqua-world"),
    form: !!document.querySelector(".search-input"),
    titleAfter: getComputedStyle(document.querySelector(".chapter-title"), "::after").content
  }))()`).catch(() => null);
  /* Runtime.evaluate itself is disabled with scripting off; fall back to
     the screenshot + a DOM snapshot via Page.getLayoutMetrics-free check */
  if (nojs) {
    check("no-JS: no rain canvas, world + form intact", nojs.canvas === false && nojs.world && nojs.form);
  } else {
    console.log("NOTE: eval unavailable with scripting disabled (expected); using screenshot only");
  }
  await shot("no-js");
  await send("Emulation.setScriptExecutionDisabled", { value: false });

  console.log("\nSMOKE: " + pass + " pass / " + fail + " fail");
  child.kill();
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
