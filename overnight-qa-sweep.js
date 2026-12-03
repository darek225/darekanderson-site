/* OVERNIGHT QA SWEEP (2026-12-03) — every page on the site, three passes:
   A. desktop 1280x900: page errors, console errors, same-origin request
      failures and HTTP >=400 responses.
   B. mobile 390x844: horizontal overflow measurement + offending elements.
   C. no-JS: scripting disabled; page must still carry readable content
      (visible text length + its own H1 text present in the static DOM).
   Plus a generic Tab-walk on the interactive pages (index, contact,
   arcade, search): focus must keep moving and raise no errors.
   External requests are blocked by the sandbox egress proxy — a known
   environment artifact; only same-origin failures count.
   Run: node overnight-qa-sweep.js   (exit 0 = no defects found) */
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
const PORT = 8957;
const ORIGIN = "http://127.0.0.1:" + PORT + "/";

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".webm": "video/webm", ".xml": "text/xml", ".txt": "text/plain", ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2", ".md": "text/markdown" };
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

const PAGES = (process.env.QA_PAGES ? process.env.QA_PAGES.split(",") : ["index.html", "arcade.html", "businesses.html", "cds.html", "contact.html",
  "editor.html", "news.html", "notes.html", "resume.html", "search.html", "story.html",
  "study.html", "updates.html",
  "work/andola.html", "work/backseat.html", "work/bookvera.html", "work/carolina-trade-sites.html",
  "work/continuous-ai.html", "work/deal-snipers.html", "work/dowser.html", "work/frontier.html",
  "work/muse-pc.html", "work/neverreteach.html", "work/wildclash.html"]);
//__PAGES_ANCHOR__

const sleep = ms => new Promise(r => setTimeout(r, ms));
const defects = [];
function defect(page, kind, detail) {
  defects.push({ page, kind, detail: String(detail).slice(0, 300) });
  console.log("DEFECT  " + page + "  " + kind + "  " + String(detail).slice(0, 200));
}

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const browser = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox"] });

  for (const pg of PAGES) {
    /* ---- A. desktop ---- */
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    const errs = [], reqFails = [], badStatus = [];
    let extBlocked = 0;
    page.on("pageerror", e => errs.push(String(e).slice(0, 200)));
    page.on("console", m => {
      if (m.type() !== "error") return;
      const loc = (m.location() || {}).url || "";
      /* Sandbox egress blocks external hosts (fonts, CDN art) with
         ERR_TUNNEL_CONNECTION_FAILED — an environment artifact, present
         on the unmodified site too. Only same-origin console errors and
         real JS errors count. */
      if (/Failed to load resource/.test(m.text()) && loc && !loc.startsWith(ORIGIN)) { extBlocked++; return; }
      if (/ERR_TUNNEL_CONNECTION_FAILED/.test(m.text())) { extBlocked++; return; }
      errs.push("console: " + m.text().slice(0, 200));
    });
    page.on("requestfailed", r => { if (r.url().startsWith(ORIGIN)) reqFails.push(r.url().replace(ORIGIN, "") + " :: " + (r.failure() || {}).errorText); });
    page.on("response", r => { if (r.url().startsWith(ORIGIN) && r.status() >= 400) badStatus.push(r.status() + " " + r.url().replace(ORIGIN, "")); });
    try {
      await page.goto(ORIGIN + pg, { waitUntil: "load", timeout: 45000 });
      await sleep(2600);
    } catch (e) { defect(pg, "NAV", e.message); }
    errs.forEach(e => defect(pg, "JS-ERROR", e));
    reqFails.forEach(e => defect(pg, "REQ-FAIL", e));
    badStatus.forEach(e => defect(pg, "HTTP", e));

    /* ---- B. mobile overflow ---- */
    await page.setViewport({ width: 390, height: 844 });
    try {
      await page.goto(ORIGIN + pg, { waitUntil: "load", timeout: 45000 });
      await sleep(1500);
      const ov = await page.evaluate(() => {
        const w = 390;
        const de = document.documentElement, b = document.body;
        const sw = Math.max(de.scrollWidth, b ? b.scrollWidth : 0);
        const bad = [];
        if (sw > w) {
          document.querySelectorAll("*").forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && (r.right > w + 1 || r.left < -1) && bad.length < 4) {
              bad.push(el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (el.className && typeof el.className === "string" ? "." + el.className.split(" ").join(".") : "") + " [" + Math.round(r.left) + ".." + Math.round(r.right) + "]");
            }
          });
        }
        return { sw, bad };
      });
      if (ov.sw > 390) {
        /* A sub-second layout settle can read wide on the first sample
           (bookvera marquee after a desktop->mobile resize: 505 -> 390
           within 500ms, fresh mobile loads always 390). Only PERSISTENT
           overflow is a defect: re-measure after a settle wait. */
        await sleep(1500);
        const ov2 = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0));
        if (ov2 > 390) defect(pg, "OVERFLOW-390", "scrollWidth=" + ov.sw + " -> " + ov2 + " after settle :: " + ov.bad.join(" | "));
        else console.log("INFO  " + pg + " transient overflow " + ov.sw + " settled to " + ov2 + " (not persistent)");
      }
    } catch (e) { defect(pg, "NAV-390", e.message); }
    await page.close();

    /* ---- C. no-JS ---- */
    const npage = await browser.newPage();
    await npage.setJavaScriptEnabled(false);
    await npage.setViewport({ width: 1280, height: 900 });
    try {
      await npage.goto(ORIGIN + pg, { waitUntil: "load", timeout: 45000 });
      await sleep(400);
      const info = await npage.evaluate(() => {
        const h1 = document.querySelector("h1");
        const txt = (document.body ? document.body.innerText : "").replace(/\s+/g, " ").trim();
        let h1vis = null;
        if (h1) {
          const cs = getComputedStyle(h1), r = h1.getBoundingClientRect();
          h1vis = cs.display !== "none" && cs.visibility !== "hidden" && r.width > 0 && r.height > 0 && h1.textContent.trim().length > 0;
        }
        return { h1: h1 ? h1.textContent.replace(/\s+/g, " ").trim() : "", h1vis, len: txt.length };
      });
      if (info.len < 200) defect(pg, "NOJS-THIN", "visible text only " + info.len + " chars with JS disabled");
      if (info.h1 && info.h1vis === false) defect(pg, "NOJS-H1", "H1 present but not rendered with JS disabled: " + info.h1.slice(0, 60));
    } catch (e) { defect(pg, "NAV-NOJS", e.message); }
    await npage.close();
    console.log("done " + pg);
  }

  /* ---- D. Tab-walk on interactive pages ---- */
  for (const pg of ["index.html", "contact.html", "arcade.html", "search.html", "notes.html"].filter(p => PAGES.includes(p))) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    const errs = [];
    page.on("pageerror", e => errs.push(String(e).slice(0, 200)));
    try {
      await page.goto(ORIGIN + pg, { waitUntil: "load", timeout: 45000 });
      await sleep(1800);
      const seen = new Set(); let last = -1, stalls = 0;
      for (let i = 0; i < 18; i++) {
        await page.keyboard.press("Tab");
        await sleep(120);
        /* Identity by per-element marker: many links share one signature
           (A.nav-link x10), so tag/class comparison reads as a stall
           while focus is actually moving. */
        const cur = await page.evaluate(() => {
          const a = document.activeElement;
          if (!a || a === document.body) return -2;
          if (!a.hasAttribute("data-qa-tab")) { window.__qaTab = (window.__qaTab || 0) + 1; a.setAttribute("data-qa-tab", window.__qaTab); }
          return +a.getAttribute("data-qa-tab");
        });
        if (cur === last) stalls++; else stalls = 0;
        if (stalls >= 2) { defect(pg, "TAB-STALL", "focus stuck on one element for 3 consecutive tabs (step " + i + ")"); break; }
        last = cur; if (cur > 0) seen.add(cur);
      }
      if (seen.size < 3) defect(pg, "TAB-FEW", "only " + seen.size + " distinct focus stops in 18 tabs");
    } catch (e) { defect(pg, "TAB-NAV", e.message); }
    errs.forEach(e => defect(pg, "TAB-JS-ERROR", e));
    await page.close();
    console.log("tabwalk done " + pg);
  }

  await browser.close();
  server.close();
  console.log("\n=== SWEEP COMPLETE: " + defects.length + " defects ===");
  defects.forEach(d => console.log(d.page + " | " + d.kind + " | " + d.detail));
  process.exit(defects.length ? 1 : 0);
})().catch(e => { console.error("sweep error:", e); process.exit(2); });
