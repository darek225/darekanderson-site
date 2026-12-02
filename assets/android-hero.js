/* Detroit-screen android hero (Pass 3): HUB-AND-SPOKE CLIP PLAYER.
   Every clip was generated from the same still and starts AND ends on the
   identical neutral front frame. That shared frame is the seam-hider:
   - idle.mp4 is the hub and loops.
   - A spoke (look-left / look-right / poke-left / poke-right / poke-nose)
     is only entered at idle's loop point (neutral frame) and only left at
     the spoke's final frame (neutral again), with a ~120ms crossfade
     between two stacked <video> elements (ping-pong). Never a mid-motion cut.
   - Exception: a poke interrupts a look immediately (120ms blend) — pokes
     outrank looks. Queue depth is 1; further pokes replace the queued one.
   Triggers:
   - Cursor sustained ~600ms in the hero's left/right third -> look spoke.
     Center third -> stay on idle.
   - Click/tap zones on the face: left third poke-left, right third
     poke-right, center/nose box poke-nose, forehead/top band poke-nose
     plus a CSS duck transform on the screen.
   - HUD flickers on poke (no talking, ever). Subtle mouse-follow transform
     rides on top of the whole screen.
   Reduced motion or data-saver: poster still only; a tap still plays a
   poke spoke if the clips have loaded, else just the HUD flicker. */
(function(){
"use strict";
var win=document.getElementById("ah-window"); if(!win) return;
var screen=document.getElementById("ah-screen"),
    vids=[document.getElementById("ah-vid-a"), document.getElementById("ah-vid-b")],
    status=document.getElementById("ah-status"), mode=document.getElementById("ah-mode");
if(!vids[0]) return;
var SRC={idle:"assets/video/hero-clips/idle.mp4","look-left":"assets/video/hero-clips/look-left.mp4","look-right":"assets/video/hero-clips/look-right.mp4","poke-left":"assets/video/hero-clips/poke-left.mp4","poke-right":"assets/video/hero-clips/poke-right.mp4","poke-nose":"assets/video/hero-clips/poke-nose.mp4"};
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var saveData=!!(navigator.connection && navigator.connection.saveData);
var log=[], cur=0, current="idle", pending=null, queued=null, busy=false, clipsReady=false;
function active(){return vids[cur];} function idleEl(){return vids[1-cur];}
window.__androidTest={
  state:function(){return {current:current,busy:busy,pending:pending,queued:queued,playing:!active().paused,src:(active().currentSrc||"").split("/").pop()};},
  log:function(){return log.slice();},
  poke:function(zone){ requestSpoke(zone==="left"?"poke-left":zone==="right"?"poke-right":"poke-nose", true); },
  look:function(dir){ requestSpoke(dir==="left"?"look-left":"look-right", false); }
};
if(reduce||saveData){
  vids[0].removeAttribute("autoplay"); vids[0].pause();
  log.push((reduce?"reduced-motion":"data-saver")+": poster only");
  win.addEventListener("pointerdown",function(e){
    if(e.target.closest("a")) return;
    hudFlicker();
    if(clipsReady){ var z=zoneOf(e); requestSpoke(z,true); }
    log.push("tap-static");
  });
  /* still preload spokes quietly so a tap can play one */
  preload(function(){clipsReady=true;});
} else {
  var pr=vids[0].play(); if(pr&&pr.catch) pr.catch(function(){log.push("autoplay-blocked");});
  preload(function(){clipsReady=true; log.push("spokes-preloaded");});
}
function preload(done){
  var names=Object.keys(SRC), n=0;
  names.forEach(function(k){
    if(k==="idle"){ if(++n===names.length) done&&done(); return; }
    var v=document.createElement("video"); v.muted=true; v.preload="auto"; v.src=SRC[k];
    v.addEventListener("canplaythrough",function(){ if(++n===names.length) done&&done(); },{once:true});
    setTimeout(function(){ if(++n===names.length) done&&done(); },4000); /* don't hang on one clip */
  });
}
/* ---------- switching ---------- */
function crossfadeTo(name){
  var from=active(), to=idleEl();
  to.loop = (name==="idle");
  var start=function(){
    to.currentTime=0;
    var p=to.play(); if(p&&p.catch) p.catch(function(){});
    to.classList.add("ah-on"); from.classList.remove("ah-on");
    cur=1-cur; current=name; busy=(name!=="idle");
    log.push("play:"+name);
    if(name!=="idle"){
      to.addEventListener("ended",function h(){ to.removeEventListener("ended",h); finishSpoke(); });
    }
  };
  if((to.getAttribute("src")||"").indexOf(SRC[name])===-1 || to.readyState<2){
    to.src=SRC[name];
    var done=false;
    to.addEventListener("canplay",function h(){ to.removeEventListener("canplay",h); if(!done){done=true;start();} });
    setTimeout(function(){ if(!done){done=true;start();} },450);
  } else start();
}
function finishSpoke(){
  /* spoke ended exactly on the neutral frame: hand back to the hub */
  if(queued){ var q=queued; queued=null; crossfadeTo(q); }
  else crossfadeTo("idle");
}
function requestSpoke(name, isPoke){
  if(current==="idle" && !busy){
    if(isPoke){ crossfadeTo(name); }         /* idle is at neutral on its loop; poke may enter at loop point via pending */
    else pending=name;                        /* looks wait for the exact loop point */
    if(isPoke) pending=null;
  } else if(busy && current.indexOf("look")===0 && isPoke){
    crossfadeTo(name);                        /* poke interrupts a look now */
  } else if(busy && isPoke){
    queued=name;                              /* one deep, latest wins */
  }
  log.push("req:"+name+(isPoke?"(poke)":""));
}
/* idle loop-point watcher: execute a pending look exactly at the seam */
setInterval(function(){
  var a=active();
  if(pending && current==="idle" && a.duration && (a.duration-a.currentTime)<0.16){
    var p=pending; pending=null; crossfadeTo(p);
  }
},60);
/* ---------- triggers ---------- */
var zoneTimer=null, zoneName=null;
win.addEventListener("pointermove",function(e){
  var r=win.getBoundingClientRect();
  var fx=(e.clientX-r.left)/r.width;
  var z= fx<.36 ? "look-left" : fx>.64 ? "look-right" : null;
  if(z!==zoneName){
    zoneName=z; clearTimeout(zoneTimer);
    if(z) zoneTimer=setTimeout(function(){ if(current==="idle") requestSpoke(z,false); },600);
  }
});
function zoneOf(e){
  var r=win.getBoundingClientRect();
  var fx=(e.clientX-r.left)/r.width, fy=(e.clientY-r.top)/r.height;
  /* calibrated to the wide frame (face centered: nose ~(.49,.50),
     forehead band <.30, cheeks split at the nose) */
  if(fy<.30) return "forehead";
  if(fx>.43&&fx<.57&&fy>.40&&fy<.60) return "poke-nose";
  if(fx<.49) return "poke-left";
  if(fx>=.49) return "poke-right";
  return "poke-nose";
}
win.addEventListener("pointerdown",function(e){
  if(e.target.closest("a")) return;
  var z=zoneOf(e);
  hudFlicker(); ripple(e.clientX-win.getBoundingClientRect().left, e.clientY-win.getBoundingClientRect().top);
  if(z==="forehead"){
    screen.classList.add("ah-duck"); setTimeout(function(){screen.classList.remove("ah-duck");},520);
    requestSpoke("poke-nose",true); log.push("poke:forehead(duck+nose)");
  } else { requestSpoke(z,true); log.push("poke:"+z); }
});
/* ---------- dressing: HUD, ripple, screen follow ---------- */
function hudFlicker(){
  if(!status) return;
  var cols=["#eab308","#dc2626","#0d5a94"], i=0; status.style.color=cols[0]; status.textContent="STATUS: CONTACT DETECTED";
  var iv=setInterval(function(){ i++; if(i>=cols.length){clearInterval(iv); status.style.color=""; status.textContent="STATUS: IDLE // AWAITING INPUT"; return;} status.style.color=cols[i]; },140);
}
function ripple(x,y){
  var r=document.createElement("span"); r.className="ah-ripple";
  r.style.left=x+"px"; r.style.top=y+"px"; win.appendChild(r);
  setTimeout(function(){r.remove();},650);
}
var tx=0,ty=0,cx=0,cy=0,lastMove=Date.now();
window.addEventListener("pointermove",function(e){
  tx=(e.clientX/window.innerWidth-.5)*2; ty=(e.clientY/window.innerHeight-.5)*2; lastMove=Date.now();
});
if(!reduce)(function loop(){
  cx+=(tx-cx)*.045; cy+=(ty-cy)*.045;
  if(screen && !screen.classList.contains("ah-duck"))
    screen.style.transform="translate("+(cx*10)+"px,"+(cy*7)+"px) rotate("+(cx*.7)+"deg) scale(1.05)";
  if(mode) mode.textContent = busy?("MODE: "+current.toUpperCase().replace("-"," ")):(Date.now()-lastMove>3500?"MODE: OBSERVE":"MODE: TRACKING");
  requestAnimationFrame(loop);
})();
log.push("init:player");
})();
