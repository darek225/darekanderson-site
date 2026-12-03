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
/* Minesweeper — the classic game, beginner board: 9x9, 10 mines (CTS: t-xp).
   Straight classic rules: left-click reveals with number clues, empty regions
   flood-reveal, right-click flags (flag-mode toggle + long-press for touch).
   Mines are placed after the first reveal, excluding the clicked cell and its
   neighbors, so the first click is always safe. Smiley face resets and reacts.
   opts.seed exists for tests only: it makes mine placement deterministic.
   The returned section carries a __ms test API (state/mines/reveal/flag/reset). */
function buildMinesweeper(opts){
  opts=opts||{};
  var ROWS=9, COLS=9, MINES=10, TOTAL=ROWS*COLS;
  var NUMCOLORS={1:"#0000ff",2:"#007b00",3:"#ff0000",4:"#00007b",5:"#7b0000",6:"#007b7b",7:"#000000",8:"#7b7b7b"};
  if(!document.getElementById("ms-style")){
    var st=el("style",""); st.id="ms-style";
    st.textContent=
    ".ms-frame{background:#c0c0c0;border:3px solid;border-color:#fff #7b7b7b #7b7b7b #fff;padding:8px;width:max-content;max-width:100%;font-family:Tahoma,Verdana,sans-serif}"+
    ".ms-head{display:flex;justify-content:space-between;align-items:center;border:2px solid;border-color:#7b7b7b #fff #fff #7b7b7b;padding:4px 6px;margin-bottom:8px}"+
    ".ms-led{background:#000;color:#ff0000;font-family:'Courier New',monospace;font-weight:700;font-size:22px;line-height:1;padding:3px 4px;min-width:54px;text-align:center;letter-spacing:2px}"+
    ".ms-face{width:42px;height:42px;font-size:23px;line-height:1;background:#c0c0c0;border:3px solid;border-color:#fff #7b7b7b #7b7b7b #fff;cursor:pointer;padding:0}"+
    ".ms-face:active{border-color:#7b7b7b #fff #fff #7b7b7b}"+
    ".ms-grid{display:grid;grid-template-columns:repeat(9,30px);gap:0;border:3px solid;border-color:#7b7b7b #fff #fff #7b7b7b;background:#7b7b7b;width:max-content}"+
    ".ms-cell{width:30px;height:30px;padding:0;font-family:Tahoma,Verdana,sans-serif;font-weight:700;font-size:16px;background:#c0c0c0;border:3px solid;border-color:#fff #7b7b7b #7b7b7b #fff;cursor:pointer;line-height:1;position:relative;border-radius:0}"+
    ".ms-cell.open{border:1px solid #7b7b7b;cursor:default}"+
    ".ms-cell.boom{background:#ff0000}"+
    ".ms-cell.wrong::after{content:'\\2715';position:absolute;inset:0;color:#ff0000;font-size:21px;font-weight:700;line-height:26px;text-align:center;pointer-events:none}"+
    ".ms-flagbtn{margin-top:8px;background:#c0c0c0;border:2px solid;border-color:#fff #7b7b7b #7b7b7b #fff;font-family:Tahoma,Verdana,sans-serif;font-size:12px;font-weight:700;padding:5px 10px;cursor:pointer;color:#000}"+
    ".ms-flagbtn[aria-pressed='true']{border-color:#7b7b7b #fff #fff #7b7b7b;background:#b2b2b2}"+
    ".ms-status{margin-left:10px;font-family:Tahoma,Verdana,sans-serif;font-size:12px;font-weight:700;color:#fff}";
    document.head.appendChild(st);
  }
  var rand = opts.seed!=null ? (function(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})(opts.seed) : Math.random;

  var sec=el("section","toy","<h2 class='sec-title' style='color:#fff'>MINESWEEPER</h2><p style='color:#fff'>Reveal every square that is not a mine. Click reveals, right-click flags. The first click is always safe.</p>");
  var frame=el("div","ms-frame");
  var head=el("div","ms-head");
  var counter=el("div","ms-led","010"); counter.setAttribute("aria-label","Mines remaining");
  var face=el("button","ms-face","🙂"); face.type="button"; face.setAttribute("aria-label","New game");
  var timerEl=el("div","ms-led","000"); timerEl.setAttribute("aria-label","Seconds elapsed");
  head.appendChild(counter); head.appendChild(face); head.appendChild(timerEl);
  var grid=el("div","ms-grid"); grid.setAttribute("role","group"); grid.setAttribute("aria-label","Minesweeper board, 9 by 9, 10 mines");
  frame.appendChild(head); frame.appendChild(grid); sec.appendChild(frame);
  var flagBtn=el("button","ms-flagbtn","🚩 FLAG MODE: OFF"); flagBtn.type="button"; flagBtn.setAttribute("aria-pressed","false");
  var status=el("span","ms-status",""); status.setAttribute("aria-live","polite");
  sec.appendChild(flagBtn); sec.appendChild(status);

  var cells=[], mines=null, revealed={}, flagged={}, counts={};
  var over=false, won=false, started=false, seconds=0, timerId=null, flagsUsed=0, revealedCount=0, flagMode=false;

  function pad(n){ if(n<0){var s=String(Math.min(99,-n)); return "-"+(s.length<2?"0"+s:s);} var t=String(Math.min(999,n)); while(t.length<3)t="0"+t; return t; }
  function updCounter(){ counter.textContent=pad(MINES-flagsUsed); }
  function updTimer(){ timerEl.textContent=pad(seconds); }
  function startTimer(){ if(timerId==null){ timerId=setInterval(function(){ if(seconds<999)seconds++; updTimer(); },1000); } }
  function stopTimer(){ if(timerId!=null){ clearInterval(timerId); timerId=null; } }
  function nbrs(i){ var r=Math.floor(i/COLS), c=i%COLS, out=[]; for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){ if(!dr&&!dc)continue; var nr=r+dr, nc=c+dc; if(nr>=0&&nr<ROWS&&nc>=0&&nc<COLS) out.push(nr*COLS+nc); } return out; }
  function placeMines(safe){ var banned={}; banned[safe]=1; nbrs(safe).forEach(function(n){banned[n]=1;}); var pool=[]; for(var i=0;i<TOTAL;i++) if(!banned[i]) pool.push(i); mines={}; for(var k=0;k<MINES;k++){ var j=k+Math.floor(rand()*(pool.length-k)); var tmp=pool[k]; pool[k]=pool[j]; pool[j]=tmp; mines[pool[k]]=1; } for(var m=0;m<TOTAL;m++) counts[m]=nbrs(m).reduce(function(a,n){return a+(mines[n]?1:0);},0); }
  function renderCell(i){ var c=cells[i]; c.className="ms-cell"; c.textContent=""; if(revealed[i]){ c.classList.add("open"); if(mines&&mines[i]){ c.textContent="💣"; } else if(counts[i]>0){ c.textContent=String(counts[i]); c.style.color=NUMCOLORS[counts[i]]; } } else { c.style.color=""; if(flagged[i]) c.textContent="🚩"; } }
  function reveal(i){
    if(over||revealed[i]||flagged[i]) return;
    if(!started){ started=true; placeMines(i); startTimer(); }
    if(mines[i]){ lose(i); return; }
    var stack=[i];
    while(stack.length){ var cur=stack.pop(); if(revealed[cur]||flagged[cur]) continue; revealed[cur]=1; revealedCount++; renderCell(cur); if(counts[cur]===0){ nbrs(cur).forEach(function(n){ if(!revealed[n]) stack.push(n); }); } }
    log.push("ms-reveal:"+i);
    if(revealedCount===TOTAL-MINES) win();
  }
  function toggleFlag(i){
    if(over||revealed[i]) return;
    if(!started){ started=true; startTimer(); }
    flagged[i]=!flagged[i]; flagsUsed+=flagged[i]?1:-1; renderCell(i); updCounter(); log.push("ms-flag:"+i);
  }
  function lose(hit){
    over=true; stopTimer(); face.textContent="😵"; status.textContent="GAME OVER";
    for(var i=0;i<TOTAL;i++){ if(mines[i]&&!flagged[i]){ revealed[i]=1; renderCell(i); } else if(!mines[i]&&flagged[i]){ cells[i].textContent="💣"; cells[i].classList.add("wrong"); } }
    cells[hit].classList.add("boom"); log.push("ms-lose");
  }
  function win(){
    over=true; won=true; stopTimer(); face.textContent="😎"; status.textContent="YOU WIN";
    for(var i=0;i<TOTAL;i++) if(mines[i]&&!flagged[i]){ flagged[i]=1; renderCell(i); }
    flagsUsed=MINES; updCounter(); log.push("ms-win");
  }
  function reset(){
    mines=null; revealed={}; flagged={}; counts={}; over=false; won=false; started=false; seconds=0; flagsUsed=0; revealedCount=0;
    stopTimer(); face.textContent="🙂"; status.textContent=""; updCounter(); updTimer();
    for(var i=0;i<TOTAL;i++) renderCell(i); log.push("ms-reset");
  }

  var lpTimer=null, lpFired=false, pressing=false;
  for(var ci=0;ci<TOTAL;ci++){(function(i){
    var c=el("button","ms-cell",""); c.type="button";
    c.setAttribute("aria-label","Square "+(Math.floor(i/COLS)+1)+", "+(i%COLS+1));
    c.addEventListener("click",function(){ if(lpFired){ lpFired=false; return; } if(flagMode) toggleFlag(i); else reveal(i); });
    c.addEventListener("contextmenu",function(ev){ ev.preventDefault(); if(!lpFired) toggleFlag(i); });
    c.addEventListener("pointerdown",function(ev){ pressing=true; if(!over) face.textContent="😮"; lpFired=false; if(ev.button===0){ lpTimer=setTimeout(function(){ lpFired=true; toggleFlag(i); },450); } });
    ["pointerup","pointercancel","pointerleave"].forEach(function(evt){ c.addEventListener(evt,function(){ if(lpTimer){clearTimeout(lpTimer); lpTimer=null;} if(pressing){ pressing=false; if(!over) face.textContent=won?"😎":"🙂"; } }); });
    cells.push(c); grid.appendChild(c);
  })(ci);}
  face.addEventListener("click",reset);
  flagBtn.addEventListener("click",function(){ flagMode=!flagMode; flagBtn.textContent=flagMode?"🚩 FLAG MODE: ON":"🚩 FLAG MODE: OFF"; flagBtn.setAttribute("aria-pressed",String(flagMode)); });
  updCounter(); updTimer();

  sec.__ms={
    state:function(){ return {over:over,won:won,started:started,flags:flagsUsed,revealed:revealedCount,seconds:seconds,minesPlaced:!!mines,flagMode:flagMode}; },
    mines:function(){ return mines?Object.keys(mines).map(Number).sort(function(a,b){return a-b;}):[]; },
    counts:function(){ return counts; },
    reveal:reveal, flag:toggleFlag, reset:reset,
    cell:function(i){ return cells[i]; },
    face:function(){ return face; }
  };
  return sec;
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
    if(cmd==="basement"||cmd==="open basement"){
      out.textContent=out.textContent+"\n] "+cmd+"\nthe floor under this console is hollow. watch your step.";
      setTimeout(function(){ location.href = location.pathname.indexOf("/work/")!==-1 ? "../basement.html" : "basement.html"; },1200);
      return;
    }
    var r = cmd==="help" ? "commands: help, chapters, status, clear\nevery house has a room that isn't on the tour."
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

window.__toys={bubbleTank:buildBubbleTank,minesweeper:buildMinesweeper,devConsole:buildConsole,pipboy:buildPipboy};

/* HOME: bubble tank */
if(b.classList.contains("t-gloss")){ mount(buildBubbleTank()); }
/* CTS (Win95): draggable windows + working clock + full Minesweeper board */
if(b.classList.contains("t-xp")){
  document.querySelectorAll(".tab-panel,.index-card").forEach(function(w){var h=w.querySelector(".case-label,.index-card-head"); if(h) drag(h,w);});
  var clk=el("div","toy",""); clk.style.cssText="position:fixed;right:10px;bottom:10px;background:#c0c0c0;border:2px outset #fff;padding:6px 10px;font-family:Tahoma;font-size:12px;z-index:60;color:#000";
  document.body.appendChild(clk);
  setInterval(function(){clk.textContent="🕐 "+new Date().toLocaleTimeString();},1000);
  mount(buildMinesweeper());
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
