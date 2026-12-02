/* Detroit-style android hero (Pass 2, criterion 14). Layered-photo path:
   background layer + face layer move at different rates (2.5D parallax),
   gaze follows pointer (clamped, lerped), idle saccades after 3s idle,
   blink overlays, click/tap = speak (existing hero line only, mouth pulse).
   Reduced motion: no JS movement, static portrait + HUD (CSS). */
(function(){
"use strict";
var stage=document.getElementById("android-hero"); if(!stage) return;
var face=document.getElementById("ah-face"), bg=document.getElementById("ah-bg"),
    lidL=document.getElementById("ah-lid-l"), lidR=document.getElementById("ah-lid-r"),
    mouth=document.getElementById("ah-mouth"), line=document.getElementById("ah-line"),
    status=document.getElementById("ah-status");
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var tx=0,ty=0,cx=0,cy=0,lastMove=Date.now(),speaking=false, log=[];
window.__androidTest={log:function(){return log.slice();},gaze:function(){return [Math.round(cx*100)/100,Math.round(cy*100)/100];}};
if(reduce){ log.push("reduced-motion: static"); return; }
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
window.addEventListener("pointermove",function(e){
  tx=clamp((e.clientX/window.innerWidth-.5)*2,-1,1);
  ty=clamp((e.clientY/window.innerHeight-.5)*2,-1,1);
  lastMove=Date.now();
});
setInterval(function(){ /* idle look-around */
  if(Date.now()-lastMove>3000 && !speaking){ tx=clamp(Math.sin(Date.now()/1700)*.8,-1,1); ty=clamp(Math.cos(Date.now()/2300)*.35,-1,1); if(Math.random()<.3) log.push("idle-gaze"); }
},900);
(function loop(){
  cx+=(tx-cx)*.06; cy+=(ty-cy)*.06;
  face.style.transform="translate("+(cx*14)+"px,"+(cy*10)+"px) rotate("+(cx*1.6)+"deg)";
  bg.style.transform="translate("+(cx*-6)+"px,"+(cy*-4)+"px) scale(1.06)";
  requestAnimationFrame(loop);
})();
function blink(){
  [lidL,lidR].forEach(function(l){ if(l){l.style.transform="scaleY(1)"; setTimeout(function(){l.style.transform="scaleY(0)";},120);} });
  log.push("blink"); setTimeout(blink, 2400+Math.random()*2600);
}
setTimeout(blink,1800);
var LINE=line.getAttribute("data-line")||line.textContent;
function speak(){
  if(speaking) return; speaking=true; status.textContent="STATUS: SPEAKING";
  line.textContent=""; var i=0;
  mouth.style.opacity="1";
  var iv=setInterval(function(){
    line.textContent=LINE.slice(0,++i);
    mouth.style.transform="scaleY("+(0.4+Math.random()*0.9)+")";
    if(i>=LINE.length){clearInterval(iv); mouth.style.opacity="0"; speaking=false; status.textContent="STATUS: IDLE // AWAITING INPUT"; log.push("speak-complete");}
  },34);
  log.push("speak-start");
}
stage.addEventListener("click",speak);
stage.addEventListener("touchstart",function(){lastMove=Date.now();},{passive:true});
log.push("init");
})();
