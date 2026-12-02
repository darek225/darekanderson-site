/* Detroit-style android hero (Pass 2, criterion 14, amended).
   Layered-photo rig: bg layer + face layer at different rates (2.5D).
   Gaze follows pointer (clamped). Idle: looks around on its own.
   UNCANNY BY REQUEST: lerp is a fraction too slow/smooth, stare holds,
   blink is delayed + asymmetric (right lid trails left by ~90ms),
   head tilt goes a degree too far.
   CLICK/TAP = POKE at that point (NO talking): gaze snaps to poke point,
   startle blink, recoil away from the poked side, zone reactions
   (cheek / forehead-duck / nose cross-eye / shoulder shrug), HUD frame
   flickers blue->yellow->red->blue, local ripple at poke point.
   Recovers to follow/idle after ~1s. Reduced motion: static. */
(function(){
"use strict";
var stage=document.getElementById("android-hero"); if(!stage) return;
var face=document.getElementById("ah-face"), bg=document.getElementById("ah-bg"),
    lidL=document.getElementById("ah-lid-l"), lidR=document.getElementById("ah-lid-r"),
    status=document.getElementById("ah-status");
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var tx=0,ty=0,cx=0,cy=0,lastMove=Date.now(),pokeUntil=0,rx=0,ry=0, log=[];
window.__androidTest={log:function(){return log.slice();},gaze:function(){return [Math.round(cx*100)/100,Math.round(cy*100)/100];},poke:function(x,y){doPoke(x,y);}};
if(reduce){ log.push("reduced-motion: static"); return; }
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
window.addEventListener("pointermove",function(e){
  if(Date.now()<pokeUntil) return;
  tx=clamp((e.clientX/window.innerWidth-.5)*2,-1,1);
  ty=clamp((e.clientY/window.innerHeight-.5)*2,-1,1);
  lastMove=Date.now();
});
setInterval(function(){
  if(Date.now()-lastMove>3000 && Date.now()>pokeUntil){ tx=clamp(Math.sin(Date.now()/1700)*.85,-1,1); ty=clamp(Math.cos(Date.now()/2300)*.4,-1,1); if(Math.random()<.3) log.push("idle-gaze"); }
},900);
(function loop(){
  cx+=(tx-cx)*.035; cy+=(ty-cy)*.035; /* too smooth, too slow — deliberate */
  rx*=.88; ry*=.88;
  face.style.transform="translate("+(cx*14+rx)+"px,"+(cy*10+ry)+"px) rotate("+(cx*2.4)+"deg)"; /* tilt a degree too far */
  bg.style.transform="translate("+(cx*-6)+"px,"+(cy*-4)+"px) scale(1.06)";
  requestAnimationFrame(loop);
})();
function blink(asym){
  if(lidL){lidL.style.transform="scaleY(1)"; setTimeout(function(){lidL.style.transform="scaleY(0)";},130);}
  if(lidR){ setTimeout(function(){lidR.style.transform="scaleY(1)"; setTimeout(function(){lidR.style.transform="scaleY(0)";},130);}, asym?90:0); }
  log.push("blink"+(asym?"-asym":""));
}
(function schedule(){ setTimeout(function(){blink(true); schedule();}, 2600+Math.random()*2800); })();
function hudFlicker(){
  var cols=["#eab308","#dc2626","#2b6cb0"], i=0; status.style.color=cols[0];
  var iv=setInterval(function(){ i++; if(i>=cols.length){clearInterval(iv); status.style.color=""; status.textContent="STATUS: IDLE // AWAITING INPUT"; return;} status.style.color=cols[i]; },140);
  status.textContent="STATUS: CONTACT DETECTED";
}
function ripple(x,y){
  var r=document.createElement("span"); r.className="ah-ripple";
  r.style.left=x+"px"; r.style.top=y+"px"; stage.appendChild(r);
  setTimeout(function(){r.remove();},650);
}
function doPoke(clientX,clientY){
  var rect=face.getBoundingClientRect();
  var px=(clientX-rect.left)/rect.width, py=(clientY-rect.top)/rect.height;
  var zone = py<0.22 ? "forehead" : (px>0.36&&px<0.55&&py>0.30&&py<0.45) ? "nose"
           : px<0.38 ? "left-cheek" : px>0.62 ? "right-cheek" : py>0.72 ? "shoulder" : "face";
  tx=clamp((clientX/window.innerWidth-.5)*2,-1,1); ty=clamp((clientY/window.innerHeight-.5)*2,-1,1); /* gaze snaps toward poke */
  cx=tx*.9; cy=ty*.9;
  blink(false); hudFlicker(); ripple(clientX-stage.getBoundingClientRect().left, clientY-stage.getBoundingClientRect().top);
  if(zone==="left-cheek"){ rx=16; ry=2; }
  if(zone==="right-cheek"){ rx=-16; ry=2; }
  if(zone==="forehead"){ ry=14; rx=0; }        /* duck */
  if(zone==="nose"){ cx=0; cy=.55; tx=0; ty=.55; rx=0; ry=4; } /* cross-eyed down at nose */
  if(zone==="shoulder"){ ry=-8; rx=(px<.5?7:-7); } /* shrug-side recoil */
  pokeUntil=Date.now()+1000; lastMove=Date.now();
  log.push("poke:"+zone);
}
stage.addEventListener("pointerdown",function(e){ doPoke(e.clientX,e.clientY); });
log.push("init");
})();
