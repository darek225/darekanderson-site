/* Clip-family frame sampling: real headless Chromium against the
   integrated build. Samples, with screenshots:
   1. rest — a family clip playing (records the hub segment);
   2. an ambient-class look (look-up via the test surface) playing
      mid-gesture, then returning to the family;
   3. a poke fired DURING a look-left: it must buffer (queue depth
      1) and play only after the look ends — the poke interrupts
      nothing it shouldn't;
   4. rotation — the hub segment changes on the 30-50s dwell
      without any input.
   Evidence tooling only; the gates are harness2/harness3/life-smoke. */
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
  await new Promise(r => server.listen(8948, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", e => pageErrors.push(String(e).slice(0, 200)));
  await page.setViewport({ width: 1600, height: 900 });
  await page.goto("http://127.0.0.1:8948/index.html", { waitUntil: "load", timeout: 90000 });
  await page.waitForFunction(() => !!window.__androidTest, { timeout: 30000 });
  async function waitFor(fn, timeout, label) {
    const t0 = Date.now();
    for (;;) {
      const v = await page.evaluate(fn);
      if (v) return v;
      if (Date.now() - t0 > timeout) throw new Error("timeout waiting for " + label);
      await sleep(600);
    }
  }
  const state = () => page.evaluate(() => window.__androidTest.state());

  /* 1. rest */
  const rest1 = await waitFor(() => {
    const st = window.__androidTest.state();
    return st.current === "idle" && st.playing ? { seg: st.hubSeg, src: st.src } : null;
  }, 60000, "family rest");
  check("rest: family playing", !!rest1, JSON.stringify(rest1));
  await page.screenshot({ path: path.join(__dirname, "sample-rest-1.png") });

  /* 2. look-up plays and returns */
  await page.evaluate(() => window.__androidTest.look("up"));
  const lk = await waitFor(() => {
    const st = window.__androidTest.state();
    return st.current === "look-up" ? { src: st.src } : null;
  }, 60000, "look-up playing");
  check("look: look-up plays through the bridge", !!lk, JSON.stringify(lk));
  await sleep(1200);
  await page.screenshot({ path: path.join(__dirname, "sample-look-up.png") });
  const back1 = await waitFor(() => {
    const st = window.__androidTest.state();
    return st.current === "idle" && st.playing && !st.bridging ? { seg: st.hubSeg } : null;
  }, 90000, "return to family after look-up");
  check("look: returns to the family", !!back1, JSON.stringify(back1));

  /* 3. poke during a look buffers, then plays */
  await page.evaluate(() => window.__androidTest.look("left"));
  await waitFor(() => window.__androidTest.state().current === "look-left" ? true : null, 60000, "look-left playing");
  const buf = await page.evaluate(() => {
    const T = window.__androidTest;
    const accepted = T.poke("nose");
    const st = T.state();
    return { accepted, current: st.current, queued: st.queued };
  });
  check("poke-in-look: poke buffers, look uninterrupted",
    buf.accepted === true && buf.current === "look-left" && buf.queued === "poke-nose", JSON.stringify(buf));
  const pk = await waitFor(() => window.__androidTest.state().current === "poke-nose" ? true : null, 90000, "buffered poke plays");
  check("poke-in-look: buffered poke plays when the look ends", !!pk);
  const back2 = await waitFor(() => {
    const st = window.__androidTest.state();
    return st.current === "idle" && st.playing ? { seg: st.hubSeg } : null;
  }, 90000, "return to family after poke");
  check("poke-in-look: family resumes after the poke", !!back2, JSON.stringify(back2));

  /* 4. rotation advances on its own dwell (polled Node-side: the
     page-evaluated waitFor cannot close over Node variables) */
  const seg0 = (await state()).hubSeg;
  let rot = null;
  const rotT0 = Date.now();
  while (Date.now() - rotT0 < 100000) {
    const st = await state();
    if (st.current === "idle" && st.hubSeg !== seg0) { rot = { from: seg0, to: st.hubSeg }; break; }
    await sleep(2000);
  }
  check("rotation: hub variant changed without input", !!rot, JSON.stringify(rot));
  await page.screenshot({ path: path.join(__dirname, "sample-rest-2.png") });

  check("no page errors", pageErrors.length === 0, pageErrors.join(" | ").slice(0, 300));
  await browser.close();
  server.close();
  console.log(failures ? ("SAMPLE FAILURES: " + failures) : "SAMPLE ALL PASS");
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error("SAMPLE ERROR", e); process.exit(2); });
