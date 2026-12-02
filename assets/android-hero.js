/* Detroit-screen android hero (Pass 3 + Clip v3): HUB-AND-SPOKE CLIP PLAYER.
   Every clip was generated from the same still and starts AND ends on the
   identical neutral front frame. That shared frame is the seam-hider:
   - idle.mp4 is the hub and loops.
   - A spoke is only entered at idle's loop point (neutral frame) and only
     left at the spoke's final frame (neutral again), with a ~250ms
     crossfade between two stacked <video> elements (ping-pong). Never a
     mid-motion cut. (Clip v3: every spoke was also frame-difference
     trimmed so its first/last frames are the closest-to-neutral frames
     in the raw footage.)
   - Exception: a poke interrupts a look immediately (250ms blend) —
     pokes outrank looks. Queue depth is 1; further pokes replace the
     queued one.
   Clip v3 changes:
   - look-left / look-right are PING-PONG files (look-left-pp.mp4):
     forward to ~45% (~30 degrees, never the full profile) then the same
     frames reversed back to frame 0, so the return leg is frame-exact.
   - New spokes: look-down, look-up, smirk, poke-top (a real clip for
     the forehead zone, replacing the old poke-nose + CSS-duck hack).
   - Idle variety: every ~20-40s (randomized, never back-to-back, never
     the same clip twice in a row) the hub plays look-down, look-up or
     smirk as an ambient event, entering at the loop point like a look.
   - Menu clicks: any Detroit menu item plays reach-poke as a
     top-priority spoke (interrupts anything, never queued, extra
     clicks ignored). The screen aim-shifts so his fingertip lands
     exactly on the clicked item (calibrated contact point + solved
     zoom/translate, see computeAim), the item gets its pressed
     highlight at the contact timestamp (1800ms), then: page items
     fade out (~400ms) and navigate, anchor items smooth-scroll,
     CONTACT replays the click into kit.js's popup. Destination pages
     fade in via the shared pass3.css body animation. Reduced motion /
     data-saver: no interception at all. Clip not loaded: fade only.
   Triggers:
   - Cursor sustained ~600ms in the hero's left/right third -> look spoke.
     Center third -> stay on idle.
   - Click/tap zones on the face: left third poke-left, right third
     poke-right, center/nose box poke-nose, forehead/top band poke-top.
   - ALL direction names are SCREEN-relative (verified frame-by-frame,
     see CLIP_V3_REPORT.md): "poke-left" is the reaction whose snap/gaze
     goes toward screen-left, regardless of the anatomical label used
     when the clip was generated. Mode text reads in screen terms too.
   - Every spoke's played length is capped at ~3s (trimmed reaction
     core; the 250ms neutral-boundary crossfade covers the settle).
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
var SRC={idle:"assets/video/hero-clips/idle.mp4","look-left":"assets/video/hero-clips/look-left-pp.mp4","look-right":"assets/video/hero-clips/look-right-pp.mp4","poke-left":"assets/video/hero-clips/poke-left.mp4","poke-right":"assets/video/hero-clips/poke-right.mp4","poke-nose":"assets/video/hero-clips/poke-nose.mp4","poke-top":"assets/video/hero-clips/poke-top.mp4","look-down":"assets/video/hero-clips/look-down.mp4","look-up":"assets/video/hero-clips/look-up.mp4",smirk:"assets/video/hero-clips/smirk.mp4","reach-poke":"assets/video/hero-clips/reach-poke.mp4"};
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var saveData=!!(navigator.connection && navigator.connection.saveData);
var log=[], cur=0, current="idle", pending=null, queued=null, busy=false, clipsReady=false;
function active(){return vids[cur];} function idleEl(){return vids[1-cur];}
window.__androidTest={
  state:function(){return {current:current,busy:busy,pending:pending,queued:queued,lastAmbient:lastAmbient,aim:{x:aimTgt.x,y:aimTgt.y,z:aimTgt.z,on:aimOn},playing:!active().paused,src:(active().currentSrc||"").split("/").pop()};},
  log:function(){return log.slice();},
  poke:function(zone){ requestSpoke(zone==="left"?"poke-left":zone==="right"?"poke-right":zone==="top"?"poke-top":"poke-nose", true); },
  look:function(dir){ requestSpoke(dir==="left"?"look-left":"look-right", false); },
  ambientNow:function(){ return fireAmbient(); },
  aimFor:function(el){ return computeAim(el); }
};
if(reduce||saveData){
  vids[0].removeAttribute("autoplay"); vids[0].pause();
  log.push((reduce?"reduced-motion":"data-saver")+": poster only");
  win.addEventListener("pointerdown",function(e){
    if(e.target.closest("a")) return;
    hudFlicker();
    if(clipsReady){ var z=zoneOf(e); requestSpoke(z==="forehead"?"poke-top":z,true); }
    log.push("tap-static");
  });
  /* still preload spokes quietly so a tap can play one */
  preload(function(){clipsReady=true;});
} else {
  var pr=vids[0].play(); if(pr&&pr.catch) pr.catch(function(){log.push("autoplay-blocked");});
  preload(function(){clipsReady=true; log.push("spokes-preloaded");});
  armAmbient();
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
    if(name==="reach-poke"&&reachStartHook){ var hk2=reachStartHook; reachStartHook=null; hk2(); }
    if(name!=="idle"){
      var h=function(){ to.removeEventListener("ended",h); if(to._spokeH===h) to._spokeH=null; finishSpoke(); };
      to._spokeH=h; to.addEventListener("ended",h);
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
  /* menu reach-poke has its own completion hook (navigate / scroll / contact) */
  if(current==="reach-poke" && reachEndCb){
    var cb=reachEndCb; reachEndCb=null; cb();
    if(current==="reach-poke") crossfadeTo("idle");
    armAmbient(); return;
  }
  /* spoke ended exactly on the neutral frame: hand back to the hub */
  if(queued){ var q=queued; queued=null; crossfadeTo(q); }
  else { crossfadeTo("idle"); armAmbient(); }
}
/* ---------- menu reach-poke: he presses the item for you ---------- */
var CONTACT_MS=1800, reachBusy=false, reachBypass=false, reachEndCb=null, reachStartHook=null;
function navFade(url){
  if(document.body&&document.body.classList) document.body.classList.add("p3-leaving");
  setTimeout(function(){ window.location.href=url; },400);
}
function forceSpoke(name){
  /* top priority: interrupt anything, drop pending/queued, silence the
     interrupted spoke's ended handler so it can't fire finishSpoke later */
  pending=null; queued=null;
  var a=active();
  if(a._spokeH){ a.removeEventListener("ended",a._spokeH); a._spokeH=null; }
  if(current!=="idle") a.pause();
  crossfadeTo(name);
}
function onReachEnd(cb){
  var done=false;
  var run=function(){ if(done) return; done=true; cb(); };
  reachEndCb=run;
  setTimeout(run, CONTACT_MS+1800); /* fallback if 'ended' never arrives */
}
/* ----- aim: land the fingertip exactly on the clicked item -----
   Fingertip calibrated from the encoded clip's contact plateau
   (t=1.85s frame, grounded): normalized (0.105, 0.424) in the 1248x704
   frame. The video is cover-fit into the screen (object-position
   50% 30%); the screen transform is translate+scale about the center.
   For a clicked item we solve for the minimal zoom Z (>=1.05) whose
   coverage headroom admits the translate T that puts the fingertip
   exactly on the item center: T = (itemC - C) - Z*(finger - C), with
   |T| <= ((Z*cw - W)/2, (Z*ch - H)/2). A permanent base zoom that fits
   the bottom item would need ~2.08x, so the zoom is transient: it
   eases in while he raises his hand and resets under the fade-out. */
var FINGER={x:0.105,y:0.424}, VIDW=1248, VIDH=704, BASE_SCALE=1.05;
var aimCur={x:0,y:0,z:BASE_SCALE}, aimTgt={x:0,y:0,z:BASE_SCALE}, aimOn=false;
function computeAim(a){
  if(!a||!a.getBoundingClientRect) return null;
  var wr=win.getBoundingClientRect(), ir=a.getBoundingClientRect();
  var W=wr.width, H=wr.height; if(!W||!H) return null;
  var icx=ir.left-wr.left+ir.width/2, icy=ir.top-wr.top+ir.height/2;
  var cs=Math.max(W/VIDW,H/VIDH), cw=VIDW*cs, ch=VIDH*cs;
  var fx=(W-cw)/2+FINGER.x*cw, fy=(H-ch)*0.30+FINGER.y*ch;
  var cx=W/2, cy=H/2, dx=fx-cx, dy=fy-cy, tx0=icx-cx, ty0=icy-cy;
  for(var Z=BASE_SCALE; Z<=2.40; Z+=0.01){
    var Tx=tx0-Z*dx, Ty=ty0-Z*dy;
    if(Math.abs(Tx)<=(Z*cw-W)/2 && Math.abs(Ty)<=(Z*ch-H)/2)
      return {x:Tx,y:Ty,z:Math.round(Z*100)/100};
  }
  return {x:tx0-2.40*dx, y:ty0-2.40*dy, z:2.40};
}
/* The shift is a timed ease-in-out tween across the whole arm-raise:
   it starts when the clip actually starts playing and the fingertip
   ARRIVES at the item center exactly at the contact timestamp, so it
   reads as him leaning in to aim, never as the video sliding over.
   The menu/HUD layer counter-shifts a few px for parallax depth. */
var aimAnim=null;
function easeIO(p){ return p<.5 ? 4*p*p*p : 1-Math.pow(-2*p+2,3)/2; }
function startAimTween(to,dur){
  aimAnim={fx:aimCur.x,fy:aimCur.y,fz:aimCur.z,tx:to.x,ty:to.y,tz:to.z,t0:Date.now(),dur:dur||900};
  aimTgt={x:to.x,y:to.y,z:to.z}; aimOn=true;
}
function applyAim(a){ var s=computeAim(a); if(s) startAimTween(s,CONTACT_MS); }
function resetAim(){ startAimTween({x:0,y:0,z:BASE_SCALE},900); }
var menuLinks=(win.querySelectorAll? win.querySelectorAll(".ah-menu a") : []);
Array.prototype.forEach.call(menuLinks,function(a){
  a.addEventListener("click",function(e){
    if(reachBypass) return;              /* replayed click: let the default / kit.js handler run */
    if(reduce||saveData) return;         /* no delay at all: default behavior */
    e.preventDefault(); if(e.stopImmediatePropagation) e.stopImmediatePropagation();
    if(reachBusy) return;                /* one reach at a time; extra clicks ignored */
    var href=a.getAttribute("href")||"";
    var isContact=(a.getAttribute("data-contact")!==null);
    var isAnchor=(href.charAt(0)==="#"&&href.length>1);
    if(!clipsReady){                     /* clip not loaded: fade only (or instant action) */
      if(isContact||isAnchor){ reachBypass=true; a.click(); reachBypass=false; }
      else if(href) navFade(href);
      return;
    }
    reachBusy=true;
    /* aim + press are clocked from the moment the clip really starts
       (crossfadeTo's start), not from the click */
    reachStartHook=function(){
      applyAim(a);
      setTimeout(function(){
        a.classList.add("ah-pressed");
        var ring=document.createElement("span"); ring.className="ah-press-ring";
        a.appendChild(ring); setTimeout(function(){ ring.remove(); },750);
      }, CONTACT_MS);
    };
    setTimeout(function(){ if(reachStartHook){ var hk=reachStartHook; reachStartHook=null; hk(); } },1200);
    forceSpoke("reach-poke");
    log.push("reach:"+href);
    onReachEnd(function(){
      a.classList.remove("ah-pressed");
      resetAim();
      if(isContact){ reachBusy=false; reachBypass=true; a.click(); reachBypass=false; }
      else if(isAnchor){
        var t=document.querySelector(href);
        if(t&&t.scrollIntoView) t.scrollIntoView({behavior:"smooth"});
        a.classList.remove("ah-pressed"); reachBusy=false;
      }
      else if(href){ navFade(href); }    /* reachBusy stays set: the page is leaving */
      else reachBusy=false;
    });
  });
});
/* ---------- idle variety: ambient spokes ---------- */
var AMBIENT=["look-down","look-up","smirk"], lastAmbient=null, ambientTimer=null;
function armAmbient(){
  if(reduce||saveData) return;
  if(ambientTimer) clearTimeout(ambientTimer);
  ambientTimer=setTimeout(fireAmbient, 20000+Math.random()*20000); /* ~20-40s */
}
function fireAmbient(){
  ambientTimer=null;
  if(current!=="idle"||busy||pending||queued||document.hidden) return null;
  var pool=AMBIENT.filter(function(n){return n!==lastAmbient;});
  var pick=pool[Math.floor(Math.random()*pool.length)];
  lastAmbient=pick;
  requestSpoke(pick,false);   /* enters at idle's loop point, like a look */
  log.push("ambient:"+pick);
  return pick;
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
     forehead band <.30, cheeks split at the nose). Nose box kept tight
     (v3 fix) so cheek clicks reach the side pokes instead of the nose. */
  if(fy<.30) return "forehead";
  if(fx>.46&&fx<.54&&fy>.42&&fy<.58) return "poke-nose";
  if(fx<.49) return "poke-left";
  if(fx>=.49) return "poke-right";
  return "poke-nose";
}
win.addEventListener("pointerdown",function(e){
  if(e.target.closest("a")) return;
  var z=zoneOf(e);
  hudFlicker(); ripple(e.clientX-win.getBoundingClientRect().left, e.clientY-win.getBoundingClientRect().top);
  if(z==="forehead"){
    requestSpoke("poke-top",true); log.push("poke:forehead(poke-top)");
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
  if(screen){
    var aiming=aimAnim||Math.abs(aimCur.x)>0.4||Math.abs(aimCur.y)>0.4||Math.abs(aimCur.z-BASE_SCALE)>0.004;
    if(aiming){
      /* aim mode: follow input is suspended so the geometry stays exact.
         The transform is tweened (ease-in-out), so the CSS transition on
         #ah-screen is disabled here or it would double-smooth the move. */
      if(aimAnim){
        var p=(Date.now()-aimAnim.t0)/aimAnim.dur; if(p>1) p=1;
        var e2=easeIO(p);
        aimCur.x=aimAnim.fx+(aimAnim.tx-aimAnim.fx)*e2;
        aimCur.y=aimAnim.fy+(aimAnim.ty-aimAnim.fy)*e2;
        aimCur.z=aimAnim.fz+(aimAnim.tz-aimAnim.fz)*e2;
        if(p===1) aimAnim=null;
      }
      screen.style.transition="none";
      screen.style.transform="translate("+aimCur.x+"px,"+aimCur.y+"px) scale("+aimCur.z+")";
      if(win&&win.style){
        var px=Math.max(-12,Math.min(12,-aimCur.x*0.045)), py=Math.max(-12,Math.min(12,-aimCur.y*0.045));
        win.style.setProperty("--aimpx",px.toFixed(1)+"px"); win.style.setProperty("--aimpy",py.toFixed(1)+"px");
      }
    } else {
      aimOn=false;
      screen.style.transition="";
      screen.style.transform="translate("+(cx*10)+"px,"+(cy*7)+"px) rotate("+(cx*.7)+"deg) scale(1.05)";
      if(win&&win.style){ win.style.setProperty("--aimpx","0px"); win.style.setProperty("--aimpy","0px"); }
    }
  }
  if(mode) mode.textContent = busy?("MODE: "+current.toUpperCase().replace("-"," ")):(Date.now()-lastMove>3500?"MODE: OBSERVE":"MODE: TRACKING");
  requestAnimationFrame(loop);
})();
log.push("init:player");
})();
