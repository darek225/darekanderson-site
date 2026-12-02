/* Fishtank v3 — open pond / river (v2 was the Bass Pro aquarium; v3 removes
   the aquarium: no back wall, no box, the water is open murk on every side
   and the canvas feathers into the page itself). Bumpy riverbed, boulder
   rocks, a brush pile of branches for cover.
   Real WebGL scene, integrated into the page band (no window chrome, CSS
   feathers the edges). PS2-era textured fish: canvas-generated 128-256px
   texture maps, NEAREST filtering, low-poly tube bodies.
   Fish run a real behavior simulation (not looping paths):
     CRUISE  wander waypoints with smooth steering + obstacle avoidance
     SCHOOL  boids flocking for the shiners (cohesion / alignment / separation)
     HIDE    small fish dart to the branches when the bass passes near
     FEED    click drops sinking pellets; fish compete, bite, pellets shrink
     STARTLE double-click bursts nearby fish away
     REST    the catfish sits on the bottom / on the log, repositions rarely
   Tail wiggle is procedural and tied to speed; fish bank into turns.
   The sim core is pure JS and loads in Node (module.exports) so a headless
   harness can assert behavior over the state. Rendering is browser-only.
   Test hooks: window.__tankTest (behavior) + window.__tankCore (frame data). */
(function(){
"use strict";

/* ================= RNG (seeded, deterministic for the harness) ================= */
function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

/* ================= WORLD ================= */
var FLOOR_Y=-5.4, BX=11.2, CEIL_Y=5.1, ZMIN=-5.9, ZMAX=4.3;
/* Collision volumes. The renderer draws decor from THESE SAME definitions,
   so what you see is exactly what the fish avoid.
   cap: capsule segment a->b radius r (logs / branches). sph: sphere (rocks). */
var OBSTACLES=[
  {t:"cap", a:[-8.5,-4.85,-2.5], b:[3.5,-3.65,-3.2],  r:.55},  /* main fallen log (rests on the floor) */
  {t:"cap", a:[-4.0,-4.45,-2.8], b:[-4.8,-2.4,-3.4], r:.22},  /* log stub up */
  {t:"cap", a:[0.5,-4.0,-3.1],  b:[1.6,-2.0,-2.4],  r:.20},  /* log stub up 2 */
  {t:"cap", a:[7.8,-5.4,-1.5],  b:[8.6,-0.8,-2.0],  r:.42},  /* standing snag */
  {t:"cap", a:[8.2,-2.6,-1.8],  b:[9.6,-1.4,-2.6],  r:.18},  /* snag branch */
  {t:"cap", a:[-2.5,-1.2,-4.2], b:[4.5,-0.4,-4.5],  r:.30},  /* mid-water back branch (corridor behind it fits the bass) */
  {t:"cap", a:[8.4,-1.6,-1.9],  b:[7.2,-0.7,-2.8],  r:.12},  /* snag branch, reaching out */
  {t:"cap", a:[2.6,-5.15,2.4],  b:[6.2,-4.9,1.4],   r:.14},  /* fallen branch lying on the bed, front right */
  /* brush pile, back left: crisscrossed branches + twigs = the cover */
  {t:"cap", a:[-8.6,-5.0,-4.6], b:[-5.9,-4.6,-5.5], r:.10},
  {t:"cap", a:[-8.4,-4.7,-5.5], b:[-6.1,-5.1,-4.5], r:.08},
  {t:"cap", a:[-7.9,-5.2,-5.8], b:[-6.6,-4.4,-4.7], r:.07},
  {t:"cap", a:[-8.8,-4.9,-5.2], b:[-7.0,-4.2,-5.9], r:.06},
  {t:"cap", a:[-6.9,-5.25,-4.35], b:[-5.7,-4.75,-5.1], r:.07},
  {t:"sph", c:[-9.3,-5.1,1.8],  r:1.1},
  {t:"sph", c:[5.6,-5.2,2.6],   r:.9},
  {t:"sph", c:[9.8,-5.0,-3.9],  r:1.3},
  {t:"sph", c:[-5.8,-5.25,-5.2],r:.8},
  {t:"sph", c:[1.8,-5.3,3.6],   r:.7}
];
/* cover lives in the brush pile now (back left): points sit inside the
   branch tangle, offset from the branch cores so the resolve can hold them */
var HIDE_POINTS=[[-7.4,-4.6,-5.0],[-6.6,-4.9,-5.3],[-8.0,-4.4,-4.9],[-6.2,-4.5,-4.8],[-7.0,-4.1,-5.6]];
var REST_SPOTS=[[-6.2,-5.0,-0.9],[-2.5,-3.38,-2.85],[4.2,-5.0,0.8],[7.0,-5.0,-3.4]]; /* floor, on the log, floor, floor */

/* ================= SPECIES ================= */
/* len/h/w in world units; h = full body height, w = full body width. */
var SPECIES={
  bass:    {n:1, len:2.9,  h:.95, w:.34, r:.50, cruise:1.05, max:3.4, turn:1.6, bite:.50, col:"#5a6b35",
            band:{x:[-8.5,8.5], y:[-3.9,-0.2], z:[-4.8,-0.6]}},
  bluegill:{n:3, len:1.25, h:.78, w:.20, r:.30, cruise:1.25, max:4.2, turn:2.6, bite:.34, col:"#4d7a72",
            band:{x:[-9,9], y:[-3.8,1.2], z:[-4,2]}},
  trout:   {n:1, len:1.7,  h:.50, w:.24, r:.30, cruise:1.50, max:4.6, turn:2.4, bite:.36, col:"#7a7a4d",
            band:{x:[-9,9], y:[-2.2,1.8], z:[-4.5,1]}},
  koi:     {n:1, len:1.6,  h:.55, w:.28, r:.30, cruise:1.10, max:3.6, turn:2.0, bite:.34, col:"#d8722c",
            band:{x:[-9,9], y:[-3.4,0.8], z:[-3.5,2]}},
  shiner:  {n:6, len:.62,  h:.20, w:.09, r:.13, cruise:1.70, max:5.2, turn:3.8, bite:.12, col:"#b9c2c9",
            band:{x:[-8.5,8.5], y:[-2.6,1.6], z:[-4,2]}, school:true},
  catfish: {n:1, len:2.2,  h:.50, w:.50, r:.42, cruise:.55,  max:2.2, turn:1.2, bite:.40, col:"#6a7280",
            band:{x:[-8,8], y:[-5.0,-4.2], z:[-3.5,2.5]}, bottom:true}
};
var SPECIES_ORDER=["bass","bluegill","trout","koi","shiner","catfish"];

/* ================= SIM CORE (pure, no DOM) ================= */
function segClosest(p,a,b){
  var abx=b[0]-a[0], aby=b[1]-a[1], abz=b[2]-a[2];
  var d=abx*abx+aby*aby+abz*abz||1e-6;
  var t=((p[0]-a[0])*abx+(p[1]-a[1])*aby+(p[2]-a[2])*abz)/d; t=Math.max(0,Math.min(1,t));
  return [a[0]+abx*t, a[1]+aby*t, a[2]+abz*t];
}
function obsClosest(p,o){ return o.t==="cap"? segClosest(p,o.a,o.b) : o.c; }
function dist3(ax,ay,az,bx,by,bz){ var dx=ax-bx,dy=ay-by,dz=az-bz; return Math.sqrt(dx*dx+dy*dy+dz*dz); }
function angLerp(a,b,t){
  var d=(b-a)%(Math.PI*2);
  if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2;
  return a+d*Math.max(0,Math.min(1,t));
}

function createSim(seed){
  var rng=mulberry32(seed==null?1337:seed);
  var sim={t:0, fish:[], pellets:[], eaten:0, bites:0, rng:rng,
           schoolPt:[0,-0.5,-1], schoolPtT:0, log:[]};
  function randBand(b){ return [b.x[0]+rng()*(b.x[1]-b.x[0]), b.y[0]+rng()*(b.y[1]-b.y[0]), b.z[0]+rng()*(b.z[1]-b.z[0])]; }

  SPECIES_ORDER.forEach(function(name){
    var sp=SPECIES[name];
    for(var i=0;i<sp.n;i++){
      var p;
      if(sp.school) p=[sim.schoolPt[0]+(rng()-.5)*2.4, sim.schoolPt[1]+(rng()-.5)*1.2, sim.schoolPt[2]+(rng()-.5)*1.6];
      else if(sp.bottom) p=REST_SPOTS[0].slice();
      else p=randBand(sp.band);
      sim.fish.push({
        sp:name, def:sp, x:p[0], y:p[1], z:p[2],
        vx:(rng()-.5)*.4, vy:0, vz:(rng()-.5)*.4,
        yaw:rng()*Math.PI*2, pitch:0, roll:0, prevYaw:0, yawRate:0,
        phase:rng()*6.28, speed:0,
        state: sp.bottom? "REST" : (sp.school? "SCHOOL" : "CRUISE"),
        wp: randBand(sp.band), wpT: 4+rng()*8,
        burst:0, burstDir:[0,0,0], chewT:0, hideClearT:0,
        restSpot:0, restT: 10+rng()*16, stateT:0
      });
    }
  });
  var bass=sim.fish[0];

  sim.feed=function(wx,wz){
    for(var k=0;k<5;k++){
      sim.pellets.push({x:wx+(rng()-.5)*1.1, y:4.9, z:(wz==null?-1.5:wz)+(rng()-.5)*1.1,
                        mass:1, rest:false, age:0});
    }
    sim.log.push("feed");
  };
  sim.startle=function(wx,wy,wz){
    sim.fish.forEach(function(f){
      var d=dist3(f.x,f.y,f.z,wx,wy,wz==null?-1:wz);
      if(d<4.6){
        var inv=1/Math.max(d,.35);
        f.burstDir=[(f.x-wx)*inv, (f.y-wy)*inv*.6+.25, (f.z-(wz==null?-1:wz))*inv];
        var l=Math.hypot(f.burstDir[0],f.burstDir[1],f.burstDir[2])||1;
        f.burstDir=[f.burstDir[0]/l,f.burstDir[1]/l,f.burstDir[2]/l];
        f.burst=1;
      }
    });
    sim.log.push("startle");
  };

  function nearestPellet(f){
    var best=null,bd=1e9;
    sim.pellets.forEach(function(p){ var d=dist3(f.x,f.y,f.z,p.x,p.y,p.z); if(d<bd){bd=d;best=p;} });
    return best? {p:best,d:bd} : null;
  }
  function nearestHide(f){
    var best=HIDE_POINTS[0],bd=1e9;
    HIDE_POINTS.forEach(function(h){ var d=dist3(f.x,f.y,f.z,h[0],h[1],h[2]); if(d<bd){bd=d;best=h;} });
    return best;
  }

  sim.step=function(dt){
    sim.t+=dt;
    /* school waypoint drifts through the shiners' band */
    sim.schoolPtT-=dt;
    if(sim.schoolPtT<=0){
      sim.schoolPtT=6+rng()*6;
      /* pick a school target away from the bass so hiding stays an event,
         not the school's whole life */
      var cand=null, candD=-1;
      for(var ct=0;ct<5;ct++){
        var trial=randBand(SPECIES.shiner.band);
        var td=dist3(trial[0],trial[1],trial[2],bass.x,bass.y,bass.z);
        if(td>candD){ candD=td; cand=trial; }
        if(td>5.5) break;
      }
      sim.schoolTarget=cand;
    }
    if(sim.schoolTarget){
      for(var s=0;s<3;s++) sim.schoolPt[s]+=(sim.schoolTarget[s]-sim.schoolPt[s])*Math.min(1,dt*.25);
    }
    /* pellet physics: sink, rest on floor, stale ones dissolve */
    sim.pellets.forEach(function(p){
      p.age+=dt;
      if(!p.rest){ p.y-=dt*.55; p.x+=Math.sin(sim.t*1.3+p.z*3)*dt*.15; if(p.y<=FLOOR_Y+.14){ p.y=FLOOR_Y+.14; p.rest=true; } }
      if(p.age>26) p.mass-=dt*.08;
    });
    sim.pellets=sim.pellets.filter(function(p){ return p.mass>.04; });

    /* school centroid / mean velocity for boids */
    var sc=[0,0,0], sv=[0,0,0], sn=0;
    sim.fish.forEach(function(f){ if(f.def.school){ sc[0]+=f.x; sc[1]+=f.y; sc[2]+=f.z; sv[0]+=f.vx; sv[1]+=f.vy; sv[2]+=f.vz; sn++; } });
    if(sn){ sc=[sc[0]/sn,sc[1]/sn,sc[2]/sn]; sv=[sv[0]/sn,sv[1]/sn,sv[2]/sn]; }
    var bassD=function(f){ return dist3(f.x,f.y,f.z,bass.x,bass.y,bass.z); };

    sim.fish.forEach(function(f){
      var sp=f.def;
      f.stateT+=dt; f.wpT-=dt; f.chewT=Math.max(0,f.chewT-dt);
      f.burst*=Math.exp(-dt*1.4);
      var dx=0, dy=0, dz=0, targetSpeed=sp.cruise;

      /* --- state selection --- */
      var np=nearestPellet(f);
      var wantFeed=np && (sp.bottom? np.d<3.4 : true);
      if(f.state!=="FEED" && wantFeed) f.state="FEED";
      else if(f.state==="FEED" && !np) f.state= sp.bottom? "REST" : (sp.school? "SCHOOL":"CRUISE");
      if(sp.school && f.state!=="FEED"){
        if(bassD(f)<2.5) f.state="HIDE";
        else if(f.state==="HIDE"){ f.hideClearT+=dt; if(bassD(f)>4.0 && f.hideClearT>1.2){ f.state="SCHOOL"; f.hideClearT=0; } }
        else f.state="SCHOOL";
      }
      if(sp.bottom && f.state!=="FEED"){
        f.restT-=dt;
        if(f.state==="REST" && f.restT<=0){
          /* reposition to one of the two nearest spots (short amble, not a migration) */
          var order=REST_SPOTS.map(function(rs,i){ return {i:i, d:dist3(f.x,f.y,f.z,rs[0],rs[1],rs[2])}; })
                              .sort(function(a,b){ return a.d-b.d; });
          var pick=order[rng()<.65?0:1].i;
          if(pick===f.restSpot) pick=order[1].i;
          f.restSpot=pick; f.state="REPOSITION";
        }
        else if(f.state==="REPOSITION"){
          var rs=REST_SPOTS[f.restSpot];
          if(dist3(f.x,f.y,f.z,rs[0],rs[1],rs[2])<.45){ f.state="REST"; f.restT=14+rng()*18; }
        }
      }

      /* --- desired velocity by state --- */
      if(f.state==="FEED" && np){
        dx=np.p.x-f.x; dy=np.p.y-f.y; dz=np.p.z-f.z;
        targetSpeed=Math.min(sp.max*.82, sp.cruise*1.9+.4);
        if(np.d<1.4) targetSpeed*=Math.max(.22, np.d/1.4); /* arrival: don't orbit the pellet */
        if(f.chewT>0) targetSpeed*=.25;
        if(np.d<.34+sp.r){ /* bite */
          np.p.mass-=sp.bite; sim.bites++;
          if(np.p.mass<=.04){ sim.eaten++; sim.log.push("eat"); }
          f.chewT=.45;
          np.p.x+=(rng()-.5)*.2; np.p.z+=(rng()-.5)*.2;
        }
      } else if(f.state==="HIDE"){
        var hp=nearestHide(f);
        dx=hp[0]-f.x; dy=hp[1]-f.y; dz=hp[2]-f.z;
        var hd=Math.hypot(dx,dy,dz);
        targetSpeed= hd<.6? .25 : sp.max*.92;
      } else if(f.state==="SCHOOL"){
        /* boids: cohesion to centroid, alignment, pull to school waypoint */
        dx=(sc[0]-f.x)*.55 + sv[0]*.7 + (sim.schoolPt[0]-f.x)*.30;
        dy=(sc[1]-f.y)*.55 + sv[1]*.7 + (sim.schoolPt[1]-f.y)*.30;
        dz=(sc[2]-f.z)*.55 + sv[2]*.7 + (sim.schoolPt[2]-f.z)*.30;
        /* baitfish drift: the whole school eases away as the bass approaches,
           so HIDE stays a close-pass event instead of the default state */
        var bd2=bassD(f);
        if(bd2<6.5 && bd2>1e-3){
          var rw=(6.5-bd2)*.38;
          dx+=(f.x-bass.x)/bd2*rw*sp.cruise; dy+=(f.y-bass.y)/bd2*rw*sp.cruise; dz+=(f.z-bass.z)/bd2*rw*sp.cruise;
        }
        targetSpeed=sp.cruise*(0.85+0.3*Math.sin(sim.t*.7+f.phase));
      } else if(f.state==="REST"){
        var rp=REST_SPOTS[f.restSpot];
        dx=(rp[0]-f.x)*1.4; dy=(rp[1]-f.y)*1.4; dz=(rp[2]-f.z)*1.4;
        targetSpeed=.12;
      } else if(f.state==="REPOSITION"){
        var rq=REST_SPOTS[f.restSpot];
        dx=rq[0]-f.x; dy=rq[1]-f.y; dz=rq[2]-f.z;
        targetSpeed=1.0;
      } else { /* CRUISE */
        if(f.wpT<=0 || dist3(f.x,f.y,f.z,f.wp[0],f.wp[1],f.wp[2])<1.1){ f.wp=randBand(sp.band); f.wpT=6+rng()*9; }
        dx=f.wp[0]-f.x; dy=f.wp[1]-f.y; dz=f.wp[2]-f.z;
        targetSpeed=sp.cruise;
      }
      var dl=Math.hypot(dx,dy,dz);
      var dvx=0,dvy=0,dvz=0;
      if(dl>1e-4){ dvx=dx/dl*targetSpeed; dvy=dy/dl*targetSpeed; dvz=dz/dl*targetSpeed; }

      /* --- separation from other fish --- */
      sim.fish.forEach(function(o){
        if(o===f) return;
        var pad=(sp.school && o.def.school)? .9 : .38;   /* schoolers hold ~2 body lengths */
        var d=dist3(f.x,f.y,f.z,o.x,o.y,o.z), min=sp.r+o.def.r+pad;
        if(d<min && d>1e-4){ var w=(min-d)/min*((sp.school && o.def.school)? 3.4 : 2.4); dvx+=(f.x-o.x)/d*w; dvy+=(f.y-o.y)/d*w; dvz+=(f.z-o.z)/d*w; }
      });
      /* --- obstacle avoidance (steering; hard resolve below backstops it) --- */
      OBSTACLES.forEach(function(o){
        var cp=obsClosest([f.x,f.y,f.z],o);
        var d=dist3(f.x,f.y,f.z,cp[0],cp[1],cp[2]), clear=sp.r+o.r;
        if(d<clear+1.15 && d>1e-4){
          var w=(1-(d-clear)/1.15)*3.2;
          dvx+=(f.x-cp[0])/d*w; dvy+=(f.y-cp[1])/d*w; dvz+=(f.z-cp[2])/d*w;
        }
      });
      /* --- soft bounds + depth-band spring --- */
      var m=1.3;
      if(f.x< -BX+m) dvx+=(-BX+m-f.x)*1.6; if(f.x> BX-m) dvx-=(f.x-(BX-m))*1.6;
      if(f.z< ZMIN+m) dvz+=(ZMIN+m-f.z)*1.6; if(f.z> ZMAX-m) dvz-=(f.z-(ZMAX-m))*1.6;
      if(f.y> CEIL_Y-.8) dvy-=(f.y-(CEIL_Y-.8))*2.0;
      if(f.y< FLOOR_Y+sp.r+.55) dvy+=(FLOOR_Y+sp.r+.55-f.y)*2.0;
      if(!sp.bottom){ var bc=(sp.band.y[0]+sp.band.y[1])/2; dvy+=(bc-f.y)*.14; }

      /* --- startle burst overrides --- */
      if(f.burst>.04){
        var bw=f.burst, bs=sp.max*(0.8+0.2*bw);
        dvx=dvx*(1-bw)+f.burstDir[0]*bs*bw;
        dvy=dvy*(1-bw)+f.burstDir[1]*bs*bw;
        dvz=dvz*(1-bw)+f.burstDir[2]*bs*bw;
      }

      /* --- integrate with limited acceleration (smooth steering) --- */
      var accel=sp.turn*4.2, maxD=accel*dt;
      var ax=dvx-f.vx, ay=dvy-f.vy, az=dvz-f.vz, al=Math.hypot(ax,ay,az);
      if(al>maxD){ ax*=maxD/al; ay*=maxD/al; az*=maxD/al; }
      f.vx+=ax; f.vy+=ay; f.vz+=az;
      var spd=Math.hypot(f.vx,f.vy,f.vz);
      if(spd>sp.max){ f.vx*=sp.max/spd; f.vy*=sp.max/spd; f.vz*=sp.max/spd; spd=sp.max; }
      f.x+=f.vx*dt; f.y+=f.vy*dt; f.z+=f.vz*dt;
      f.speed=spd;

      /* --- hard resolve: never inside an obstacle, never out of the water.
         Iterated resolve+clamp; a push that would drive the fish through the
         floor is slid horizontally instead (the under-log wedge case). --- */
      function clampBounds(){
        f.x=Math.max(-BX+sp.r, Math.min(BX-sp.r, f.x));
        f.z=Math.max(ZMIN+sp.r, Math.min(ZMAX-sp.r, f.z));
        f.y=Math.max(FLOOR_Y+sp.r*.72, Math.min(CEIL_Y-sp.r*.5, f.y));
      }
      for(var pass=0;pass<3;pass++){
        OBSTACLES.forEach(function(o){
          var cp=obsClosest([f.x,f.y,f.z],o);
          var d=dist3(f.x,f.y,f.z,cp[0],cp[1],cp[2]), clear=sp.r+o.r+.01;
          if(d<clear){
            var ux,uy,uz;
            if(d<1e-4){ ux=0; uy=1; uz=0; d=1; } else { ux=(f.x-cp[0])/d; uy=(f.y-cp[1])/d; uz=(f.z-cp[2])/d; }
            if(uy<0 && f.y<FLOOR_Y+clear*.95){
              uy=0;
              var hl=Math.hypot(ux,uz);
              if(hl<1e-3){ ux=1; uz=0; hl=1; }
              ux/=hl; uz/=hl;
            }
            f.x=cp[0]+ux*clear; f.y=cp[1]+uy*clear; f.z=cp[2]+uz*clear;
          }
        });
        if(pass<2) clampBounds(); /* final pass: obstacles win ties over bounds */
      }

      /* --- orientation: face velocity, bank into turns --- */
      if(spd>.12){
        var ty=Math.atan2(-f.vz,f.vx), tp=Math.asin(Math.max(-1,Math.min(1,f.vy/spd)));
        f.prevYaw=f.yaw;
        f.yaw=angLerp(f.yaw,ty,Math.min(1,dt*sp.turn*1.9));
        f.pitch=angLerp(f.pitch,tp,Math.min(1,dt*sp.turn*1.9));
        var yd=(f.yaw-f.prevYaw)/Math.max(dt,1e-4);
        f.yawRate=yd;
        var targetRoll=Math.max(-.65,Math.min(.65,-yd*.55));
        f.roll+=(targetRoll-f.roll)*Math.min(1,dt*5);
      } else {
        f.roll+=(0-f.roll)*Math.min(1,dt*3);
        f.pitch+=(0-f.pitch)*Math.min(1,dt*3);
      }
      /* tail phase advances with speed: faster swimming = faster, wider wiggle */
      f.phase+=dt*(3.2+spd*4.6);
    });
  };

  sim.clearance=function(f){ /* min surface clearance to any obstacle (neg = violation) */
    var best=1e9;
    OBSTACLES.forEach(function(o){
      var cp=obsClosest([f.x,f.y,f.z],o);
      var d=dist3(f.x,f.y,f.z,cp[0],cp[1],cp[2])-(o.r+f.def.r);
      if(d<best)best=d;
    });
    return best;
  };
  return sim;
}

if(typeof module!=="undefined" && module.exports){
  module.exports={createSim:createSim, SPECIES:SPECIES, OBSTACLES:OBSTACLES,
                  FLOOR_Y:FLOOR_Y, BX:BX, CEIL_Y:CEIL_Y, ZMIN:ZMIN, ZMAX:ZMAX};
}
if(typeof document==="undefined") return;

/* ================= TEXTURES (canvas-generated, PS2-era) =================
   Fish maps are 256x128: x = head->tail, y = dorsal->belly (drawn with the
   head at the left). Bark/rock/floor are tiling surfaces. All deliberately
   low-res; the shader samples them NEAREST so they stay chunky. */
function mkCanvas(w,h){ var c=document.createElement("canvas"); c.width=w; c.height=h; return c; }
function vgrad(ctx,w,h,stops){ var g=ctx.createLinearGradient(0,0,0,h); stops.forEach(function(s){ g.addColorStop(s[0],s[1]); }); ctx.fillStyle=g; ctx.fillRect(0,0,w,h); }
function scales(ctx,w,h,alpha){
  ctx.strokeStyle="rgba(20,24,12,"+alpha+")"; ctx.lineWidth=1;
  var r=7;
  for(var row=0;row<h/r+1;row++) for(var col=-1;col<w/r+1;col++){
    var cx=col*r*1.6+(row%2? r*.8:0), cy=row*r;
    ctx.beginPath(); ctx.arc(cx,cy,r,0.15*Math.PI,0.85*Math.PI); ctx.stroke();
  }
}
function eyeGill(ctx){
  ctx.fillStyle="#14161a"; ctx.beginPath(); ctx.arc(27,47,6.5,0,6.29); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.85)"; ctx.beginPath(); ctx.arc(25,44.5,2,0,6.29); ctx.fill();
  ctx.strokeStyle="rgba(15,18,10,.45)"; ctx.lineWidth=2.5;
  ctx.beginPath(); ctx.arc(44,64,30,-.9,.75); ctx.stroke();
}
function speckle(ctx,w,h,rng,n,cols,y0,y1,rmax){
  for(var i=0;i<n;i++){
    ctx.fillStyle=cols[Math.floor(rng()*cols.length)];
    ctx.globalAlpha=.25+rng()*.5;
    var r=.7+rng()*(rmax||2.2);
    ctx.beginPath(); ctx.arc(rng()*w, y0+rng()*(y1-y0), r, 0, 6.29); ctx.fill();
  }
  ctx.globalAlpha=1;
}
var TEX_PAINTERS={
  bass:function(ctx,w,h,rng){
    vgrad(ctx,w,h,[[0,"#55622f"],[.42,"#7d8c4c"],[.62,"#a9b078"],[1,"#d3cca6"]]);
    scales(ctx,w,h,.10);
    ctx.fillStyle="rgba(38,48,20,.28)";
    for(var i=0;i<7;i++){ var x=34+i*30+rng()*8; ctx.fillRect(x,6,10+rng()*8,44); }
    ctx.fillStyle="#2f3a1e"; ctx.fillRect(0,53,w,10);
    ctx.fillStyle="rgba(47,58,30,.7)";
    for(var j=0;j<w;j+=7) ctx.fillRect(j,50+((j*13)%5),7,3);
    eyeGill(ctx);
  },
  bluegill:function(ctx,w,h,rng){
    vgrad(ctx,w,h,[[0,"#3f6b5e"],[.45,"#6d9a83"],[.7,"#b6bd8d"],[1,"#e0c184"]]);
    scales(ctx,w,h,.12);
    ctx.fillStyle="rgba(24,44,40,.30)";
    for(var i=0;i<6;i++) ctx.fillRect(52+i*30,4,9,86);
    var g=ctx.createRadialGradient(42,110,4,42,110,52);
    g.addColorStop(0,"rgba(224,138,52,.95)"); g.addColorStop(1,"rgba(224,138,52,0)");
    ctx.fillStyle=g; ctx.fillRect(0,52,w,76);
    ctx.fillStyle="#173f3d"; ctx.beginPath(); ctx.arc(50,54,13,0,6.29); ctx.fill();
    ctx.fillStyle="rgba(70,160,190,.8)"; ctx.beginPath(); ctx.arc(50,54,6,0,6.29); ctx.fill();
    eyeGill(ctx);
  },
  trout:function(ctx,w,h,rng){
    vgrad(ctx,w,h,[[0,"#5f6136"],[.45,"#8f9160"],[.66,"#c2bd97"],[1,"#ddd6bd"]]);
    ctx.fillStyle="rgba(198,110,110,.5)"; ctx.fillRect(0,57,w,13);
    scales(ctx,w,h,.07);
    speckle(ctx,w,h,rng,240,["#2e2c18","#3d3a20"],4,96,2.4);
    speckle(ctx,w,h,rng,46,["#a03c2c","#b5502f"],30,100,1.8);
    eyeGill(ctx);
  },
  koi:function(ctx,w,h,rng){
    vgrad(ctx,w,h,[[0,"#e6dfcd"],[.6,"#efe9da"],[1,"#f4efe2"]]);
    scales(ctx,w,h,.06);
    ctx.fillStyle="#d8722c";
    var blobs=[[60,40,34],[130,66,42],[196,34,28],[96,92,24],[226,84,20],[24,80,16]];
    blobs.forEach(function(b){
      ctx.beginPath();
      ctx.ellipse(b[0],b[1],b[2],b[2]*.62,rng()*.8,0,6.29); ctx.fill();
      ctx.beginPath();
      ctx.ellipse(b[0]+b[2]*.5,b[1]+8,b[2]*.5,b[2]*.4,rng()*.8,0,6.29); ctx.fill();
    });
    ctx.fillStyle="rgba(110,110,110,.5)"; ctx.beginPath(); ctx.ellipse(160,96,16,9,.4,0,6.29); ctx.fill();
    eyeGill(ctx);
  },
  catfish:function(ctx,w,h,rng){
    vgrad(ctx,w,h,[[0,"#626a76"],[.5,"#828a96"],[1,"#c9ccd2"]]);
    for(var i=0;i<70;i++){
      ctx.fillStyle="rgba(40,46,56,"+(.05+rng()*.13)+")";
      ctx.beginPath(); ctx.ellipse(rng()*w,rng()*h*.8,6+rng()*18,4+rng()*9,rng()*3,0,6.29); ctx.fill();
    }
    speckle(ctx,w,h,rng,120,["#d6dae0","#aab0ba"],4,110,1.6);
    eyeGill(ctx);
  },
  shiner:function(ctx,w,h,rng){
    vgrad(ctx,w,h,[[0,"#8fa5ae"],[.45,"#c3d2d6"],[.62,"#dde6e4"],[1,"#eef2f0"]]);
    scales(ctx,w,h,.14);
    ctx.fillStyle="rgba(198,164,80,.85)"; ctx.fillRect(0,60,w,3);
    ctx.fillStyle="rgba(90,110,120,.5)"; ctx.fillRect(0,52,w,2);
    eyeGill(ctx);
  },
  bark:function(ctx,w,h,rng){
    ctx.fillStyle="#4c3a26"; ctx.fillRect(0,0,w,h);
    for(var i=0;i<130;i++){
      ctx.strokeStyle=rng()<.5? "rgba(34,24,14,"+(.25+rng()*.4)+")" : "rgba(122,94,60,"+(.2+rng()*.35)+")";
      ctx.lineWidth=.8+rng()*2.4;
      var y=rng()*h; ctx.beginPath(); ctx.moveTo(-6,y);
      ctx.bezierCurveTo(w*.3,y+(rng()-.5)*9, w*.7,y+(rng()-.5)*9, w+6,y+(rng()-.5)*6); ctx.stroke();
    }
    for(var k=0;k<5;k++){
      var kx=rng()*w, ky=rng()*h;
      ctx.strokeStyle="rgba(26,18,10,.75)"; ctx.lineWidth=2;
      ctx.beginPath(); ctx.ellipse(kx,ky,7+rng()*6,4+rng()*3,0,0,6.29); ctx.stroke();
      ctx.fillStyle="rgba(20,13,7,.8)"; ctx.beginPath(); ctx.ellipse(kx,ky,2.6,1.7,0,0,6.29); ctx.fill();
    }
  },
  rock:function(ctx,w,h,rng){
    ctx.fillStyle="#6d6c64"; ctx.fillRect(0,0,w,h);
    for(var i=0;i<90;i++){
      ctx.fillStyle=rng()<.5? "rgba(70,69,62,"+(.15+rng()*.3)+")" : "rgba(140,138,128,"+(.12+rng()*.25)+")";
      ctx.beginPath(); ctx.ellipse(rng()*w,rng()*h,4+rng()*16,3+rng()*10,rng()*3,0,6.29); ctx.fill();
    }
    for(var m=0;m<14;m++){
      ctx.fillStyle="rgba(96,116,62,"+(.14+rng()*.22)+")";
      ctx.beginPath(); ctx.ellipse(rng()*w,rng()*h,5+rng()*13,3+rng()*7,rng()*3,0,6.29); ctx.fill();
    }
  },
  floor:function(ctx,w,h,rng){
    ctx.fillStyle="#4a4023"; ctx.fillRect(0,0,w,h);
    var leaf=["#6b5a2e","#7a6a35","#5a4a26","#8a7a45","#77603a","#67702f"];
    for(var i=0;i<170;i++){
      ctx.fillStyle=leaf[Math.floor(rng()*leaf.length)];
      ctx.globalAlpha=.35+rng()*.5;
      ctx.save(); ctx.translate(rng()*w,rng()*h); ctx.rotate(rng()*3.2);
      ctx.beginPath(); ctx.ellipse(0,0,4+rng()*6,2+rng()*2.6,0,0,6.29); ctx.fill(); ctx.restore();
    }
    ctx.globalAlpha=1;
    speckle(ctx,w,h,rng,150,["#2f2812","#8d8163","#6e6250"],0,h,2.4);
    for(var d=0;d<8;d++){
      ctx.fillStyle="rgba(24,20,8,.28)";
      ctx.beginPath(); ctx.ellipse(rng()*w,rng()*h,18+rng()*26,10+rng()*14,rng()*3,0,6.29); ctx.fill();
    }
  },
  white:function(ctx,w,h){ ctx.fillStyle="#ffffff"; ctx.fillRect(0,0,w,h); }
};
function buildTextures(gl){
  var out={};
  Object.keys(TEX_PAINTERS).forEach(function(key,idx){
    var big=(key==="bark"||key==="floor");
    var w=key==="white"?4:(key==="rock"?128:256), h=key==="white"?4:(key==="rock"?128:(big?256:128));
    var c=mkCanvas(w,h);
    TEX_PAINTERS[key](c.getContext("2d"), w, h, mulberry32(9000+idx*131));
    var tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
    out[key]=tex;
  });
  return out;
}

/* ================= RENDERER (browser only) ================= */
var cv=document.getElementById("tank-canvas"); if(!cv) return;
var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var sim=createSim(20261201);
var eatenMirror=0;
window.__tankTest={log:function(){return sim.log.slice();}, eaten:function(){return sim.eaten;},
  bites:function(){return sim.bites;},
  feed:function(fx){ sim.feed((fx-.5)*19); },
  startle:function(fx,fy){ sim.startle((fx-.5)*19, (0.5-(fy==null?.5:fy))*9); },
  fish:function(){return sim.fish.length;},
  states:function(){return sim.fish.map(function(f){return f.state;});},
  stats:function(){return fishStats;},
  sample:function(){return samplePixels();},
  state:function(){return {fish:sim.fish.map(function(f){return [f.x,f.y,f.z,f.state];}),
    pellets:sim.pellets.map(function(p){return [p.x,p.y,p.z];})};}};

var gl=cv.getContext("webgl",{preserveDrawingBuffer:true})||cv.getContext("experimental-webgl",{preserveDrawingBuffer:true});
if(!gl){
  var c2=cv.getContext("2d");
  if(c2){ var W0=cv.width=960,H0=cv.height=430; var g0=c2.createLinearGradient(0,0,0,H0);
    g0.addColorStop(0,"#5d7350"); g0.addColorStop(1,"#232d1e"); c2.fillStyle=g0; c2.fillRect(0,0,W0,H0); }
  sim.log.push("no-webgl");
  return;
}
var TEX=buildTextures(gl);

function sh(type,src){ var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s); return s; }
var prog=gl.createProgram();
gl.attachShader(prog,sh(gl.VERTEX_SHADER,
  "attribute vec3 aPos; attribute vec4 aCol; attribute vec2 aUv; varying vec4 vCol; varying vec2 vUv; uniform mat4 uProj;"+
  "void main(){ vCol=aCol; vUv=aUv; gl_Position=uProj*vec4(aPos,1.0); }"));
gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,
  "precision mediump float; varying vec4 vCol; varying vec2 vUv; uniform sampler2D uTex;"+
  "void main(){ gl_FragColor=texture2D(uTex,vUv)*vCol; }"));
gl.linkProgram(prog); gl.useProgram(prog);
var aPos=gl.getAttribLocation(prog,"aPos"), aCol=gl.getAttribLocation(prog,"aCol"),
    aUv=gl.getAttribLocation(prog,"aUv"), uProj=gl.getUniformLocation(prog,"uProj"),
    uTex=gl.getUniformLocation(prog,"uTex");
var bufPos=gl.createBuffer(), bufCol=gl.createBuffer(), bufUv=gl.createBuffer();
gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
gl.uniform1i(uTex,0); gl.activeTexture(gl.TEXTURE0);

var W=0,H=0;
function size(){
  var r=cv.getBoundingClientRect();
  W=cv.width=Math.max(320,Math.floor((r.width||960)*.6));
  H=cv.height=Math.floor(W*430/960);
}
size(); window.addEventListener("resize",size);

/* ---------- math / color: murk fog, top light ---------- */
var FOG=[0.30,0.36,0.22], CAMZ=17;
function hexRgb(hex){ var n=parseInt(hex.slice(1),16); return [((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255]; }
function shade(rgb,n){
  var L=[-.35,.8,.45], f=.42+.58*Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);
  return [Math.min(1,rgb[0]*f),Math.min(1,rgb[1]*f),Math.min(1,rgb[2]*f)];
}
function fogMix(rgb,depth){
  var f=Math.max(0,Math.min(1,(depth-13.5)/13)); f=f*f*(3-2*f);
  return [rgb[0]+(FOG[0]-rgb[0])*f, rgb[1]+(FOG[1]-rgb[1])*f, rgb[2]+(FOG[2]-rgb[2])*f, f];
}
function rotY(p,a){ var c=Math.cos(a),s=Math.sin(a); return [p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c]; }
function rotX(p,a){ var c=Math.cos(a),s=Math.sin(a); return [p[0],p[1]*c-p[2]*s,p[1]*s+p[2]*c]; }
function rotZ(p,a){ var c=Math.cos(a),s=Math.sin(a); return [p[0]*c-p[1]*s,p[0]*s+p[1]*c,p[2]]; }

var camTX=0, camTY=0, camX=0, camY=0;
cv.addEventListener("pointermove",function(e){
  var r=cv.getBoundingClientRect();
  camTX=((e.clientX-r.left)/r.width-.5)*2; camTY=((e.clientY-r.top)/r.height-.5)*2;
});
cv.addEventListener("pointerleave",function(){ camTX=0; camTY=0; });

/* click = feed (delayed slightly so a double-click becomes a startle instead) */
var pendingFeed=null;
cv.addEventListener("pointerdown",function(e){
  var r=cv.getBoundingClientRect();
  var fx=(e.clientX-r.left)/r.width, fy=(e.clientY-r.top)/r.height;
  if(pendingFeed){
    clearTimeout(pendingFeed); pendingFeed=null;
    sim.startle((fx-.5)*19,(0.5-fy)*9);
  } else {
    pendingFeed=setTimeout(function(){ pendingFeed=null; sim.feed((fx-.5)*19); },230);
  }
});

/* ---------- frame builders ---------- */
var G={}, BP=[], BC=[], BU=[];
function grp(key){ if(!G[key]) G[key]={p:[],c:[],u:[]}; return G[key]; }
function xform(p){
  var v=[p[0]-camX, p[1]-camY, p[2]-CAMZ];
  v=rotY(v,-camX*.012); v=rotX(v,camY*.010);
  return v;
}
function triG(key,a,b,c,ua,ub,uc,opts){
  opts=opts||{};
  var g=grp(key);
  var u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
  var n=[u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
  var len=Math.hypot(n[0],n[1],n[2])||1; n=[n[0]/len,n[1]/len,n[2]/len];
  var base=opts.tint||[1,1,1];
  var vv=[xform(a),xform(b),xform(c)], uvs=[ua,ub,uc];
  for(var i=0;i<3;i++){
    var src=opts.vcols? opts.vcols[i] : base;
    var rgb=opts.noShade? src.slice() : shade(src,n);
    var col=opts.noFog? [rgb[0],rgb[1],rgb[2]] : fogMix(rgb,-vv[i][2]);
    g.p.push(vv[i][0],vv[i][1],vv[i][2]);
    g.c.push(col[0],col[1],col[2],1);
    g.u.push(uvs[i][0],uvs[i][1]);
  }
}
function quadG(key,a,b,c,d,ua,ub,uc,ud,opts){ triG(key,a,b,c,ua,ub,uc,opts); triG(key,a,c,d,ua,uc,ud,opts); }
function boxG(key,x,y,z,s,tint){
  var x0=x-s/2,x1=x+s/2,y0=y-s/2,y1=y+s/2,z0=z-s/2,z1=z+s/2, o={tint:tint}, z=[0,0];
  quadG(key,[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1],z,z,z,z,o);
  quadG(key,[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0],z,z,z,z,o);
  quadG(key,[x1,y1,z1],[x1,y1,z0],[x1,y0,z0],[x1,y0,z1],z,z,z,z,o);
  quadG(key,[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0],z,z,z,z,o);
}
/* blended billboard quad (rays, motes, bubbles) */
function bquad(cx,cy,cz,hw,hh,rgb,a){
  var c=xform([cx,cy,cz]);
  var vv=[[c[0]-hw,c[1]-hh,c[2]],[c[0]+hw,c[1]-hh,c[2]],[c[0]+hw,c[1]+hh,c[2]],[c[0]-hw,c[1]+hh,c[2]]];
  var idx=[0,1,2,0,2,3];
  for(var i=0;i<6;i++){ BP.push(vv[idx[i]][0],vv[idx[i]][1],vv[idx[i]][2]); BC.push(rgb[0],rgb[1],rgb[2],a); BU.push(0,0); }
}

/* ---------- fish geometry: textured tube body, profile stations ---------- */
var ST_U=[0,.10,.28,.48,.68,.86,1], ST_HH=[.30,.78,1,.88,.62,.30,.16], ST_HW=[.42,.85,1,.86,.60,.30,.14];
function fishVerts(f){
  var sp=f.def, len=sp.len, hH=sp.h/2, hW=sp.w/2, NV=8, NS=ST_U.length;
  var amp=len*.16*(.3+.7*Math.min(1,f.speed/2.2));
  function xf(p,u){
    var q=[p[0],p[1],p[2]+Math.sin(f.phase-u*3.8)*amp*Math.pow(u,1.15)];
    q=rotX(q,f.roll); q=rotZ(q,f.pitch); q=rotY(q,f.yaw);
    return [q[0]+f.x,q[1]+f.y,q[2]+f.z];
  }
  function ringPt(i,j){
    var a=j/NV*Math.PI*2, u=ST_U[i];
    return {p:xf([(0.5-u)*len, Math.sin(a)*ST_HH[i]*hH, Math.cos(a)*ST_HW[i]*hW], u),
            uv:[u, .5+.5*Math.sin(a)]};
  }
  var key=f.sp, i, j;
  var vStart=grp(key).p.length/3;
  for(i=0;i<NS-1;i++) for(j=0;j<NV;j++){
    var j1=(j+1)%NV;
    var A=ringPt(i,j), B=ringPt(i,j1), C=ringPt(i+1,j1), D=ringPt(i+1,j);
    triG(key,A.p,B.p,C.p,A.uv,B.uv,C.uv); triG(key,A.p,C.p,D.p,A.uv,C.uv,D.uv);
  }
  /* nose cap */
  var nose={p:xf([len*.60,0,0],0), uv:[0,.5]};
  for(j=0;j<NV;j++){ var j2=(j+1)%NV, E=ringPt(0,j), F=ringPt(0,j2); triG(key,nose.p,F.p,E.p,nose.uv,F.uv,E.uv); }
  /* tail fin (fan, double-wound so it reads from both sides) */
  var pedT=[-len/2, ST_HH[6]*hH*.8, 0], pedB=[-len/2, -ST_HH[6]*hH*.8, 0];
  var tipT=[-len/2-len*.21, len*.18, 0], tipB=[-len/2-len*.21, -len*.18, 0], notch=[-len/2-len*.13, 0, 0];
  function fv(p,v){ return {p:xf(p,1.12), uv:[.985, v]}; }
  var pT=fv(pedT,.6), pB=fv(pedB,.4), tT=fv(tipT,.93), tB=fv(tipB,.07), nt=fv(notch,.5);
  triG(key,pT.p,tT.p,nt.p,pT.uv,tT.uv,nt.uv); triG(key,pT.p,nt.p,tT.p,pT.uv,nt.uv,tT.uv);
  triG(key,pB.p,nt.p,tB.p,pB.uv,nt.uv,tB.uv); triG(key,pB.p,tB.p,nt.p,pB.uv,tB.uv,nt.uv);
  triG(key,pT.p,nt.p,pB.p,pT.uv,nt.uv,pB.uv); triG(key,pT.p,pB.p,nt.p,pT.uv,pB.uv,nt.uv);
  /* dorsal fin */
  var dU=[.30,.48,.65], dH=[.07,.115,.07];
  var db=[], dt2=[];
  dU.forEach(function(u,k){
    var x=(0.5-u)*len, hh=0, hw=0;
    for(var s=0;s<NS-1;s++) if(u>=ST_U[s]&&u<=ST_U[s+1]){ var fr=(u-ST_U[s])/(ST_U[s+1]-ST_U[s]); hh=ST_HH[s]+(ST_HH[s+1]-ST_HH[s])*fr; }
    db.push({p:xf([x,hh*hH*.94,0],u), uv:[u,.965]});
    dt2.push({p:xf([x-len*.04,hh*hH+len*dH[k],0],u), uv:[u,.90]});
  });
  for(i=0;i<2;i++){ triG(key,db[i].p,db[i+1].p,dt2[i+1].p,db[i].uv,db[i+1].uv,dt2[i+1].uv);
                    triG(key,db[i].p,dt2[i+1].p,dt2[i].p,db[i].uv,dt2[i+1].uv,dt2[i].uv);
                    triG(key,db[i].p,dt2[i+1].p,db[i+1].p,db[i].uv,dt2[i+1].uv,db[i+1].uv);
                    triG(key,db[i].p,dt2[i].p,dt2[i+1].p,db[i].uv,dt2[i].uv,dt2[i+1].uv); }
  /* anal fin */
  var a1={p:xf([(0.5-.72)*len,-ST_HH[4]*hH*.92,0],.72), uv:[.72,.05]},
      a2={p:xf([(0.5-.86)*len,-ST_HH[5]*hH*.92,0],.86), uv:[.86,.05]},
      a3={p:xf([(0.5-.80)*len,-ST_HH[4]*hH-len*.06,0],.8), uv:[.8,.12]};
  triG(key,a1.p,a2.p,a3.p,a1.uv,a2.uv,a3.uv); triG(key,a1.p,a3.p,a2.p,a1.uv,a3.uv,a2.uv);
  /* pectoral fins */
  [1,-1].forEach(function(s){
    var b1={p:xf([len*.30,-hH*.18,s*ST_HW[1]*hW*.95],.12), uv:[.14,.42]},
        b2={p:xf([len*.18,-hH*.34,s*ST_HW[2]*hW*.95],.24), uv:[.26,.40]},
        tp={p:xf([len*.10,-hH*.18-len*.075,s*(ST_HW[2]*hW+len*.10)],.2), uv:[.2,.46]};
    triG(key,b1.p,b2.p,tp.p,b1.uv,b2.uv,tp.uv); triG(key,b1.p,tp.p,b2.p,b1.uv,tp.uv,b2.uv);
  });
  /* catfish barbels */
  if(f.sp==="catfish"){
    [1,-1].forEach(function(s){
      var m1=[len*.47,-hH*.28,s*hW*.42], m2=[len*.44,-hH*.45,s*hW*.6];
      var t1=[len*.68,-hH*.55,s*hW*1.7], t2=[len*.64,-hH*.85,s*hW*1.9];
      var o={tint:[.62,.64,.68]};
      triG(key,xf(m1,.02),xf(t1,.02),xf(m2,.02),[.02,.12],[.02,.12],[.02,.12],o);
      triG(key,xf(m2,.02),xf(t1,.02),xf(t2,.02),[.02,.12],[.02,.12],[.02,.12],o);
    });
  }
  return {key:key, start:vStart, end:grp(key).p.length/3};
}

/* ---------- decor geometry: built from the sim's obstacle definitions ---------- */
function logMesh(a,b,r,rep){
  var d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], dl=Math.hypot(d[0],d[1],d[2])||1;
  d=[d[0]/dl,d[1]/dl,d[2]/dl];
  var up=Math.abs(d[1])>.9? [1,0,0]:[0,1,0];
  var u=[d[1]*up[2]-d[2]*up[1], d[2]*up[0]-d[0]*up[2], d[0]*up[1]-d[1]*up[0]];
  var ul=Math.hypot(u[0],u[1],u[2])||1; u=[u[0]/ul,u[1]/ul,u[2]/ul];
  var v=[d[1]*u[2]-d[2]*u[1], d[2]*u[0]-d[0]*u[2], d[0]*u[1]-d[1]*u[0]];
  var NV=7, rings=[0,.5,1];
  function rp(t,j){
    var ang=j/NV*Math.PI*2, rr=r*(1-.14*t)*(1+.06*Math.sin(t*9+j*2.3));
    var cx=a[0]+(b[0]-a[0])*t, cy=a[1]+(b[1]-a[1])*t, cz=a[2]+(b[2]-a[2])*t;
    return {p:[cx+(u[0]*Math.cos(ang)+v[0]*Math.sin(ang))*rr,
               cy+(u[1]*Math.cos(ang)+v[1]*Math.sin(ang))*rr,
               cz+(u[2]*Math.cos(ang)+v[2]*Math.sin(ang))*rr], uv:[t*rep, j/NV]};
  }
  for(var i=0;i<rings.length-1;i++) for(var j=0;j<NV;j++){
    var j1=(j+1)%NV, A=rp(rings[i],j), B=rp(rings[i],j1), C=rp(rings[i+1],j1), D=rp(rings[i+1],j);
    triG("bark",A.p,B.p,C.p,A.uv,B.uv,C.uv); triG("bark",A.p,C.p,D.p,A.uv,C.uv,D.uv);
  }
  [0,1].forEach(function(e){
    var cen={p:e? b:a, uv:[.5,.5]}, o={tint:[.5,.44,.38]};
    for(var j=0;j<NV;j++){ var j1=(j+1)%NV, A=rp(e,j), B=rp(e,j1);
      if(e) triG("bark",cen.p,A.p,B.p,cen.uv,A.uv,B.uv,o); else triG("bark",cen.p,B.p,A.p,cen.uv,B.uv,A.uv,o); }
  });
}
/* Boulders: a subdivided icosahedron with smooth low-frequency radial
   displacement — lumpy and rounded, never faceted cones/gems. Moss tints
   the up-facing verts, sediment lightens them; bottoms stay buried. */
function rockMesh(c,r,seed){
  var rng=mulberry32(seed);
  var ph=[rng()*6.28, rng()*6.28, rng()*6.28];
  var gt=(1+Math.sqrt(5))/2;
  function nrm(v){ var l=Math.hypot(v[0],v[1],v[2])||1; return [v[0]/l,v[1]/l,v[2]/l]; }
  var V=[[-1,gt,0],[1,gt,0],[-1,-gt,0],[1,-gt,0],[0,-1,gt],[0,1,gt],[0,-1,-gt],[0,1,-gt],[gt,0,-1],[gt,0,1],[-gt,0,-1],[-gt,0,1]].map(nrm);
  var F=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
         [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
  var midCache={};
  function mid(i,j){
    var k=i<j? i*1000+j : j*1000+i;
    if(midCache[k]!=null) return midCache[k];
    V.push(nrm([(V[i][0]+V[j][0])/2,(V[i][1]+V[j][1])/2,(V[i][2]+V[j][2])/2]));
    midCache[k]=V.length-1; return midCache[k];
  }
  var F2=[];
  F.forEach(function(f){
    var a=f[0],b=f[1],cc=f[2], ab=mid(a,b), bc=mid(b,cc), ca=mid(cc,a);
    F2.push([a,ab,ca],[b,bc,ab],[cc,ca,bc],[ab,bc,ca]);
  });
  var pts=V.map(function(d){
    var lobe=0.5+0.5*Math.sin(d[0]*2.7+ph[0])*Math.cos(d[1]*2.1+ph[1])
             +0.22*Math.sin(d[2]*3.4+ph[2]+d[0]*1.3);
    var f=(0.86+0.26*Math.max(0,Math.min(1,lobe)))*r;
    var up=Math.max(0,Math.min(1,(d[1]-0.05)/0.75));
    var moss=Math.max(0,Math.min(0.85, up*(0.45+0.4*Math.sin(d[0]*5.1+ph[2])*Math.cos(d[2]*4.3+ph[0]))));
    var col=[(1-moss*0.42)*(0.94+up*0.08), (1-moss*0.24)*(0.94+up*0.07), (1-moss*0.55)*(0.92+up*0.03)];
    return {p:[c[0]+d[0]*f, c[1]+d[1]*f*0.74, c[2]+d[2]*f],
            uv:[Math.atan2(d[2],d[0])/6.283+.5, .5+d[1]*.5], col:col};
  });
  F2.forEach(function(f){
    var A=pts[f[0]],B=pts[f[1]],C=pts[f[2]];
    triG("rock",A.p,B.p,C.p,A.uv,B.uv,C.uv,{vcols:[A.col,B.col,C.col]});
  });
}
/* The riverbed: large soft undulations over the sim's flat FLOOR_Y.
   Mostly troughs (down to -0.55), crests capped at +0.26 so the bed never
   reaches a resting fish or a settled pellet. Visual only — the sim keeps
   its flat floor; decor sits in the bed, half-buried. */
function bedHeight(x,z){
  var b=0.20*Math.sin(x*0.42+1.7)*Math.cos(z*0.5)
      +0.15*Math.sin(x*0.83-0.6)*Math.sin(z*0.77+2.0)
      +0.09*Math.sin(x*1.6+z*1.25+0.4);
  return FLOOR_Y+Math.max(-0.55,Math.min(0.26,b));
}
function floorMesh(){
  var X0=-24,X1=24,Z0=-17,Z1=7,SX=2.0,SZ=1.6;
  function pt(x,z){
    var y=bedHeight(x,z);
    var d=(y-FLOOR_Y+0.55)/0.81;                 /* 0 trough .. 1 crest */
    var s=0.70+0.40*d;                           /* troughs sit darker */
    return {p:[x,y,z], uv:[x*0.14, z*0.14], col:[s, s*(0.99+0.03*d), s*0.96]};
  }
  for(var x=X0;x<X1;x+=SX) for(var z=Z0;z<Z1;z+=SZ){
    var A=pt(x,z),B=pt(x+SX,z),C=pt(x+SX,z+SZ),D=pt(x,z+SZ);
    triG("floor",A.p,C.p,B.p,A.uv,C.uv,B.uv,{vcols:[A.col,C.col,B.col]});
    triG("floor",A.p,D.p,C.p,A.uv,D.uv,C.uv,{vcols:[A.col,D.col,C.col]});
  }
}
/* Low pond weed: short blade tufts rooted in the bed. Nothing tall,
   nothing conical — no trees in the water. */
var WEEDS=[[-8.9,-4.4],[-5.5,-5.1],[9.9,-4.3],[-9.9,1.4],[2.2,3.4],[7.4,-5.4],[-3.1,-6.0],[11.3,-3.3]];
function weedTuft(x,z,t,seed){
  var rng=mulberry32(seed);
  for(var i=0;i<6;i++){
    var bx=x+(rng()-.5)*.7, bz=z+(rng()-.5)*.7, by=bedHeight(bx,bz);
    var h=.45+rng()*.5, lean=(rng()-.5)*.3+Math.sin(t*.9+seed+i)*0.06;
    var wdt=.045+rng()*.03;
    var o={tint:hexRgb(rng()<.5? "#425f31":"#4e7040")};
    var tip=[bx+lean, by+h, bz];
    triG("white",[bx-wdt,by,bz],[bx+wdt,by,bz],tip,[0,0],[0,0],[0,0],o);
    triG("white",[bx+wdt,by,bz],[bx-wdt,by,bz],tip,[0,0],[0,0],[0,0],o);
  }
}
var MOTES=[]; (function(){ var r=mulberry32(4242);
  for(var i=0;i<70;i++) MOTES.push({x:-12+r()*24, y:-5.4+r()*11.4, z:-6+r()*10.4, s:.05+r()*.11, ph:r()*6.28, dr:.1+r()*.25});
})();
var BUB=[]; for(var j=0;j<10;j++) BUB.push({x:-2.5+((j*17)%10)*.06, y:-5+((j*23)%10), z:-2.8+((j*7)%6)*.08, r:.07+((j*11)%8)*.012, s:.5+((j*13)%8)*.09});
var RAYS=[{x:-6.5,w:2.3,sl:2.7,a:.075},{x:-.5,w:1.5,sl:2.2,a:.055},{x:4.8,w:2.9,sl:3.1,a:.065}];

var fishStats=[];
function frame(now){
  var t=now/1000;
  G={}; BP=[]; BC=[]; BU=[];
  camX+=(camTX*1.7+Math.sin(t*.13)*.5-camX)*.04;
  camY+=(camTY*-1.0+Math.cos(t*.11)*.3-camY)*.04;
  /* NO backdrop, no walls: the clear color IS the fog color, so open water
     fades into murk in every direction and nothing reads as an aquarium.
     The riverbed runs far past full-fog depth, so its edges never show. */
  floorMesh();
  /* decor from the obstacle table: logs/branches (capsules) + rocks (spheres) */
  OBSTACLES.forEach(function(o,ix){
    if(o.t==="cap") logMesh(o.a,o.b,o.r, o.r>.4? 2.2:1.2);
    else rockMesh(o.c,o.r*1.04, 500+ix*77);
  });
  /* low weed tufts in the bed */
  WEEDS.forEach(function(wd,ix){ weedTuft(wd[0], wd[1], t, 700+ix*31); });
  /* fish */
  fishStats=[]; var fishRanges=[];
  sim.fish.forEach(function(f){ fishRanges.push(fishVerts(f)); });
  sim.fish.forEach(function(f){
    var cen=xform([f.x,f.y,f.z]), dep=-cen[2];
    var top=xform([f.x,f.y+f.def.h*.62,f.z]), bot=xform([f.x,f.y-f.def.h*.62,f.z]);
    function py(v){ return (v[1]*(1/Math.tan(.37))/dep)*.5*H; }
    fishStats.push({depth:Math.round(dep*10)/10, screenH:Math.round(Math.abs(py(top)-py(bot))),
                    fog:Math.round(fogMix([0,0,0],dep)[3]*100)/100, col:f.def.col, sp:f.sp, state:f.state});
  });
  /* pellets (settled ones rest on the bed, not the sim's flat floor) */
  sim.pellets.forEach(function(p){
    var s=.1+.13*Math.cbrt(Math.max(p.mass,.05));
    var py=p.rest? Math.max(p.y, bedHeight(p.x,p.z)+0.13) : p.y;
    boxG("white",p.x,py,p.z,s,[.79,.63,.31]);
  });
  /* blend pass: god rays, motes, bubbles */
  RAYS.forEach(function(r,i){
    var a=r.a*(0.72+0.28*Math.sin(t*.23+i*2.1));
    var z=-5.9, swayA=Math.sin(t*.1+i)*0.4;
    var vv=[[r.x+swayA,6.4,z],[r.x+r.w+swayA,6.4,z],[r.x+r.w+r.sl,-5.4,z],[r.x+r.sl,-5.4,z]];
    var cc=[[.82,.88,.62,a],[.82,.88,.62,a],[.82,.88,.62,0],[.82,.88,.62,0]];
    var vx=vv.map(xform), idx=[0,1,2,0,2,3];
    for(var k=0;k<6;k++){ BP.push(vx[idx[k]][0],vx[idx[k]][1],vx[idx[k]][2]); BC.push(cc[idx[k]][0],cc[idx[k]][1],cc[idx[k]][2],cc[idx[k]][3]); BU.push(0,0); }
  });
  MOTES.forEach(function(mo){
    var mx=mo.x+Math.sin(t*mo.dr+mo.ph)*0.7, my=mo.y+Math.sin(t*mo.dr*.6+mo.ph*2)*0.45;
    var cen=xform([mx,my,mo.z]), dep=-cen[2];
    var a=Math.max(.03,.17-(dep-12)*.008);
    bquad(mx,my,mo.z, mo.s,mo.s, [.85,.88,.75], a);
  });
  BUB.forEach(function(b){
    b.y+=b.s*.016; if(b.y>5.2){ b.y=-2.4; }
    bquad(b.x+Math.sin(t*2.2+b.z*7)*.14, b.y, b.z, b.r, b.r, [1,1,1], .15);
  });
  /* draw */
  var proj=new Float32Array(16), fr=1/Math.tan(.37), asp=W/H, near=.5, far=60;
  proj[0]=fr/asp; proj[5]=fr; proj[10]=(far+near)/(near-far); proj[11]=-1; proj[14]=2*far*near/(near-far);
  gl.viewport(0,0,W,H);
  gl.clearColor(FOG[0],FOG[1],FOG[2],1); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(uProj,false,proj);
  function drawArrays(P,C,U){
    if(!P.length) return;
    gl.bindBuffer(gl.ARRAY_BUFFER,bufPos); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(P),gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufCol); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(C),gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aCol); gl.vertexAttribPointer(aCol,4,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufUv); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(U),gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(aUv); gl.vertexAttribPointer(aUv,2,gl.FLOAT,false,0,0);
    gl.drawArrays(gl.TRIANGLES,0,P.length/3);
  }
  gl.depthMask(true); gl.disable(gl.BLEND);
  Object.keys(G).forEach(function(key){
    gl.bindTexture(gl.TEXTURE_2D, TEX[key]||TEX.white);
    drawArrays(G[key].p, G[key].c, G[key].u);
  });
  gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.bindTexture(gl.TEXTURE_2D, TEX.white); drawArrays(BP,BC,BU);
  gl.depthMask(true); gl.disable(gl.BLEND);
  var flatP=[], flatC=[];
  Object.keys(G).forEach(function(key){ flatP=flatP.concat(G[key].p); flatC=flatC.concat(G[key].c); });
  window.__tankCore={lastFrame:{pos:flatP,col:flatC,bpos:BP.slice(),bcol:BC.slice(),fishRanges:fishRanges},
    species:Object.keys(SPECIES), fog:FOG.slice(),
    project:function(v){ var d=-v[2]; return [(v[0]*fr/asp/d)*.5+.5, (v[1]*fr/d)*.5+.5, d]; }};
}
function samplePixels(){
  frame(performance.now());
  var px=new Uint8Array(W*H*4); gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,px);
  var nonBg=0, orange=0, i, r,g,b;
  for(i=0;i<px.length;i+=16){
    r=px[i]; g=px[i+1]; b=px[i+2];
    var dClear=Math.abs(r-77)+Math.abs(g-92)+Math.abs(b-56);
    if(dClear>70) nonBg++;
    if(r>150&&g>70&&g<175&&b<110) orange++;
  }
  return {w:W,h:H,nonBg:nonBg,orangeFish:orange};
}
var running=false, inView=false, lastNow=0;
function loop(now){
  if(!running) return;
  var dt=Math.min(.05,(now-lastNow)/1000||.016); lastNow=now;
  sim.step(dt);
  frame(now);
  requestAnimationFrame(loop);
}
function start(){ if(running||reduce) return; running=true; lastNow=performance.now(); requestAnimationFrame(loop); }
function stop(){ running=false; }
if(reduce){
  size();
  for(var q=0;q<75;q++) sim.step(1/30);
  frame(1600); sim.log.push("static-frame");
}else{
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ inView=e.isIntersecting; if(inView){ size(); start(); } else stop(); }); },{threshold:.12}).observe(cv);
  } else start();
  document.addEventListener("visibilitychange",function(){ if(document.hidden) stop(); else if(inView) start(); });
  sim.log.push("swim");
}
})();
