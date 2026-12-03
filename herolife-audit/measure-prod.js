/* HERO LIFE production measurement: load the LIVE hero, wait for
   rest (life on, amp ~1), then sample the life layer's applied
   values over ~16s and screenshot at breath trough (phase ~0,
   b=0) and peak (phase ~4000, b=1). Region pixel-diffs are
   computed afterwards by diff.py. */
"use strict";
const fs = require("fs");
const path = require("path");
let puppeteer;
try { puppeteer = require("puppeteer-core"); }
catch (e) { puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core"); }
const CHROME = process.env.CHROME_PATH ||
  "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell";
const OUT = __dirname;
const URL = process.env.HERO_URL || "https://www.darekanderson.me/";
const PREFIX = process.env.SHOT_PREFIX || "prod";
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const args = ["--no-sandbox", "--ignore-certificate-errors", "--proxy-server=http://127.0.0.1:8899", "--proxy-bypass-list=127.0.0.1;localhost"];
  const browser = await puppeteer.launch({ executablePath: CHROME, args });
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", e => errs.push(String(e).slice(0, 160)));
  await page.setViewport({ width: 1600, height: 900 });
  await page.goto(URL, { waitUntil: "load", timeout: 120000 });
  await page.waitForFunction(() => !!window.__androidTest, { timeout: 60000 });
  /* first-visit WELCOME veil: it sits over the face and dims the
     page, so dismiss it properly (the JUST LOOKING button) before
     any sampling — the first pass without this measured the modal,
     not the hero. */
  const veil = await page.evaluate(() => {
    const hit = Array.from(document.querySelectorAll("body *")).find(e => /FIRST TIME HERE/i.test(e.textContent || "") && e.children.length < 30);
    return hit ? { vis: !!(hit.offsetWidth || hit.offsetHeight) } : null;
  });
  console.log("veil:", JSON.stringify(veil));
  if (veil && veil.vis) {
    const clicked = await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll("button, a")).find(e => /JUST LOOKING/i.test(e.textContent || ""));
      if (btn) { btn.click(); return true; }
      return false;
    });
    console.log("veil dismissed via button:", clicked);
    await sleep(900);
    const still = await page.evaluate(() => !!Array.from(document.querySelectorAll("body *")).find(e => /FIRST TIME HERE/i.test(e.textContent || "") && e.children.length < 30 && (e.offsetWidth || e.offsetHeight)));
    console.log("veil still visible:", still);
  }
  /* wait for rest: idle + life on + amp high */
  const t0 = Date.now();
  let rest = null;
  for (;;) {
    rest = await page.evaluate(() => {
      const T = window.__androidTest;
      const life = document.getElementById("ah-life");
      return { st: T.state(), life: T.life(), op: life ? getComputedStyle(life).opacity : null };
    });
    if (rest.st.current === "idle" && rest.life.on && rest.life.amp > 0.9) break;
    if (Date.now() - t0 > 90000) { console.log("REST TIMEOUT", JSON.stringify(rest)); break; }
    await sleep(800);
  }
  console.log("rest:", JSON.stringify(rest));
  /* sample applied values for ~16s */
  const samples = [];
  const s0 = Date.now();
  while (Date.now() - s0 < 16000) {
    const s = await page.evaluate(() => ({
      phase: Date.now() % 8000,
      amp: window.__androidTest.life().amp,
      breathV: window.__androidTest.life().breath,
      transform: document.getElementById("ah-life-breath").style.transform,
      glow: document.getElementById("ah-life-glow").style.opacity,
      current: window.__androidTest.state().current
    }));
    samples.push(s);
    await sleep(1000);
  }
  /* screenshots at trough / peak / trough, phase-gated */
  async function shotAt(targetPhase, name) {
    for (let i = 0; i < 40; i++) {
      const ph = await page.evaluate(() => Date.now() % 8000);
      const d = Math.min(Math.abs(ph - targetPhase), 8000 - Math.abs(ph - targetPhase));
      if (d < 700) break;
      await sleep(300);
    }
    const meta = await page.evaluate(() => ({
      phase: Date.now() % 8000,
      transform: document.getElementById("ah-life-breath").style.transform,
      glow: document.getElementById("ah-life-glow").style.opacity,
      current: window.__androidTest.state().current
    }));
    const buf = await page.screenshot({ type: "png" });
    fs.writeFileSync(path.join(OUT, name), buf);
    console.log(name, JSON.stringify(meta));
    return meta;
  }
  await shotAt(0, PREFIX + "-trough.png");
  await shotAt(4000, PREFIX + "-peak.png");
  await shotAt(0, PREFIX + "-trough2.png");
  fs.writeFileSync(path.join(OUT, PREFIX + "-samples.json"), JSON.stringify({ rest, samples, errs }, null, 1));
  console.log("pageerrors:", errs.length, errs.join(" | ").slice(0, 300));
  await browser.close();
  console.log("MEASURE DONE");
})().catch(e => { console.error("MEASURE ERROR", e); process.exit(2); });
