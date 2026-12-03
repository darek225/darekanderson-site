// Standalone diag: loads the patched module copy directly, runs the
// faithful renderer on a stub canvas, dumps the particle census.
const http = require("http"), fs = require("fs"), path = require("path");
const puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core");
const ROOT = __dirname;
const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  let p = u.pathname === "/" ? "/bg-real2-diag.html" : u.pathname;
  fs.readFile(path.join(ROOT, p), (e, buf) => {
    if (e) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { "Content-Type": p.endsWith(".js") ? "text/javascript" : "text/html" });
    res.end(buf);
  });
});
const PAGE = `<!doctype html><meta charset="utf-8"><canvas id="c" width="1280" height="720"></canvas>
<script src="/bg-faithful-diag.js"></scr` + `ipt>
<script>
window.__diagLog=[];
var cv=document.getElementById("c");
var pal={hW:233,hG:258,s:70,l:60};
var t0=performance.now();
function loop(){
  var t=(performance.now()-t0)/1000;
  window.__bgFaithful.render(cv,t,pal);
  if(!window.__c7 && t>7){ window.__c7=window.__bgDiag2.census(); }
  if(t>22){ window.__c22=window.__bgDiag2.census(); window.__done=true; return; }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
</scr` + `ipt>`;
(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  fs.writeFileSync(path.join(ROOT, "bg-real2-diag.html"), PAGE);
  const browser = await puppeteer.launch({
    executablePath: "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell",
    args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  page.on("pageerror", e => console.log("PAGEERROR", String(e).slice(0, 200)));
  await page.goto(`http://127.0.0.1:${port}/bg-real2-diag.html?bgpreset=day&bgtime=1200`, { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction("window.__done===true", { timeout: 120000 });
  const c7 = await page.evaluate("window.__c7");
  const c22 = await page.evaluate("window.__c22");
  console.log("t=7s ", JSON.stringify(c7));
  console.log("t=22s", JSON.stringify(c22));
  await browser.close(); server.close();
})().catch(e => { console.error("FATAL", e); process.exit(1); });
