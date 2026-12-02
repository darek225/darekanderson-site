/* Detroit-screen android hero (Pass 3 + Clip v3): HUB-AND-SPOKE CLIP PLAYER.
   Every clip was generated from the same still and starts AND ends on the
   identical neutral front frame. Clip v3.1 seam strategy (the reset was
   still visible with plain crossfades, so the boundary is now bridged):
   - POSTER BRIDGE: #ah-still is a still image extracted from idle.mp4's
     own first frame (pixel-identical source). Every transition fades
     the still IN over whatever is playing (~250ms), swaps the clip
     underneath it, then fades the still OUT over the new clip's neutral
     first frames. No cut is ever visible; the eye only ever sees the
     poster cross-blend with near-identical frames.
   - COLOR MATCH: every spoke was re-encoded with a per-channel gain
     (lutrgb) measured so its neutral frame's mean RGB matches the
     poster's numerically (worst raw delta was 2.0/255; now ~0).
   - idle.mp4 is the hub and is itself PING-PONG (forward + reverse),
     so even its loop point has no cut at all.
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
     smirk as an ambient event, entering via the poster bridge.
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
   - Pokes flash a ripple on the screen (no talking, ever). Subtle
     mouse-follow transform rides on top of the whole screen.
   - Hero UI (hyperfuture glass): the STATUS / MODE readouts and the
     name plate were removed at Darek's direction (22:28 ET). The
     remaining windows (menu, tagline plate, scroll cue) are angular
     glass panels lit by the scene itself: the player samples the
     playing video (~500ms, 8x8) and drives --ah-edge / --ah-tint /
     --ah-glow on #ah-window, and the smoothed cursor rakes a sheen
     (--sheen-x/--sheen-y) across them. The sampler clamps its output
     so the plate base stays deep navy and menu text keeps AA contrast
     at any scene extreme (see clampAmbient + plateContrast).
   Reduced motion or data-saver: poster still only; a tap still plays a
   poke spoke if the clips have loaded. Ambient light is sampled once,
   statically; no sheen tracking. */
(function(){
"use strict";
var win=document.getElementById("ah-window"); if(!win) return;
var screen=document.getElementById("ah-screen"),
    vids=[document.getElementById("ah-vid-a"), document.getElementById("ah-vid-b")],
    still=document.getElementById("ah-still");
if(!vids[0]) return;
var SRC={idle:"assets/video/hero-clips/idle.mp4","look-left":"assets/video/hero-clips/look-left-pp.mp4","look-right":"assets/video/hero-clips/look-right-pp.mp4","poke-left":"assets/video/hero-clips/poke-left.mp4","poke-right":"assets/video/hero-clips/poke-right.mp4","poke-nose":"assets/video/hero-clips/poke-nose.mp4","poke-top":"assets/video/hero-clips/poke-top.mp4","look-down":"assets/video/hero-clips/look-down.mp4","look-up":"assets/video/hero-clips/look-up.mp4",smirk:"assets/video/hero-clips/smirk.mp4","reach-poke":"assets/video/hero-clips/reach-poke.mp4"};
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var saveData=!!(navigator.connection && navigator.connection.saveData);
var log=[], cur=0, current="idle", pending=null, queued=null, busy=false, clipsReady=false;
/* ================= TAGLINE_LINES =================
   Darek supplies the lines; edit ONLY this list. One entry is picked
   at random per page load. Entries are { text, href? }: a line with
   href renders as a link (opens in a new tab, underline on hover);
   without href it renders as plain text. Empty list = the tagline
   slot stays hidden. No placeholder lines, ever. */
var TAGLINE_LINES=[
  { text:"They're deploying armed robot dogs in Haiti", href:"https://x.com/nayibbukele/status/2121033839468306541" }
];
(function tagline(){
  var slot=document.querySelector(".ah-dialog"), line=document.getElementById("ah-line");
  if(!slot||!line) return;
  if(!TAGLINE_LINES.length){ slot.style.display="none"; log.push("tagline:hidden(empty)"); return; }
  var pick=TAGLINE_LINES[Math.floor(Math.random()*TAGLINE_LINES.length)];
  if(pick.href){
    var a=document.createElement("a");
    a.href=pick.href; a.target="_blank"; a.rel="noopener"; a.className="ah-tag-link";
    a.textContent=pick.text; line.appendChild(a);
  } else line.textContent=pick.text;
  slot.style.display="";
  log.push("tagline:"+(pick.href?"link":"text"));
})();
function active(){return vids[cur];} function idleEl(){return vids[1-cur];}
window.__androidTest={
  state:function(){return {current:current,busy:busy,pending:pending,queued:queued,bridging:bridging,stillOn:!!(still&&still.classList.contains("ah-on")),lastAmbient:lastAmbient,aim:{x:aimTgt.x,y:aimTgt.y,z:aimTgt.z,on:aimOn},playing:!active().paused,src:(active().currentSrc||"").split("/").pop()};},
  log:function(){return log.slice();},
  poke:function(zone){ requestSpoke(zone==="left"?"poke-left":zone==="right"?"poke-right":zone==="top"?"poke-top":"poke-nose", true); },
  look:function(dir){ requestSpoke(dir==="left"?"look-left":"look-right", false); },
  ambientNow:function(){ return fireAmbient(); },
  aimFor:function(el){ return computeAim(el); },
  ambient:{ clamp:clampAmbient, contrast:plateContrast, sample:sampleAmbient,
            state:function(){ return ambState; } }
};
if(reduce||saveData){
  vids[0].removeAttribute("autoplay"); vids[0].pause();
  log.push((reduce?"reduced-motion":"data-saver")+": poster only");
  win.addEventListener("pointerdown",function(e){
    if(e.target.closest("a")) return;
    if(clipsReady){ var z=zoneOf(e); requestSpoke(z==="forehead"?"poke-top":z,true); }
    log.push("tap-static");
  });
  /* still preload spokes quietly so a tap can play one */
  preload(function(){clipsReady=true;});
  /* ambient light: one static sample from the poster frame, no tracking */
  setTimeout(sampleAmbient,700);
} else {
  var pr=vids[0].play(); if(pr&&pr.catch) pr.catch(function(){log.push("autoplay-blocked");});
  preload(function(){clipsReady=true; log.push("spokes-preloaded");});
  armAmbient();
  /* ambient light: sample the playing scene ~2fps while the hero is
     on screen and the tab is visible; the CSS glides between samples */
  setTimeout(sampleAmbient,700);
  setInterval(function(){ if(!document.hidden&&heroVisible) sampleAmbient(); },500);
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
/* ---------- ambient light: the windows take on the scene's light ----------
   Every ~500ms the playing video is drawn to an 8x8 offscreen canvas;
   the average color sets the scene luminance and the saturation-
   weighted average sets the dominant hue. clampAmbient() turns those
   into CSS variables on #ah-window (--ah-edge luminous edge color,
   --ah-tint glass wash, --ah-glow edge-glow strength). The clamp is
   the readability contract: edge lightness is pinned at 0.66, tint
   saturation is capped, and the plate base in CSS stays a deep
   84%-alpha navy, so plateContrast() (worst case: plate composited
   over the sampled scene itself) holds AA for the menu text at any
   scene extreme — asserted in the harness. Sampling pauses when the
   hero is off-screen (IntersectionObserver) or the tab is hidden.
   No canvas 2d (stub/old browser) = sampling silently disables and
   the CSS default variables carry the look. */
var ambState=null, ambCtx=null, ambCv=null, heroVisible=true;
try{
  ambCv=document.createElement("canvas"); ambCv.width=8; ambCv.height=8;
  if(ambCv.getContext) ambCtx=ambCv.getContext("2d",{willReadFrequently:true});
}catch(e){ ambCtx=null; }
if(window.IntersectionObserver){
  try{ new window.IntersectionObserver(function(es){ if(es&&es[0]) heroVisible=!!es[0].isIntersecting; },{threshold:.02}).observe(win); }catch(e){}
}
function rgbToHsl(r,g,b){
  r/=255; g/=255; b/=255;
  var mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, h=0, s=0;
  if(mx!==mn){
    var d=mx-mn; s=l>0.5? d/(2-mx-mn) : d/(mx+mn);
    if(mx===r) h=(g-b)/d+(g<b?6:0); else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4;
    h*=60;
  }
  return {h:h,s:s,l:l};
}
function hslToRgb(h,s,l){
  h=(((h%360)+360)%360)/360;
  if(s===0){ var v=Math.round(l*255); return [v,v,v]; }
  var q=l<0.5? l*(1+s) : l+s-l*s, p=2*l-q;
  function f(t){ if(t<0)t+=1; if(t>1)t-=1;
    if(t<1/6) return p+(q-p)*6*t; if(t<1/2) return q; if(t<2/3) return p+(q-p)*(2/3-t)*6; return p; }
  return [Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)];
}
function hex2(rgb){ return "#"+rgb.map(function(v){ return ("0"+v.toString(16)).slice(-2); }).join(""); }
function clampAmbient(ar,ag,ab,dr,dg,db){
  /* (ar,ag,ab) = scene average; (dr,dg,db) = saturation-weighted
     dominant color. Output is clamped so the glass can glow with the
     scene's hue but can never wash the plate out. */
  var dh=rgbToHsl(dr,dg,db);
  var lum=(0.2126*ar+0.7152*ag+0.0722*ab)/255;
  var sat=Math.max(.38,Math.min(.82,dh.s));
  var edge=hslToRgb(dh.h,sat,.66);
  var tint=hslToRgb(dh.h,Math.min(sat,.6),.55);
  return { edge:hex2(edge), tint:hex2(tint), edgeRgb:edge, tintRgb:tint,
           glow:Math.round((0.55+0.45*lum)*100)/100,
           lum:Math.round(lum*1000)/1000, hue:Math.round(dh.h) };
}
function relLum(r,g,b){
  function f(v){ v/=255; return v<=0.03928? v/12.92 : Math.pow((v+0.055)/1.055,2.4); }
  return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);
}
function plateContrast(ar,ag,ab,dr,dg,db){
  /* worst case: the glass plate (deep navy, alpha .84, plus a .14 tint
     wash) composited directly over the sampled scene color; text is
     the menu's #dceefb. Returns the WCAG contrast ratio. */
  var cl=clampAmbient(ar,ag,ab,dr,dg,db), t=cl.tintRgb;
  var pr=(7*.84+ar*.16)*.86+t[0]*.14, pg=(22*.84+ag*.16)*.86+t[1]*.14, pb=(38*.84+ab*.16)*.86+t[2]*.14;
  var lt=relLum(220,238,251), lp=relLum(pr,pg,pb);
  return Math.round(((lt+0.05)/(lp+0.05))*100)/100;
}
function sampleAmbient(){
  if(!ambCtx) return null;
  var v=active(), src=null;
  if(v&&v.readyState>=2) src=v; else if(still) src=still;
  if(!src) return null;
  var d;
  try{ ambCtx.drawImage(src,0,0,8,8); d=ambCtx.getImageData(0,0,8,8).data; }catch(e){ return null; }
  var r=0,g=0,b=0,n=0,wr=0,wg=0,wb=0,ws=0;
  for(var i=0;i<d.length;i+=4){
    var pr=d[i],pg=d[i+1],pb=d[i+2]; r+=pr; g+=pg; b+=pb; n++;
    var mx=Math.max(pr,pg,pb), mn=Math.min(pr,pg,pb);
    var wgt=((mx-mn)/255)*((mx+mn)/510+.15); /* saturated, lit pixels steer the hue */
    wr+=pr*wgt; wg+=pg*wgt; wb+=pb*wgt; ws+=wgt;
  }
  if(!n) return null;
  var ar=r/n, ag=g/n, ab=b/n;
  var dr=ws>0.01? wr/ws : ar, dg=ws>0.01? wg/ws : ag, db=ws>0.01? wb/ws : ab;
  var res=clampAmbient(ar,ag,ab,dr,dg,db);
  ambState=res;
  if(win&&win.style){
    win.style.setProperty("--ah-edge",res.edge);
    win.style.setProperty("--ah-tint",res.tint);
    win.style.setProperty("--ah-glow",String(res.glow));
  }
  log.push("ambient:h"+res.hue+"/lum"+res.lum);
  return res;
}
/* ---------- switching: the poster bridge ----------
   bridgeTo(name): fade the poster still IN (250ms) over the playing
   clip, swap clips underneath it, fade the still OUT over the new
   clip's neutral first frames. The swap itself is never seen. */
var bridging=false, bridgeNext=null;
function bridgeTo(name){
  if(bridging){ bridgeNext={name:name}; return; }
  bridging=true;
  var reveal=function(){
    var from=active(), to=idleEl();
    if(from._spokeH){ from.removeEventListener("ended",from._spokeH); from._spokeH=null; }
    from.pause(); from.classList.remove("ah-on");
    to.loop=(name==="idle");
    var start=function(){
      to.currentTime=0;
      var p=to.play(); if(p&&p.catch) p.catch(function(){});
      to.classList.add("ah-on");
      cur=1-cur; current=name; busy=(name!=="idle");
      log.push("play:"+name);
      if(name==="reach-poke"&&reachStartHook){ var hk2=reachStartHook; reachStartHook=null; hk2(); }
      if(name!=="idle"){
        var h=function(){ to.removeEventListener("ended",h); if(to._spokeH===h) to._spokeH=null; finishSpoke(); };
        to._spokeH=h; to.addEventListener("ended",h);
      }
      if(still) still.classList.remove("ah-on");
      setTimeout(function(){
        bridging=false;
        if(bridgeNext){ var bn=bridgeNext; bridgeNext=null; bridgeTo(bn.name); }
        else if(queued && current==="idle"){ var q2=queued; queued=null; bridgeTo(q2); }
      },270);
    };
    if((to.getAttribute("src")||"").indexOf(SRC[name])===-1 || to.readyState<2){
      to.src=SRC[name];
      var done=false;
      to.addEventListener("canplay",function h(){ to.removeEventListener("canplay",h); if(!done){done=true;start();} });
      setTimeout(function(){ if(!done){done=true;start();} },450);
    } else start();
  };
  if(still){ still.classList.add("ah-on"); setTimeout(reveal,260); }
  else reveal();
}
function finishSpoke(){
  /* menu reach-poke has its own completion hook (navigate / scroll / contact) */
  if(current==="reach-poke" && reachEndCb){
    var cb=reachEndCb; reachEndCb=null; cb();
    if(current==="reach-poke") bridgeTo("idle");
    armAmbient(); return;
  }
  /* spoke ended on its neutral frame: bridge back to the hub */
  if(queued){ var q=queued; queued=null; bridgeTo(q); }
  else { bridgeTo("idle"); armAmbient(); }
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
  pending=null; queued=null; bridgeNext=null;
  var a=active();
  if(a._spokeH){ a.removeEventListener("ended",a._spokeH); a._spokeH=null; }
  if(current!=="idle") a.pause();
  bridgeTo(name);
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
       (bridgeTo's swap), not from the click */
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
  requestSpoke(pick,false);   /* enters via the poster bridge */
  log.push("ambient:"+pick);
  return pick;
}
function requestSpoke(name, isPoke){
  if(reachBusy){ log.push("req-blocked-reach:"+name); return; }
  if(current==="idle" && !busy && !bridging){
    bridgeTo(name);                           /* the bridge covers entry from any idle frame */
  } else if(busy && current.indexOf("look")===0 && isPoke){
    bridgeTo(name);                           /* poke interrupts a look, via the bridge */
  } else if(isPoke){
    queued=name;                              /* one deep, latest wins */
  }
  log.push("req:"+name+(isPoke?"(poke)":""));
}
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
  ripple(e.clientX-win.getBoundingClientRect().left, e.clientY-win.getBoundingClientRect().top);
  if(z==="forehead"){
    requestSpoke("poke-top",true); log.push("poke:forehead(poke-top)");
  } else { requestSpoke(z,true); log.push("poke:"+z); }
});
/* ---------- dressing: ripple, screen follow, glass sheen ---------- */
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
  /* glass sheen: the smoothed cursor rakes light across the panels */
  if(win&&win.style){
    win.style.setProperty("--sheen-x",Math.round(50+cx*38)+"%");
    win.style.setProperty("--sheen-y",Math.round(26+cy*26)+"%");
  }
  requestAnimationFrame(loop);
})();
log.push("init:player");
})();
