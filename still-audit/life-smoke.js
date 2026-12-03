/* Still-life smoke check: real headless Chromium against the
   real index.html + android-hero.js.

   The rest state is the held PHOTOGRAPH with the living stack
   over it (idle-likeness's rest; restored as the default by
   hero-best, which gated the clip-family rest off — every
   generated idle grades above the likeness bar, and the family
   rotation made spoke returns land on a different redrawn face
   each time). These are the original still-life checks, run
   against the plain page as they were before the family lane:
   the stack is up at rest with amplitude ~1; the breath
   transform moves between samples; the life composite is the
   photograph (screenshot MAD vs the plain still ~0 at the
   breath trough); a poke drops the stack and the photograph
   rest restores it; no page errors.

   (History: the clip-family lane re-contracted this smoke into
   two phases — family rest + network-abort fallback. Hero-best
   removes the family phase: with the gate off there is no
   family rest to assert, and the abort world is now just the
   plain page. The checks themselves are unchanged.) */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
let puppeteer;
try { puppeteer = require("puppeteer-core"); }
catch (e) { puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core"); }
const CHROME = process.env.CHROME_PATH ||
  "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(ROOT, p);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("nf"); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});
let failures = 0;
function check(name, cond, extra) {
  console.log((cond ? "PASS" : "FAIL") + "  " + name + (extra != null ? "  [" + extra + "]" : ""));
  if (!cond) failures++;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await new Promise(r => server.listen(8947, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });

  /* SwiftShader renders this page at ~0.6 fps, so wall-clock waits
     under-count frames by ~100x. Drive frames deterministically
     through the player's own test hook (the same step() the node
     harnesses use) and poll only for the wall-clock events (clip
     load / end / watchdog). */
  async function waitFor(page, fn, timeout, label) {
    const t0 = Date.now();
    for (;;) {
      const v = await page.evaluate(fn);
      if (v) return v;
      if (Date.now() - t0 > timeout) throw new Error("timeout waiting for " + label);
      await sleep(700);
    }
  }

  /* ================= photo rest (the only rest) ================= */
  {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
    await page.setViewport({ width: 1600, height: 900 });
    await page.goto("http://127.0.0.1:8947/index.html", { waitUntil: "load", timeout: 90000 });
    await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
    /* the rest is the photograph: still up, nothing playing, stack on */
    const fb = await waitFor(page, () => {
      const T = window.__androidTest;
      const st = T.state();
      return st.current === "idle" && !st.playing && st.stillOn && T.life().on
        ? { stillSrc: st.stillSrc } : null;
    }, 60000, "the held photograph rest");
    check("rest: the photograph is the rest (no family clip plays)", !!fb, JSON.stringify(fb));
    await page.evaluate(() => window.__androidTest.step(150));
    const s1 = await page.evaluate(() => {
      const T = window.__androidTest;
      const life = document.getElementById("ah-life");
      return {
        life: T.life(),
        op: getComputedStyle(life).opacity,
        breathT: document.getElementById("ah-life-breath").style.transform,
        current: T.state().current
      };
    });
    check("rest: current is idle", s1.current === "idle", s1.current);
    check("rest: life hook reports on", s1.life.on === true);
    check("rest: life amplitude ~1", s1.life.amp > 0.9, String(s1.life.amp));
    check("rest: computed opacity 1", s1.op === "1", s1.op);
    /* advance the breath half a period: the breath phase is clocked
       off Date.now, so move the page clock by stepping in a loop
       while real time passes — 4.1s of wall time at any frame rate
       changes the phase; step() applies it. */
    await sleep(4100);
    await page.evaluate(() => window.__androidTest.step(3));
    const s2 = await page.evaluate(() => ({
      breathT: document.getElementById("ah-life-breath").style.transform,
      amp: window.__androidTest.life().amp
    }));
    check("breath: transform moves between samples", s1.breathT !== s2.breathT, s1.breathT + " -> " + s2.breathT);
    /* hero-life: the breath is stronger now (1.020 ceiling), so the
       fidelity shot below is gated to the breath TROUGH (phase ~0,
       b ~ 0), where the composite must again be the photograph
       itself. The check's intent is unchanged: at zero breath the
       stack distorts nothing. */
    for (let i = 0; i < 40; i++) {
      const ph = await page.evaluate(() => Date.now() % 8000);
      if (ph < 600) break;
      await sleep(300);
    }
    await page.evaluate(() => window.__androidTest.step(2));
    const shotB = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(__dirname, "rest-life-on.png"), shotB);
    /* force the stack off: the photograph underneath must be the same image */
    await page.evaluate(() => { document.getElementById("ah-life").style.transition = "none"; document.getElementById("ah-life").classList.remove("ah-on"); });
    await sleep(300);
    const shotC = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(__dirname, "rest-life-off.png"), shotC);
    const { execSync } = require("child_process");
    const mad = execSync("python3 -c \"\n" +
      "import numpy as np,sys\n" +
      "from PIL import Image\n" +
      "a=np.asarray(Image.open(sys.argv[1]).convert('L').resize((156,88)),dtype=np.float32)\n" +
      "b=np.asarray(Image.open(sys.argv[2]).convert('L').resize((156,88)),dtype=np.float32)\n" +
      "print(round(float(np.mean(np.abs(a-b))),3))\" " +
      path.join(__dirname, "rest-life-on.png") + " " + path.join(__dirname, "rest-life-off.png")).toString().trim();
    check("composite == photograph at breath trough (screenshot MAD < 0.6)", parseFloat(mad) < 0.6, "MAD " + mad);
    /* poke: the stack must leave, then return with the photograph */
    await page.evaluate(() => { document.getElementById("ah-life").style.transition = ""; });
    const poke = await page.evaluate(() => {
      const T = window.__androidTest;
      const before = T.life().on;
      T.poke("nose");
      return { before, during: T.life().on };
    });
    check("poke: life was on, drops at bridge start", poke.before === true && poke.during === false, JSON.stringify(poke));
    const s3 = await waitFor(page, () => {
      const st = window.__androidTest.state();
      return st.current === "idle" && !st.playing && st.stillOn && window.__androidTest.life().on
        ? { life: window.__androidTest.life(), current: st.current } : null;
    }, 60000, "return to the photograph rest with life on");
    check("poke: back at the photograph rest with life on", s3.current === "idle" && s3.life.on === true, JSON.stringify(s3));
    check("no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
    await page.close();
  }

  await browser.close();
  server.close();
  console.log(failures ? ("SMOKE FAILURES: " + failures) : "SMOKE ALL PASS");
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error("SMOKE ERROR", e); process.exit(2); });
