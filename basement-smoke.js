/* Basement smoke (2026-12-03): the hidden page behind the Developer Console.
   Drives the real pages in headless Chromium via puppeteer-core and proves:
   - existing console commands (help / chapters / status / clear / unknown)
     answer exactly as before, with only the permitted riddle line added to
     help;
   - the new "basement" and "open basement" commands answer in-console and
     navigate to basement.html, from both console mounts (Arcade at root,
     Muse PC under /work/);
   - basement.html itself: bubble tank mounts and plays (make/pop), the 7
     graded idle rejects are present with posters, the 3 plates load, the
     only outbound page link is the ?bg=webgl switch, noindex meta present,
     no kit nav, 390px has no horizontal overflow, and with JS disabled the
     room still reads complete.
   Run: node basement-smoke.js   (exit 0 = all pass) */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;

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
/* The arcade page's WebGL tank starves timers under SwiftShader in this
   sandbox (a 1.2s timer measured at +7.3s), so navigation is awaited as a
   condition, not a fixed sleep. In a real browser it lands at ~1.2s. */
const waitNav = (page, ms) => page.waitForFunction(
  () => location.pathname.endsWith("basement.html"), { timeout: ms || 30000 })
  .then(() => true).catch(() => false);
const BASE = "http://127.0.0.1:8947";

async function typeCmd(page, selector, cmd) {
  await page.evaluate((sel, c) => {
    const inp = document.querySelector(sel);
    inp.focus(); inp.value = c;
    inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    inp.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", bubbles: true }));
  }, selector, cmd);
  await sleep(350);
}
const consoleOut = (page, sel) => page.evaluate(s => document.querySelector(s).textContent, sel);

(async () => {
  await new Promise(r => server.listen(8947, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  page.on("pageerror", e => check("no page errors", false, String(e).slice(0, 200)));
  page.on("requestfailed", r => {
    if (r.url().startsWith(BASE + "/")) check("no local request failures", false, r.url());
    else console.log("INFO  external request blocked by sandbox egress (ignored): " + r.url().slice(0, 90));
  });

  /* ---- A. console on arcade.html: old commands byte-stable ---- */
  await page.goto(BASE + "/arcade.html", { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector('[data-toy="dev-console"] input', { timeout: 15000 });
  const CIN = '[data-toy="dev-console"] input';
  const COUT = '[data-toy="dev-console"] pre';

  await typeCmd(page, CIN, "help");
  let out = await consoleOut(page, COUT);
  check("console help: original commands line intact", out.includes("commands: help, chapters, status, clear"));
  check("console help: riddle line added", out.includes("every house has a room that isn't on the tour."));

  await typeCmd(page, CIN, "status");
  out = await consoleOut(page, COUT);
  check("console status: unchanged answer", out.includes("The Arcade: Darek Anderson — console toy OK"), out.split("\n").slice(-1)[0]);

  await typeCmd(page, CIN, "chapters");
  out = await consoleOut(page, COUT);
  check("console chapters: lists arcade chapters", out.includes("THE TANK") && out.includes("TOY SHELF"));

  await typeCmd(page, CIN, "xyzzy");
  out = await consoleOut(page, COUT);
  check("console unknown: unchanged answer", out.includes("unknown command: xyzzy (try help)"));

  await typeCmd(page, CIN, "clear");
  out = await consoleOut(page, COUT);
  check("console clear: output emptied", out === "");

  /* ---- B. the door: "open basement" from arcade ---- */
  await typeCmd(page, CIN, "open basement");
  out = await consoleOut(page, COUT);
  check("console open basement: in-console response", out.includes("the floor under this console is hollow. watch your step."));
  check("console open basement: navigated to basement.html", await waitNav(page), page.url());

  /* ---- C. basement.html direct ---- */
  await page.waitForSelector('[data-toy="bubble-tank"] .toy', { timeout: 15000 });
  await sleep(500);
  const b = await page.evaluate(() => ({
    title: document.title,
    noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'),
    kitNav: !!document.querySelector(".kit-top, .site-nav"),
    toyMounted: window.__basementTest.toyMounted(),
    bubbles: window.__basementTest.bubbles(),
    videos: window.__basementTest.videos(),
    posters: [...document.querySelectorAll(".bm-item video")].every(v => v.getAttribute("poster")),
    plates: [...document.querySelectorAll(".bm-item img")].map(i => i.complete && i.naturalWidth > 0),
    links: [...document.querySelectorAll("a")].map(a => a.getAttribute("href")),
    scores: ["26.79", "22.93", "26.28", "24.04", "21.75", "20.80", "40.53"].every(s => document.body.textContent.includes(s))
  }));
  check("basement: title", b.title === "The Basement: Darek Anderson", b.title);
  check("basement: robots noindex meta", b.noindex);
  check("basement: no kit nav injected", !b.kitNav);
  check("basement: bubble tank mounted", b.toyMounted);
  check("basement: 3 starter bubbles", b.bubbles === 3, b.bubbles);
  check("basement: 7 gallery videos", b.videos === 7, b.videos);
  check("basement: every video has a poster", b.posters);
  check("basement: all 3 plates loaded", b.plates.length === 3 && b.plates.every(Boolean), JSON.stringify(b.plates));
  check("basement: grader scores labeled", b.scores);
  check("basement: only outbound link is the bg switch", b.links.length === 1 && b.links[0] === "index.html?bg=webgl", JSON.stringify(b.links));

  /* bubble tank plays: make one, pop one */
  const play = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="bubble-tank"] .toy');
    sec.querySelector("#bt-add").click();
    const afterMake = sec.querySelectorAll(".dom-bubble").length;
    sec.querySelector(".dom-bubble").click();
    const afterPop = sec.querySelectorAll(".dom-bubble").length;
    return { afterMake, afterPop };
  });
  check("basement: MAKE A BUBBLE adds a bubble", play.afterMake === 4, play.afterMake);
  check("basement: clicking a bubble pops it", play.afterPop === 3, play.afterPop);

  /* ---- D. the door: "basement" from arcade (fresh load) ---- */
  await page.goto(BASE + "/arcade.html", { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector('[data-toy="dev-console"] input', { timeout: 15000 });
  await typeCmd(page, CIN, "basement");
  out = await consoleOut(page, COUT);
  check("console basement: in-console response", out.includes("the floor under this console is hollow. watch your step."));
  check("console basement: navigated to basement.html", await waitNav(page), page.url());

  /* ---- E. the door from /work/: muse-pc.html auto-mounted console ---- */
  const page2 = await browser.newPage();
  await page2.setViewport({ width: 1280, height: 900 });
  page2.on("pageerror", e => check("muse-pc: no page errors", false, String(e).slice(0, 200)));
  await page2.goto(BASE + "/work/muse-pc.html", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page2.waitForSelector("section.toy input", { timeout: 15000 });
  await typeCmd(page2, "section.toy input", "basement");
  check("muse-pc console: ../basement.html resolves to the room", await waitNav(page2), page2.url());
  await page2.close();

  /* ---- F. basement at 390px ---- */
  await page.setViewport({ width: 390, height: 844 });
  await page.goto(BASE + "/basement.html", { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector('[data-toy="bubble-tank"] .toy', { timeout: 15000 });
  const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  check("390px: no horizontal overflow", m.sw <= m.iw && m.iw === 390, m.sw + " vs " + m.iw);

  /* ---- G. no-JS: the room reads complete ---- */
  const page3 = await browser.newPage();
  await page3.setJavaScriptEnabled(false);
  await page3.goto(BASE + "/basement.html", { waitUntil: "domcontentloaded", timeout: 60000 });
  const njs = await page3.evaluate(() => document.body.textContent);
  check("no-JS: gallery captions present", njs.includes("face drift 26.79") && njs.includes("face drift 40.53"));
  check("no-JS: plate captions present", njs.includes("Endoskeleton Hand") && njs.includes("The Wide2 Base"));
  check("no-JS: toy caption present (toy itself is a game)", njs.includes("Make a bubble, drag it, pop it"));
  await page3.close();

  await browser.close();
  server.close();
  console.log(failures === 0 ? "\nALL PASS" : "\n" + failures + " FAILURE(S)");
  process.exit(failures === 0 ? 0 : 1);
})().catch(e => { console.error("SMOKE ERROR", e); process.exit(2); });
