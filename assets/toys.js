/* Interactive playground toys (Pass 2, criterion 12). Injected per body class.
   Sound-free, no autoplay. Drag uses pointer events (touch works). Escape closes console input focus.
   Toys never overlay content permanently; panels sit in normal flow.
   Arcade pass (2026-12-02): each self-contained toy is a builder returning its
   section node, exported as window.__toys so arcade.html can mount the same
   toys on the arcade page. The per-body-class auto-mounts below call the same
   builders, so home/CTS/Muse-PC/Frontier behavior is unchanged. */
(function(){
"use strict";
var b=document.body, log=[];
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function drag(handle,target){
  handle.style.cursor="move"; handle.style.touchAction="none";
  handle.addEventListener("pointerdown",function(ev){
    var sx=ev.clientX-(target.offsetLeft||0), sy=ev.clientY-(target.offsetTop||0);
    target.style.position=target.style.position==="absolute"?"absolute":"relative"; target.style.zIndex=5;
    function mv(e){target.style.left=(e.clientX-sx-(target.offsetParent?target.offsetParent.getBoundingClientRect().left:0))*0+"px"; target.style.transform="translate("+(e.clientX-ev.clientX)+"px,"+(e.clientY-ev.clientY)+"px)";}
    function up(){window.removeEventListener("pointermove",mv);window.removeEventListener("pointerup",up);log.push("drag:"+target.className);}
    window.addEventListener("pointermove",mv); window.addEventListener("pointerup",up);
  });
}
function mount(node){var m=document.querySelector("main")||document.querySelector(".page"); if(m) m.insertBefore(node, m.children[1]||null);}

/* Bubble tank — maker, size slider, poppable/draggable DOM bubbles (home: t-gloss) */
function buildBubbleTank(){
  var tank=el("section","toy tank","<h2 class='sec-title'>BUBBLE TANK</h2><p>Drag bubbles, click to pop, make your own.</p>");
  tank.style.cssText="max-width:1180px;margin:0 auto;padding:14px";
  var bar=el("div","","<label>Bubble size <input id=\"bt-size\" type=\"range\" min=\"20\" max=\"110\" value=\"54\"></label> <button id=\"bt-add\" class=\"btn\" type=\"button\">MAKE A BUBBLE</button> <span id=\"bt-count\"></span>");
  var pool=el("div",""); pool.style.cssText="position:relative;height:260px;border:2px solid #9cc8e4;border-radius:14px;background:rgba(255,255,255,.35);overflow:hidden";
  tank.appendChild(bar); tank.appendChild(pool);
  var sizeIn=tank.querySelector("#bt-size"), addBtn=tank.querySelector("#bt-add"), count=tank.querySelector("#bt-count");
  var n=0;
  function bubble(){
    var s=+sizeIn.value, d=el("div","dom-bubble");
    d.style.cssText="position:absolute;border-radius:50%;border:2px solid rgba(255,255,255,.8);background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.85),rgba(120,200,255,.25) 60%);cursor:grab;left:"+(Math.random()*70)+"%;top:"+(Math.random()*60)+"%";
    d.style.width=d.style.height=s+"px"; pool.appendChild(d); n++; upd();
    d.addEventListener("click",function(){d.remove();n--;upd();log.push("bubble-pop");});
    drag(d,d);
  }
  function upd(){count.textContent=" "+n+" bubbles";}
  addBtn.addEventListener("click",function(){bubble();log.push("bubble-make");});
  bubble();bubble();bubble();
  return tank;
}
/* Mini mines — 5x5 grid, 3 mines (CTS: t-xp) */
function buildMiniMines(){
  var ms=el("section","toy","<h2 class='sec-title' style='color:#fff'>MINI MINES</h2><p style='color:#fff'>Click squares. Avoid the 3 mines.</p>");
  var grid=el("div",""); grid.style.cssText="display:grid;grid-template-columns:repeat(5,38px);gap:2px";
  var mines={}; while(Object.keys(mines).length<3) mines[Math.floor(Math.random()*25)]=1;
  for(var i=0;i<25;i++){(function(i){var c=el("button","","·");c.type="button";c.style.cssText="width:38px;height:38px;background:#c0c0c0;border:2px outset #fff;font-weight:700";
    c.addEventListener("click",function(){c.textContent=mines[i]?"💣":"✓";c.style.background=mines[i]?"#f88":"#9f9";log.push("mine:"+i);});grid.appendChild(c);})(i);}
  ms.appendChild(grid);
  return ms;
}
/* Developer console — fake Source-style console (Muse-PC: t-aero).
   chapters: optional array of chapter names; defaults to the page's own. */
function buildConsole(chapters){
  var con=el("section","toy","<h2 class='sec-title' style='color:#fff'>~ DEVELOPER CONSOLE</h2>");
  var out=el("pre",""); out.style.cssText="background:#111;color:#ddd;padding:10px;min-height:110px;white-space:pre-wrap;font-family:'IBM Plex Mono',monospace";
  out.textContent="Source-style console. Type 'help' and press Enter.";
  var inp=el("input",""); inp.type="text"; inp.placeholder="help / chapters / status / clear"; inp.style.cssText="width:100%;padding:9px;background:#000;color:#7dff8a;border:1px solid #f60;font-family:monospace";
  inp.setAttribute("aria-label","Console command input");
  if(!chapters) chapters=[].map.call(document.querySelectorAll(".case-label,.index-card-head"),function(e){return e.textContent.trim();});
  inp.addEventListener("keydown",function(e){
    if(e.key==="Escape"){inp.blur();return;}
    if(e.key!=="Enter")return;
    var cmd=inp.value.trim().toLowerCase(); inp.value=""; log.push("console:"+cmd);
    var r = cmd==="help" ? "commands: help, chapters, status, clear"
      : cmd==="chapters" ? (chapters.join("\n")||"no chapters found")
      : cmd==="status" ? document.title+" — console toy OK"
      : cmd==="clear" ? "" : "unknown command: "+cmd+" (try help)";
    out.textContent = cmd==="clear" ? "" : out.textContent+"\n] "+cmd+"\n"+r;
  });
  con.appendChild(out); con.appendChild(inp);
  return con;
}
/* Pip-Boy panel switcher + RAD dial (Frontier: t-imperial) */
function buildPipboy(){
  var pb=el("section","toy","<h2 class='sec-title'>PIP-BOY PANEL</h2>");
  var dial=el("p","","RAD LEVEL: <b class='pb-rad'>0</b>");
  var row=el("div","");
  ["STAT","DATA","MAP"].forEach(function(name){
    var btn=el("button","btn",name); btn.type="button"; btn.style.marginRight="8px";
    btn.addEventListener("click",function(){
      var rad=pb.querySelector(".pb-rad"); rad.textContent=String((+rad.textContent+7)%100);
      var card=document.querySelector(".index-card-rows");
      pb.querySelector(".pb-out").textContent=name+" // "+(card?card.textContent.replace(/\s+/g," ").slice(0,180):document.title);
      log.push("pipboy:"+name);
    });
    row.appendChild(btn);
  });
  pb.appendChild(dial); pb.appendChild(row); pb.appendChild(el("p","pb-out","Select a panel."));
  return pb;
}

window.__toys={bubbleTank:buildBubbleTank,miniMines:buildMiniMines,devConsole:buildConsole,pipboy:buildPipboy};

/* HOME: bubble tank */
if(b.classList.contains("t-gloss")){ mount(buildBubbleTank()); }
/* CTS (Win95): draggable windows + working clock + minesweeper mini grid */
if(b.classList.contains("t-xp")){
  document.querySelectorAll(".tab-panel,.index-card").forEach(function(w){var h=w.querySelector(".case-label,.index-card-head"); if(h) drag(h,w);});
  var clk=el("div","toy",""); clk.style.cssText="position:fixed;right:10px;bottom:10px;background:#c0c0c0;border:2px outset #fff;padding:6px 10px;font-family:Tahoma;font-size:12px;z-index:60;color:#000";
  document.body.appendChild(clk);
  setInterval(function(){clk.textContent="🕐 "+new Date().toLocaleTimeString();},1000);
  mount(buildMiniMines());
}
/* MUSE-PC (Source): working fake developer console */
if(b.classList.contains("t-aero")){ mount(buildConsole()); }
/* FRONTIER (Fallout): Pip-Boy panel switcher + RAD dial */
if(b.classList.contains("t-imperial")){ mount(buildPipboy()); }
/* STORY (scrapbook): sticker wall — drag photos/stickers, bring to front */
if(b.classList.contains("t-scrap")){
  document.querySelectorAll(".photo-frame").forEach(function(f,i){ drag(f,f); f.addEventListener("pointerdown",function(){f.style.zIndex=10+i;}); });
}
window.__toyTest={log:function(){return log.slice();}};
})();
