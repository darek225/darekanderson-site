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
   360 s micro-cycle (see the XMB-AMBIENT block below).
   BG V3 (Dec 2, Darek: "It shouldn't read like 2D sprites. Build it in
   3D — how did the PS3 background get made? Copy whatever that was."):
   the wave scene is rebuilt as a WebGL2 implementation of the actual
   XMB architecture (documented from the original Q-Games / firmware
   work): a simulated 1D line, a deformation lattice warping it, a
   B-spline surface skinned from the line and rendered as a translucent
   sheet in 3D space, a dedicated particle-emitter field (fine sparkles
   + defocused dust at real depths), and backdrop + glare passes. The
   palette clocks drive the shader uniforms verbatim. The V2 2D
   renderer below is kept intact as the no-WebGL2 fallback; the soap
   bubbles still composite above the scene on this 2D canvas. */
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
   BG V3 layer: when WebGL2 is available, renderScene renders the GL
   scene (backdrop, spline ribbon, particle field) into an offscreen
   GL canvas and blits it here; the 2D drawBase/drawWave/drawSparks
   path below is the fallback and is otherwise untouched.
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
/* BG FAITHFUL (opt-in only, Dec 2): the faithful PS3 XMB wave
   rebuild lives in assets/bg-faithful.js and is loaded lazily, only
   when the URL carries ?bg=webgl or ?bg=faithful. It never changes
   the default renderer; while the module loads (or if it fails) the
   renderers below carry the frame. No bubble layer: the faithful
   frame is wave + particles + backdrop only. */
var BG_FAITHFUL=false; try{ BG_FAITHFUL=/[?&]bg=(webgl|faithful)([&#]|$)/.test(location.search||""); }catch(e){}
var faithfulState=0; /* 0 idle, 1 loading, 2 ready, 3 failed */
function faithfulRender(cv,t,pal){
  if(window.__bgFaithful) { faithfulState=2; return window.__bgFaithful.render(cv,t,pal); }
  if(faithfulState===0){
    faithfulState=1;
    var tag=document.querySelector('script[src$="interactive-bg.js"]');
    var src=tag? tag.getAttribute("src").replace(/interactive-bg\.js$/,"bg-faithful.js") : "assets/bg-faithful.js";
    var sc=document.createElement("script");
    sc.src=src;
    sc.onload=function(){ faithfulState=2; };
    sc.onerror=function(){ faithfulState=3; };
    document.head.appendChild(sc);
  }
  return false;
}
function renderScene(t,date){
  if(sceneCv.width!==W||sceneCv.height!==H) sizeScene();
  /* XMB ambient state: month hue bias + time-of-day exposure from the
     visitor's local clock, layered over the micro-cycle palette. The
     reduced-motion static frame calls this same path, so it samples
     the same month/time state. */
  var pal=paletteXmbAt(t,date||new Date());
  xmbExposure=pal.exposure;
  /* BG FAITHFUL opt-in branch (see above): behind ?bg=webgl /
     ?bg=faithful only. On success the faithful frame is already in
     sceneCv; report the renderer for test hooks when writable. */
  if(BG_FAITHFUL&&W>2&&H>2&&faithfulRender(sceneCv,t,pal)){
    try{ window.__bgTest.renderer="wave-faithful"; }catch(e){}
    return pal;
  }
  /* BG V3: the WebGL scene (XMB architecture in 3D) is the primary
     renderer; the shipped V2 2D scene is the fallback when WebGL2 is
     unavailable or GL setup fails. Either way the frame lands in
     sceneCv, so the blit + bubble lens path downstream is unchanged. */
  if(W>2&&H>2&&initGL()){
    renderGL(t,pal);
  } else {
    drawBase(sceneCtx,pal);
    drawWave(sceneCtx,t,pal);
    drawSparks(sceneCtx,t,pal);
  }
  return pal;
}
/* =====================================================================
   BG V3 — WEBGL XMB SCENE. The original XMB wave (Q-Games, documented
   from the firmware render plugin) is not sprites or video: it is
   (1) a 1D LINE SIMULATION, (2) a DEFORMATION LATTICE warping the
   line, (3) a B-SPLINE SURFACE skinned from the line and rendered as
   a translucent sheet, (4) sparkles from a dedicated PARTICLE
   EMITTER, and (5) BACKDROP + POST (glare/tone) passes. This block
   implements that architecture in raw WebGL2: the line is a chain of
   26 control points driven by layered sines; the lattice is a
   secondary sine field plus a slow travelling swell; the surface is
   a Catmull-Rom spline strip hanging from the line, shaded by crest
   proximity + a fresnel term so it glows like light, not cloth;
   particles are a true 3D point field (fine sparkles + larger
   defocused dust at varied depths) with pointer-parallax camera
   drift. Palette clocks drive the uniforms verbatim. Raw WebGL2, no
   library: the scene is one ribbon + one point cloud, and exact
   control of the additive blending matters more than an engine.
   ===================================================================== */
/* GL-GEOM-BEGIN — pure geometry: line sim, lattice, spline surface,
   particle field. No DOM, no GL — Node-testable (bg-harness.js). */
var GL_LINE_N=26, GL_LINE_SPAN=5.6;
function glR(a,b){ return a+Math.random()*(b-a); }
function glBaseY(halfH){ return 0.12+0.10*halfH; }
/* (1) the line simulation: control points on a fixed x ladder, y from
   three layered sine octaves (the V2 centreline math, in world units),
   z breathing slowly so the line itself lives in 3D. */
function glSimLine(t,out){
  for(var i=0;i<GL_LINE_N;i++){
    var x=-GL_LINE_SPAN+(2*GL_LINE_SPAN)*i/(GL_LINE_N-1);
    out[i*3]=x;
    out[i*3+1]= 0.150*Math.sin(0.60*x + 0.058*t)
              + 0.048*Math.sin(1.58*x + 2.1 - 0.033*t)
              + 0.075*Math.sin(0.246*x + 3.7 + 0.0133*t);
    out[i*3+2]= 0.34*Math.sin(0.21*x - 0.037*t + 1.3)
              + 0.10*Math.sin(0.53*x + 0.021*t);
  }
  return out;
}
/* (3a) the spline: Catmull-Rom through the control points. */
var _glSplineTmp=[0,0,0];
function glSplinePoint(cp,u,out){
  var n=GL_LINE_N, fu=u*(n-1), seg=Math.min(n-2,Math.floor(fu)), s=fu-seg;
  var i0=Math.max(0,seg-1)*3, i1=seg*3, i2=(seg+1)*3, i3=Math.min(n-1,seg+2)*3;
  var s2=s*s, s3=s2*s, k;
  for(k=0;k<3;k++){
    var p0=cp[i0+k], p1=cp[i1+k], p2=cp[i2+k], p3=cp[i3+k];
    out[k]=0.5*((2*p1)+(-p0+p2)*s+(2*p0-5*p1+4*p2-p3)*s2+(-p0+3*p1-3*p2+p3)*s3);
  }
  return out;
}
/* (2)+(3b) surface point at (u along the line, v down the sheet):
   the sheet hangs from the line, curls away from camera as v grows,
   and the deformation lattice warps it — a secondary sine field that
   strengthens down the sheet, plus a gaussian swell that slowly
   travels the length of the wave. This is the reference form;
   buildRibbon evaluates the identical math with column/row factors
   hoisted (the harness asserts the two agree). */
function glSurfPoint(cp,u,v,t,baseY,drop,out){
  var sp=glSplinePoint(cp,u,_glSplineTmp);
  var swell=0.5+0.5*Math.sin(t*0.021);
  var dx=u-swell, g=Math.exp(-dx*dx*20.25);
  out[0]=sp[0];
  out[1]=sp[1]+baseY-drop*v + 0.045*Math.sin(u*11.0 - t*0.06 + v*2.0)*v;
  out[2]=sp[2] - 1.15*v*v
       + 0.16*Math.sin(u*7.3 + t*0.11)*Math.sin(v*2.9 - t*0.083)*(0.3+0.7*v)
       + 0.22*g*Math.sin(v*Math.PI);
  return out;
}
function createRibbonState(cols,rows){
  var n=cols*rows, uv=new Float32Array(n*2), idx=new Uint16Array((cols-1)*(rows-1)*6);
  var c,r,i=0,j=0;
  for(r=0;r<rows;r++) for(c=0;c<cols;c++){
    uv[i++]=c/(cols-1); uv[i++]=r/(rows-1);
  }
  for(r=0;r<rows-1;r++) for(c=0;c<cols-1;c++){
    var a=r*cols+c, b=a+1, d=a+cols, e=d+1;
    idx[j++]=a; idx[j++]=d; idx[j++]=b; idx[j++]=b; idx[j++]=d; idx[j++]=e;
  }
  return { cols:cols, rows:rows, cp:new Float32Array(GL_LINE_N*3),
           pos:new Float32Array(n*3), nor:new Float32Array(n*3),
           uv:uv, idx:idx, tmp:[0,0,0],
           colBase:new Float32Array(cols*3), colG:new Float32Array(cols),
           colW:new Float32Array(cols), colL:new Float32Array(cols) };
}
function buildRibbon(st,t,halfH){
  glSimLine(t,st.cp);
  var baseY=glBaseY(halfH), drop=1.04*halfH, cols=st.cols, rows=st.rows, pos=st.pos, tmp=st.tmp;
  var swell=0.5+0.5*Math.sin(t*0.021);
  var c,r,i3,u,v;
  /* column factors first: the spline point, swell weight, lattice
     phase and warp carrier are shared by every row in the column —
     hoisting them is what keeps the per-frame build cheap */
  for(c=0;c<cols;c++){
    u=c/(cols-1);
    glSplinePoint(st.cp,u,tmp);
    st.colBase[c*3]=tmp[0]; st.colBase[c*3+1]=tmp[1]; st.colBase[c*3+2]=tmp[2];
    var dx=u-swell;
    st.colG[c]=Math.exp(-dx*dx*20.25);
    st.colW[c]=Math.sin(u*7.3 + t*0.11);
    st.colL[c]=u*11.0 - t*0.06;
  }
  for(r=0;r<rows;r++){
    v=r/(rows-1);
    var sinV=Math.sin(v*2.9 - t*0.083), sinPi=Math.sin(v*Math.PI),
        warpRow=0.3+0.7*v, dropV=drop*v, vv=v*v;
    for(c=0;c<cols;c++){
      i3=(r*cols+c)*3;
      pos[i3]=st.colBase[c*3];
      pos[i3+1]=st.colBase[c*3+1]+baseY-dropV + 0.045*Math.sin(st.colL[c]+v*2.0)*v;
      pos[i3+2]=st.colBase[c*3+2] - 1.15*vv
              + 0.16*st.colW[c]*sinV*warpRow + 0.22*st.colG[c]*sinPi;
    }
  }
  /* normals from grid neighbours (central differences) */
  var nor=st.nor;
  for(r=0;r<rows;r++){
    var rm=Math.max(0,r-1)*cols, rp=Math.min(rows-1,r+1)*cols, rc=r*cols;
    for(c=0;c<cols;c++){
      var cm=Math.max(0,c-1), cp2=Math.min(cols-1,c+1);
      var ax=(rc+cp2)*3, bx=(rc+cm)*3, ay=(rp+c)*3, by=(rm+c)*3;
      var tux=pos[ax]-pos[bx], tuy=pos[ax+1]-pos[bx+1], tuz=pos[ax+2]-pos[bx+2];
      var tvx=pos[ay]-pos[by], tvy=pos[ay+1]-pos[by+1], tvz=pos[ay+2]-pos[by+2];
      var nx=tvy*tuz-tvz*tuy, ny=tvz*tux-tvx*tuz, nz=tvx*tuy-tvy*tux;
      var il=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
      i3=(rc+c)*3;
      nor[i3]=nx*il; nor[i3+1]=ny*il; nor[i3+2]=nz*il;
    }
  }
  return st;
}
/* (4) the particle field: one point cloud, three kinds — fine
   sparkles (0), defocused dust (1: large, soft, slow, dim), and the
   rare big sparkles (2) that carry the cross glint. Depths vary so
   the camera parallax separates them. aData = [worldSize, phase,
   rate, baseAlpha]. */
function createParticleField(mobile){
  var fine=mobile?120:230, dust=mobile?16:34, total=fine+dust;
  var pos=new Float32Array(total*3), data=new Float32Array(total*4), kind=new Float32Array(total);
  var i,i3,i4;
  for(i=0;i<fine;i++){
    var big=(i%19===0);
    i3=i*3; i4=i*4;
    pos[i3]=glR(-6.2,6.2); pos[i3+1]=glR(-3.4,3.4); pos[i3+2]=glR(-2.2,1.8);
    data[i4]=big?glR(0.020,0.030):glR(0.006,0.016);
    data[i4+1]=glR(0,40);
    data[i4+2]=big?glR(0.4,0.9):glR(0.5,1.8);
    data[i4+3]=big?0.85:glR(0.35,0.80);
    kind[i]=big?2:0;
  }
  for(i=0;i<dust;i++){
    var j=fine+i;
    i3=j*3; i4=j*4;
    pos[i3]=glR(-6.5,6.5); pos[i3+1]=glR(-3.2,3.2); pos[i3+2]=glR(-1.5,2.2);
    data[i4]=glR(0.22,0.85);
    data[i4+1]=glR(0,40);
    data[i4+2]=glR(0.10,0.30);
    data[i4+3]=glR(0.04,0.10);
    kind[j]=1;
  }
  return { count:total, fine:fine, dust:dust, pos:pos, data:data, kind:kind };
}
/* GL-GEOM-END */
/* ---- WebGL2 renderer (raw; see the architecture note above) ---- */
var glCv=document.createElement("canvas"), gl=null, glOK=false, glTried=false;
var glProgBd=null, glProgRb=null, glProgPt=null, glBdL={}, glRbL={}, glPtL={};
var glBufBd=null, glBufPos=null, glBufNor=null, glBufUv=null, glBufIdx=null;
var glBufPPos=null, glBufPData=null, glBufPKind=null, glRibbon=null, glParts=null;
var glPar={x:0,y:0};
var GL_FOV=0.9076; /* 52 degrees */
function hslRgb(h,s,l){
  h=(((h%360)+360)%360)/360; s/=100; l/=100;
  var c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h*6)%2-1)), m=l-c/2, r=0,g=0,b=0;
  if(h<1/6){r=c;g=x;} else if(h<2/6){r=x;g=c;} else if(h<3/6){g=c;b=x;}
  else if(h<4/6){g=x;b=c;} else if(h<5/6){r=x;b=c;} else {r=c;b=x;}
  return [r+m,g+m,b+m];
}
function m4Persp(fov,asp){
  var t=1/Math.tan(fov/2), n=0.1, f=30, d=1/(n-f);
  return new Float32Array([t/asp,0,0,0, 0,t,0,0, 0,0,(f+n)*d,-1, 0,0,2*f*n*d,0]);
}
function m4Look(e,c){
  var zx=e[0]-c[0], zy=e[1]-c[1], zz=e[2]-c[2], zl=Math.hypot(zx,zy,zz)||1;
  zx/=zl; zy/=zl; zz/=zl;
  var xx=zz, xz=-zx, xl=Math.hypot(xx,0,xz)||1; xx/=xl; xz/=xl;
  var yx=zy*xz, yy=zz*xx-zx*xz, yz=-zy*xx;
  return new Float32Array([
    xx,yx,zx,0, 0,yy,zy,0, xz,yz,zz,0,
    -(xx*e[0]+xz*e[2]), -(yx*e[0]+yy*e[1]+yz*e[2]), -(zx*e[0]+zy*e[1]+zz*e[2]), 1 ]);
}
function m4Mul(a,b){
  var o=new Float32Array(16), c,r,k,s;
  for(c=0;c<4;c++) for(r=0;r<4;r++){ s=0; for(k=0;k<4;k++) s+=a[k*4+r]*b[c*4+k]; o[c*4+r]=s; }
  return o;
}
var GL_BD_VS="attribute vec2 aClip; varying vec2 vClip;"
  +"void main(){ vClip=aClip; gl_Position=vec4(aClip,0.0,1.0); }";
var GL_BD_FS="precision highp float; varying vec2 vClip;"
  +"uniform vec3 uDeep; uniform vec3 uMid; uniform vec3 uGlow; uniform float uGlowA;"
  +"void main(){ float y01=vClip.y*0.5+0.5;"
  +" vec3 col=mix(uDeep*0.55,uMid,smoothstep(0.02,0.54,y01));"
  +" col=mix(col,uDeep,smoothstep(0.60,0.98,y01));"
  +" vec2 q=vec2(vClip.x,(vClip.y-0.06)*1.55);"
  +" float pool=smoothstep(1.5,0.0,length(q));"
  +" col+=uGlow*pool*pool*uGlowA;"
  +" gl_FragColor=vec4(col,1.0); }";
var GL_RB_VS="attribute vec3 aPos; attribute vec3 aNor; attribute vec2 aUV;"
  +"uniform mat4 uMVP; uniform vec2 uExpand;"
  +"varying vec2 vUv; varying vec3 vNor; varying vec3 vWorld;"
  +"void main(){ vec3 p=aPos; p.y-=aUV.y*uExpand.x; p.z-=aUV.y*aUV.y*uExpand.y;"
  +" vUv=aUV; vNor=aNor; vWorld=p; gl_Position=uMVP*vec4(p,1.0); }";
var GL_RB_FS="precision highp float; varying vec2 vUv; varying vec3 vNor; varying vec3 vWorld;"
  +"uniform vec3 uCol; uniform vec3 uGlowCol; uniform vec3 uCamPos; uniform float uAlpha; uniform float uTime;"
  +"void main(){ vec3 V=normalize(uCamPos-vWorld);"
  +" float fr=pow(1.0-abs(dot(normalize(vNor),V)),2.0);"
  +" float crest=pow(1.0-vUv.y,3.0); float fall=pow(1.0-vUv.y,1.7);"
  +" float bright=0.35+0.85*crest+0.55*fr;"
  +" bright*=0.96+0.04*sin(vUv.x*180.0-uTime*0.22);"
  +" vec3 col=mix(uCol,uGlowCol,clamp(crest*0.6+fr*0.25,0.0,1.0));"
  +" float a=uAlpha*fall*(0.55+0.45*crest+0.50*fr);"
  +" gl_FragColor=vec4(col*bright,a); }";
var GL_PT_VS="attribute vec3 aPos; attribute vec4 aData; attribute float aKind;"
  +"uniform mat4 uMVP; uniform float uTime; uniform float uPointScale;"
  +"varying float vA; varying float vKind;"
  +"void main(){ float isDust=step(0.5,aKind)*(1.0-step(1.5,aKind));"
  +" vec3 p=aPos;"
  +" p.x+=sin(uTime*0.05+aData.y)*mix(0.10,0.34,isDust)+sin(uTime*0.13+aData.y*2.7)*0.03;"
  +" float rise=(0.012+aData.z*0.010)*mix(1.0,0.45,isDust);"
  +" p.y=-3.4+mod(aPos.y+3.4+uTime*rise,6.8);"
  +" vec4 mv=uMVP*vec4(p,1.0);"
  +" float tw=pow(0.5+0.5*sin(uTime*aData.z*2.0+aData.y),2.2);"
  +" float twAmp=mix(1.0,0.22,isDust); if(aKind>1.5) twAmp=0.55;"
  +" vA=aData.w*(1.0-twAmp+twAmp*mix(0.30,1.0,tw));"
  +" vKind=aKind;"
  +" gl_PointSize=min(aData.x*uPointScale/max(0.1,-mv.z),220.0);"
  +" gl_Position=mv; }";
var GL_PT_FS="precision highp float; varying float vA; varying float vKind;"
  +"uniform vec3 uSparkCol; uniform vec3 uDustCol;"
  +"void main(){ vec2 q=gl_PointCoord-0.5; float d=length(q)*2.0;"
  +" float isDust=step(0.5,vKind)*(1.0-step(1.5,vKind));"
  +" float fall=pow(clamp(1.0-d,0.0,1.0),mix(3.2,1.15,isDust));"
  +" float a=fall*vA;"
  +" if(vKind>1.5){ float cross=exp(-abs(q.y)*46.0)+exp(-abs(q.x)*46.0); a+=cross*fall*vA*0.35; }"
  +" if(a<0.004) discard;"
  +" gl_FragColor=vec4(mix(uSparkCol,uDustCol,isDust),a); }";
function glShader(type,src){
  var sh=gl.createShader(type);
  if(!sh) return null;
  gl.shaderSource(sh,src); gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) return null;
  return sh;
}
function glProgram(vs,fs){
  var v=glShader(gl.VERTEX_SHADER,vs), f=glShader(gl.FRAGMENT_SHADER,fs);
  if(!v||!f) return null;
  var p=gl.createProgram();
  if(!p) return null;
  gl.attachShader(p,v); gl.attachShader(p,f); gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)) return null;
  return p;
}
function initGL(){
  if(glTried) return glOK;
  glTried=true;
  try{
    gl=glCv.getContext("webgl2",{alpha:false,antialias:true,preserveDrawingBuffer:true,powerPreference:"low-power"});
    if(!gl){ gl=null; return false; }
    glProgBd=glProgram(GL_BD_VS,GL_BD_FS);
    glProgRb=glProgram(GL_RB_VS,GL_RB_FS);
    glProgPt=glProgram(GL_PT_VS,GL_PT_FS);
    if(!glProgBd||!glProgRb||!glProgPt){ gl=null; return false; }
    glBdL={ aClip:gl.getAttribLocation(glProgBd,"aClip"),
      uDeep:gl.getUniformLocation(glProgBd,"uDeep"), uMid:gl.getUniformLocation(glProgBd,"uMid"),
      uGlow:gl.getUniformLocation(glProgBd,"uGlow"), uGlowA:gl.getUniformLocation(glProgBd,"uGlowA") };
    glRbL={ aPos:gl.getAttribLocation(glProgRb,"aPos"), aNor:gl.getAttribLocation(glProgRb,"aNor"),
      aUV:gl.getAttribLocation(glProgRb,"aUV"),
      uMVP:gl.getUniformLocation(glProgRb,"uMVP"), uExpand:gl.getUniformLocation(glProgRb,"uExpand"),
      uCol:gl.getUniformLocation(glProgRb,"uCol"), uGlowCol:gl.getUniformLocation(glProgRb,"uGlowCol"),
      uCamPos:gl.getUniformLocation(glProgRb,"uCamPos"), uAlpha:gl.getUniformLocation(glProgRb,"uAlpha"),
      uTime:gl.getUniformLocation(glProgRb,"uTime") };
    glPtL={ aPos:gl.getAttribLocation(glProgPt,"aPos"), aData:gl.getAttribLocation(glProgPt,"aData"),
      aKind:gl.getAttribLocation(glProgPt,"aKind"),
      uMVP:gl.getUniformLocation(glProgPt,"uMVP"), uTime:gl.getUniformLocation(glProgPt,"uTime"),
      uPointScale:gl.getUniformLocation(glProgPt,"uPointScale"),
      uSparkCol:gl.getUniformLocation(glProgPt,"uSparkCol"), uDustCol:gl.getUniformLocation(glProgPt,"uDustCol") };
    glBufBd=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,glBufBd);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1, 3,-1, -1,3]),gl.STATIC_DRAW);
    glRibbon=createRibbonState(mobile?104:144, mobile?16:22);
    glBufPos=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,glBufPos);
    gl.bufferData(gl.ARRAY_BUFFER,glRibbon.pos,gl.DYNAMIC_DRAW);
    glBufNor=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,glBufNor);
    gl.bufferData(gl.ARRAY_BUFFER,glRibbon.nor,gl.DYNAMIC_DRAW);
    glBufUv=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,glBufUv);
    gl.bufferData(gl.ARRAY_BUFFER,glRibbon.uv,gl.STATIC_DRAW);
    glBufIdx=gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,glBufIdx);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,glRibbon.idx,gl.STATIC_DRAW);
    glParts=createParticleField(mobile);
    glBufPPos=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,glBufPPos);
    gl.bufferData(gl.ARRAY_BUFFER,glParts.pos,gl.STATIC_DRAW);
    glBufPData=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,glBufPData);
    gl.bufferData(gl.ARRAY_BUFFER,glParts.data,gl.STATIC_DRAW);
    glBufPKind=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,glBufPKind);
    gl.bufferData(gl.ARRAY_BUFFER,glParts.kind,gl.STATIC_DRAW);
    glOK=true;
  }catch(e){ gl=null; glOK=false; }
  return glOK;
}
function renderGL(t,pal){
  if(glCv.width!==W||glCv.height!==H){ glCv.width=W; glCv.height=H; }
  gl.viewport(0,0,W,H);
  /* gentle pointer parallax: the camera drifts a few centimetres and
     leans its gaze with it; the depth layers separate on their own */
  var tx=(mouse.x>=0)?(mouse.x/Math.max(1,W)-0.5):0,
      ty=(mouse.y>=0)?(mouse.y/Math.max(1,H)-0.5):0;
  glPar.x+=(tx-glPar.x)*0.035; glPar.y+=(ty-glPar.y)*0.035;
  var asp=W/Math.max(1,H);
  var dist=4.82*Math.min(2.1,Math.max(1,1.25/asp));
  var halfH=dist*Math.tan(GL_FOV/2);
  buildRibbon(glRibbon,t,halfH);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufPos);
  gl.bufferSubData(gl.ARRAY_BUFFER,0,glRibbon.pos);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufNor);
  gl.bufferSubData(gl.ARRAY_BUFFER,0,glRibbon.nor);
  var baseY=glBaseY(halfH);
  var eye=[glPar.x*0.35, 0.12-glPar.y*0.18, dist], ctr=[glPar.x*0.55, baseY-0.55, 0];
  var mvp=m4Mul(m4Persp(GL_FOV,asp), m4Look(eye,ctr));
  var ex=xmbExposure, tW=t%3600; /* wrapped clock for GPU float precision */
  /* (5) backdrop pass: deep room + the palette glow pooled at the wave */
  gl.disable(gl.BLEND);
  gl.useProgram(glProgBd);
  gl.uniform3fv(glBdL.uDeep,hslRgb(pal.hW,48,2.8));
  gl.uniform3fv(glBdL.uMid,hslRgb(pal.hW,42,6));
  gl.uniform3fv(glBdL.uGlow,hslRgb(pal.hG,pal.s*0.8,26));
  gl.uniform1f(glBdL.uGlowA,0.36*ex);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufBd);
  gl.enableVertexAttribArray(glBdL.aClip);
  gl.vertexAttribPointer(glBdL.aClip,2,gl.FLOAT,false,0,0);
  gl.drawArrays(gl.TRIANGLES,0,3);
  /* (3) the surface: a wide dim halo pass, then the sheet itself,
     additively, so the crest can blow out like the original's glare */
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
  gl.useProgram(glProgRb);
  gl.uniformMatrix4fv(glRbL.uMVP,false,mvp);
  gl.uniform3f(glRbL.uCamPos,eye[0],eye[1],eye[2]);
  gl.uniform3fv(glRbL.uCol,hslRgb(pal.hW,pal.s,pal.l));
  gl.uniform3fv(glRbL.uGlowCol,hslRgb(pal.hG,pal.s,Math.min(86,pal.l+24)));
  gl.uniform1f(glRbL.uTime,tW);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufPos);
  gl.enableVertexAttribArray(glRbL.aPos);
  gl.vertexAttribPointer(glRbL.aPos,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufNor);
  gl.enableVertexAttribArray(glRbL.aNor);
  gl.vertexAttribPointer(glRbL.aNor,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufUv);
  gl.enableVertexAttribArray(glRbL.aUV);
  gl.vertexAttribPointer(glRbL.aUV,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,glBufIdx);
  gl.uniform2f(glRbL.uExpand,0.55,0.35);
  gl.uniform1f(glRbL.uAlpha,0.16*ex);
  gl.drawElements(gl.TRIANGLES,glRibbon.idx.length,gl.UNSIGNED_SHORT,0);
  gl.uniform2f(glRbL.uExpand,0,0);
  gl.uniform1f(glRbL.uAlpha,0.50*ex);
  gl.drawElements(gl.TRIANGLES,glRibbon.idx.length,gl.UNSIGNED_SHORT,0);
  /* (4) the particle emitter: one point draw, depth-attenuated */
  gl.useProgram(glProgPt);
  gl.uniformMatrix4fv(glPtL.uMVP,false,mvp);
  gl.uniform1f(glPtL.uTime,tW);
  gl.uniform1f(glPtL.uPointScale,H*0.5/Math.tan(GL_FOV/2));
  gl.uniform3fv(glPtL.uSparkCol,hslRgb(pal.hG,85,88));
  gl.uniform3fv(glPtL.uDustCol,hslRgb(pal.hW,pal.s*0.9,Math.min(82,pal.l+26)));
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufPPos);
  gl.enableVertexAttribArray(glPtL.aPos);
  gl.vertexAttribPointer(glPtL.aPos,3,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufPData);
  gl.enableVertexAttribArray(glPtL.aData);
  gl.vertexAttribPointer(glPtL.aData,4,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,glBufPKind);
  gl.enableVertexAttribArray(glPtL.aKind);
  gl.vertexAttribPointer(glPtL.aKind,1,gl.FLOAT,false,0,0);
  gl.drawArrays(gl.POINTS,0,glParts.count);
  /* composite: the frame lands in the 2D scene canvas, so the page
     blit and the bubbles' lens sampling read it exactly as before */
  sceneCtx.drawImage(glCv,0,0);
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
  window.__bgTest={mode:mode,static:true,renderer:"wave-v3",webgl:glOK,lensProfile:lensProfile,lensRings:lensRings,paletteAt:paletteAt,ambientAt:ambientAt,paletteXmbAt:paletteXmbAt,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
  return;
}
tick();
/* test hook */ window.__bgTest={mode:mode,renderer:"wave-v3",webgl:glOK,lensProfile:lensProfile,lensRings:lensRings,paletteAt:paletteAt,ambientAt:ambientAt,paletteXmbAt:paletteXmbAt,count:function(){return ps.length;},positions:function(){return ps.slice(0,3).map(function(p){return [Math.round(p.x),Math.round(p.y)];});}};
})();
