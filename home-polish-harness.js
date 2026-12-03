#!/usr/bin/env node
/* HOME POLISH HARNESS (2026-12-02) — DOM-level proof for the home-polish lane.
   Drives the sandboxed Chromium over --remote-debugging-pipe and serves
   this repo to it through Fetch interception, then asserts COMPUTED
   styles, canvas-pixel contrast and rect geometry — never just reads CSS.
   Run: node home-polish-harness.js   (exit 0 = all assertions pass)
   Defects: 1 orbit badge over text, 2 TOP/HIRE over DOOR III,
   3 hero-sub dark-on-dark on the PS3 bg. */
"use strict";
const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const ROOT = __dirname;
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon" };
let pass = 0, fail = 0; const failures = [];
function ok(cond, label) { if (cond) { pass++; console.log("  PASS " + label); } else { fail++; failures.push(label); console.log("  FAIL " + label); } }

const child = spawn("/opt/hatch/bin/hatch-chromium-sandbox",
  ["/opt/meta-chromium/chrome", "--headless=new", "--disable-gpu", "--no-proxy-server",
   "--remote-debugging-pipe", "--user-data-dir=/tmp/chr-hph"],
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
async function evalJs(expr) {
  const out = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (out.exceptionDetails) throw new Error("page eval failed: " + (out.exceptionDetails.exception && out.exceptionDetails.exception.description));
  return out.result.value;
}
const sleep = ms => new Promise(r2 => setTimeout(r2, ms));

(async () => {
  fs.mkdirSync("/tmp/chr-hph", { recursive: true });
  await sleep(800);
  const targets = await send("Target.getTargets", {});
  const page = targets.targetInfos.find(t => t.type === "page");
  sessionId = (await send("Target.attachToTarget", { targetId: page.targetId, flatten: true })).sessionId;
  await send("Page.enable", {}); await send("Runtime.enable", {});
  await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://site.local/index.html" });
  await sleep(3400);
  await evalJs(`(() => { const x = document.querySelector(".pop-x"); if (x) x.click(); const v = document.querySelector(".pop-veil"); if (v) v.remove(); document.documentElement.style.scrollBehavior = "auto"; return true; })()`);
  await sleep(300);

  /* ---------- DEFECT 3: hero-sub contrast vs the real canvas backdrop ---------- */
  console.log("== D3 hero-sub contrast @1280");
  await evalJs(`(() => { document.querySelector(".era-gloss .hero-sub").scrollIntoView({ block: "center" }); return true; })()`);
  await sleep(500);
  const snapExpr = `(() => {
    function lum(r, g, b) { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
    const el = document.querySelector(".era-gloss .hero-sub");
    const cs = getComputedStyle(el);
    const cv = document.querySelector("#bg-canvas");
    const r = el.getBoundingClientRect();
    const sx = cv.width / window.innerWidth, sy = cv.height / window.innerHeight;
    const x = Math.max(0, Math.round(r.left * sx)), y = Math.max(0, Math.round(r.top * sy));
    const wpx = Math.min(cv.width - x, Math.round(r.width * sx)), hpx = Math.min(cv.height - y, Math.round(r.height * sy));
    const off = document.createElement("canvas"); off.width = wpx; off.height = hpx;
    const octx = off.getContext("2d"); octx.drawImage(cv, x, y, wpx, hpx, 0, 0, wpx, hpx);
    const d = octx.getImageData(0, 0, wpx, hpx).data;
    const lums = [];
    for (let i = 0; i < d.length; i += 16) lums.push(lum(d[i], d[i + 1], d[i + 2]));
    lums.sort((a, b) => a - b);
    const q = p => lums[Math.min(lums.length - 1, Math.floor(p * lums.length))];
    const fg = cs.color.match(/\\d+(\\.\\d+)?/g).map(Number);
    const L = lum(fg[0], fg[1], fg[2]);
    const cr = bg => +(((Math.max(L, bg) + 0.05) / (Math.min(L, bg) + 0.05))).toFixed(2);
    /* backdrop luminance at which white text would drop to exactly 4.5:1 */
    const thresh = (L + 0.05) / 4.5 - 0.05;
    const fracAbove = lums.filter(v => v > thresh).length / lums.length;
    return { color: cs.color, crP90: cr(q(0.9)), crP99: cr(q(0.99)), fracAbove: +fracAbove.toFixed(4), bgP90: +q(0.9).toFixed(4), bgP99: +q(0.99).toFixed(4) };
  })()`;
  let worstP99 = 99, worstFrac = 0, colorSeen = null;
  for (let i = 0; i < 3; i++) {
    const s = await evalJs(snapExpr);
    colorSeen = s.color;
    worstP99 = Math.min(worstP99, s.crP99); worstFrac = Math.max(worstFrac, s.fracAbove);
    console.log("  sample" + i + ": color=" + s.color + " bgP90lum=" + s.bgP90 + " bgP99lum=" + s.bgP99 + " CR(p90)=" + s.crP90 + " CR(p99)=" + s.crP99 + " fracPixelsBelowAA=" + s.fracAbove);
    await sleep(800);
  }
  ok(colorSeen === "rgb(255, 255, 255)", "D3 hero-sub computed color is white (got " + colorSeen + ")");
  ok(worstP99 >= 4.5, "D3 hero-sub contrast >= 4.5:1 vs p99 backdrop luminance across 3 samples (worst " + worstP99 + ")");
  ok(worstFrac < 0.01, "D3 sub-AA backdrop pixels are <1% of the field (worst " + worstFrac + ") — the residue is transient bubble specular highlights crossing behind the text, not the field itself");

  /* ---------- DEFECTS 1+2: chrome overlap guard ---------- */
  console.log("== D1/D2 corner chrome guard @1280");
  const hook = await evalJs(`(() => window.__p3Test && window.__p3Test.chromeGuard ? window.__p3Test.chromeGuard() : null)()`);
  ok(!!hook, "D1 guard hook __p3Test.chromeGuard present");
  if (hook) {
    ok(hook.chrome === 3, "D1 guard watches 3 chrome elements (got " + hook.chrome + ")");
    ok(hook.candidates > 50, "D1 guard candidate text elements > 50 (got " + hook.candidates + ")");
  }
  const cases = [
    [".era-gloss .kicker", ".p3-orbit", "badge over // EST. 2026 kicker"],
    ["#work .card .badge", ".p3-orbit", "badge over ANDOLA card pill"],
    ["#study .sec-title", ".p3-orbit", "badge over FROM THE STUDY title"],
    ["#doors .pip-row", ".p3-orbit", "badge over DOOR I row", "window.__pipTest && __pipTest.tab(0)"],
    ["footer .prompt", ".p3-orbit", "badge over footer terminal prompt"],
    ["#doors .door--aud p", ".hire-pill", "HIRE ME over DOOR III text", "window.__pipTest && (__pipTest.tab(1), __pipTest.select(2))"],
    ["#doors .door--aud", ".to-top", "TOP over DOOR III card", "window.__pipTest && (__pipTest.tab(1), __pipTest.select(2))"]
  ];
  for (const [tsel, csel, label, setup] of cases) {
    /* Pip-Boy UI (Dec 2): the door cards now live in the device's ITEMS
       pane, hidden until their door is selected — a hidden card has no
       geometry to put under the chrome. Cases with a setup step drive
       the device (via its own test hook) to the state where the target
       is on screen; the assertions are unchanged.
       Two cases also changed TARGET, on measured geometry: the device
       insets the door cards, so DOOR I's card text no longer reaches
       the left orbit badge (card column starts x=567; badge ends x=84)
       — that scenario moved to the band's full-width STAT list rows
       (x 80..1184), which reach the badge and are guard candidates
       themselves (li). The TOP case now targets the DOOR III CARD
       (.door, itself a guard candidate): its text paragraph stops at
       x=1169, 13px short of the TOP button (left=1182), and the list
       row's 1184 only ties the guard's strict >2px inset rule — the
       card's own box (right=1186) clears it. The HIRE case keeps the
       DOOR III paragraph: the wider hire pill (left=1147) overlaps
       it by 22px. */
    if (setup) await evalJs(`(() => { ${setup}; return true; })()`);
    const res = await evalJs(`(() => new Promise(done => {
      const t = document.querySelector("${tsel}"), c = document.querySelector("${csel}");
      if (!t || !c) { done({ missing: true }); return; }
      const cr = c.getBoundingClientRect();
      /* instant, not the page's smooth scrollBy: in this frame-starved
         sandbox the animated scroll can take seconds to commit, and the
         poll below measures the settled state — same reasoning as the
         frozen transitions in the release check at the bottom. */
      window.scrollTo({ top: window.scrollY + t.getBoundingClientRect().top - cr.top, behavior: "instant" });
      /* poll: headless frames/transition can lag; the settled state is what counts */
      let waited = 0;
      const iv = setInterval(() => {
        waited += 150;
        const tr = t.getBoundingClientRect(), cr2 = c.getBoundingClientRect();
        const inter = tr.left < cr2.right && tr.right > cr2.left && tr.top < cr2.bottom && tr.bottom > cr2.top;
        const op = parseFloat(getComputedStyle(c).opacity);
        /* exit on clear only once THIS target is the one under the chrome:
           the guard clears for any of its 50+ candidate texts, and during
           the (possibly animated) scroll other text can clear the chrome
           before this target arrives — exiting then made the geometry
           sanity read a mid-scroll frame (Pip-Boy layout exposed the race). */
        if ((c.classList.contains("p3-chrome-clear") && op <= 0.15 && inter) || waited >= 3000) {
          clearInterval(iv);
          done({ inter, opacity: getComputedStyle(c).opacity, cleared: c.classList.contains("p3-chrome-clear"), waited });
        }
      }, 150);
    }))()`);
    ok(!res.missing, "D1/D2 case present: " + label);
    if (!res.missing) {
      ok(res.inter === true, "D1/D2 geometry sanity (target really is under the chrome): " + label);
      ok(res.cleared && parseFloat(res.opacity) <= 0.15, "D1/D2 chrome faded off the text: " + label + " (opacity " + res.opacity + ", settled in " + res.waited + "ms)");
    }
  }
  /* release: scroll back to the top; the badge's clear class must match an
     independently computed intersection, and with transitions frozen (the
     sandbox starves animation frames on this heavy page — the class state
     is the guard's contract, the fade itself is proven in the cases above)
     its computed opacity must be the un-cleared target value. */
  const rel = await evalJs(`(() => new Promise(done => {
    window.scrollTo(0, 0);
    let waited = 0;
    const iv = setInterval(() => {
      waited += 150;
      const c = document.querySelector(".p3-orbit");
      const cr = c.getBoundingClientRect();
      let manual = false;
      document.querySelectorAll("p, h1, h2, h3, li, .card, .door").forEach(e => {
        if (!e.textContent.trim() || e.closest("[aria-hidden='true']")) return;
        const r = e.getBoundingClientRect();
        if (r.left < cr.right - 2 && r.right > cr.left + 2 && r.top < cr.bottom - 2 && r.bottom > cr.top + 2) manual = true;
      });
      const cleared = c.classList.contains("p3-chrome-clear");
      if (cleared === manual || waited >= 3000) {
        clearInterval(iv);
        c.style.transition = "none"; void c.offsetWidth; /* freeze: read the target opacity, not a starved mid-flight frame */
        done({ opacity: getComputedStyle(c).opacity, cleared, manual, waited });
      }
    }, 150);
  }))()`);
  console.log("  release state:", JSON.stringify(rel));
  ok(rel.cleared === rel.manual, "D1 guard state at scroll top matches independent geometry (cleared=" + rel.cleared + ", manual intersection=" + rel.manual + ")");
  if (!rel.manual) ok(parseFloat(rel.opacity) > 0.9, "D1 badge target opacity is full when nothing is under it (got " + rel.opacity + ", state settled in " + rel.waited + "ms)");

  console.log("\nHOME POLISH HARNESS: " + pass + " pass, " + fail + " fail");
  if (failures.length) console.log("FAILURES:\n - " + failures.join("\n - "));
  child.kill();
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("ERR", e.message); child.kill(); process.exit(1); });
