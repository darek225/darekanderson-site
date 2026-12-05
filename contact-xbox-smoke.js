/* Contact Xbox smoke + captures (xbox-fidelity lane; Memory panel
   contracts updated by the xbox-left lane, 2026-12-05).
   Serves the worktree, loads contact.html in headless Chromium:
   dash render (Memory panel + save blocks, NO orb anywhere),
   selection move to LinkedIn (block + readout follow), block hover
   drives the menu, keyboard walk, selected-bar yellow treatment,
   reduced-motion transitions off, 390px no-overflow, no-JS
   completeness, WCAG ratios from the shipped palette over
   composited backgrounds. */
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
  const outDir = path.join(ROOT, "contact-xbox-fidelity-captures");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });

  // --- desktop dashboard ---
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(url, { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 600)); // let fonts/layout settle
  const state = await page.evaluate(() => {
    const selBar = document.querySelector(".xb-item.xb-sel .xb-bar");
    const selName = document.querySelector(".xb-item.xb-sel .xb-item-name");
    const cs = selBar ? getComputedStyle(selBar) : null;
    const cn = selName ? getComputedStyle(selName) : null;
    return {
      items: document.querySelectorAll(".xb-item").length,
      sel: document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent,
      detail: document.getElementById("xb-detail-name")?.textContent,
      slot: document.getElementById("xb-detail-slot")?.textContent,
      navContact: document.querySelector('.site-nav a[href$="contact.html"]')?.classList.contains("active"),
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      boot: !!document.querySelector(".xb-boot, .boot, #intro"),
      orb: !!document.querySelector(".xb-orb-wrap, .xb-orb-gl, .xb-orb-css, .xb-sat"),
      memPanel: !!document.querySelector(".xb-mem"),
      blocks: document.querySelectorAll(".xb-block").length,
      blockSel: document.querySelector(".xb-block.xb-sel .xb-block-name")?.textContent,
      blockBValue: document.querySelectorAll(".xb-block")[1]?.querySelector(".xb-block-value")?.textContent,
      panelLeft: (() => { const p = document.querySelector(".xb-mem")?.getBoundingClientRect(); const m = document.querySelector(".xb-menu")?.getBoundingClientRect(); return p && m ? (p.left < m.left && p.width > 300) : false; })(),
      selBarBg: cs ? cs.backgroundImage : "",
      selNameColor: cn ? cn.color : "",
      web: !!document.querySelector(".xb-web"),
      prompts: document.querySelectorAll(".xb-prompt").length,
    };
  });
  check("4 channel entries", state.items === 4, state.items);
  check("Email selected by default", state.sel === "Email", state.sel);
  check("readout shows Email", state.detail === "Email", state.detail);
  check("readout slot A", state.slot === "Slot A", state.slot);
  check("nav CONTACT is the active page link", state.navContact === true);
  check("no boot/intro element", state.boot === false);
  check("no horizontal overflow @1280", state.overflow === false);
  check("wireframe web present", state.web === true);
  check("no orb elements anywhere", state.orb === false);
  check("Memory panel present", state.memPanel === true);
  check("4 save blocks on the panel", state.blocks === 4, state.blocks);
  check("Email block selected by default", state.blockSel === "Email", state.blockSel);
  check("block B carries the LinkedIn value", state.blockBValue === "linkedin.com/in/darek-anderson-012110329", state.blockBValue);
  check("panel fills the left of the stage", state.panelLeft === true);
  check("selected bar carries a gradient", /gradient/.test(state.selBarBg), state.selBarBg.slice(0, 60));
  check("selected name is dark on yellow", state.selNameColor === "rgb(20, 38, 10)", state.selNameColor);
  check("2 prompt actions (A/B bar)", state.prompts === 2, state.prompts);
  await page.screenshot({ path: path.join(outDir, "dashboard-1280.png") });
  const memBox = await page.evaluate(() => {
    const r = document.querySelector(".xb-mem").getBoundingClientRect();
    return { x: Math.max(0, r.x), y: Math.max(0, r.y), width: Math.min(r.width, 1280), height: Math.min(r.height, 800) };
  });
  if (memBox.width > 10 && memBox.height > 10)
    await page.screenshot({ path: path.join(outDir, "memory-panel-1280.png"), clip: memBox });

  // --- selection: hover LinkedIn, readout follows ---
  const li = await page.$$('.xb-item');
  await li[1].hover();
  await new Promise((r) => setTimeout(r, 300));
  const sel2 = await page.evaluate(() => ({
    sel: document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent,
    blockSel: document.querySelector(".xb-block.xb-sel .xb-block-name")?.textContent,
    detail: document.getElementById("xb-detail-name")?.textContent,
    slot: document.getElementById("xb-detail-slot")?.textContent,
    value: document.getElementById("xb-detail-value")?.textContent,
  }));
  check("hover moves selection to LinkedIn", sel2.sel === "LinkedIn", sel2.sel);
  check("block selection follows the menu", sel2.blockSel === "LinkedIn", sel2.blockSel);
  check("readout follows: name", sel2.detail === "LinkedIn", sel2.detail);
  check("readout follows: slot B", sel2.slot === "Slot B", sel2.slot);
  check("readout follows: value", sel2.value === "linkedin.com/in/darek-anderson-012110329", sel2.value);
  await page.screenshot({ path: path.join(outDir, "selection-linkedin-1280.png") });

  // --- block hover drives the menu selection back ---
  const blocks = await page.$$('.xb-block');
  await blocks[2].hover();
  await new Promise((r) => setTimeout(r, 300));
  const sel3 = await page.evaluate(() => ({
    sel: document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent,
    detail: document.getElementById("xb-detail-name")?.textContent,
  }));
  check("block hover moves menu selection to GitHub", sel3.sel === "GitHub", sel3.sel);
  check("readout follows the block: name", sel3.detail === "GitHub", sel3.detail);

  // --- keyboard walk ---
  await li[1].focus();
  await page.keyboard.press("ArrowDown");
  const kb = await page.evaluate(() => document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent);
  check("ArrowDown walks selection to GitHub", kb === "GitHub", kb);
  await page.keyboard.press("ArrowUp");
  const kb2 = await page.evaluate(() => document.querySelector(".xb-item.xb-sel .xb-item-name")?.textContent);
  check("ArrowUp walks back to LinkedIn", kb2 === "LinkedIn", kb2);
  check("zero page errors", errors.length === 0, errors.join("; "));
  await page.close();

  // --- reduced motion: panel renders, transitions off ---
  const rm = await browser.newPage();
  const rmErrors = [];
  rm.on("pageerror", (e) => rmErrors.push(String(e)));
  await rm.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await rm.setViewport({ width: 1280, height: 800 });
  await rm.goto(url, { waitUntil: "load" });
  const rmState = await rm.evaluate(() => ({
    panel: !!document.querySelector(".xb-mem"),
    blockTd: getComputedStyle(document.querySelector(".xb-block")).transitionDuration,
    barTd: getComputedStyle(document.querySelector(".xb-bar")).transitionDuration,
  }));
  check("reduced motion: Memory panel present", rmState.panel === true);
  // web2.css's site-wide RM rule caps every transition at .001s
  // !important; that (or 0s) is the site's "off" — assert <= 1ms.
  const rmOff = (d) => parseFloat(d) <= 0.001;
  check("reduced motion: block transitions off", rmOff(rmState.blockTd), rmState.blockTd);
  check("reduced motion: bar transitions off", rmOff(rmState.barTd), rmState.barTd);
  check("reduced motion: zero page errors", rmErrors.length === 0, rmErrors.join("; "));
  await rm.close();

  // --- 390px ---
  const mob = await browser.newPage();
  await mob.setViewport({ width: 390, height: 844 });
  await mob.goto(url, { waitUntil: "load" });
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
  await nojs.goto(url, { waitUntil: "load" });
  const txt = await nojs.evaluate(() => document.body.innerText);
  for (const s of ["darek.m.anderson@gmail.com", "linkedin.com/in/darek-anderson-012110329", "github.com/darek225", "@Darek_225", "Work with me.", "MATTHEWS, NC"]) // identity line is CSS-uppercased; innerText reflects the transform
    check("no-JS content: " + s, txt.includes(s));
  await nojs.close();
  await browser.close();
  server.close();

  // --- contrast (palette over composited effective backgrounds) ---
  const BAR_LEFT = "#2e701d";   // rgba(52,124,32,.88) over the void
  const PANEL_BG = "#09230b";   // panel gradient over the void
  const BLOCK_BG = "#1f5014";   // block gradient top stop composited over the void
  const VOID = "#061a06";
  const pairs = [
    ["ink #eaf7e0 on bar-left", "#eaf7e0", BAR_LEFT],
    ["value #d3efc0 on bar-left", "#d3efc0", BAR_LEFT],
    ["ink #eaf7e0 on block bg", "#eaf7e0", BLOCK_BG],
    ["value #d3efc0 on block bg", "#d3efc0", BLOCK_BG],
    ["note #b3d1a6 on readout bg", "#b3d1a6", PANEL_BG],
    ["bright #b6ff9e on readout bg", "#b6ff9e", PANEL_BG],
    ["green #93d95f on void (kicker/identity)", "#93d95f", VOID],
    ["selected ink #14260a on selected mid #9db812", "#14260a", "#9db812"],
    ["selected value #24380f on selected mid #9db812", "#24380f", "#9db812"],
    ["value #d3efc0 on prompt bg", "#d3efc0", PANEL_BG],
  ];
  for (const [name, fg, bg] of pairs) {
    const r = parseFloat(ratio(fg, bg));
    check("AA " + name + " = " + r + ":1", r >= 4.5, r);
  }
  console.log(failures ? "\n" + failures + " FAILURES" : "\nALL PASS");
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
