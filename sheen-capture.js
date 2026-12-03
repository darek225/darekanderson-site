/* SHEEN FIX capture + style proof v3.
   Lessons from v1/v2: synthetic mouse events never produce :hover in
   this sandbox (use CSS.forcePseudoState, the polish lanes' method),
   and computed styles must be read AFTER transitions settle, in a
   separate eval from the one that changed state.
   --mode=before : section-sheen-fix.css fulfilled EMPTY (pre-fix)
   --mode=after  : the real file is served (post-fix)
   Outputs sheen-captures/<mode>-{doors-hover,fallout-hover}.png and
   <mode>-styles.json (computed styles + matched rules per state). */
"use strict";
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MODE = (process.argv.find(a => a.startsWith("--mode=")) || "--mode=after").split("=")[1];
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
setTimeout(() => { console.error("WATCHDOG: exceeded 170s, aborting"); process.exit(3); }, 170000);
const OUT = path.join(ROOT, "sheen-captures");
fs.mkdirSync(OUT, { recursive: true });

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-sheen3-" + MODE],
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
      if (MODE === "before" && rel.endsWith("section-sheen-fix.css")) data = Buffer.from("/* blocked for before-capture */");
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
async function nodeId(sel) {
  const doc = await send("DOM.getDocument", { depth: 1 });
  const q = await send("DOM.querySelector", { nodeId: doc.root.nodeId, selector: sel });
  return q.nodeId;
}
async function forceState(sel, states) {
  const nid = await nodeId(sel);
  await send("CSS.forcePseudoState", { nodeId: nid, forcedPseudoClasses: states });
  return nid;
}
async function shot(name, pageClip) {
  const res = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: pageClip });
  fs.writeFileSync(path.join(OUT, name), Buffer.from(res.data, "base64"));
}
const pageRect = sel => evalJs(`(() => { const el = document.querySelector("${sel}"); const r = el.getBoundingClientRect(); return { x: Math.max(0, r.left + window.scrollX - 10), y: Math.max(0, r.top + window.scrollY - 10), width: r.width + 20, height: r.height + 20, scale: 1 }; })()`);
const readDoor = (doorSel) => evalJs(`(() => {
  const d = document.querySelector("${doorSel}");
  const no = d.querySelector(".no");
  const csD = getComputedStyle(d), csN = getComputedStyle(no), csB = getComputedStyle(no, "::before");
  return { doorBoxShadow: csD.boxShadow, barFilter: csN.filter, barTextShadow: csN.textShadow,
    glintContent: csB.content, glintBackground: csB.backgroundImage.slice(0, 50), glintAnimation: csB.animationName,
    hover: d.matches(":hover"), focusWithin: d.matches(":focus-within"), active: d.matches(":active") };
})()`);

(async () => {
  fs.mkdirSync("/tmp/chr-sheen3-" + MODE, { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {}); await send("DOM.enable", {}); await send("CSS.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  await sleep(3400);
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); document.documentElement.style.scrollBehavior = "auto"; return true; })()`);
  await sleep(300);
  const result = { mode: MODE };

  /* ---- Win95 doors, SECTION 2 hover (forced) ---- */
  await evalJs(`document.querySelector(".era-doors").scrollIntoView({ block: "center" })`);
  await sleep(1800);
  result.doorsRest = await readDoor(".era-doors .doors .door:nth-child(2)");
  const d2 = await forceState(".era-doors .doors .door:nth-child(2)", ["hover"]);
  await sleep(700);
  result.doorsHover = await readDoor(".era-doors .doors .door:nth-child(2)");
  await shot(MODE + "-doors-hover.png", await pageRect(".era-doors"));
  await send("CSS.forcePseudoState", { nodeId: d2, forcedPseudoClasses: [] });

  /* ---- press (forced :active on SECTION 2) ---- */
  const d2b = await forceState(".era-doors .doors .door:nth-child(2)", ["active"]);
  await sleep(700);
  result.doorsActive = await readDoor(".era-doors .doors .door:nth-child(2)");
  await send("CSS.forcePseudoState", { nodeId: d2b, forcedPseudoClasses: [] });

  /* ---- keyboard: focus SECTION 1's link, settle, then read ---- */
  await evalJs(`document.querySelector(".era-doors .doors .door:nth-child(1) h3 a").focus()`);
  await sleep(700);
  result.doorsFocus = await evalJs(`(() => {
    const d1 = document.querySelector(".era-doors .doors .door:nth-child(1)");
    const no = d1.querySelector(".no"), link = d1.querySelector("h3 a");
    const csD = getComputedStyle(d1), csN = getComputedStyle(no), csL = getComputedStyle(link);
    return { activeIsLink: document.activeElement === link, focusWithin: d1.matches(":focus-within"), focusVisible: link.matches(":focus-visible"),
      doorBoxShadow: csD.boxShadow, barFilter: csN.filter, barTextShadow: csN.textShadow,
      linkBg: csL.backgroundColor, linkColor: csL.color, linkOutline: csL.outlineColor + " " + csL.outlineStyle + " " + csL.outlineWidth };
  })()`);
  await evalJs(`document.activeElement && document.activeElement.blur()`);

  /* ---- scope proof: Fallout door 1 hover (forced) keeps glow + sheen ---- */
  await evalJs(`document.querySelector(".era-fallout .doors .door:nth-child(1)").scrollIntoView({ block: "center" })`);
  await sleep(1500);
  const f1 = await forceState(".era-fallout .doors .door:nth-child(1)", ["hover"]);
  await sleep(700);
  result.falloutHover = await evalJs(`(() => {
    const d = document.querySelector(".era-fallout .doors .door:nth-child(1)");
    const csD = getComputedStyle(d), csA = getComputedStyle(d, "::after"), csH = getComputedStyle(d.querySelector("h3"));
    return { hover: d.matches(":hover"), doorBoxShadow: csD.boxShadow, doorFilter: csD.filter, h3TextShadow: csH.textShadow,
      sheenContent: csA.content, sheenAnimation: csA.animationName, sheenBackground: csA.backgroundImage.slice(0, 50) };
  })()`);
  await shot(MODE + "-fallout-hover.png", await pageRect(".era-fallout"));
  await send("CSS.forcePseudoState", { nodeId: f1, forcedPseudoClasses: [] });

  fs.writeFileSync(path.join(OUT, MODE + "-styles.json"), JSON.stringify(result, null, 2));
  console.log(MODE + " done");
  child.kill("SIGKILL");
  process.exit(0);
})().catch(e => { console.error("ERR", e.message); try { child.kill("SIGKILL"); } catch (_) {} process.exit(1); });
