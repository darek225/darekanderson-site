/* Command palette smoke (cmd-k pass).
   Part 1 (node): the regenerated search index carries the palette's data
   (pages incl. cds/arcade/search, 26 albums) and search.js still scores
   it — the search-page regression check.
   Part 2 (browser): serves the worktree, drives the palette with real
   keyboard events on representative pages/skins, checks the WildClash
   no-overlay rule, focus trap + return, and the 390px sheet. */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;
let failures = 0;
function check(name, cond, extra) {
  console.log((cond ? "PASS" : "FAIL") + "  " + name + (extra != null ? "  [" + extra + "]" : ""));
  if (!cond) failures++;
}

/* ---------------- part 1: index + search.js ---------------- */
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/search-index.json"), "utf8"));
const byKind = {};
index.entries.forEach(e => { byKind[e.k] = (byKind[e.k] || 0) + 1; });
check("index has 23 pages", byKind.Page === 23, JSON.stringify(byKind));
check("index has 26 albums", byKind.Album === 26);
check("index has 37 field notes", byKind["Field Note"] === 37);
check("cds/arcade/search are pages", ["cds.html", "arcade.html", "search.html"].every(u => index.entries.some(e => e.k === "Page" && e.u === u)));
const searchMod = require(path.join(ROOT, "assets/search.js"));
const r1 = searchMod.search(index, "dowser", 10);
check("search.js finds Dowser page", r1.some(e => e.u === "work/dowser.html"));
const r2 = searchMod.search(index, "metallica", 10);
check("search.js finds Metallica content (album body)", r2.length > 0, r2.length + " hits");

/* ---------------- part 2: browser ---------------- */
let puppeteer;
try { puppeteer = require("puppeteer-core"); }
catch (e) { puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core"); }
const CHROME = process.env.CHROME_PATH ||
  "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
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

(async () => {
  await new Promise(r => server.listen(0, r));
  const origin = "http://127.0.0.1:" + server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.evaluateOnNewDocument(() => {
    try { sessionStorage.setItem("w2-welcome", "1"); sessionStorage.setItem("kit-notice", "1"); } catch (e) {}
  });
  const openPalette = async () => {
    await page.keyboard.down("Control");
    await page.keyboard.press("k");
    await page.keyboard.up("Control");
    await page.waitForFunction(() => window.__cmdk && window.__cmdk.isOpen(), { timeout: 5000 });
  };

  /* home: glass skin, default list, query, keyboard nav, Esc + focus return */
  await page.goto(origin + "/index.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  check("home: header trigger present", await page.$eval(".kit-top nav", el => !!el.querySelector(".cmdk-trigger")).catch(() => false));
  await page.$eval(".kit-top nav .cmdk-trigger", el => el.focus());
  await openPalette();
  check("home: veil skin is glass", await page.$eval(".cmdk-veil", el => el.className.includes("cmdk-skin-glass")));
  await page.waitForFunction(() => document.querySelectorAll(".cmdk-opt").length >= 20, { timeout: 5000 });
  const defCount = await page.$$eval(".cmdk-opt", els => els.length);
  check("home: default view lists pages + actions", defCount >= 24, defCount + " options");
  const defGroups = await page.$$eval(".cmdk-group", els => els.map(e => e.textContent));
  check("home: default groups are Pages + Actions", defGroups.join(",") === "Pages,Actions", defGroups.join(","));
  await page.keyboard.type("dowser");
  await page.waitForFunction(() => [...document.querySelectorAll(".cmdk-opt .cmdk-label")].some(e => /Dowser/i.test(e.textContent)), { timeout: 5000 });
  check("home: query 'dowser' surfaces the Dowser case file", true);
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => location.pathname.endsWith("/work/dowser.html"), { timeout: 20000 });
  check("home: Enter navigates to work/dowser.html", true);

  /* work page: relative base, album jump to the CD room */
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  await openPalette();
  await page.keyboard.type("warp asylum");
  await page.waitForFunction(() => [...document.querySelectorAll(".cmdk-group")].some(e => e.textContent === "Albums"), { timeout: 5000 });
  check("work page: 'warp asylum' hits the Albums group", true);
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => location.pathname.endsWith("/cds.html"), { timeout: 20000 });
  check("work page: album Enter jumps to cds.html (CD room)", true);

  /* notes: win95 skin + trigger in the kit nav + focus trap + Esc return */
  await page.goto(origin + "/notes.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  check("notes: nav trigger present", await page.$eval(".site-nav .nav-links", el => !!el.querySelector(".cmdk-trigger")).catch(() => false));
  await page.$eval(".site-nav .nav-links .cmdk-trigger", el => el.focus());
  await openPalette();
  check("notes: veil skin is win95", await page.$eval(".cmdk-veil", el => el.className.includes("cmdk-skin-win95")));
  await page.keyboard.press("Tab");
  const trap1 = await page.evaluate(() => document.activeElement.className);
  await page.keyboard.press("Tab");
  const trap2 = await page.evaluate(() => document.activeElement.className);
  check("notes: Tab traps between input and close button", trap1.includes("cmdk-x") && trap2.includes("cmdk-input"), trap1 + " -> " + trap2);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !window.__cmdk.isOpen(), { timeout: 3000 });
  const returned = await page.evaluate(() => document.activeElement.className);
  check("notes: Esc closes and focus returns to the trigger", returned.includes("cmdk-trigger"), returned);

  /* contact: xbox skin */
  await page.goto(origin + "/contact.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  await openPalette();
  check("contact: veil skin is xbox", await page.$eval(".cmdk-veil", el => el.className.includes("cmdk-skin-xbox")));
  await page.keyboard.press("Escape");

  /* frontier: pipboy skin */
  await page.goto(origin + "/work/frontier.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  await openPalette();
  check("frontier: veil skin is pipboy", await page.$eval(".cmdk-veil", el => el.className.includes("cmdk-skin-pipboy")));
  await page.keyboard.press("Escape");

  /* study: psych skin */
  await page.goto(origin + "/study.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  await openPalette();
  check("study: veil skin is psych", await page.$eval(".cmdk-veil", el => el.className.includes("cmdk-skin-psych")));
  await page.keyboard.press("Escape");

  /* wildclash: NO overlay, Cmd+K is a plain navigation to search.html */
  await page.goto(origin + "/work/wildclash.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  check("wildclash: no palette DOM installed", await page.evaluate(() => !document.querySelector(".cmdk-veil")));
  check("wildclash: no trigger added", await page.evaluate(() => !document.querySelector(".cmdk-trigger")));
  await page.keyboard.down("Control");
  await page.keyboard.press("k");
  await page.keyboard.up("Control");
  await page.waitForFunction(() => location.pathname.endsWith("/search.html"), { timeout: 20000 });
  check("wildclash: Ctrl+K navigates to search.html", true);

  /* 390px: palette is a full-width sheet, no horizontal overflow */
  await page.setViewport({ width: 390, height: 844 });
  await page.goto(origin + "/index.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !!window.__cmdk, { timeout: 8000 });
  await openPalette();
  const mobile = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    veilW: document.querySelector(".cmdk").getBoundingClientRect().width
  }));
  check("390px: no horizontal overflow with palette open", mobile.sw <= 390, "scrollWidth=" + mobile.sw);
  check("390px: palette sheet is full width", mobile.veilW >= 389, "width=" + mobile.veilW);
  await page.keyboard.press("Escape");

  await browser.close();
  server.close();
  console.log(failures ? "\n" + failures + " FAILURES" : "\nALL PASS");
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error("SMOKE ERROR", e); process.exit(2); });
