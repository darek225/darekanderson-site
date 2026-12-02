/* Detroit-screen android hero (Pass 3). The AI video IS the portrait:
   its own head motion does the looking around. This controller only adds:
   - subtle mouse-follow transform of the whole screen (small translate/tilt)
   - POKE on click/tap: screen flinches away from the poke point, HUD
     flickers blue->yellow->red->blue, ripple at the point. NO talking.
   - reduced motion: video does not autoplay; poster still is the hero.
   The old layered-photo gaze rig is gone; nothing else runs here. */
(function(){
"use strict";
var win=document.getElementById("ah-window"); if(!win) return;
var screen=document.getElementById("ah-screen"), video=document.getElementById("ah-video"),
    status=document.getElementById("ah-status"), mode=document.getElementById("ah-mode");
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var log=[];
window.__androidTest={log:function(){return log.slice();},playing:function(){return !!(video&&!video.paused);},poke:function(x,y){doPoke(x,y);}};
if(reduce){ if(video){video.removeAttribute("autoplay"); video.pause();} log.push("reduced-motion: poster still"); return; }
if(video){ var pr=video.play(); if(pr&&pr.catch) pr.catch(function(){ log.push("autoplay-blocked"); }); }
var tx=0,ty=0,cx=0,cy=0,fx=0,fy=0,lastMove=Date.now();
window.addEventListener("pointermove",function(e){
  tx=(e.clientX/window.innerWidth-.5)*2; ty=(e.clientY/window.innerHeight-.5)*2; lastMove=Date.now();
});
(function loop(){
  cx+=(tx-cx)*.045; cy+=(ty-cy)*.045;
  fx*=.86; fy*=.86;
  if(screen) screen.style.transform="translate("+(cx*10+fx)+"px,"+(cy*7+fy)+"px) rotate("+(cx*.7)+"deg) scale(1.05)";
  if(mode && Date.now()-lastMove>3500) mode.textContent="MODE: OBSERVE"; else if(mode) mode.textContent="MODE: TRACKING";
  requestAnimationFrame(loop);
})();
function hudFlicker(){
  var cols=["#eab308","#dc2626","#2b6cb0"], i=0; if(!status) return;
  status.style.color=cols[0]; status.textContent="STATUS: CONTACT DETECTED";
  var iv=setInterval(function(){ i++; if(i>=cols.length){clearInterval(iv); status.style.color=""; status.textContent="STATUS: IDLE // AWAITING INPUT"; return;} status.style.color=cols[i]; },140);
}
function ripple(x,y){
  var r=document.createElement("span"); r.className="ah-ripple";
  r.style.left=x+"px"; r.style.top=y+"px"; win.appendChild(r);
  setTimeout(function(){r.remove();},650);
}
function doPoke(clientX,clientY){
  var rect=win.getBoundingClientRect();
  var px=(clientX-rect.left)/rect.width, py=(clientY-rect.top)/rect.height;
  var zone = py<0.22 ? "forehead" : px<0.38 ? "left-cheek" : px>0.62 ? "right-cheek" : py>0.72 ? "shoulder" : "face";
  fx=(px<.5?1:-1)*14; fy=zone==="forehead"?10:-4; /* flinch away from poke side */
  hudFlicker(); ripple(clientX-rect.left, clientY-rect.top);
  log.push("poke:"+zone);
}
win.addEventListener("pointerdown",function(e){ if(e.target.closest("a")) return; doPoke(e.clientX,e.clientY); });
log.push("init:video");
})();
