/* Interactive backgrounds (Pass 2). One fixed canvas, pointer-events:none;
   interaction is read from window pointer events so content clicks are never blocked.
   Modes by body class / template bg field: bubbles | ash | embers | dust | teletext.
   Caps: desktop <=46 particles, mobile <=22. Reduced motion: nothing runs.
   Bubbles mode upgraded twice: Bubble Realism pass (lens magnification),
   then BG V2 (Darek, Dec 2 13:30 ET): background becomes the PS3 XMB
   dynamic wave — dark silky flowing bands + suspended sparkle particles,
   hue family drifting over minutes — and the bubbles become FEWER,
   LARGER, SLOWER real soap bubbles (near-transparent bodies, thin-film
   rim, double specular), lens kept only as a whisper at the rim.
   BG XMB (Dec 2, AESTHETICS_MAP rec #8): like the real XMB, the room
   also follows the visitor's calendar + clock — a month hue bias on an
   annual wheel and a time-of-day exposure curve layered over the
   360 s micro-cycle (see the XMB-AMBIENT block below). */
(function(){
"use strict";
var REDUCE = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
var mode=null, b=document.body;
if (b.classList.contains("t-gloss")) mode="bubbles";
else if (b.classList.contains("t-imperial")) mode="ash";
else if (b.classList.contains("t-medieval")) mode="embers";
else if (b.classList.contains("t-aero")) mode="dust";
else if (b.classList.contains("t-forum")) mode="starfield";
if(!mode) return;
var cv=document.createElement("canvas"); cv.id="bg-canvas"; cv.setAttribute("aria-hidden","true");
document.body.insertBefore(cv, document.body.firstChild);
var ctx=cv.getContext("2d"), W=0,H=0, mobile=window.innerWidth<640;
var CAP = mobile?22:46, ps=[], mouse={x:-999,y:-999,down:false};
if(mode==="starfield") CAP = mobile?80:150; /* Win98 starfield: own cap */
if(mode==="bubbles") CAP = mobile?8:13;     /* BG V2: few, large, slow */
var warpBoost=0;
function resize(){W=cv.width=window.innerWidth;H=cv.height=window.innerHeight; /* sceneCv sizes lazily in renderScene: it is declared below this point */ }
resize(); window.addEventListener("resize",resize);
function R(a,c){return a+Math.random()*(c-a);}
function spawn(any){
  var p={x:R(0,W), y:any?R(0,H):H+R(10,60)};
  if(mode==="bubbles"){
    p.z=Math.pow(Math.random(),1.15);              /* depth plane: 0 far .. 1 near */
    if(Math.random()<0.34){                        /* far class: small + simple */
      p.r=R(4,12); p.far=true;
    } else {                                       /* mains: the real soap bubbles */
      p.r=26+p.z*58+R(0,16);                       /* ~30-100px */
      p.far=false;
    }
    p.v=(R(.07,.16)+p.z*R(.03,.12))*(p.far?0.7:1);  /* stately rise, px/frame @60fps */
    p.w=R(0,6.28); p.ph=R(0,6.28); p.rot=R(-.04,.04);
    p.magC=1.03+0.045*p.z; p.magE=1.0;             /* lens: a whisper, rim only */
    p.kids=[];
    if(!p.far && Math.random()<0.32){              /* occasional satellite cluster */
      var nk=Math.random()<0.5?1:2;
      for(var ki=0;ki<nk;ki++) p.kids.push({a:R(2.2,4.4), d:R(.86,1.0), r:R(5,13)});
    }
  }
  if(mode==="ash"){p.r=R(1,3.4);p.v=R(.2,.7);p.dx=R(-.3,.3);p.a=R(.25,.8);}
  if(mode==="embers"){p.r=R(1,2.6);p.v=R(.3,1);p.dx=R(-.2,.2);p.a=R(.3,.9);}
  if(mode==="dust"){p.r=R(.8,2.2);p.v=R(.05,.25);p.dx=R(-.15,.15);p.a=R(.15,.5);}
  if(mode==="teletext"){p.r=18;p.v=0;p.a=R(.05,.22);p.c=["#00f","#f0f","#0ff","#ff0"][Math.floor(R(0,4))];p.x=Math.floor(p.x/18)*18;p.y=Math.floor((any?R(0,H):p.y)/18)*18;}
  if(mode==="starfield"){ /* Win98 warp starfield: x,y in [-1,1], z depth */
    p.x=R(-1,1); p.y=R(-1,1); p.z=R(.08,1); p.tw=R(0,6.28);
    p.c=["#ffffff","#ffffff","#ffffff","#cfe8ff","#ffe9a8","#ffc7ec"][Math.floor(R(0,6))];
  }
  return p;
}
/* LENS-MATH-BEGIN — pure + Node-testable. Magnification of a spherical
   lens is highest at the centre and falls smoothly to the rim:
   m(rho) = magE + (magC-magE)*(1-rho^2)^1.35, rho = normalised radius.
   lensRings() turns the profile into concentric discs (outer -> inner);
   the renderer samples one drawImage per disc using the profile value at
   the disc's mid-radius, so adjacent discs differ by a small bounded
   step and the bend reads continuous. BG V2 keeps the math (the harness
   contract) but feeds it a far weaker profile: a real soap bubble is a
   near-flat film, not a magnifying lens. */
function lensProfile(rho,magC,magE){
  if(rho<=0) return magC;
  if(rho>=1) return magE;
  var u=1-rho*rho;
  return magE+(magC-magE)*Math.pow(u,1.35);
}
function lensRings(magC,magE,count){
  var edges = (count && count<4) ? [1,0.6,0] : [1,0.74,0.5,0.27,0];
  var rings=[], i, mid;
  for(i=0;i<edges.length-1;i++){
    mid=(edges[i]+edges[i+1])/2;
    rings.push({rho:edges[i], mag:lensProfile(mid,magC,magE)});
  }
  return rings;
}
/* LENS-MATH-END */
/* =====================================================================
   BG V2 SCENE — PS3 XMB DYNAMIC WAVE (bubbles mode only).
   A deep, dark room of colour: near-black indigo base, one luminous
   silk wave (bright crest hairline, body fading down) with two dimmer
   echo bands, and the PS3 signature — fine sparkle particles suspended
   in the light, twinkling and drifting almost imperceptibly. The whole
   palette is one hue family that migrates over ~6 minutes:
   indigo -> teal -> violet -> amber -> indigo. Everything (base glow,
   wave, sparkles, bubble key light) derives from the palette, so the
   room changes mood as one organism, never a rainbow strobe.
   BG XMB layer: renderScene resolves paletteXmbAt(t, date) — the
   micro-cycle above, biased by month and exposed by time of day.
   ===================================================================== */
var sceneCv=document.createElement("canvas"), sceneCtx=sceneCv.getContext("2d");
var parX=0, parY=0, sparks=[];
var xmbExposure=1; /* master exposure from paletteXmbAt, set per renderScene */
/* palette keyframes: [cyclePos, waveHue, glowHue, sat%, waveLight%] */
var PALETTE=[[0.00,233,258,72,62],[0.25,190,168,66,58],[0.50,268,292,70,60],[0.75,36,18,58,55],[1.00,233,258,72,62]];
function hueLerp(a,b2,f){ var d=(b2-a)%360; if(d>180)d-=360; if(d<-180)d+=360; return (a+d*f+360)%360; }
function paletteAt(t){
  var pos=((t/360)%1+1)%1, i=0;
  while(i<PALETTE.length-2 && pos>PALETTE[i+1][0]) i++;
  var A=PALETTE[i], B=PALETTE[i+1], f=(pos-A[0])/Math.max(.0001,(B[0]-A[0]));
  f=f*f*(3-2*f); /* smoothstep: families melt into each other */
  return { hW:hueLerp(A[1],B[1],f), hG:hueLerp(A[2],B[2],f),
           s:A[3]+(B[3]-A[3])*f, l:A[4]+(B[4]-A[4])*f };
}
/* XMB-AMBIENT-BEGIN — pure + Node-testable. The literal XMB ambient
   state, layered over paletteAt()'s 360 s micro-cycle (which stays as
   the fine shimmer). Two slow signals from the visitor's local clock:
   (1) MONTH HUE BIAS — an annual wheel of hue offsets (degrees),
   smoothstep-interpolated across each month so the palette never jumps
   on the 1st: deep-winter indigo at the base, a spring teal-green lift,
   brighter summer cyan-blue, an autumn plum deepening, back to winter.
   The bias applies in full to cool hues but is damped toward the warm
   (amber) anchor, so the micro-cycle's amber phase stays amber all
   year instead of sliding to chartreuse or rose. (2) TIME-OF-DAY
   EXPOSURE — a sinusoidal master exposure on the wave/glow only (page
   text never touches it): floor 0.62 in deep night (03:30), ceiling
   1.12 mid-afternoon, gentle dawn lift between; plus an evening
   warmth bump (~19:30) that pulls the glow hue a few degrees toward
   amber, clamped to a 10-degree shift. */
var XMB_MONTH_BIAS=[2,8,-16,-30,-34,-24,-18,-10,8,22,16,6]; /* Jan..Dec */
function xmbMonthBiasAt(d){
  var m=d.getMonth(), dim=new Date(d.getFullYear(),m+1,0).getDate();
  var frac=(d.getDate()-1+(d.getHours()+d.getMinutes()/60)/24)/dim;
  var a=XMB_MONTH_BIAS[m], b=XMB_MONTH_BIAS[(m+1)%12], f=frac*frac*(3-2*frac);
  return a+(b-a)*f;
}
function xmbBiasForHue(h,bias){
  var dd=Math.abs(h-36)%360; if(dd>180)dd=360-dd; /* angular distance from the amber anchor */
  var f=dd<=30?0.3:(dd>=90?1:0.3+0.7*(dd-30)/60);
  return bias*f;
}
function xmbDayExposureAt(d){
  var h=d.getHours()+d.getMinutes()/60+d.getSeconds()/3600;
  return 0.87-0.25*Math.cos((h-3.5)*Math.PI/12); /* [0.62 @03:30 .. 1.12 @15:30] */
}
function xmbDayWarmthAt(d){
  var h=d.getHours()+d.getMinutes()/60, dd=Math.abs(h-19.5);
  if(dd>12)dd=24-dd;
  return Math.exp(-(dd*dd)/(2*2.2*2.2)); /* gaussian bump centred 19:30 */
}
function ambientAt(d){
  return { bias:xmbMonthBiasAt(d), exposure:xmbDayExposureAt(d), warmth:xmbDayWarmthAt(d) };
}
function paletteXmbAt(t,d){
  var pal=paletteAt(t), amb=ambientAt(d);
  var hW=pal.hW+xmbBiasForHue(pal.hW,amb.bias);
  var hG=pal.hG+xmbBiasForHue(pal.hG,amb.bias*0.85);
  var gd=(32-hG)%360; if(gd>180)gd-=360; if(gd<-180)gd+=360;
  var shift=gd*0.14*amb.warmth; if(shift>10)shift=10; if(shift<-10)shift=-10;
  hG+=shift; /* evening: glow leans a few degrees toward amber */
  var lf=0.88+0.12*((amb.exposure-0.62)/0.5); /* lightness follows exposure, gently */
  return { hW:((hW%360)+360)%360, hG:((hG%360)+360)%360, s:pal.s,
           l:pal.l*lf, exposure:amb.exposure, bias:amb.bias, warmth:amb.warmth };
}
/* XMB-AMBIENT-END */
function sizeScene(){
  sceneCv.width=W; sceneCv.height=H;
  sparks=[];
  var n=mobile?55:105, i, s;
  for(i=0;i<n;i++){
    s={x:R(0,W), y:R(0,H), r:R(.5,1.9), ph:R(0,6.28), tw:R(.25,.9),
       vx:R(-.018,.018), vy:R(-.030,-.006), big:Math.random()<0.10};
    if(s.big) s.r=R(1.8,2.6);
    sparks.push(s);
  }
}
function drawBase(g,pal){
  var lg=g.createLinearGradient(0,0,0,H);
  lg.addColorStop(0,"#04060f");
  lg.addColorStop(.46,"hsl("+pal.hW+",42%,6%)");
  lg.addColorStop(1,"#020308");
  g.fillStyle=lg; g.fillRect(0,0,W,H);
  /* the room's ambient glow, pooled behind the wave */
  var rg=g.createRadialGradient(W*.5,H*.47,0,W*.5,H*.47,Math.max(W,H)*.72);
  rg.addColorStop(0,"hsla("+pal.hG+","+Math.round(pal.s*.8)+"%,26%,"+(0.34*xmbExposure).toFixed(3)+")");
  rg.addColorStop(.55,"hsla("+pal.hG+","+Math.round(pal.s*.7)+"%,16%,"+(0.14*xmbExposure).toFixed(3)+")");
  rg.addColorStop(1,"hsla("+pal.hG+",60%,10%,0)");
  g.fillStyle=rg; g.fillRect(0,0,W,H);
}
/* One silk band: centreline from 3 sine octaves, thickness breathing
   along its length. Body = vertical gradient bright near the crest,
   dissolving downward; crest = luminous hairline + a wide soft pass. */
function drawWaveBand(g,t,pal,bd){
  var step=16, top=[], bot=[], x, y, th;
  for(x=-24;x<=W+24;x+=step){
    y=bd.base*H + Math.sin(x*bd.len + t*bd.sp + bd.ph)*bd.amp
                + Math.sin(x*bd.len*2.63 + bd.ph*2.1 - t*bd.sp*.57)*bd.amp*.32
                + Math.sin(x*bd.len*.41 + bd.ph*3.7 + t*bd.sp*.23)*bd.amp*.5;
    th=bd.th*(0.62+0.38*Math.sin(x*.0016+bd.ph*1.7+t*bd.sp*.4));
    top.push([x,y-th*.5]); bot.push([x,y+th*.5]);
  }
  var vg=g.createLinearGradient(0,(bd.base-.1)*H,0,(bd.base+.16)*H);
  var c="hsl("+pal.hW+","+Math.round(pal.s)+"%,"+Math.round(pal.l)+"%,";
  vg.addColorStop(0,c+"0)");
  vg.addColorStop(.30,c+(bd.alpha*.95)+")");
  vg.addColorStop(.62,c+(bd.alpha*.42)+")");
  vg.addColorStop(1,c+"0)");
  g.beginPath();
  top.forEach(function(p,i){ if(i===0) g.moveTo(p[0],p[1]); else g.lineTo(p[0],p[1]); });
  for(var i=bot.length-1;i>=0;i--) g.lineTo(bot[i][0],bot[i][1]);
  g.closePath(); g.fillStyle=vg; g.fill();
  /* crest light: wide soft pass, then the hairline itself */
  g.beginPath();
  top.forEach(function(p,i){ if(i===0) g.moveTo(p[0],p[1]); else g.lineTo(p[0],p[1]); });
  g.strokeStyle="hsla("+pal.hW+","+Math.round(pal.s)+"%,"+Math.round(Math.min(88,pal.l+22))+"%,"+(bd.alpha*.5)+")";
  g.lineWidth=9; g.lineCap="round"; g.stroke();
  g.beginPath();
  top.forEach(function(p,i){ if(i===0) g.moveTo(p[0],p[1]); else g.lineTo(p[0],p[1]); });
  g.strokeStyle="hsla("+pal.hW+",90%,"+Math.round(Math.min(93,pal.l+32))+"%,"+(bd.alpha*.95)+")";
  g.lineWidth=1.6; g.stroke();
}
function drawWave(g,t,pal){
  g.save(); g.globalCompositeOperation="screen";
  drawWaveBand(g,t,pal,{base:.60, amp:30, len:.0026, sp:.045, th:190, ph:3.1, alpha:.16*xmbExposure}); /* deep echo */
  drawWaveBand(g,t,pal,{base:.50, amp:24, len:.0034, sp:-.036, th:120, ph:1.4, alpha:.22*xmbExposure}); /* mid echo */
  drawWaveBand(g,t,pal,{base:.435, amp:19, len:.0043, sp:.058, th:84, ph:0.0, alpha:.40*xmbExposure});  /* the silk wave */
  g.restore();
}
function drawSparks(g,t,pal){
  var i, s, a;
  for(i=0;i<sparks.length;i++){
    s=sparks[i];
    s.x+=s.vx; s.y+=s.vy;
    if(s.y<-4){s.y=H+4;s.x=R(0,W);} if(s.x<-4)s.x=W+4; if(s.x>W+4)s.x=-4;
    a=.18+.62*Math.pow(.5+.5*Math.sin(t*s.tw*2+s.ph),2.2); /* slow twinkle, mostly dim */
    g.beginPath(); g.arc(s.x,s.y,s.r,0,6.29);
    g.fillStyle="hsla("+pal.hG+",85%,88%,"+(a*(s.big?.85:.6)).toFixed(3)+")"; g.fill();
    if(s.big && a>.55){ /* rare cross glint on the biggest motes */
      g.strokeStyle="hsla("+pal.hG+",90%,90%,"+((a-.55)*.9).toFixed(3)+")"; g.lineWidth=.7;
      var gl=s.r*3.4;
      g.beginPath(); g.moveTo(s.x-gl,s.y); g.lineTo(s.x+gl,s.y); g.moveTo(s.x,s.y-gl); g.lineTo(s.x,s.y+gl); g.stroke();
    }
  }
}
function renderScene(t,date){
  if(sceneCv.width!==W||sceneCv.height!==H) sizeScene();
  /* XMB ambient state: month hue bias + time-of-day exposure from the
     visitor's local clock, layered over the micro-cycle palette. The
     reduced-motion static frame calls this same path, so it samples
     the same month/time state. */
  var pal=paletteXmbAt(t,date||new Date());
  xmbExposure=pal.exposure;
  drawBase(sceneCtx,pal);
  drawWave(sceneCtx,t,pal);
  drawSparks(sceneCtx,t,pal);
  return pal;
}
/* =====================================================================
   BG V2 BUBBLES — real soap bubbles. A real bubble is 95% nothing: you
   read it from its thin-film rim (colour pooling and travelling as the
   film drains), a soft elongated key specular + a small sharp window
   glint up-left, and a faint bounce light low-right. Interior stays
   essentially clear — the scene shows through with only a whisper of
   refraction from the kept lens math at very low strength. Bodies
   wobble (volume-preserving squash, out of phase) and sway as they
   rise. No contact shadow: bubbles hang in dark air, they don't sit
   on a floor.
   ===================================================================== */
function filmHue(a,p,t){ /* thin-film colour at rim angle a: bands that
   slowly rotate and slide as the film drains (phase grows with time) */
  return (205 + 130*Math.sin(a*2 + p.ph*3 + t*.11) + 60*Math.sin(a*3 - t*.07 + p.ph)) % 360;
}
function drawBubbleBody(cx,cy,r,p,t,simple){
  /* interior: scene through a whisper of lens (2 rings max) */
  var rings=lensRings(p.magC,p.magE,2), i, dr, mag, hs;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx,cy,r,0,6.29); ctx.clip();
  for(i=0;i<rings.length;i++){
    dr=r*rings[i].rho; mag=rings[i].mag; hs=dr/mag;
    ctx.beginPath(); ctx.arc(cx,cy,dr,0,6.29); ctx.clip();
    ctx.drawImage(sceneCv,cx-hs,cy-hs,2*hs,2*hs,cx-dr,cy-dr,2*dr,2*dr);
  }
  /* faint film sheen washes inside the rim — colour pooling low, like
     the reference frames: barely-there pink/green breaths, not fills */
  var fg=ctx.createRadialGradient(cx,cy,r*.55,cx,cy,r);
  fg.addColorStop(0,"rgba(255,255,255,0)");
  fg.addColorStop(.82,"rgba(255,255,255,0)");
  fg.addColorStop(.93,"hsla("+((filmHue(2.4,p,t)+360)%360)+",90%,78%,.10)");
  fg.addColorStop(1,"hsla("+((filmHue(5.1,p,t)+360)%360)+",90%,80%,.13)");
  ctx.beginPath(); ctx.arc(cx,cy,r,0,6.29); ctx.fillStyle=fg; ctx.fill();
  ctx.restore();
  /* thin-film rim: hue travels around the circumference and with time;
     weight pools toward the bottom of the bubble */
  var N=r>44?44:(r>20?30:18), lw=Math.max(.8,r*.016), a0,a1,hue,lit;
  ctx.lineWidth=lw;
  for(i=0;i<N;i++){
    a0=i/N*Math.PI*2; a1=(i+.94)/N*Math.PI*2;
    hue=((filmHue(a0,p,t)%360)+360)%360;
    lit=.42+.58*Math.pow(.5+.5*Math.sin(a0),1.4);        /* thicker low */
    ctx.strokeStyle="hsla("+hue+",92%,76%,"+(0.10+0.30*lit)+")";
    ctx.beginPath(); ctx.arc(cx,cy,r-lw*.5,a0,a1); ctx.stroke();
  }
  /* hairline of plain light on the rim, upper-left — the edge catch */
  ctx.lineWidth=Math.max(.7,lw*.7);
  ctx.strokeStyle="rgba(235,248,255,.34)";
  ctx.beginPath(); ctx.arc(cx,cy,r-lw*.4,-2.42,-1.15); ctx.stroke();
  if(simple) return;
  /* key specular: one soft elongated highlight, upper-left */
  ctx.save(); ctx.translate(cx-r*.37,cy-r*.45); ctx.rotate(-.55);
  var hg=ctx.createRadialGradient(0,0,0,0,0,r*.36);
  hg.addColorStop(0,"rgba(255,255,255,.78)"); hg.addColorStop(.45,"rgba(255,255,255,.22)"); hg.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=hg; ctx.beginPath(); ctx.ellipse(0,0,r*.36,r*.16,0,0,6.29); ctx.fill(); ctx.restore();
  /* sharp window glint: small, bright, near the rim */
  ctx.save(); ctx.translate(cx-r*.56,cy-r*.58); ctx.rotate(-.55);
  var wg=ctx.createRadialGradient(0,0,0,0,0,r*.11);
  wg.addColorStop(0,"rgba(255,255,255,.95)"); wg.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=wg; ctx.beginPath(); ctx.ellipse(0,0,r*.11,r*.05,0,0,6.29); ctx.fill(); ctx.restore();
  /* bounce light: faint warm wash, lower-right inside the rim */
  ctx.save(); ctx.translate(cx+r*.42,cy+r*.50); ctx.rotate(.6);
  var bg2=ctx.createRadialGradient(0,0,0,0,0,r*.32);
  bg2.addColorStop(0,"rgba(255,244,220,.13)"); bg2.addColorStop(1,"rgba(255,244,220,0)");
  ctx.fillStyle=bg2; ctx.beginPath(); ctx.ellipse(0,0,r*.32,r*.14,0,0,6.29); ctx.fill(); ctx.restore();
}
function drawBubble(p,t){
  var sway=Math.sin(p.w)*p.r*.05;
  var cx=p.x+parX*p.z*2.2+sway, cy=p.y+parY*p.z*1.6+Math.cos(p.w*.83)*p.r*.02;
  if(p.far){ drawBubbleBody(cx,cy,p.r,p,t,true); return; }
  /* wobble: volume-preserving squash, axes out of phase, plus a breath
     of rotation — the bubble is a liquid film, never a hard circle */
  var sq=.030*Math.sin(p.w*1.15+p.ph);
  ctx.save(); ctx.translate(cx,cy); ctx.rotate(p.rot*Math.sin(p.w*.6));
  ctx.scale(1+sq,1-sq); ctx.translate(-cx,-cy);
  drawBubbleBody(cx,cy,p.r,p,t,false);
  ctx.restore();
  /* satellite bubbles riding the rim (drawn round, in parent space) */
  for(var i=0;i<p.kids.length;i++){
    var k=p.kids[i], ka=k.a+Math.sin(p.w*.7)*0.05;
    drawBubbleBody(cx+Math.cos(ka)*p.r*k.d, cy+Math.sin(ka)*p.r*k.d, k.r, p, t, true);
  }
}
for(var i=0;i<CAP;i++) ps.push(spawn(true));
window.addEventListener("pointermove",function(e){mouse.x=e.clientX;mouse.y=e.clientY;});
window.addEventListener("pointerdown",function(e){
  mouse.down=true;
  if(mode==="bubbles"){ /* pop nearest bubble; a fresh one rises later */
    var best=null,bd=1e9;
    ps.forEach(function(p){var d=Math.hypot(p.x-e.clientX,p.y-e.clientY); if(d<bd){bd=d;best=p;}});
    if(best&&bd<best.r+26){ best.y=H+80; best.x=R(0,W); }
  } else if(mode==="starfield"){ warpBoost=1; /* click = warp burst */
  } else { /* burst: push particles away from click */
    ps.forEach(function(p){var dx=p.x-e.clientX,dy=p.y-e.clientY,d=Math.hypot(dx,dy)||1; if(d<140){p.x+=dx/d*18; p.y+=dy/d*18;}});
  }
});
window.addEventListener("pointerup",function(){mouse.down=false;});
/* drag bubbles: while pointer down near a bubble, it follows */
var vis=true; document.addEventListener("visibilitychange",function(){vis=!document.hidden;});
/* pause when the hero canvas is scrolled well off-screen too: the bg is
   fixed, but if the tab is visible while the user is deep in the page
   the canvas is behind opaque bands — rAF cost is small either way, so
   the visibility flag + rAF's own throttling carry it. */
function tick(ts){
  requestAnimationFrame(tick);
  if(!vis) return;
  var t=(ts||0)/1000;
  warpBoost*=.96;
  ctx.clearRect(0,0,W,H);
  ps.forEach(function(p,i){
    var dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy)||1;
    if(mode==="bubbles"){
      if(mouse.down && d<90){ p.x+= (mouse.x-p.x)*.18; p.y+=(mouse.y-p.y)*.18; }
      else { if(d<120){p.x+=dx/d*.9; p.y+=dy/d*.35;} p.y-=p.v; p.x+=Math.sin(p.w+=.011)*.22; }
      if(p.y<-p.r-30){ps[i]=spawn(false);}
      /* drawing happens after the loop: scene first, bubbles far -> near */
    } else if(mode==="starfield"){
      /* warp: z decreases, project from a center that parallaxes to the pointer */
      p.z-=(0.0016+warpBoost*0.012)*(0.4+p.z);
      if(p.z<.06||Math.abs(p.x/p.z)>1.3||Math.abs(p.y/p.z)>1.3){ ps[i]=spawn(true); ps[i].z=1; return; }
      var cxp=W/2+(mouse.x-W/2)*.04, cyp=H/2+(mouse.y-H/2)*.04;
      var sx=cxp+(p.x/p.z)*W*.5, sy=cyp+(p.y/p.z)*H*.5;
      var sz=(1-p.z)*2.6+.4, tw=.55+.45*Math.sin(p.tw+=.09);
      if(warpBoost>0.01){ /* streaks while warping */
        ctx.strokeStyle=p.c; ctx.globalAlpha=.5*tw;
        ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx-(p.x)*sz*7,sy-(p.y)*sz*7);ctx.stroke();ctx.globalAlpha=1;
      }
      ctx.fillStyle=p.c; ctx.globalAlpha=Math.min(1,tw*(1.15-p.z));
      ctx.fillRect(sx-sz/2,sy-sz/2,sz,sz); ctx.globalAlpha=1;
    } else if(mode==="teletext"){
      if(d<70) p.a=Math.min(.6,p.a+.05); else if(p.a>.22) p.a-=.002;
      ctx.fillStyle=p.c; ctx.globalAlpha=p.a; ctx.fillRect(p.x,p.y,16,16); ctx.globalAlpha=1;
    } else {
      p.y-=p.v; p.x+=(p.dx||0)+ (d<100? dx/d*.8:0);
      if(p.y<-10){ps[i]=spawn(false);}
      if(mode==="ash"){ctx.fillStyle="rgba(190,190,180,"+p.a+")";}
      if(mode==="embers"){ctx.fillStyle="rgba(255,"+Math.floor(R(120,170))+",40,"+p.a+")";}
      if(mode==="dust"){ctx.fillStyle="rgba(255,150,60,"+p.a+")";}
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.29);ctx.fill();
    }
  });
  if(mode==="bubbles"){
    /* scene (dark base + silk wave + sparkles) to the offscreen canvas,
       blit it, then draw the soap bubbles far -> near */
    renderScene(t);
    ctx.drawImage(sceneCv,0,0);
    parX = mouse.x>=0 ? (mouse.x-W/2)*0.03 : 0;
    parY = mouse.y>=0 ? (mouse.y-H/2)*0.02 : 0;
    var sorted=ps.slice().sort(function(a,b){return a.z-b.z;});
    for(var bi=0;bi<sorted.length;bi++) drawBubble(sorted[bi],t);
  }
}
if(REDUCE){
  /* Reduced motion: no animation anywhere. On the gloss home page, paint
     ONE static frame of the PS3 wave room + soap bubbles so the
     composition is still present without movement (the stylesheet hides
     #bg-canvas under reduce, so force the canvas visible for this one
     static painting). Other modes stay canvas-free as before. */
  if(mode==="bubbles"){
    cv.style.display="block";
    var rpal=renderScene(26);
    ctx.drawImage(sceneCv,0,0);
    var rs=ps.slice().sort(function(a,b){return a.z-b.z;});
    for(var ri=0;ri<rs.length;ri++) drawBubble(rs[ri],26);
  }
  window.__bgTest={mode:mode,static:true,renderer:"wave-v2",lensProfile:lensProfile,lensRings:lensRings,paletteAt:paletteAt,ambientAt:ambientAt,paletteXmbAt:paletteXmbAt,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
  return;
}
tick();
/* test hook */ window.__bgTest={mode:mode,renderer:"wave-v2",lensProfile:lensProfile,lensRings:lensRings,paletteAt:paletteAt,ambientAt:ambientAt,paletteXmbAt:paletteXmbAt,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
})();
