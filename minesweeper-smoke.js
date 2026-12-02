/* Minesweeper smoke test (2026-12-02): drives the real arcade page and a
   deterministic seeded instance in headless Chromium via puppeteer-core.
   Covers: mount, first-click safety, flood reveal, flag + counter, flag
   mode, scripted loss, reset, scripted win, timer.
   Run: node minesweeper-smoke.js   (exit 0 = all pass) */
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

(async () => {
  await new Promise(r => server.listen(8937, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  page.on("pageerror", e => check("no page errors", false, String(e).slice(0, 200)));

  /* ---- A. the real arcade page ---- */
  await page.goto("http://127.0.0.1:8937/arcade.html", { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForSelector('[data-toy="minesweeper"] .ms-grid', { timeout: 15000 });
  const a = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    return {
      toysMounted: window.__arcadeTest ? window.__arcadeTest.toysMounted() : -1,
      title: sec.querySelector(".sec-title").textContent,
      cells: sec.querySelectorAll(".ms-cell").length,
      counter: sec.querySelector(".ms-led").textContent,
      face: sec.__ms.face().textContent,
      oldGone: !document.querySelector('[data-toy="mini-mines"]') && !window.__toys.miniMines
    };
  });
  check("arcade: 4 toys mounted", a.toysMounted === 4, a.toysMounted);
  check("arcade: title is MINESWEEPER", a.title === "MINESWEEPER", a.title);
  check("arcade: 81 cells", a.cells === 81, a.cells);
  check("arcade: counter starts 010", a.counter === "010", a.counter);
  check("arcade: face starts as smile", a.face === "🙂", a.face);
  check("arcade: mini-mines fully gone", a.oldGone);

  // real mouse: first click is safe
  const cellBox = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    const c = sec.__ms.cell(40);
    c.scrollIntoView({ block: "center", behavior: "instant" });
    const r = c.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  await page.mouse.click(cellBox.x, cellBox.y);
  const a2 = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    const st = sec.__ms.state();
    return { started: st.started, minesPlaced: st.minesPlaced, over: st.over, revealed: st.revealed, mines: sec.__ms.mines() };
  });
  check("arcade: first click starts game, mines placed", a2.started && a2.minesPlaced);
  check("arcade: first click safe (not over, cell 40 not a mine)", !a2.over && a2.mines.indexOf(40) === -1 && a2.revealed >= 1, "revealed=" + a2.revealed);
  check("arcade: exactly 10 mines", a2.mines.length === 10, a2.mines.length);

  // real mouse: right-click flags, counter moves; again unflags
  const flagBox = await page.evaluate((mineIdx) => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    const c = sec.__ms.cell(mineIdx);
    c.scrollIntoView({ block: "center", behavior: "instant" });
    const r = c.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, a2.mines[0]);
  await page.mouse.click(flagBox.x, flagBox.y, { button: "right" });
  const a3 = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    return { flags: sec.__ms.state().flags, counter: sec.querySelector(".ms-led").textContent, txt: sec.__ms.cell(sec.__ms.mines()[0]).textContent };
  });
  check("arcade: right-click flags, counter 009", a3.flags === 1 && a3.counter === "009" && a3.txt === "🚩", JSON.stringify(a3));
  await page.mouse.click(flagBox.x, flagBox.y, { button: "right" });
  const a4 = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    return { flags: sec.__ms.state().flags, counter: sec.querySelector(".ms-led").textContent };
  });
  check("arcade: right-click again unflags, counter 010", a4.flags === 0 && a4.counter === "010", JSON.stringify(a4));

  // flag mode toggle: click toggle, then a plain click flags instead of revealing
  await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    sec.querySelector(".ms-flagbtn").click();
  });
  await page.mouse.click(flagBox.x, flagBox.y);
  const a5 = await page.evaluate(() => {
    const sec = document.querySelector('[data-toy="minesweeper"] section.toy');
    return { flags: sec.__ms.state().flags, flagMode: sec.__ms.state().flagMode };
  });
  check("arcade: flag mode makes click flag", a5.flagMode && a5.flags === 1, JSON.stringify(a5));

  /* ---- B. deterministic seeded instance ---- */
  const b = await page.evaluate(() => {
    const sec = window.__toys.minesweeper({ seed: 42 });
    document.body.appendChild(sec);
    const ms = sec.__ms;
    const out = {};
    ms.cell(40).click();                       // first click, centre
    out.mines = ms.mines();
    out.bannedOk = out.mines.every(m => [40, 30, 31, 32, 39, 41, 48, 49, 50].indexOf(m) === -1);
    out.state1 = ms.state();
    // flood: click an unrevealed zero-count safe cell; if the first click's
    // own flood already opened every zero region, that flood is the proof.
    const counts = ms.counts();
    let zero = -1;
    for (let i = 0; i < 81; i++) if (!out.mines.includes(i) && counts[i] === 0 && !ms.cell(i).classList.contains("open")) { zero = i; break; }
    const before = ms.state().revealed;
    if (zero >= 0) ms.cell(zero).click();
    out.floodFrom = zero; out.floodBefore = before; out.floodAfter = ms.state().revealed;
    out.firstClickRevealed = out.state1.revealed;
    out.timerRunning = ms.state().started;
    return out;
  });
  check("seeded: 10 mines, none in first-click exclusion zone", b.mines.length === 10 && b.bannedOk, b.mines.join(","));
  check("seeded: flood reveal expands beyond the clicked cell", (b.floodFrom >= 0 && b.floodAfter > b.floodBefore + 1) || (b.floodFrom === -1 && b.firstClickRevealed > 10), "before=" + b.floodBefore + " after=" + b.floodAfter + " firstClick=" + b.firstClickRevealed);

  await new Promise(r => setTimeout(r, 1300));
  const bTimer = await page.evaluate(() => {
    const secs = document.querySelectorAll("section.toy");
    const sec = secs[secs.length - 1];
    return { seconds: sec.__ms.state().seconds, led: sec.querySelectorAll(".ms-led")[1].textContent };
  });
  check("seeded: timer runs after first click", bTimer.seconds >= 1 && bTimer.led !== "000", JSON.stringify(bTimer));

  const loss = await page.evaluate(() => {
    const secs = document.querySelectorAll("section.toy");
    const sec = secs[secs.length - 1];
    const ms = sec.__ms;
    const mine = ms.mines()[0];
    const wrong = (mine + 1) % 81 === 40 ? (mine + 2) % 81 : (mine + 1) % 81; // a safe cell to mis-flag if unrevealed
    if (!ms.state().over) { if (wrong !== mine && !ms.mines().includes(wrong)) ms.flag(wrong); }
    ms.cell(mine).click();
    const st = ms.state();
    return { over: st.over, won: st.won, face: ms.face().textContent, boom: ms.cell(mine).classList.contains("boom"), shown: ms.cell(mine).textContent, status: sec.querySelector(".ms-status").textContent };
  });
  check("seeded: clicking a mine loses", loss.over && !loss.won, JSON.stringify(loss));
  check("seeded: lose face + red boom cell + GAME OVER", loss.face === "😵" && loss.boom && loss.shown === "💣" && loss.status === "GAME OVER", JSON.stringify(loss));

  const rst = await page.evaluate(() => {
    const secs = document.querySelectorAll("section.toy");
    const sec = secs[secs.length - 1];
    const ms = sec.__ms;
    ms.face().click();
    const st = ms.state();
    return { over: st.over, revealed: st.revealed, flags: st.flags, minesPlaced: st.minesPlaced, counter: sec.querySelector(".ms-led").textContent, timer: sec.querySelectorAll(".ms-led")[1].textContent, face: ms.face().textContent, blank: ms.cell(0).textContent === "" && !ms.cell(0).classList.contains("open") };
  });
  check("seeded: smiley reset restores a fresh board", !rst.over && rst.revealed === 0 && rst.flags === 0 && !rst.minesPlaced && rst.counter === "010" && rst.timer === "000" && rst.face === "🙂" && rst.blank, JSON.stringify(rst));

  const win = await page.evaluate(() => {
    const secs = document.querySelectorAll("section.toy");
    const sec = secs[secs.length - 1];
    const ms = sec.__ms;
    ms.cell(40).click();
    const mines = ms.mines();
    for (let i = 0; i < 81; i++) if (!mines.includes(i)) ms.reveal(i);
    const st = ms.state();
    return { over: st.over, won: st.won, revealed: st.revealed, face: ms.face().textContent, status: sec.querySelector(".ms-status").textContent, counter: sec.querySelector(".ms-led").textContent };
  });
  check("seeded: revealing all 71 safe cells wins", win.over && win.won && win.revealed === 71, JSON.stringify(win));
  check("seeded: win face + YOU WIN + counter auto-flags to 000", win.face === "😎" && win.status === "YOU WIN" && win.counter === "000", JSON.stringify(win));

  /* ---- C. CTS page auto-mount ---- */
  await page.goto("http://127.0.0.1:8937/work/carolina-trade-sites.html", { waitUntil: "networkidle0", timeout: 60000 });
  const c = await page.evaluate(() => {
    const sec = document.querySelector("section.toy .ms-grid") ? document.querySelector("section.toy .ms-grid").closest("section.toy") : null;
    return { mounted: !!sec, title: sec ? sec.querySelector(".sec-title").textContent : null, cells: sec ? sec.querySelectorAll(".ms-cell").length : 0 };
  });
  check("CTS: minesweeper auto-mounts with 81 cells", c.mounted && c.title === "MINESWEEPER" && c.cells === 81, JSON.stringify(c));

  await browser.close();
  server.close();
  console.log(failures === 0 ? "ALL PASS" : failures + " FAILURES");
  process.exit(failures === 0 ? 0 : 1);
})().catch(e => { console.error("SMOKE ERROR", e); server.close(); process.exit(2); });
