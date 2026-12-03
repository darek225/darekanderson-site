// BG REALISM ROUND 2 — m-distribution diagnostic.
// Serves a patched copy of bg-faithful.js whose wave pass writes m
// into the green channel and whose composite displays m*4, then
// histograms the displayed m over on-sheet pixels. Reference: the
// dossier's percentiles for the firmware's raw form,
// p5/p50/p95 ~= 0.006 / 0.075 / 0.204.
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const puppeteer = require("/home/hatch/.local/lib/node_modules/lighthouse/node_modules/puppeteer-core");
const ROOT = __dirname;

let src = fs.readFileSync(path.join(ROOT, "assets/bg-faithful.js"), "utf8");
src = src.replace('" o=vec4(light,0.0,0.0,1.0);\\n}");', '" o=vec4(light,vM,0.0,1.0);\\n}");');
src = src.replace('" o=vec4(y,max(y.r,max(y.g,y.b)));\\n}");',
  '" o=vec4(vec3(texture(uWave,vUv).g*4.0),0.0);\\n}");');
if (!src.includes("vec4(light,vM,0.0,1.0)") || !src.includes("uWave,vUv).g*4.0")) {
  console.error("PATCH FAILED"); process.exit(1);
}
fs.writeFileSync(path.join(ROOT, "bg-faithful-mdiag.js"), src);

const PAGE = `<!doctype html><meta charset="utf-8"><canvas id="c" width="1280" height="720"></canvas>
<script src="/bg-faithful-mdiag.js"></scr` + `ipt>
<script>
var cv=document.getElementById("c");
var pal={hW:233,hG:258,s:70,l:60};
var t0=performance.now();
function loop(){
  var t=(performance.now()-t0)/1000;
  window.__bgFaithful.render(cv,t,pal);
  if(t>9){
    var c2=document.createElement("canvas"); c2.width=cv.width; c2.height=cv.height;
    var g=c2.getContext("2d"); g.drawImage(cv,0,0);
    var d=g.getImageData(0,0,c2.width,c2.height).data;
    var vals=[];
    for(var i=0;i<d.length;i+=4){ var m=d[i]/255/4; if(m>0.0005) vals.push(m); }
    vals.sort(function(a,b){return a-b;});
    function pct(p){ return vals[Math.min(vals.length-1,Math.floor(p*vals.length))]; }
    window.__mres={n:vals.length, p5:+pct(0.05).toFixed(4), p50:+pct(0.5).toFixed(4),
      p95:+pct(0.95).toFixed(4), fracPeak:+(vals.filter(function(v){return v>=0.09&&v<=0.24;}).length/vals.length).toFixed(3)};
    window.__done=true; return;
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
</scr` + `ipt>`;

const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/" || u.pathname === "/diag.html") {
    res.writeHead(200, { "Content-Type": "text/html" }); res.end(PAGE); return;
  }
  fs.readFile(path.join(ROOT, u.pathname), (e, buf) => {
    if (e) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { "Content-Type": "text/javascript" });
    res.end(buf);
  });
});
(async () => {
  await new Promise(r => server.listen(0, r));
  const port = server.address().port;
  const browser = await puppeteer.launch({
    executablePath: "/home/hatch/.cache/ms-playwright/chromium_headless_shell-1/chrome-headless-shell-linux64/chrome-headless-shell",
    args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  page.on("pageerror", e => console.log("PAGEERROR", String(e).slice(0, 200)));
  await page.goto(`http://127.0.0.1:${port}/diag.html?bgpreset=day&bgtime=1200`, { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction("window.__done===true", { timeout: 120000 });
  console.log("m percentiles (ours, after):", JSON.stringify(await page.evaluate("window.__mres")));
  await browser.close(); server.close();
})().catch(e => { console.error("FATAL", e); process.exit(1); });
