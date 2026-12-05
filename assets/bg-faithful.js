/* =====================================================================
   BG FAITHFUL — the PS3 XMB wave, implemented from the reverse-
   engineered firmware architecture (Q-Games' "moyou" engine inside
   custom_render_plugin.sprx + spline.elf + particles.elf, firmware
   4.93, as documented in the Nagare/faquino RE notes; full spec and
   the spec->implemented table live in BG_FAITHFUL_REPORT.md).

   This is NOT a sine-ribbon approximation. The pipeline is theirs:
   (1) a 19x19 spring-mass sheet simulation at a fixed 60 Hz (the
       motion is emergent — only the pinned end is sine-driven),
   (2) the analytic FFD deformation field (ffd_shader1) applied to
       the simulated points, then the model/view/projection transform
       to clip-space control points,
   (3) a uniform bicubic B-spline surface (16x16 spans, 128x128
       vertices) evaluated in the vertex shader, lit by the FresLUT
       rim term into its own additive R+G buffer,
   (4) composite over the month backdrop through a per-frame tone
       curve with the -1/16 black offset, then the glare pyramid,
   (5) ~2,049 iridescent flake particles EMITTED FROM THE WAVE'S OWN
       VERTICES, rendered as tumbling flakes + a separate glint pass.
   All render parameters (brightness, fresnel, exposure, model
   rotation, FFD shape) blend between the four time-of-day presets
   (night / yoake / day / higure) on the firmware's 10-key schedule.

   OPT-IN ONLY: assets/interactive-bg.js loads this file and calls
   window.__bgFaithful.render() solely when the page URL carries
   ?bg=webgl or ?bg=faithful. The default renderer is untouched.
   No bubble layer lives here (Darek, Dec 2 17:20 ET: "the bubbles
   can go now too") — wave + particles + backdrop only.

   ROUND 3 (Dec 5, bg-faithful-4): Darek's verdict on the shipping
   builds — "still has the weird bloom spots," "looks more cartoony
   than the real PS3," the real one (his reference image, archived
   as bg-real3-reference.png in the repo root of the round-3
   worktree) "has light in it, and it can layer on top of itself,
   and it's like more beams." Three changes, all graded against
   that image (BG_REAL3_REPORT.md):
   (1) PARTICLES OFF. The reference field is clean; the flake pool
       (incl. the far-defocused discs that read as soft spots) is
       not emitted or drawn in this build. Code retained, inert.
   (2) BACKDROP = THE REFERENCE FIELD. The site palette's migrating
       hues (a saturated violet wash at capture time, luminance
       ~14 vs the reference's ~64) are replaced by fixed constants
       fitted to the reference's deep blue gradient: steel blue at
       the top falling to near-black navy at the bottom. The real
       console holds one month colour all day; the 360 s hue
       migration was a v2 invention and part of the cartoon read.
   (3) WAVE GAIN + TINT. Our surface approximation's m regime runs
       higher than the firmware's (round 2's known divergence), so
       the same shading constants land far dimmer: measured peak
       band row-mean 38.8 vs the reference's 187, near-white
       crossings 0.01% vs 13.8%. WAVE_GAIN rescales the emitted
       light to the reference's range and WAVE_TINT gives the
       light the reference's pale-cyan cast (its beam interiors
       sample (191,255,255)); layering then does what Darek
       pointed at — beams add light where they cross, up to
       near-white, over translucent bodies.
   ===================================================================== */
(function(){
"use strict";
if(window.__bgFaithful) return;

/* ================= parameters (LINE1.mnu base + overrides) =================
   Base set: DAMPING 0.0001, LENGTH 0.306001, TENSION 0.25,
   PERTURBATION 0.0998587, END (0.4, 0.2), FFD SCALE1 (5.67726,
   1.00077, 1), FFD OFFSET (0, -0.469999, 0), ANG axis (-0.994157,
   0.0867576, 0.065364). All day-cycle sets use TIMESTEP 2 and
   POS X -8.2 (base file's TIMESTEP 4 / POS X -7.67933 are not what
   the running XMB blends between). */
var TIMESTEP=2, LENGTH=0.306001, TENSION=0.25, DAMPING=0.0001,
    PERTURBATION=0.0998587, END_Y=0.4, END_Z=0.2,
    SCALE1=[5.67726,1.00077,1], FFD_OFF=[0,-0.469999,0],
    POS=[-8.2,-0.85,-6.40287], /* round 3: Y -1.08844 -> -0.85, band centres mid-frame (see PRESETS note) */
    ANG_AXIS=(function(a){var l=Math.hypot(a[0],a[1],a[2]);return [a[0]/l,a[1]/l,a[2]/l];})([-0.994157,0.0867576,0.065364]);
var PRESETS={
  /* round 3: scale2[1] (FFD vertical gain) is reduced from the
     firmware's 1.27579/1.2 to 0.65/0.62 — a framing calibration:
     on the site's full-bleed canvas the sheet's vertical excursion
     sprawled ~0.30-0.78 of frame height with enclosed dark "eyes"
     in the folds, where the reference band is a ribbon ~0.36-0.60
     whose strands sit close enough to stack light where they
     cross. Compressing the FFD's vertical gain pulls the strands
     into that ribbon and into each other. POS Y likewise moves
     -1.08844 -> -0.85 so the ribbon centres on mid-frame. All
     other values are the firmware's. */
  night: {brightness:0.900000,fresnel:0.520000,mipBias:1.86707,exposure:1.41,white:0.999878,angRot:10.0,   ffdP1:-1.83395,scale2:[3.2,0.62,3.0],       pGlare:0.159705,farFocus:12.8327,farDist:4.09678,sizeMid:0.0536233},
  yoake: {brightness:1.121080,fresnel:0.463044,mipBias:1.86707,exposure:1.10,white:0.999878,angRot:18.1208,ffdP1:-1.34164,scale2:[3.2,0.65,2.88782],   pGlare:0.180536,farFocus:12.0064,farDist:4.02735,sizeMid:0.0536233},
  day:   {brightness:0.701917,fresnel:0.638971,mipBias:1.86707,exposure:1.05,white:0.999878,angRot:18.1208,ffdP1:-1.33509,scale2:[3.2,0.65,2.88782],   pGlare:0.201367,farFocus:12.2008,farDist:4.02735,sizeMid:0.0464771},
  higure:{brightness:1.060000,fresnel:0.501002,mipBias:1.75802,exposure:1.20,white:0.999878,angRot:18.1208,ffdP1:-1.83395,scale2:[3.2,0.62,3.0],       pGlare:0.187480,farFocus:12.6869,farDist:4.02735,sizeMid:0.0464771}
};
/* 10-key schedule: 4 h smoothstep transitions, 2 h holds. */
var KEYS=[[0,"night"],[1,"night"],[5,"yoake"],[7,"yoake"],[11,"day"],[13,"day"],[17,"higure"],[19,"higure"],[23,"night"],[24,"night"]];
/* Round-3 calibration to Darek's reference image (see header). */
var WAVE_GAIN=7.5, WAVE_TINT=[0.92,1.04,0.96];
var pinnedPreset=null, pinnedHours=null;
try{
  var qs=new URLSearchParams(window.location.search);
  var bp=qs.get("bgpreset"); if(bp&&PRESETS[bp]) pinnedPreset=bp;
  var bt=qs.get("bgtime"); if(bt){ var mm=/^(\d{1,2}):(\d{2})$/.exec(bt); if(mm) pinnedHours=(+mm[1])+(+mm[2])/60; }
}catch(e){}
function smooth01(x){ x=x<0?0:(x>1?1:x); return x*x*(3-2*x); }
function presetAt(hours){
  if(pinnedPreset) return PRESETS[pinnedPreset];
  if(pinnedHours!==null) hours=pinnedHours;
  var h=((hours%24)+24)%24, i=0;
  while(i<KEYS.length-2 && h>=KEYS[i+1][0]) i++;
  var A=PRESETS[KEYS[i][1]], B=PRESETS[KEYS[i+1][1]];
  if(KEYS[i][1]===KEYS[i+1][1]) return A;
  var f=smooth01((h-KEYS[i][0])/(KEYS[i+1][0]-KEYS[i][0])), o={}, k;
  for(k in A){ if(typeof A[k]==="number") o[k]=A[k]+(B[k]-A[k])*f; else o[k]=[A[k][0]+(B[k][0]-A[k][0])*f, A[k][1]+(B[k][1]-A[k][1])*f, A[k][2]+(B[k][2]-A[k][2])*f]; }
  return o;
}
function hsl2rgb(h,s,l){
  h=((h%360)+360)%360/360; s/=100; l/=100;
  var f=function(p,q,t){ if(t<0)t+=1; if(t>1)t-=1;
    if(t<1/6)return p+(q-p)*6*t; if(t<1/2)return q; if(t<2/3)return p+(q-p)*(2/3-t)*6; return p; };
  if(s===0) return [l,l,l];
  var q=l<0.5?l*(1+s):l+s-l*s, p=2*l-q;
  return [f(p,q,h+1/3),f(p,q,h),f(p,q,h-1/3)];
}

/* ================= the integer hash (lines + dither family) ================= */
function ihash(n){
  var x=((n<<13)^n)|0;
  var y=(Math.imul(x,(Math.imul(x,x)*15731+789221)|0)+1376312589)|0;
  return 1-((y&0x7fffffff)/1073741824); /* in (-1, 1] */
}

/* ================= (1) the spring-mass sheet =================
   19 lines x 19 points. Point index c runs 0 (free end, x ~ 5.2) to
   18 (pinned anchor, x = 0). Springs tie each point to the points
   1 and 2 steps along its line and 1 and 2 lines across (k x10 for
   the 2-away ties). Noise kicks every velocity every step. Only the
   pinned end is driven, by the END sines at frequencies 11 and 15. */
var N=19, NP=N*N;
var sPos=new Float32Array(NP*3), sPrev=new Float32Array(NP*3),
    sVel=new Float32Array(NP*3), sOut=new Float32Array(NP*3);
var simClock=0, simClockC=0, simT=0, noiseCtr=0, simStepsTotal=0;
function pinY(r,t){ return END_Y*(0.5*Math.sin(11*(r/19+t))+0.5); }
function pinZ(r,t){ return END_Z*0.5*(Math.cos(15*(r/19+t))+1); }
function simReset(){
  for(var r=0;r<N;r++) for(var c=0;c<N;c++){
    var i=(r*N+c)*3, fx=(18-c)/18;
    sPos[i]  =(18-c)*0.29;
    sPos[i+1]=pinY(r,0)*(0.35+0.65*fx)+(r-9)*0.02;
    sPos[i+2]=(r-9)*0.29+pinZ(r,0)*(0.35+0.65*fx);
    sVel[i]=sVel[i+1]=sVel[i+2]=0;
  }
  sPrev.set(sPos); sOut.set(sPos);
  simClock=0; simClockC=0; simT=0; noiseCtr=0;
}
function spring(i,j,L,k){
  var dx=sPos[j]-sPos[i], dy=sPos[j+1]-sPos[i+1], dz=sPos[j+2]-sPos[i+2];
  var d=Math.sqrt(dx*dx+dy*dy+dz*dz); if(d<1e-9) return;
  var f=(d-L)*k/d;
  sVel[i]+=dx*f; sVel[i+1]+=dy*f; sVel[i+2]+=dz*f;
  sVel[j]-=dx*f; sVel[j+1]-=dy*f; sVel[j+2]-=dz*f;
}
function simStep(){
  simClock+=TIMESTEP*0.0001; simClockC+=TIMESTEP*0.0001;
  if(simClock>10){ simClock-=10; ffdCrossPending=true; }
  var r,c,i,j;
  for(r=0;r<N;r++) for(c=0;c<N;c++){
    i=(r*N+c)*3;
    if(c+1<N) spring(i,i+3,LENGTH,TENSION);
    if(c+2<N) spring(i,i+6,2*LENGTH,10*TENSION);
    if(r+1<N) spring(i,i+N*3,LENGTH,TENSION);
    if(r+2<N) spring(i,i+2*N*3,2*LENGTH,10*TENSION);
  }
  for(i=0;i<NP;i++){
    j=i*3; noiseCtr++;
    sVel[j]  +=PERTURBATION*ihash(noiseCtr);
    sVel[j+1]+=PERTURBATION*ihash(noiseCtr+1000003);
    sVel[j+2]+=PERTURBATION*ihash(noiseCtr+2000003);
  }
  var dtI=TIMESTEP*0.0001, dmp=DAMPING*TIMESTEP;
  for(j=0;j<NP*3;j++){ sPos[j]+=sVel[j]*dtI; sVel[j]-=sVel[j]*dmp; }
  if(simClock<simT-5) simT-=10;
  simT+=(simClock-simT)*0.1;
  for(r=0;r<N;r++){
    sVel[(r*N)*3]+=TIMESTEP*0.02; /* first point: outward pull */
    i=(r*N+18)*3;
    sPos[i]=0; sPos[i+1]=pinY(r,simT); sPos[i+2]=pinZ(r,simT);
    sVel[i]=sVel[i+1]=sVel[i+2]=0;
  }
  simStepsTotal++;
}
/* anchor widening s(x), FFD PARAM 1 per preset */
function anchorScale(x,P){
  var u=(x-P)/5; u=u<0?0:(u>1?1:u); var ss=u*u*(3-2*u);
  return 1.3-Math.cos((x-P)*Math.PI/2)*(1-ss);
}

/* ================= (2) FFD lattice (ffd_shader1) + tricubic warp =================
   The firmware draws the analytic field below into a 128x1 target
   (the 8x4x4 base lattice, X=i/8, Y=j/4, Z=k/4), reads it back a
   frame late, scales by FFD SCALE1, adds FFD OFFSET, and expands it
   to an 11x7x7 lattice (indices -1.. clamped to the edges). The SPU
   then warps each point: u = (p - OFFSET)/SCALE1, q = clamp(u,
   0, 0.999) x (8,4,4), and the result is (u + tricubic B-spline sum
   of the 64 lattice points around the cell) x FFD SCALE2. The
   lattice holds displacements. We run the same chain on CPU (361
   points x 64 taps is trivial); the only omission is the 1-frame
   readback delay, which is invisible. At the clock wrap (T past
   100, ~14 min) the firmware crossfades old/new lattices over 200
   frames — implemented here with the same share/smoothstep rule. */
function ffdField(X,Z,T,out){
  out[0]=1.3*X*X+0.2*X-0.15;
  out[1]=0.24*(Math.tanh(X-0.5)+1)*(Math.sin(2*T)+3)*Math.exp(-0.0001*T)*Math.sin(7.85*X-2.5*T-1.25)
        -Math.sin(0.25*T)/2
        +Math.exp(-50*Math.pow(X-0.833333*(Math.sin(0.1*T)+0.2),2))
        +Math.sin(T-6.28*Z)/8;
}
var LATN=11*7*7, latNew=new Float32Array(LATN*3), latOld=new Float32Array(LATN*3),
    latUse=new Float32Array(LATN*3), ffdShare=0, ffdCrossPending=false;
var latCore=new Float32Array(8*4*4*3), ffdTmp=[0,0];
function buildLattice(T,out){
  var i,j,k;
  for(k=0;k<4;k++) for(j=0;j<4;j++) for(i=0;i<8;i++){
    ffdField(i/8,k/4,T,ffdTmp);
    var o=(k*4*8+j*8+i)*3;
    latCore[o]  =ffdTmp[0]*SCALE1[0]+FFD_OFF[0];
    latCore[o+1]=ffdTmp[1]*SCALE1[1]+FFD_OFF[1];
    latCore[o+2]=0; /* fpo z = 0, OFFSET z = 0 */
  }
  for(k=0;k<7;k++) for(j=0;j<7;j++) for(i=0;i<11;i++){
    var ci=i-1; ci=ci<0?0:(ci>7?7:ci);
    var cj=j-1; cj=cj<0?0:(cj>3?3:cj);
    var ck=k-1; ck=ck<0?0:(ck>3?3:ck);
    var a=(k*7*11+j*11+i)*3, b=(ck*4*8+cj*8+ci)*3;
    out[a]=latCore[b]; out[a+1]=latCore[b+1]; out[a+2]=latCore[b+2];
  }
}
function updateLattice(){
  var T=(simClockC*10)%100;
  buildLattice(T,latNew);
  if(ffdCrossPending){ ffdShare=1; ffdCrossPending=false; }
  if(ffdShare>0){
    buildLattice(T+100,latOld);
    var al=smooth01(ffdShare), n=LATN*3, i;
    for(i=0;i<n;i++) latUse[i]=latNew[i]+(latOld[i]-latNew[i])*al;
    ffdShare=Math.max(0,ffdShare-0.005);
  } else {
    latUse.set(latNew);
  }
}
var ffdOut=[0,0,0];
function ffdPoint(x,y,z,P){
  var ux=(x-FFD_OFF[0])/SCALE1[0], uy=(y-FFD_OFF[1])/SCALE1[1], uz=(z-FFD_OFF[2])/SCALE1[2];
  var qx=Math.min(Math.max(ux,0),0.999)*8, qy=Math.min(Math.max(uy,0),0.999)*4, qz=Math.min(Math.max(uz,0),0.999)*4;
  var cx=Math.floor(qx), cy=Math.floor(qy), cz=Math.floor(qz);
  var bx=bsBasis(qx-cx), by=bsBasis(qy-cy), bz=bsBasis(qz-cz);
  var sx=0, sy=0, sz=0, i,j,k;
  for(k=0;k<4;k++) for(j=0;j<4;j++) for(i=0;i<4;i++){
    var o=((cz+k)*7*11+(cy+j)*11+(cx+i))*3, w=bx[i]*by[j]*bz[k];
    sx+=w*latUse[o]; sy+=w*latUse[o+1]; sz+=w*latUse[o+2];
  }
  ffdOut[0]=(ux+sx)*P.scale2[0];
  ffdOut[1]=(uy+sy)*P.scale2[1];
  ffdOut[2]=(uz+sz)*P.scale2[2];
  return ffdOut;
}

/* ================= control points: world + clip ================= */
var cpWorld=new Float32Array(NP*3);   /* after anchor scale + FFD, model space */
var cpWorldW=new Float32Array(NP*3);  /* world space: R * cpWorld + POS (the firmware's particle space) */
var modelR=null;                      /* rotation rows saved by buildMVP */
var cpClip=new Float32Array(NP*4);    /* after MVP, homogeneous clip space */
var mvp=new Float32Array(16);         /* row-major 4x4, clip = M * [x y z 1] */
function buildMVP(aspect,preset){
  var th=preset.angRot*Math.PI/180, co=Math.cos(th), si=Math.sin(th),
      ax=ANG_AXIS[0], ay=ANG_AXIS[1], az=ANG_AXIS[2], ic=1-co;
  var R=[co+ax*ax*ic,      ax*ay*ic-ax*0-az*si,  ax*az*ic+ay*si,
         ay*ax*ic+az*si,  co+ay*ay*ic,          ay*az*ic-ax*si,
         az*ax*ic-ay*si,  az*ay*ic+ax*si,       co+az*az*ic];
  modelR=R;
  /* M = translate(POS) * R ; V = translate(0,0,-2) ; P as documented.
     Combined W = P * V * M applied on CPU. */
  var fx=2.00569/Math.max(aspect,0.05), fy=2.00569;
  /* world -> view: v = R*p + POS + (0,0,-2) */
  var tx=POS[0], ty=POS[1], tz=POS[2]-2;
  /* clip.x = fx * v.x ; clip.y = fy * v.y ;
     clip.z = -1.0002 * v.z + 1.80038 * 1 ... using the documented
     MVP rows with w: clip.z = -1.0002*v.z + (-1)*? — expand P*V:
     row2 = (0,0,-1.0002, 1.80038) applied to view pos (v,1) where the
     1.80038 already contains the view translation; so build the full
     4x4 in view terms: */
  mvp[0]=fx*R[0]; mvp[1]=fx*R[1]; mvp[2]=fx*R[2]; mvp[3]=fx*tx;
  mvp[4]=fy*R[3]; mvp[5]=fy*R[4]; mvp[6]=fy*R[5]; mvp[7]=fy*ty;
  /* clip.z = -1.0002*v.z + 1.80038*1 - but v.z already includes -2;
     the documented rows are for P*V acting on world pos directly:
     clip.z = -1.0002*(R*p+POS).z + 1.80038, clip.w = -1*(R*p+POS).z + 2 */
  mvp[8]=-1.0002*R[6]; mvp[9]=-1.0002*R[7]; mvp[10]=-1.0002*R[8]; mvp[11]=-1.0002*POS[2]+1.80038;
  mvp[12]=-R[6];       mvp[13]=-R[7];       mvp[14]=-R[8];       mvp[15]=-POS[2]+2;
  /* rows 0/1 must likewise use POS (not POS+(0,0,-2)): */
  mvp[3]=fx*POS[0]; mvp[7]=fy*POS[1];
}
function buildControlPoints(src,preset){
  updateLattice();
  var r,c,i,j;
  for(r=0;r<N;r++) for(c=0;c<N;c++){
    i=(r*N+c)*3; j=(r*N+c);
    var x=src[i], y=src[i+1], z=src[i+2];
    var s=anchorScale(x,preset.ffdP1);
    var w=ffdPoint(x,y*s,z*s,preset);
    cpWorld[j*3]=w[0]; cpWorld[j*3+1]=w[1]; cpWorld[j*3+2]=w[2];
    /* world space for the particle system: on the console, emission
       reads the wave vertices converted back to world space (inverse
       camera), so particles live downstream of the model transform.
       Feeding the emitter model-space points instead puts the dust
       field in the sheet's local frame — most of it lands behind or
       beside the camera and the near-camera fraction renders as huge
       defocused discs (measured, bg-realism lane: 665/2037 behind
       the camera, on-screen quad heights p50 12 px / p99 58 px at
       720p, vs the console's 1-4 px specks in the wave slab). */
    if(modelR){
      cpWorldW[j*3]  =modelR[0]*w[0]+modelR[1]*w[1]+modelR[2]*w[2]+POS[0];
      cpWorldW[j*3+1]=modelR[3]*w[0]+modelR[4]*w[1]+modelR[5]*w[2]+POS[1];
      cpWorldW[j*3+2]=modelR[6]*w[0]+modelR[7]*w[1]+modelR[8]*w[2]+POS[2];
    }
  }
  for(j=0;j<NP;j++){
    var X=cpWorld[j*3], Y=cpWorld[j*3+1], Z=cpWorld[j*3+2], k=j*4;
    cpClip[k]  =mvp[0]*X+mvp[1]*Y+mvp[2]*Z+mvp[3];
    cpClip[k+1]=mvp[4]*X+mvp[5]*Y+mvp[6]*Z+mvp[7];
    cpClip[k+2]=mvp[8]*X+mvp[9]*Y+mvp[10]*Z+mvp[11];
    cpClip[k+3]=mvp[12]*X+mvp[13]*Y+mvp[14]*Z+mvp[15];
  }
}
/* CPU mirror of the surface in WORLD space (decimated 32x32 of the
   128x128 grid) — the particle emitter samples births from here, as
   the firmware emits from world-space wave vertices. */
var MIR=32, mirCur=new Float32Array(MIR*MIR*3), mirPrev=new Float32Array(MIR*MIR*3);
function bsBasis(t){
  var t2=t*t, t3=t2*t;
  return [(1-3*t+3*t2-t3)/6,(4-6*t2+3*t3)/6,(1+3*t+3*t2-3*t3)/6,t3/6];
}
function buildMirror(){
  mirPrev.set(mirCur);
  var gx,gy;
  for(gy=0;gy<MIR;gy++) for(gx=0;gx<MIR;gx++){
    var ix=Math.round(gx*(127/(MIR-1))), iy=Math.round(gy*(127/(MIR-1)));
    var sx=(ix/8)|0, sy=(iy/8)|0;
    var bx=bsBasis((ix-sx*8)*(16/127)), by=bsBasis((iy-sy*8)*(16/127));
    var px=0,py=0,pz=0,a,b,ci;
    for(b=0;b<4;b++) for(a=0;a<4;a++){
      ci=((sy+b)*N+(sx+a))*3;
      var w=bx[a]*by[b];
      px+=w*cpWorldW[ci]; py+=w*cpWorldW[ci+1]; pz+=w*cpWorldW[ci+2];
    }
    var o=(gy*MIR+gx)*3;
    mirCur[o]=px; mirCur[o+1]=py; mirCur[o+2]=pz;
  }
}

/* ================= (5) particles — emitted from the wave =================
   Pool 2,049 (1,024 under the mobile guard). Emission is PPU-side
   in the firmware, from the wave's own 128x128 vertices; we sample
   from the CPU mirror (32x32 decimation of the same surface — the
   birth distribution is identical, positions are the surface's).
   Bursts: p=0.479115 per step x 16 vertices. Sweeps: 6% per step
   start a walk along a line birthing 100+80r over its length.
   Birth velocity: cone 51.8695 deg around the vertex velocity
   (reversed with p=0.173899), speed max(sqrt(|v|*0.19*(1+0.282567r)),
   0.15064), z flattened (zscale 0). Aging 0.00285223*(1+-0.493) ->
   life 235-692 steps. Update per particles.elf: flow grid + a
   per-particle CONSTANT noise vector (the firmware reseeds its
   LCGs every frame, so particle k gets the same vector every
   frame — we precompute the sequence once), friction 0.030551,
   spin omega=(sin 2pi*0.37L, cos 2pi*0.17L, cos 2pi*0.31L), and
   orientation is inherited from the slot's previous particle. */
var POOL=2049;
var pPos=new Float32Array(POOL*3), pVel=new Float32Array(POOL*3),
    pQuat=new Float32Array(POOL*4), pLife=new Float32Array(POOL),
    pAge=new Float32Array(POOL), pNoise=new Float32Array(POOL*3),
    pFree=[], pAlive=0;
var flowGrid=new Float32Array(32*16*2);
var ib32=new Int32Array(1), fb32=new Float32Array(ib32.buffer);
function lcgValue(s){ ib32[0]=(0x40000000|(s>>>9))|0; return fb32[0]-3; }
function particlesReset(poolSize){
  POOL=poolSize;
  pFree.length=0; pAlive=0;
  var s1=0x98756161, s2=0x21324889, s3=0x82181158, i;
  for(i=0;i<POOL;i++){
    pLife[i]=-1; pAge[i]=0.00285223;
    pQuat[i*4]=0; pQuat[i*4+1]=0; pQuat[i*4+2]=0; pQuat[i*4+3]=1;
    s1=Math.imul(s1,16807); s2=Math.imul(s2,16807); s3=Math.imul(s3,16807);
    pNoise[i*3]=lcgValue(s1>>>0); pNoise[i*3+1]=lcgValue(s2>>>0); pNoise[i*3+2]=lcgValue(s3>>>0);
    pFree.push(POOL-1-i);
  }
}
function spawnParticle(wx,wy,wz,vx,vy,vz){
  if(!pFree.length) return;
  /* Round 2 correction 4: births only inside the console mesh's
     world shell. Our surface approximation spans a much larger
     volume than the console's mesh (measured with faquino's wave
     port run headless: his mesh spans world z [-8.99,-4.41],
     y [-1.39,+1.75]; our mirror spans z [-12.4,+0.2], y
     [-3.2,+1.9]). The firmware emitter samples ITS mesh, so it
     never births at z > -4.4 (the near-camera flakes that
     rendered as huge soft discs) or z < -9 (the deep far discs).
     Gate our mirror births to the same shell; the drift then
     matches too, since the pool starts where his starts. */
  if(wz<-9.2||wz>-4.2||wy<-1.6||wy>1.95) return;
  var i=pFree.pop(), o=i*3;
  pPos[o]=wx; pPos[o+1]=wy; pPos[o+2]=wz;
  /* cone around the vertex velocity, z flattened */
  var sp=Math.sqrt(vx*vx+vy*vy+vz*vz);
  var speed=Math.max(Math.sqrt(sp*0.19*(1+0.282567*Math.random())),0.15064);
  var ax=vx, ay=vy, az=vz, al=Math.sqrt(ax*ax+ay*ay+az*az);
  if(al<1e-6){ ax=0; ay=1; az=0; al=1; }
  ax/=al; ay/=al; az/=al;
  if(Math.random()<0.173899){ ax=-ax; ay=-ay; az=-az; }
  var th=Math.random()*51.8695*Math.PI/180, ph=Math.random()*Math.PI*2;
  /* orthonormal basis around the axis */
  var ux=-ay, uy=ax, uz=0, ul=Math.sqrt(ux*ux+uy*uy);
  if(ul<1e-4){ ux=1; uy=0; uz=0; ul=1; }
  ux/=ul; uy/=ul;
  var wx2=ay*uz-az*uy, wy2=az*ux-ax*uz, wz2=ax*uy-ay*ux;
  var ct=Math.cos(th), st=Math.sin(th);
  var dx=ax*ct+(ux*Math.cos(ph)+wx2*Math.sin(ph))*st;
  var dy=ay*ct+(uy*Math.cos(ph)+wy2*Math.sin(ph))*st;
  var dz=az*ct+(uz*Math.cos(ph)+wz2*Math.sin(ph))*st;
  dz*=0; /* emit vel zscale = 0: births flattened to the screen plane */
  var dl=Math.sqrt(dx*dx+dy*dy+dz*dz)||1;
  pVel[o]=dx/dl*speed; pVel[o+1]=dy/dl*speed; pVel[o+2]=dz/dl*speed;
  pLife[i]=0;
  pAge[i]=Math.max(0.001, 0.00285223*(1+0.493003*(Math.random()*2-1)));
  /* orientation inherited from the slot's previous particle (quat untouched) */
  pAlive++;
}
var sweep=null;
function emitStep(){
  var i, n;
  if(Math.random()<0.479115){
    n=16;
    for(i=0;i<n;i++){
      var gx=(Math.random()*MIR)|0, gy=(Math.random()*MIR)|0, o=(gy*MIR+gx)*3;
      var mx=mirCur[o]-mirPrev[o], my=mirCur[o+1]-mirPrev[o+1], mz=mirCur[o+2]-mirPrev[o+2];
      if(mx*mx+my*my+mz*mz<1e-8) continue; /* vertex moved < 0.0001: no birth */
      spawnParticle(mirCur[o],mirCur[o+1],mirCur[o+2],mx,my,mz);
    }
  }
  if(!sweep && Math.random()<0.06){
    sweep={ gx:(Math.random()*MIR)|0, gy:(Math.random()*MIR)|0, left:100+80*Math.random(), tick:0 };
  }
  if(sweep){
    sweep.tick++;
    if(sweep.tick%2===0){
      var o2=(sweep.gy*MIR+sweep.gx)*3;
      var vx=mirCur[o2]-mirPrev[o2], vy=mirCur[o2+1]-mirPrev[o2+1], vz=mirCur[o2+2]-mirPrev[o2+2];
      var births=Math.min(3,Math.ceil(sweep.left/40));
      for(i=0;i<births;i++) spawnParticle(mirCur[o2],mirCur[o2+1],mirCur[o2+2],vx,vy,vz);
      sweep.left-=births;
      sweep.gx--;
      if(sweep.gx<0||sweep.left<=0) sweep=null;
    }
  }
}
var PDT=0.0088883; /* PARTICLES.mnu delta time */
var PARTICLES_ON=false; /* round 3: see header — clean reference field */
function particleStep(){
  if(!PARTICLES_ON) return;
  emitStep();
  var i, o, liveN=0;
  /* flow grid decay (written by pointer stir — the web's analogue
     of the firmware's icon wind / D-pad input) */
  for(i=0;i<flowGrid.length;i++) flowGrid[i]*=0.985;
  for(i=0;i<POOL;i++){
    if(pLife[i]<0) continue;
    o=i*3;
    pLife[i]+=pAge[i];
    var x=pPos[o], y=pPos[o+1], z=pPos[o+2];
    if(pLife[i]>=0.99999 || x<-10||x>10||y<-10||y>10||z<-12||z>7){
      pLife[i]=-1; pFree.push(i); pAlive--; continue;
    }
    /* flow grid sample, bilinear over x[-8,8] y[-5,5] */
    var fx=0, fy=0;
    var gu=(x+8)/16*31, gv=(y+5)/10*15;
    if(gu>=0&&gu<31&&gv>=0&&gv<15){
      var g0x=Math.floor(gu), g0y=Math.floor(gv), tx=gu-g0x, ty=gv-g0y, gi;
      var s00=flowGrid[(g0y*32+g0x)*2], s01=flowGrid[(g0y*32+g0x+1)*2],
          s10=flowGrid[((g0y+1)*32+g0x)*2], s11=flowGrid[((g0y+1)*32+g0x+1)*2];
      fx=(s00*(1-tx)+s01*tx)*(1-ty)+(s10*(1-tx)+s11*tx)*ty;
      var t00=flowGrid[(g0y*32+g0x)*2+1], t01=flowGrid[(g0y*32+g0x+1)*2+1],
          t10=flowGrid[((g0y+1)*32+g0x)*2+1], t11=flowGrid[((g0y+1)*32+g0x+1)*2+1];
      fy=(t00*(1-tx)+t01*tx)*(1-ty)+(t10*(1-tx)+t11*tx)*ty;
    }
    /* Round 2 correction 3 (the dust fix): the Brownian force is
       NOT a per-slot constant. In the firmware task (faquino's
       particles-reverse.js runTask) the three noise generators
       RESEED every step and the k-th LIVE particle takes the k-th
       draw, so a particle's force is re-drawn every time a death
       below it in slot order shifts its live index - in steady
       state every step or two. The drift is therefore a random
       walk that keeps the pool inside the birth slab (reference
       simulation census: distance-to-eye never past 12, world y
       never past +2). Round 1 fixed the draw per slot forever,
       making the drift ballistic: the pool spread over the whole
       life box and the frame filled with large defocused discs
       far from the wave. pNoise holds the draw sequence itself
       (filled in order at reset); index it by live position. */
    var Fx=fx+pNoise[liveN*3]*0.225311, Fy=fy+pNoise[liveN*3+1]*0.225311-6.8e-05, Fz=pNoise[liveN*3+2]*0.225311;
    liveN++;
    pVel[o]  +=(Fx-0.030551*pVel[o])*PDT;
    pVel[o+1]+=(Fy-0.030551*pVel[o+1])*PDT;
    pVel[o+2]+=(Fz-0.030551*pVel[o+2])*PDT;
    pPos[o]+=pVel[o]*PDT; pPos[o+1]+=pVel[o+1]*PDT; pPos[o+2]+=pVel[o+2]*PDT;
    /* spin: q += 1/2 (omega (x) q) (2.74/60), renormalised */
    var L=pLife[i];
    var wx=Math.sin(2*Math.PI*0.37*L), wy=Math.cos(2*Math.PI*0.17*L), wz=Math.cos(2*Math.PI*0.31*L);
    var qx=pQuat[i*4], qy=pQuat[i*4+1], qz=pQuat[i*4+2], qw=pQuat[i*4+3];
    var hs=0.5*2.74/60;
    var nx=qw*wx+qy*wz-qz*wy, ny=qw*wy+qz*wx-qx*wz, nz=qw*wz+qx*wy-qy*wx, nw=-(qx*wx+qy*wy+qz*wz);
    qx+=nx*hs; qy+=ny*hs; qz+=nz*hs; qw+=nw*hs;
    var ql=Math.sqrt(qx*qx+qy*qy+qz*qz+qw*qw)||1;
    pQuat[i*4]=qx/ql; pQuat[i*4+1]=qy/ql; pQuat[i*4+2]=qz/ql; pQuat[i*4+3]=qw/ql;
  }
}
function particleAlpha(L){
  return Math.min(L,0.02)*50*(1-Math.max(L-0.94,0)*16.6667);
}
/* pointer stir -> flow grid (icon-wind analogue) */
var lastPtr=null;
window.addEventListener("pointermove",function(e){
  if(lastPtr){
    var dx=e.clientX-lastPtr[0], dy=e.clientY-lastPtr[1];
    var nx=(e.clientX/Math.max(1,window.innerWidth))*2-1, ny=(e.clientY/Math.max(1,window.innerHeight))*2-1;
    var gx=Math.round((nx*8+8)/16*31), gy=Math.round((( -ny*5)+5)/10*15);
    if(gx>=0&&gx<32&&gy>=0&&gy<16){
      var gi=(gy*32+gx)*2, s=0.02;
      flowGrid[gi]+=dx*s; flowGrid[gi+1]+=-dy*s;
    }
  }
  lastPtr=[e.clientX,e.clientY];
});

/* ================= GL state ================= */
var glCanvas=document.createElement("canvas"), gl=null, glFailed=false, glReady=false;
var PROG={}, FBO={}, cpTex=null, fresTex=null, surfVAO=null, fsVAO=null, pVAO=null, pInstBuf=null;
var surfSamples=8, surfN=128, lastPreset=null, lastDraws=0, frameCount=0, frameMsEMA=0;
var MAXPOOL=2049;
var instData=new Float32Array(MAXPOOL*8);
function sh(gl,type,src){
  var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){ /* console */ if(window.console) console.warn("bg-faithful shader:",gl.getShaderInfoLog(s)); gl.deleteShader(s); return null; }
  return s;
}
function prog(vs,fs){
  var p=gl.createProgram(), a=sh(gl,gl.VERTEX_SHADER,vs), b=sh(gl,gl.FRAGMENT_SHADER,fs);
  if(!a||!b) return null;
  gl.attachShader(p,a); gl.attachShader(p,b); gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){ if(window.console) console.warn("bg-faithful link:",gl.getProgramInfoLog(p)); return null; }
  var o={p:p,u:{}};
  var nu=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
  for(var i=0;i<nu;i++){ var inf=gl.getActiveUniform(p,i); o.u[inf.name]=gl.getUniformLocation(p,inf.name); }
  return o;
}
function makeTarget(w,h){
  var tex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  var fbo=gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
  var ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  return {tex:tex,fbo:fbo,w:w,h:h,ok:ok};
}
var FS_VS="#version 300 es\nlayout(location=0) in vec2 aP; out vec2 vUv; void main(){ vUv=aP*0.5+0.5; gl_Position=vec4(aP,0.0,1.0); }";
var DITH_GLSL="uint ihashf(uint n){ n=(n<<13u)^n; return n*(n*n*15731u+789221u)+1376312589u; }\nfloat dithf(vec2 p,float fr){ uint n=uint(p.x)+uint(p.y)*32u+uint(fr)*7919u; return float(ihashf(n)&7u)/7.0; }\n";
var IRID_GLSL="vec3 iridf(vec2 nv){ float s=fract((nv.x+nv.y)*0.85+length(nv)*0.35); return 0.5+0.5*cos(6.28318*(s*vec3(0.92,0.85,0.75)+vec3(0.02,0.10,0.30))); }\n";
function initGL(){
  if(glReady) return true;
  if(glFailed) return false;
  try{
    gl=glCanvas.getContext("webgl2",{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:"low-power"});
  }catch(e){ gl=null; }
  if(!gl){ glFailed=true; return false; }
  if(!(gl.getExtension("EXT_color_buffer_float")||gl.getExtension("EXT_color_buffer_half_float"))){ glFailed=true; return false; }
  var mobile=window.innerWidth<640;
  surfSamples=mobile?6:8; surfN=16*surfSamples;
  particlesReset(mobile?1024:2049);
  simReset();
  /* ---- FresLUT: 512x1, red = rim weight, green = 255 throughout.
     Round 1 generated the red channel from the dossier's three
     anchors (0 to texel 14, peak 252 at 29, gone by 115) with a
     smoothstep rise and a QUADRATIC fall — at texel 58 that fall
     still carries 0.44 and at 77 it carries 0.20. The actual
     freslut1.tga, fitted by faquino to 1.6% (Nagare repo,
     ps3xmbwave/spline.js FRESNEL_KNOTS), falls far faster: 0.153
     at 58, 0.035 at 77, 0 at 120. Our fat tail lit a wide band of
     the sheet around every fold — broad soft ribbons instead of
     the console's thin crest strings (Darek, Dec 3: "wisps need
     to be more stringy"). The table below is a Catmull-Rom curve
     through faquino's knots, the same construction his port uses. */
  var FRES_KNOTS=[[0,0],[14,0],[17,0.031],[19,0.133],[21,0.349],[22,0.486],[24,0.753],[26,0.922],[29,0.988],[32,0.953],[34,0.89],[36,0.796],[38,0.698],[43,0.482],[48,0.329],[58,0.153],[77,0.035],[120,0],[511,0]];
  var lut=new Uint8Array(512*4), x;
  for(x=0;x<512;x++){
    var j=0;
    while(j<FRES_KNOTS.length-2 && x>FRES_KNOTS[j+1][0]) j++;
    var t=(x-FRES_KNOTS[j][0])/(FRES_KNOTS[j+1][0]-FRES_KNOTS[j][0]);
    var p0=FRES_KNOTS[Math.max(j-1,0)][1], p1=FRES_KNOTS[j][1],
        p2=FRES_KNOTS[j+1][1], p3=FRES_KNOTS[Math.min(j+2,FRES_KNOTS.length-1)][1];
    var v=0.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t*t*t);
    v=v<0?0:(v>1?1:v);
    lut[x*4]=Math.round(255*v); lut[x*4+1]=255; lut[x*4+2]=0; lut[x*4+3]=255;
  }
  fresTex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,fresTex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,512,1,0,gl.RGBA,gl.UNSIGNED_BYTE,lut);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  /* ---- control point texture ---- */
  cpTex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,cpTex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,19,19,0,gl.RGBA,gl.FLOAT,cpClip);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  /* ---- programs ---- */
  PROG.wave=prog(
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 aGrid; uniform sampler2D uCP; uniform float uSamples,uMipBias,uGridN;\n"+
    "out float vM; out float vLut; out float vFade;\n"+
    "vec4 bs(float t){ float t2=t*t,t3=t2*t; return vec4((1.0-3.0*t+3.0*t2-t3)/6.0,(4.0-6.0*t2+3.0*t3)/6.0,(1.0+3.0*t+3.0*t2-3.0*t3)/6.0,t3/6.0); }\n"+
    "vec4 dbs(float t){ float t2=t*t; return vec4((-3.0+6.0*t-3.0*t2)/6.0,(-12.0*t+9.0*t2)/6.0,(3.0+6.0*t-9.0*t2)/6.0,(3.0*t2)/6.0); }\n"+
    "float fadef(float i){ return min(1.0,10.0*min(i,127.0-i)/127.0); }\n"+
    "void main(){\n"+
    " int ix=int(aGrid.x+0.5), iy=int(aGrid.y+0.5); int sp=int(uSamples);\n"+
    " int sx=ix/sp, sy=iy/sp;\n"+
    " float tx=float(ix-sx*sp)*(16.0/127.0), ty=float(iy-sy*sp)*(16.0/127.0);\n"+
    " vec4 bx=bs(tx), by=bs(ty), dbx=dbs(tx), dby=dbs(ty);\n"+
    " vec4 P=vec4(0.0), dX=vec4(0.0), dY=vec4(0.0);\n"+
    " for(int j=0;j<4;j++) for(int i=0;i<4;i++){\n"+
    "   vec4 cp=texelFetch(uCP,ivec2(sx+i,sy+j),0);\n"+
    "   P+=bx[i]*by[j]*cp; dX+=dbx[i]*by[j]*cp; dY+=bx[i]*dby[j]*cp;\n"+
    " }\n"+
    /* lines1.vpo's m is NOT a pure angle term: m = |e . N| / |pos|
       x MIPMAP BIAS with N the UNNORMALISED cross product of the
       surface derivatives — |N| is the cell's on-screen size, which
       is what makes the brightness term die where the sheet
       stretches and the rim term sweep as folds compress. Round 1
       normalised N before the dot, flattening m into an angle-only
       term (its "captured medians" defence compared the wrong
       percentiles). faquino's re-authored vpo (checked against the
       RPCS3 decompilation) uses the raw normal for m and the
       normalised one only for the LUT coordinate |e.n| x m. */
    " float invLen=1.0/max(length(P.xyz),1e-6);\n"+
    " vec3 e=P.xyz*invLen;\n"+
    " vec3 N=cross(dY.xyz,dX.xyz);\n"+
    " float m=abs(dot(e,N))*invLen*uMipBias;\n"+
    " vec3 n=N/max(length(N),1e-12);\n"+
    " vM=m; vLut=abs(dot(e,n))*m;\n"+
    " float sc=127.0/(uGridN-1.0);\n"+
    " vFade=fadef(aGrid.x*sc)*fadef(aGrid.y*sc);\n"+
    " gl_Position=P;\n}",
    "#version 300 es\nprecision highp float;\n"+
    "uniform sampler2D uFres; uniform float uFresnel,uBrightness,uGain;\n"+
    "in float vM; in float vLut; in float vFade; out vec4 o;\n"+
    /* _Stripes is a 16x4 runtime-generated texture; with THINNESS=1
       only its x=0 column is ever read, and that column's four rows
       are 127, 5, 0, 0 (of 255) — the generation formula is
       reproduced byte-exact in faquino's port. The fragment samples
       it at v=m with LINEAR filtering and CLAMP_TO_EDGE, so s(m) is
       the piecewise-linear read below. Round 1's smooth
       reconstruction (deviation 4) put 0.10 at m=0.25 where the
       texture reads 0.259, and trailed light out to m=0.6 where
       the texture is already 0 past 0.625's row centre. */
    "float stripeS(float m){\n"+
    " if(m<=0.125) return 127.0/255.0;\n"+
    " if(m<0.375) return mix(127.0/255.0,5.0/255.0,(m-0.125)/0.25);\n"+
    " if(m<0.625) return mix(5.0/255.0,0.0,(m-0.375)/0.25);\n"+
    " return 0.0;\n}\n"+
    "void main(){\n"+
    " float f=texture(uFres,vec2(clamp(vLut,0.0,1.0),0.5)).r;\n"+
    " float light=(uFresnel*vM*f+uBrightness*vM*stripeS(vM))*vFade*uGain;\n"+
    " o=vec4(light,0.0,0.0,1.0);\n}");
  PROG.comp=prog(FS_VS,
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 vUv; uniform sampler2D uWave;\n"+
    "uniform vec3 uDayTop,uDayBot,uNightTop,uNightBot,uNDayTop,uNDayBot,uNNightTop,uNNightBot,uWaveTint;\n"+
    "uniform float uExposure,uWhite,uNightDay,uDayClock,uMonthTime,uFrame;\n"+
    "out vec4 o;\n"+DITH_GLSL+
    "float dayWin(float c){ return 0.5*(1.0+tanh(0.005*(c-600.0)))*0.5*(1.0+tanh(0.005*(1800.0-c))); }\n"+
    /* back_colours0's two glows are a scalar VALUE light, not added
       colour: each clock's light is (glow + 0.6) multiplying its
       texture's value, glow = 0.2 broad + 0.19 small from the
       documented program (faquino's re-authoring, checked against
       the decompilation to float precision). The broad one hugs
       the bottom edge (centre y=0.05, widest at clock 1200); the
       small one orbits an ellipse whose centre is off-frame most
       of the day (x amplitude 0.8) and crosses the top at noon.
       Frame-mean of (0.6+glow) over all clocks is 0.633-0.679, so
       the /0.65 normaliser preserves the levels round 1 fitted
       while the local lift peaks at only ~1.23x. Round 1 instead
       ADDED a saturated palette colour at 0.55/0.75 amplitude,
       centred mid-frame — up to ~0.33 of foreign-hued luminance
       in one patch. That was Darek's "big gloomy light sources"
       (Dec 3): the console has none. */
    "float bgGlow(float clock,vec2 uv){\n"+
    " float a=(clock-600.0)*3.14159265/1200.0;\n"+
    " float dx=uv.x-0.5-0.4*cos(a);\n"+
    " float broad=4.0*(uv.y-0.05)*(uv.y-0.05)+dx*dx/(1.0+exp(-0.008*(clock-1200.0)*(clock-1200.0)));\n"+
    " float ex=uv.x-0.5+0.8*cos(a);\n"+
    " float ey=uv.y-0.99*sin(a);\n"+
    " return 0.2*exp(-4.0*broad)+0.19*exp(-8.0*(1.25*ey*ey+ex*ex));\n}\n"+
    "vec3 monthCol(vec3 dT,vec3 dB,vec3 nT,vec3 nB,float v,vec2 uv){\n"+
    " float w=dayWin(uDayClock);\n"+
    " vec3 day=mix(dB,dT,pow(v,1.2))*exp(-6.4*v*(1.0-w))*((0.6+bgGlow(uDayClock,uv))/0.65);\n"+
    " float nClock=mod(uDayClock+1200.0,2400.0);\n"+
    " vec3 night=mix(nB,nT,pow(v,1.2))*((0.6+bgGlow(nClock,uv))/0.65);\n"+
    " return mix(night,day,uNightDay);\n}\n"+
    "float tonef(float z){ return z>0.0? z*(1.0+z/(uWhite*uWhite))/(1.0+z) : 0.0; }\n"+
    "void main(){\n"+
    " float v=vUv.y;\n"+
    " vec3 back=monthCol(uDayTop,uDayBot,uNightTop,uNightBot,v,vUv);\n"+
    " vec3 backN=monthCol(uNDayTop,uNDayBot,uNNightTop,uNNightBot,v,vUv);\n"+
    " float mm=uMonthTime;\n"+
    " float z=(v+1.0-mm/10.0)*(0.1+0.0444*(mm-15.0)*(mm-15.0));\n"+
    " back=mix(back,backN,0.5*(1.0-tanh(z)));\n"+
    " float light=texture(uWave,vUv).r;\n"+
    " vec3 L=back+light*uWaveTint*mix(0.847,0.925,vUv.x);\n"+
    " L+=dithf(gl_FragCoord.xy,uFrame)*(2.0/255.0);\n"+
    " vec3 zz=uExposure*(1.0079*L-1.0/16.0);\n"+
    " vec3 y=vec3(tonef(zz.r),tonef(zz.g),tonef(zz.b));\n"+
    " o=vec4(y,max(y.r,max(y.g,y.b)));\n}");
  PROG.gsrc=prog(FS_VS,
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 vUv; uniform sampler2D uComp; uniform vec2 uRatio,uSrcSize; out vec4 o;\n"+
    "void main(){\n"+
    " vec2 base=(gl_FragCoord.xy-0.5)*uRatio;\n"+
    " vec3 acc=vec3(0.0); float cnt=0.0;\n"+
    " int nx=int(clamp(ceil(uRatio.x),1.0,16.0)), ny=int(clamp(ceil(uRatio.y),1.0,4.0));\n"+
    " for(int j=0;j<4;j++){ if(j>=ny) break; for(int i=0;i<16;i++){ if(i>=nx) break;\n"+
    "   vec4 s=texture(uComp,(base+vec2(float(i)+0.5,float(j)+0.5))/uSrcSize);\n"+
    "   float a=s.a; float mask=a>0.0?clamp((a-0.738857)*a/(8.0*min(a,1.0)),0.0,1.0):0.0;\n"+
    "   acc+=s.rgb*mask; cnt+=1.0;\n"+
    " }}\n"+
    " o=vec4(acc/max(cnt,1.0)*8.0,1.0);\n}");
  PROG.down=prog(FS_VS,
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 vUv; uniform sampler2D uTex; uniform vec2 uSrcSize; out vec4 o;\n"+
    "void main(){\n"+
    " ivec2 p=ivec2(gl_FragCoord.xy)*2; ivec2 mx=ivec2(uSrcSize)-1;\n"+
    " vec3 s=texelFetch(uTex,min(p,mx),0).rgb+texelFetch(uTex,min(p+ivec2(1,0),mx),0).rgb+texelFetch(uTex,min(p+ivec2(0,1),mx),0).rgb+texelFetch(uTex,min(p+ivec2(1,1),mx),0).rgb;\n"+
    " o=vec4(s*0.25,1.0);\n}");
  PROG.copy=prog(FS_VS,
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 vUv; uniform sampler2D uTex; out vec4 o;\n"+
    "void main(){ o=vec4(texture(uTex,vUv).rgb,1.0); }");
  PROG.gauss=prog(FS_VS,
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 vUv; uniform sampler2D uTex; uniform vec2 uStep; uniform vec3 uSigma; out vec4 o;\n"+
    "void main(){\n"+
    " vec3 acc=vec3(0.0), ws=vec3(0.0);\n"+
    " for(int k=-3;k<=3;k++){\n"+
    "   vec3 w=exp(-float(k*k)/(2.0*uSigma*uSigma));\n"+
    "   w*=vec3(lessThanEqual(vec3(float(abs(k))),floor(3.0*uSigma-1.0)));\n"+
    "   vec3 s=texture(uTex,vUv+uStep*float(k)).rgb;\n"+
    "   acc+=s*w; ws+=w;\n"+
    " }\n"+
    " o=vec4(acc/max(ws,vec3(1e-5)),1.0);\n}");
  PROG.disp=prog(FS_VS,
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 vUv; uniform sampler2D uComp,uG0,uG1,uG2,uG3,uG4,uG5; uniform vec4 uGWa; uniform vec2 uGWb; uniform float uFrame; out vec4 o;\n"+DITH_GLSL+
    "void main(){\n"+
    " vec3 g=texture(uG0,vUv).rgb*uGWa.x+texture(uG1,vUv).rgb*uGWa.y+texture(uG2,vUv).rgb*uGWa.z+texture(uG3,vUv).rgb*uGWa.w+texture(uG4,vUv).rgb*uGWb.x+texture(uG5,vUv).rgb*uGWb.y;\n"+
    " o=vec4(texture(uComp,vUv).rgb+g-dithf(gl_FragCoord.xy,uFrame)*(2.0/255.0),1.0);\n}");
  var QROT="vec3 qrot(vec4 q,vec3 v){ return v+2.0*cross(q.xyz,cross(q.xyz,v)+q.w*v); }\n";
  /* The particle lens, as the firmware's two passes share it
     (faquino's re-authored VS_COMMON, checked against the
     decompilation). Round 1 got three pieces of it wrong, and all
     three made the dust read as volumetric blobs (Darek, Dec 3):
     (1) APPARENT size is 2*atan(size/d)/fovy with the FULL quad
     size; round 1 used size*0.5, halving every term apparent
     feeds. (2) The near/far DARKNESS is (1 - blur*apparent*coef)
     with the RAW blur ramps — coef 6.24028 near / 13.9 far — and
     it multiplies opacity toward zero for oversized blurred
     flakes; round 1's exp(-max(a-0.22,0)*...) could never engage
     (a <= ~0.08 < 0.22), so darkness was a no-op and the big
     defocused discs rendered at full alpha. (3) Opacity also
     carries the far-focus BAND (a dip to 0 just in front of the
     far focus, hiding the camera-align turn whose bandAlign term
     round 1 replaced with the raw far ramp) and a WALL FADE at
     the life-box faces; round 1 had neither, so flakes popped at
     the box walls. */
  var DOF="uniform vec3 uLens;\nfloat lensSize(float d,out float nearC,out float farC,out float app,out float opac,out float bandAlign){\n"+
    " float nearBlur=1.0-clamp((d-6.12435)/(7.44365-6.12435),0.0,1.0);\n"+
    /* uLens = (farFocus, farFocus+farFocusDist, sizeMiddle) of the
       RUNNING theme set (scene-themes.js PARTICLE_THEMES): the day
       sets move the far focus to 12.20/12.69 and shrink sizeMiddle
       to 0.0464771; round 1 ran the base set's values everywhere. */
    " float farBlur=clamp((d-uLens.x)/(uLens.y-uLens.x),0.0,1.0);\n"+
    " nearC=pow(nearBlur,2.47206); farC=pow(farBlur,1.83324);\n"+
    " float size=mix(mix(uLens.z,0.0772,nearC),0.874062,farC);\n"+
    " app=2.0*atan(size/max(d,1e-4))/0.925025;\n"+
    " float dark=(1.0-clamp(nearBlur*app*6.24028,0.0,1.0))*(1.0-clamp(farBlur*app*13.9,0.0,1.0));\n"+
    " float band=1.0+clamp((d-(uLens.x-0.2))/0.2,0.0,1.0)-clamp((d-(uLens.x-0.6))/0.2,0.0,1.0);\n"+
    " bandAlign=clamp((d-(uLens.x-0.4))/0.2,0.0,1.0);\n"+
    " opac=dark*band;\n"+
    " return size;\n}\n"+
    "float wallFade(vec3 p){\n"+
    " vec3 wall=min(p-vec3(-10.0,-10.0,-12.0),vec3(10.0,10.0,7.0)-p);\n"+
    " float s=clamp(5.0*min(wall.x,min(wall.y,wall.z)),0.0,1.0);\n"+
    " return s*s*(3.0-2.0*s);\n}\n";
  PROG.flake=prog(
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 aC; in vec3 iPos; in vec4 iQuat; in float iAlpha;\n"+
    "uniform mat4 uPV; uniform vec3 uCam;\n"+
    "out vec3 vN; out vec3 vWp; out float vAlpha; out vec2 vC; out vec2 vBlur;\n"+QROT+DOF+
    "void main(){\n"+
    " float d=distance(uCam,iPos);\n"+
    " float nearC,farC,app,opac,bandAlign;\n"+
    " float size=lensSize(d,nearC,farC,app,opac,bandAlign);\n"+
    " float align=clamp(app*13.19+nearC*0.722+bandAlign,0.0,1.0);\n"+
    " vec4 q=iQuat; if(q.w<0.0) q=-q;\n"+
    " vec4 qa=normalize(mix(q,vec4(0.0,0.0,0.0,1.0),align));\n"+
    " vec3 wp=iPos+qrot(qa,vec3(aC*size*0.5,0.0));\n"+
    /* the firmware lights the flake by its RAW tumbling normal and
       applies the facing factor to the ALIGNED normal inside
       opacity(); round 1 used the aligned normal for both, which
       over-lit near flakes (align -> 1 turns them camera-facing,
       maximising |n.L| exactly where the quads are biggest). */
    " vN=qrot(q,vec3(0.0,0.0,1.0));\n"+
    " vec3 na=qrot(qa,vec3(0.0,0.0,1.0));\n"+
    " float facing=1.0-pow(max(1.0-abs(dot(normalize(uCam-iPos),na)),1e-10),1.33319);\n"+
    " vWp=wp; vC=aC; vBlur=vec2(nearC,farC); vAlpha=iAlpha*opac*wallFade(iPos)*facing;\n"+
    " gl_Position=uPV*vec4(wp,1.0);\n}",
    "#version 300 es\nprecision highp float;\n"+
    "uniform vec3 uCam,uSpot,uTint;\n"+
    "in vec3 vN; in vec3 vWp; in float vAlpha; in vec2 vC; in vec2 vBlur; out vec4 o;\n"+IRID_GLSL+
    "void main(){\n"+
    " float rho=length(vC);\n"+
    " float b=clamp(vBlur.x+vBlur.y,0.0,1.0);\n"+
    /* the documented shape: a disc whose edge softens with blur,
       PLUS the bokeh term — blurred, the shape becomes
       disc + blur*(1 - disc - exp(-disc*fuzz)), a soft blob that
       peaks BELOW the in-focus disc instead of a full-strength
       soft disc. Round 1 shipped only the disc (shape = 1-e), so
       defocused flakes were solid discs at full shape. fuzz mixes
       0.85 (far) toward the near fuzziness 3.79 by nearCurve. */
    " float e=clamp((rho-(0.45-0.6345*b))/(0.1+1.269*b),0.0,1.0);\n"+
    " float disc=1.0-e*e*(3.0-2.0*e);\n"+
    " float fuzz=mix(0.85,3.79,vBlur.x);\n"+
    " float shape=disc+b*(1.0-disc-exp(-disc*fuzz));\n"+
    " if(shape<=0.001||vAlpha<=0.001){ o=vec4(0.0); return; }\n"+
    " vec3 V=normalize(uCam-vWp); vec3 L=normalize(uSpot-vWp); vec3 H=normalize(L+V);\n"+
    " vec3 n=normalize(vN);\n"+
    " float ndh=abs(dot(n,H)), ndl=abs(dot(n,L));\n"+
    " vec3 c=iridf(n.xy*0.5+0.5);\n"+
    " vec3 I=vec3(ndl*8.0)+pow(ndh,35.2904)*74.74*c;\n"+
    " vec3 col=(1.0-exp(-0.0390458*I))*shape*vAlpha*uTint;\n"+
    " o=vec4(col,1.0);\n}");
  PROG.glint=prog(
    "#version 300 es\nprecision highp float;\n"+
    "in vec2 aC; in vec3 iPos; in vec4 iQuat; in float iAlpha;\n"+
    "uniform mat4 uPV; uniform vec3 uCam,uSpot;\n"+
    "out vec2 vC; out float vP; out float vAlpha; out vec3 vN;\n"+QROT+DOF+
    "void main(){\n"+
    " vec3 n=qrot(iQuat,vec3(0.0,0.0,1.0));\n"+
    " vec3 V=normalize(uCam-iPos); vec3 L=normalize(uSpot-iPos); vec3 H=normalize(L+V);\n"+
    " float p=pow(abs(dot(n,H)),35.2904);\n"+
    " float d=distance(uCam,iPos);\n"+
    " float nearC,farC,app,opac,bandAlign;\n"+
    " float size=lensSize(d,nearC,farC,app,opac,bandAlign);\n"+
    " float gs=size*5.44386*p;\n"+
    " vec3 wp=iPos+vec3(aC*gs*0.5,0.0);\n"+
    " vC=aC; vP=p; vAlpha=iAlpha*opac*wallFade(iPos); vN=n;\n"+
    " gl_Position=uPV*vec4(wp,1.0);\n}",
    "#version 300 es\nprecision highp float;\n"+
    "uniform vec3 uTint; uniform float uPGlare;\n"+
    "in vec2 vC; in float vP; in float vAlpha; in vec3 vN; out vec4 o;\n"+IRID_GLSL+
    "void main(){\n"+
    " float rho=length(vC);\n"+
    " vec3 c=iridf(normalize(vN).xy*0.5+0.5);\n"+
    " vec3 inten=1.0-exp(-0.0390458*74.74*vP*c);\n"+
    " o=vec4(inten*vAlpha*uPGlare*exp(-4.44*pow(rho,0.99))*uTint,1.0);\n}");
  for(var pk in PROG){ if(!PROG[pk]){ glFailed=true; return false; } }
  /* ---- fullscreen triangle VAO ---- */
  fsVAO=gl.createVertexArray();
  gl.bindVertexArray(fsVAO);
  var fsBuf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,fsBuf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1, 3,-1, -1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  /* ---- surface VAO ---- */
  buildSurfaceVAO();
  /* ---- particle VAO ---- */
  buildParticleVAO();
  gl.bindVertexArray(null);
  glReady=true;
  return true;
}
function buildSurfaceVAO(){
  if(surfVAO){ gl.deleteVertexArray(surfVAO); }
  surfVAO=gl.createVertexArray();
  gl.bindVertexArray(surfVAO);
  var n=surfN, verts=new Float32Array(n*n*2), idx=new Uint32Array((n-1)*(n-1)*6), x,y,k=0,q=0;
  for(y=0;y<n;y++) for(x=0;x<n;x++){ verts[k++]=x; verts[k++]=y; }
  for(y=0;y<n-1;y++) for(x=0;x<n-1;x++){
    var a=y*n+x, b=a+1, c=a+n, d=c+1;
    idx[q++]=a; idx[q++]=c; idx[q++]=b; idx[q++]=b; idx[q++]=c; idx[q++]=d;
  }
  var vb=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);
  gl.bufferData(gl.ARRAY_BUFFER,verts,gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(PROG.wave.p,"aGrid");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  var ib=gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
  surfVAO.count=idx.length;
  gl.bindVertexArray(null);
}
function buildParticleVAO(){
  pVAO=gl.createVertexArray();
  gl.bindVertexArray(pVAO);
  var corners=new Float32Array([-1,-1, 1,-1, 1,1, -1,1]);
  var cb=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,cb);
  gl.bufferData(gl.ARRAY_BUFFER,corners,gl.STATIC_DRAW);
  var ib=gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2, 0,2,3]),gl.STATIC_DRAW);
  pInstBuf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,pInstBuf);
  gl.bufferData(gl.ARRAY_BUFFER,instData.byteLength,gl.DYNAMIC_DRAW);
  /* attribute locations are per-program; set up divisors at draw time
     via a helper that binds this buffer to a program's attribs */
  pVAO.cornerBuf=cb;
  gl.bindVertexArray(null);
}
function bindParticleAttribs(pr){
  gl.bindBuffer(gl.ARRAY_BUFFER,pInstBuf);
  var specs=[["iPos",3,0],["iQuat",4,3],["iAlpha",1,7]], s;
  for(var i=0;i<specs.length;i++){
    s=specs[i];
    var loc=gl.getAttribLocation(pr.p,s[0]);
    if(loc<0) continue;
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,s[1],gl.FLOAT,false,32,s[2]*4);
    gl.vertexAttribDivisor(loc,1);
  }
  var cl=gl.getAttribLocation(pr.p,"aC");
  gl.bindBuffer(gl.ARRAY_BUFFER,pVAO.cornerBuf);
  if(cl>=0){ gl.enableVertexAttribArray(cl); gl.vertexAttribPointer(cl,2,gl.FLOAT,false,0,0); gl.vertexAttribDivisor(cl,0); }
}
function resizeTargets(w,h){
  FBO.wave=makeTarget(w,h);
  FBO.comp=makeTarget(w,h);
  FBO.gsrc=makeTarget(128,Math.max(2,Math.round(h/2)));
  FBO.levels=[]; FBO.levelsB=[];
  var lw=128, lh=Math.max(2,Math.round(64*h/1080));
  for(var i=0;i<6;i++){
    FBO.levels.push(makeTarget(lw,lh));
    FBO.levelsB.push(makeTarget(lw,lh));
    lw=Math.max(1,lw>>1); lh=Math.max(1,lh>>1);
  }
}

/* ================= frame assembly ================= */
var draws=0;
function fsDraw(pr){
  gl.useProgram(pr.p);
  gl.bindVertexArray(fsVAO);
  gl.drawArrays(gl.TRIANGLES,0,3);
  draws++;
}
function texUnit(pr,name,unit,tex){
  gl.activeTexture(gl.TEXTURE0+unit);
  gl.bindTexture(gl.TEXTURE_2D,tex);
  if(pr.u[name]!==undefined) gl.uniform1i(pr.u[name],unit);
}
function drawFrame(w,h,pal,preset,date){
  draws=0;
  var hours=(pinnedHours!==null? pinnedHours : date.getHours()+date.getMinutes()/60+date.getSeconds()/3600);
  var ndb;
  if(pinnedPreset){ ndb={night:0, yoake:0.4, day:1, higure:0.6}[pinnedPreset]; }
  else { ndb=smooth01((hours-4)/2)*(1-smooth01((hours-18)/2)); }
  var dayClock=hours*100;
  var dim=new Date(date.getFullYear(),date.getMonth()+1,0).getDate();
  var monthTime=((date.getDate()-1+(hours/24))/dim)*30;
  var bu=backdropUniforms(pal,date);
  /* Wave light is ACHROMATIC in the firmware: BACKGROUND.mnu's wave
     gradient colours 3/4 are the scalar ramp 0.847 -> 0.925 (applied
     in the composite), and the encoded light itself carries no hue —
     the silk takes its colour from the backdrop it adds over. The
     first build tinted the light with a saturated palette colour at
     58% lightness, double-colouring the sheet into a translucent
     plastic look. White here; particles' _Color is likewise ~white
     under the iridescent matcap term.
     ROUND 3: the tint takes the reference's pale-cyan cast (beam
     interiors sample (191,255,255) in Darek's image — green at
     full, red held back) and the wave fragment applies WAVE_GAIN;
     both are calibrations to that image, measured in
     BG_REAL3_REPORT.md. */
  var tint=WAVE_TINT;
  /* 1. wave into its own buffer, additive, no depth */
  gl.bindFramebuffer(gl.FRAMEBUFFER,FBO.wave.fbo);
  gl.viewport(0,0,w,h);
  gl.clearColor(0,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE); gl.disable(gl.DEPTH_TEST);
  var wp=PROG.wave;
  gl.useProgram(wp.p);
  texUnit(wp,"uCP",0,cpTex);
  gl.uniform1f(wp.u.uSamples,surfSamples);
  gl.uniform1f(wp.u.uGridN,surfN);
  gl.uniform1f(wp.u.uMipBias,preset.mipBias);
  gl.uniform1f(wp.u.uFresnel,preset.fresnel);
  gl.uniform1f(wp.u.uBrightness,preset.brightness);
  gl.uniform1f(wp.u.uGain,WAVE_GAIN);
  texUnit(wp,"uFres",1,fresTex);
  gl.bindVertexArray(surfVAO);
  gl.drawElements(gl.TRIANGLES,surfVAO.count,gl.UNSIGNED_INT,0);
  draws++;
  gl.disable(gl.BLEND);
  /* 2. composite + tone into the comp buffer */
  gl.bindFramebuffer(gl.FRAMEBUFFER,FBO.comp.fbo);
  var cp=PROG.comp;
  fsDrawPrep(cp);
  texUnit(cp,"uWave",0,FBO.wave.tex);
  set3(cp,"uDayTop",bu.cur.dayTop); set3(cp,"uDayBot",bu.cur.dayBot);
  set3(cp,"uNightTop",bu.cur.nightTop); set3(cp,"uNightBot",bu.cur.nightBot);
  set3(cp,"uNDayTop",bu.nxt.dayTop); set3(cp,"uNDayBot",bu.nxt.dayBot);
  set3(cp,"uNNightTop",bu.nxt.nightTop); set3(cp,"uNNightBot",bu.nxt.nightBot);
  gl.uniform3f(cp.u.uWaveTint,tint[0],tint[1],tint[2]);
  gl.uniform1f(cp.u.uExposure,preset.exposure);
  gl.uniform1f(cp.u.uWhite,preset.white);
  gl.uniform1f(cp.u.uNightDay,ndb);
  gl.uniform1f(cp.u.uDayClock,dayClock);
  gl.uniform1f(cp.u.uMonthTime,monthTime);
  gl.uniform1f(cp.u.uFrame,frameCount%1024);
  fsDrawGo();
  /* 3. glare source: masked crest, x8, box-averaged to 128 wide */
  gl.bindFramebuffer(gl.FRAMEBUFFER,FBO.gsrc.fbo);
  gl.viewport(0,0,FBO.gsrc.w,FBO.gsrc.h);
  var gp=PROG.gsrc;
  fsDrawPrep(gp);
  texUnit(gp,"uComp",0,FBO.comp.tex);
  gl.uniform2f(gp.u.uRatio,w/FBO.gsrc.w,h/FBO.gsrc.h);
  gl.uniform2f(gp.u.uSrcSize,w,h);
  fsDrawGo();
  /* 4. pyramid: level 0 from the source, then 5 halvings */
  var dp=PROG.down, i;
  for(i=0;i<6;i++){
    var L=FBO.levels[i];
    gl.bindFramebuffer(gl.FRAMEBUFFER,L.fbo);
    gl.viewport(0,0,L.w,L.h);
    fsDrawPrep(dp);
    if(i===0){ texUnit(dp,"uTex",0,FBO.gsrc.tex); gl.uniform2f(dp.u.uSrcSize,FBO.gsrc.w,FBO.gsrc.h); }
    else { var PL=FBO.levelsB[i-1]; texUnit(dp,"uTex",0,PL.tex); gl.uniform2f(dp.u.uSrcSize,PL.w,PL.h); }
    fsDrawGo();
    /* gaussian blur this level (horizontal into B, vertical back) */
    blurLevel(i);
  }
  /* 5. display: comp + weighted glare pyramid - dither */
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.viewport(0,0,w,h);
  var dsp=PROG.disp;
  fsDrawPrep(dsp);
  texUnit(dsp,"uComp",0,FBO.comp.tex);
  for(i=0;i<6;i++) texUnit(dsp,"uG"+i,i+1,FBO.levelsB[i].tex);
  var gw=glareWeights();
  gl.uniform4f(dsp.u.uGWa,gw[0],gw[1],gw[2],gw[3]);
  gl.uniform2f(dsp.u.uGWb,gw[4],gw[5]);
  gl.uniform1f(dsp.u.uFrame,frameCount%1024);
  fsDrawGo();
  /* 6. particles after glare: flakes, then glints (round 3: off) */
  if(PARTICLES_ON) drawParticles(w,h,preset,tint);
  lastDraws=draws;
  frameCount++;
}
function fsDrawPrep(pr){ gl.useProgram(pr.p); }
function fsDrawGo(){ gl.bindVertexArray(fsVAO); gl.drawArrays(gl.TRIANGLES,0,3); draws++; }
function set3(pr,name,v){ if(pr.u[name]!==undefined) gl.uniform3f(pr.u[name],v[0],v[1],v[2]); }
var SIGMA=[1.23888,1.43176,1.55787];
function blurLevel(i){
  var A=FBO.levels[i], B=FBO.levelsB[i], gp=PROG.gauss;
  gl.useProgram(gp.p);
  gl.uniform3f(gp.u.uSigma,SIGMA[0],SIGMA[1],SIGMA[2]);
  /* horizontal: A -> B */
  gl.bindFramebuffer(gl.FRAMEBUFFER,B.fbo);
  gl.viewport(0,0,B.w,B.h);
  texUnit(gp,"uTex",0,A.tex);
  gl.uniform2f(gp.u.uStep,1/A.w,0);
  fsDrawGo();
  /* vertical: B -> A */
  gl.bindFramebuffer(gl.FRAMEBUFFER,A.fbo);
  gl.viewport(0,0,A.w,A.h);
  texUnit(gp,"uTex",0,B.tex);
  gl.uniform2f(gp.u.uStep,0,1/A.h);
  fsDrawGo();
  /* copy A -> B: display and the next level both read the blurred
     result from B */
  gl.bindFramebuffer(gl.FRAMEBUFFER,B.fbo);
  gl.viewport(0,0,B.w,B.h);
  var cp2=PROG.copy;
  gl.useProgram(cp2.p);
  texUnit(cp2,"uTex",0,A.tex);
  fsDrawGo();
}
function glareWeights(){
  var p=0.557478, L=1.10245, sum=0, i, out=[0,0,0,0,0,0], w0;
  for(i=0;i<6;i++) sum+=Math.pow(p,i);
  w0=L*L/sum;
  for(i=0;i<6;i++) out[i]=w0*Math.pow(p,5-i);
  return out;
}
function backdropSet(p){
  /* ROUND 3: fixed constants fitted to Darek's reference image of
     the real PS3 background (bg-real3-reference.png), replacing the
     site-palette derivation above (kept in git history). Targets
     are POST-tone screen values sampled from the reference; the
     pre-tone values below invert the composite's tone at the day
     pin (exposure 1.05, white ~1, so y ~ 1.05*(1.0079*L - 1/16)):
       image top    (44,72,111)  -> dayTop
       image bottom (1,1,1)      -> dayBot
     and the two-point ramp mix(bot,top,pow(v,1.2)) tracks the
     reference's mid-field within ~3/255 at v=0.4 and v=0.7 (checked
     analytically before the first capture). The night pair keeps
     the firmware night structure — bottom-anchored ramp falling to
     black at the top — in the same blue family. cur==nxt by
     construction, so the month wipe is a no-op in this build.
     `p` (the site palette) is accepted and ignored. */
  return {
    dayTop:  [0.225,0.329,0.473],
    dayBot:  [0.060,0.063,0.068],
    nightTop:[0.012,0.016,0.024],
    nightBot:[0.100,0.150,0.220]
    /* no glow colour: the backdrop glows are a scalar value light
       in the composite (see bgGlow), not a colour. */
  };
}
function backdropUniforms(pal,date){
  var nxt=pal, bt=window.__bgTest;
  if(bt&&bt.paletteXmbAt){
    var nd=new Date(date.getTime()); nd.setMonth(nd.getMonth()+1);
    try{ nxt=bt.paletteXmbAt(lastT||0, nd); }catch(e){ nxt=pal; }
  }
  return { cur:backdropSet(pal), nxt:backdropSet(nxt) };
}
function drawParticles(w,h,preset,tint){
  var i, o, cnt=0;
  for(i=0;i<POOL;i++){
    o=cnt*8;
    if(pLife[i]>=0){
      instData[o]=pPos[i*3]; instData[o+1]=pPos[i*3+1]; instData[o+2]=pPos[i*3+2];
      instData[o+3]=pQuat[i*4]; instData[o+4]=pQuat[i*4+1]; instData[o+5]=pQuat[i*4+2]; instData[o+6]=pQuat[i*4+3];
      instData[o+7]=particleAlpha(pLife[i]);
    } else {
      instData[o]=0; instData[o+1]=0; instData[o+2]=-100;
      instData[o+3]=0; instData[o+4]=0; instData[o+5]=0; instData[o+6]=1;
      instData[o+7]=0;
    }
    cnt++;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,pInstBuf);
  gl.bufferSubData(gl.ARRAY_BUFFER,0,instData.subarray(0,POOL*8));
  var aspect=w/h, fx=2.00569/Math.max(aspect,0.05), fy=2.00569;
  var PV=new Float32Array([fx,0,0,0, 0,fy,0,0, 0,0,-1.0002,-1, 0,0,1.80038,2]);
  var spot=[4.16,2.63,-7.6];
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE); gl.disable(gl.DEPTH_TEST);
  gl.bindVertexArray(pVAO);
  var fp=PROG.flake;
  bindParticleAttribs(fp);
  gl.useProgram(fp.p);
  gl.uniformMatrix4fv(fp.u.uPV,false,PV);
  gl.uniform3f(fp.u.uCam,0,0,2);
  gl.uniform3f(fp.u.uSpot,spot[0],spot[1],spot[2]);
  gl.uniform3f(fp.u.uTint,0.7+0.3*tint[0],0.7+0.3*tint[1],0.7+0.3*tint[2]);
  gl.uniform3f(fp.u.uLens,preset.farFocus,preset.farFocus+preset.farDist,preset.sizeMid);
  gl.drawElementsInstanced(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0,POOL);
  draws++;
  var gp2=PROG.glint;
  bindParticleAttribs(gp2);
  gl.useProgram(gp2.p);
  gl.uniformMatrix4fv(gp2.u.uPV,false,PV);
  gl.uniform3f(gp2.u.uCam,0,0,2);
  gl.uniform3f(gp2.u.uSpot,spot[0],spot[1],spot[2]);
  gl.uniform3f(gp2.u.uTint,0.7+0.3*tint[0],0.7+0.3*tint[1],0.7+0.3*tint[2]);
  gl.uniform3f(gp2.u.uLens,preset.farFocus,preset.farFocus+preset.farDist,preset.sizeMid);
  gl.uniform1f(gp2.u.uPGlare,preset.pGlare); /* field is pGlare; the lowercase read shipped NaN and killed the glint pass */
  gl.drawElementsInstanced(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0,POOL);
  draws++;
  gl.disable(gl.BLEND);
  gl.bindVertexArray(null);
}

/* ================= render entry ================= */
var lastT=null, acc=0, warmed=false;
var sPrev=new Float32Array(NP*3), sOut=new Float32Array(NP*3);
function warmup(preset){
  /* 600 steps = 10 sim-seconds: the cold-start initial condition
     needs ~5-9 s of sim time to reach full travelling-wave
     amplitude; the firmware boots from a settled state, so we
     pre-roll to the equivalent before the first presented frame. */
  var i;
  for(i=0;i<600;i++){
    simStep();
    buildControlPoints(sPos,preset);
    buildMirror();
    particleStep();
  }
  sPrev.set(sPos);
}
function render(sceneCv,tSec,pal){
  if(glFailed) return false;
  if(!initGL()){ glFailed=true; return false; }
  var w=sceneCv.width, h=sceneCv.height;
  if(w<4||h<4) return false;
  if(!pal) pal={hW:233,hG:258,s:70,l:60};
  var t0=performance.now();
  if(glCanvas.width!==w||glCanvas.height!==h){
    glCanvas.width=w; glCanvas.height=h;
    resizeTargets(w,h);
  }
  var dt=(lastT===null)? 1/60 : Math.min(0.1,Math.max(0,tSec-lastT));
  lastT=tSec;
  var date=new Date();
  var hours=(pinnedHours!==null? pinnedHours : date.getHours()+date.getMinutes()/60+date.getSeconds()/3600);
  var preset=presetAt(hours);
  lastPreset=preset;
  buildMVP(w/h,preset);
  if(!warmed){ warmup(preset); warmed=true; }
  acc+=dt*60;
  var steps=0;
  while(acc>=1&&steps<4){
    sPrev.set(sPos);
    simStep();
    buildControlPoints(sPos,preset);
    buildMirror();
    particleStep();
    acc-=1; steps++;
  }
  if(steps===4) acc=0;
  var i;
  for(i=0;i<NP*3;i++) sOut[i]=sPrev[i]+(sPos[i]-sPrev[i])*acc;
  buildControlPoints(sOut,preset);
  gl.bindTexture(gl.TEXTURE_2D,cpTex);
  gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,19,19,gl.RGBA,gl.FLOAT,cpClip);
  drawFrame(w,h,pal,preset,date);
  var sctx=sceneCv.getContext("2d");
  if(sctx) sctx.drawImage(glCanvas,0,0);
  var ms=performance.now()-t0;
  frameMsEMA=frameMsEMA? frameMsEMA*0.9+ms*0.1 : ms;
  if(window.__bgTest){ try{ window.__bgTest.renderer="wave-faithful"; }catch(e){} }
  return true;
}
window.__bgFaithful={ render:render, version:"bg-faithful-4" };
window.__bgFaithfulTest={
  params:function(){ return lastPreset; },
  alive:function(){ return pAlive; },
  pool:function(){ return POOL; },
  draws:function(){ return lastDraws; },
  frameMs:function(){ return frameMsEMA; },
  setPreset:function(n){ pinnedPreset=(n in PRESETS)? n : null; },
  setTime:function(hh){ pinnedHours=(typeof hh==="number")? hh : null; },
  particles:particlesReset,
  simState:function(){ return { clock:simClockC, share:ffdShare }; }
};
})();
