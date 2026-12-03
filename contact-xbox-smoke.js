/* Contact Xbox smoke + captures (contact-xbox recovery lane).
   Serves the worktree, loads contact.html in headless Chromium:
   dashboard render, selection move to LinkedIn (panel follows),
   390px no-overflow, no-JS completeness, WCAG ratios from the
   shipped palette over the composited effective backgrounds. */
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
let failures = 0;
function check(name, cond, extra) {
  console.log((cond ? "PASS" : "FAIL") + "  " + name + (extra != null ? "  [" + extra + "]" : ""));
  if (!cond) failures++;
}
function lum(hex) {
  const c = hex.replace("#", "");
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(parseInt(c.substr(0, 2), 16)) + 0.7152 * f(parseInt(c.substr(2, 2), 16)) + 0.0722 * f(parseInt(c.substr(4, 2), 16));
}
function ratio(a, b) { const x = lum(a), y = lum(b); return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); }

(async () => {
  await new Promise((r) => server.listen(0, r));
  const port = server.address().port;
  const url = "http://127.0.0.1:" + port + "/contact.html";
  const outDir = path.join(ROOT, "contact-xbox-captures");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });

  // --- desktop dashboard ---
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(url, { waitUntil: "networkidle0" });
  const state = await page.evaluate(() => ({
    items: document.querySelectorAll(".xb-item").length,
    sel: document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent,
    detail: document.getElementById("xb-detail-name")?.textContent,
    navContact: document.querySelector('.site-nav a[href$="contact.html"]')?.classList.contains("active"),
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    boot: !!document.querySelector(".xb-boot, .boot, #intro"),
  }));
  check("4 channel entries", state.items === 4, state.items);
  check("Email selected by default", state.sel === "Email", state.sel);
  check("detail panel shows Email", state.detail === "Email", state.detail);
  check("nav CONTACT is the active page link", state.navContact === true);
  check("no boot/intro element", state.boot === false);
  check("no horizontal overflow @1280", state.overflow === false);
  await page.screenshot({ path: path.join(outDir, "dashboard-1280.png") });

  // --- selection state: hover LinkedIn ---
  const li = await page.$$('.xb-item');
  await li[1].hover();
  await new Promise((r) => setTimeout(r, 250));
  const sel2 = await page.evaluate(() => ({
    sel: document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent,
    detail: document.getElementById("xb-detail-name")?.textContent,
    slot: document.getElementById("xb-detail-slot")?.textContent,
    value: document.getElementById("xb-detail-value")?.textContent,
  }));
  check("hover moves selection to LinkedIn", sel2.sel === "LinkedIn", sel2.sel);
  check("panel follows: name", sel2.detail === "LinkedIn", sel2.detail);
  check("panel follows: slot B", sel2.slot === "Slot B", sel2.slot);
  check("panel follows: value", sel2.value === "linkedin.com/in/darek-anderson-012110329", sel2.value);
  await page.screenshot({ path: path.join(outDir, "selection-linkedin-1280.png") });

  // --- keyboard walk ---
  await li[1].focus();
  await page.keyboard.press("ArrowDown");
  const kb = await page.evaluate(() => document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent);
  check("ArrowDown walks selection to GitHub", kb === "GitHub", kb);
  check("zero page errors", errors.length === 0, errors.join("; "));
  await page.close();

  // --- 390px ---
  const mob = await browser.newPage();
  await mob.setViewport({ width: 390, height: 844 });
  await mob.goto(url, { waitUntil: "networkidle0" });
  const m = await mob.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > 390,
    sw: document.documentElement.scrollWidth,
  }));
  check("no horizontal overflow @390", m.overflow === false, "scrollWidth=" + m.sw);
  await mob.screenshot({ path: path.join(outDir, "dashboard-390.png") });
  await mob.close();

  // --- no JS: full content ---
  const nojs = await browser.newPage();
  await nojs.setJavaScriptEnabled(false);
  await nojs.setViewport({ width: 1280, height: 800 });
  await nojs.goto(url, { waitUntil: "networkidle0" });
  const txt = await nojs.evaluate(() => document.body.innerText);
  for (const s of ["darek.m.anderson@gmail.com", "linkedin.com/in/darek-anderson-012110329", "github.com/darek225", "@Darek_225", "Work with me."])
    check("no-JS content: " + s, txt.includes(s));
  await nojs.close();
  await browser.close();
  server.close();

  // --- contrast (palette over composited effective backgrounds) ---
  const ITEM_BG = "#091c0c", PANEL_BG = "#071c0d", BODY_BG = "#020503";
  const pairs = [
    ["ink #eaf7e6 on item bg", "#eaf7e6", ITEM_BG],
    ["value #c9e7c0 on item bg", "#c9e7c0", ITEM_BG],
    ["note #a9c4a4 on item bg (dimmest)", "#a9c4a4", ITEM_BG],
    ["note #a9c4a4 on panel bg", "#a9c4a4", PANEL_BG],
    ["bright #b6ff9e on panel bg", "#b6ff9e", PANEL_BG],
    ["green #8fce84 on body bg", "#8fce84", BODY_BG],
    ["value #c9e7c0 on nav pill bg #10340f*", "#c9e7c0", "#10340f"],
  ];
  for (const [name, fg, bg] of pairs) {
    const r = parseFloat(ratio(fg, bg));
    check("AA " + name + " = " + r + ":1", r >= 4.5, r);
  }
  console.log(failures ? "\n" + failures + " FAILURES" : "\nALL PASS");
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
