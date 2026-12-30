// @ts-nocheck
/* eslint-disable */
// Ported from KAEL ORION interactive Canvas 2D spaceflight, physics & cockpit engine.
// All assets load from cached /public/images and /public/textures files.
// Every listener uses an AbortController signal so React unmount/StrictMode cleans up completely.

export function mountSpaceEngine(): () => void {
  const ac = new AbortController();
  const { signal } = ac;
  let disposed = false;
  let rafId = 0;

  const svWrap = document.getElementById("svWrap");
  const svArt = document.getElementById("svArt");
  if (!document.getElementById("c") || !document.getElementById("spacer")) {
    return () => {};
  }

const $=s=>document.querySelector(s),cv=$('#c'),ctx=cv.getContext('2d');
let W,H,dpr;
function fit(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
addEventListener('resize',fit,{signal});fit();
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
// stars
const S=Array.from({length:650},()=>({x:rnd()*2-1,y:rnd()*2-1,z:rnd()*.95+.05,h:190+rnd()*70}));
// ================= GALAXY DYNAMICS (real units, readable on purpose) =================
const KMS_PER_KPC_TO_RAD_PER_MYR = 1.0227e-3;  // 1 km/s/kpc = 1.0227e-3 rad/Myr
const MYR_PER_SEC = 1.5;                        // time compression: 1 s on screen = 1.5 Myr

// Flat rotation curve with a soft core: what spiral galaxies actually show.
function rotationCurve(rKpc, vFlat, rCore) {
  return vFlat * rKpc / Math.sqrt(rKpc * rKpc + rCore * rCore);   // km/s
}

// Angular speed of a star on a circular orbit, in radians per screen-second.
function omegaPerSec(rUnit, galaxy) {
  const rKpc  = Math.max(rUnit * galaxy.R, 0.5);                  // unit radius -> kiloparsecs
  const omega = rotationCurve(rKpc, galaxy.vFlat, galaxy.rCore) / rKpc;   // km/s per kpc
  return omega * KMS_PER_KPC_TO_RAD_PER_MYR * MYR_PER_SEC;
}

// galaxies + cosmic web
const gauss=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
function mk(arms,n,tw,h0,h1){const o=[];
 for(let i=0;i<n;i++){const t=Math.pow(rnd(),.75),hot=rnd()<.04;o.push({r:t,a:t*tw+(i%arms)*6.283/arms+gauss()*.3*(1-t*.5),s:rnd()*1.5+.5,c:hot?'hsla(330,90%,75%,.9)':`hsla(${lerp(h0,h1,cl(t*1.6))},85%,${lerp(88,64,t)}%,${.4+rnd()*.5})`})}
 for(let i=0;i<1200;i++){const r=rnd()*rnd()*.28;o.push({r,a:rnd()*6.283,s:rnd()*1.6+.4,c:`hsla(40,90%,${75+rnd()*20}%,${.4+rnd()*.5})`})}
 return o}
const AND=mk(2,4200,5,38,220),MW=mk(4,6500,4.2,40,205);
AND.meta={name:'M31 ANDROMEDA',vFlat:250,rCore:2,R:30};MW.meta={name:'MILKY WAY',vFlat:220,rCore:1.5,R:15};
for(let i=0;i<1400;i++){const x=gauss()*.3,y=gauss()*.05;MW.push({r:Math.hypot(x,y),a:Math.atan2(y,x)+.5,s:rnd()*1.5+.5,c:`hsla(45,95%,${78+rnd()*18}%,${.5+rnd()*.4})`,w:omegaPerSec(.3,MW.meta)})}
for(const P of [AND,MW])for(const q of P)if(q.w===undefined)q.w=omegaPerSec(q.r,P.meta);
// ---- Galaxies made of code: every particle is a character of this page's own source
const GW=13,GH=18;
const srcOf=fs=>fs.map(f=>f.toString()).join('\n').replace(/\/\/.*$/gm,'').replace(/\s+/g,'');
const SRC_AND=srcOf([rotationCurve,omegaPerSec,gravityAccel,guidanceThrust,simulateShip]),SRC_MW=srcOf([apY,apNodes,shipFlight,mwPos,drawShip,orbAdv]);
const GLY=(()=>{const chars=[...new Set((SRC_AND+SRC_MW).split(''))],cv=document.createElement('canvas'),g=cv.getContext('2d'),map=new Map();
  cv.width=chars.length*GW;cv.height=12*3*GH;g.font="700 16px ui-monospace,Menlo,Consolas,monospace";g.textBaseline='top';
  chars.forEach((c,i)=>{map.set(c,i);for(let h=0;h<12;h++)for(let a=0;a<3;a++){g.fillStyle=`hsla(${h*30+15},95%,74%,${[.32,.5,.78][a]})`;g.fillText(c,i*GW+.5,(h*3+a)*GH+.5)}});
  return{cv,map}})();
function codeify(P,arms,n,src){
  const arm=[];for(let k=0;k<arms;k++)arm.push(P.slice(0,n).filter((_,i)=>i%arms===k).sort((a,b)=>a.r-b.r));
  let pos=0;for(const A of arm)for(const q of A)q.ch=GLY.map.get(src[pos++%src.length]);
  P.slice(n).forEach(q=>{q.ch=GLY.map.get(src[Math.floor(rnd()*src.length)])});
  for(const q of P){const m=/hsla\(([\d.]+),[^,]+,[^,]+,([\d.]+)\)/.exec(q.c),a=+m[2];q.hb=Math.round(m[1]/30)%12;q.ab=a<.55?0:a<.8?1:2}}
codeify(AND,2,4200,SRC_AND);codeify(MW,4,6500,SRC_MW);

const N=[];for(let c=0;c<16;c++){const o=[gauss(),gauss(),gauss()];for(let i=0;i<55;i++)N.push([o[0]+gauss()*.12,o[1]+gauss()*.12,o[2]+gauss()*.12,rnd()])}
for(let f=0;f<22;f++){const a=N[Math.floor(rnd()*N.length)],b=N[Math.floor(rnd()*N.length)];for(let i=0;i<22;i++){const u=rnd();N.push([lerp(a[0],b[0],u)+gauss()*.03,lerp(a[1],b[1],u)+gauss()*.03,lerp(a[2],b[2],u)+gauss()*.03,rnd()])}}
// disk particles
const D=Array.from({length:700},()=>({r:.5+Math.pow(rnd(),1.4)*1.2,a:rnd()*6.28,s:rnd()*1.8+.5}));
// earth features
const L=Array.from({length:46},()=>({x:rnd()*2-1,y:rnd()*.42,w:rnd()*.2+.05,h:rnd()*.06+.02,k:rnd()}));
const C=Array.from({length:320},()=>({x:rnd()*1.8-.9,y:.03+rnd()*.38,f:rnd()*6}));

function gal(P,sc,ys,rot,cx,cy,al,tl,cam=0){
  const ct=Math.cos(tl),st=Math.sin(tl);
  ctx.save();ctx.globalAlpha=al;ctx.globalCompositeOperation='lighter';
  let g=ctx.createRadialGradient(cx,cy,0,cx,cy,sc*.5);g.addColorStop(0,'rgba(255,230,170,.9)');g.addColorStop(.25,'rgba(255,170,90,.28)');g.addColorStop(1,'rgba(80,100,255,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const gk=cl(Math.sqrt(sc/H)*1.2,.6,1.4);
  for(const q of P){const a=q.a+q.w*rot+cam,x=Math.cos(a)*q.r*sc,y=Math.sin(a)*q.r*sc*ys,gh=(7+3*q.s)*gk,gw=gh*GW/GH;ctx.drawImage(GLY.cv,q.ch*GW,(q.hb*3+q.ab)*GH,GW,GH,cx+x*ct-y*st-gw/2,cy+x*st+y*ct-gh/2,gw,gh)}
  ctx.restore();
  return(r,a0)=>{const a=a0+omegaPerSec(r,P.meta)*rot+cam,x=Math.cos(a)*r*sc,y=Math.sin(a)*r*sc*ys;return[cx+x*ct-y*st,cy+x*st+y*ct]}}
function andro(p,t){const al=Math.max(1-ease(cl((p-.4)/.06)),ease(cl((p-.94)/.05))*.85);if(al<=.01)return;
  const q=Math.min(p,.17),k=ease(cl(p/.17)),m=ease(cl((p-.17)/.25)),late=p>.6;let sc,x,y,ys;
  if(late){sc=H*.2;x=W*.74;y=H*.26;ys=.25}else{sc=lerp(lerp(H*1.05,H*.16,k),H*.08,m);x=lerp(lerp(W/2,W*.25,k),W*.8,m);y=lerp(lerp(H/2,H*.3,k),H*.2,m);ys=lerp(.22,.3,k)}
  ANDR={x,y,sc,ys,tl:-.5+q*4,al};const S=p<.07?shipPose(p,t,ANDR):null;if(S)commUpdate(S);else ckHide();const back=S&&S.b>.6&&S.z<0;if(back)drawShip(S,t);
  gal(AND,sc,ys,t,x,y,al,-.5+q*4,late?0:q*8);if(S&&!back)drawShip(S,t);
  lab('M31 · ANDROMEDA',x-52,y+sc*.5+16,al*cl((p-.08)/.05))}
function web(p,t){const v=ease(cl((p-.1)/.05))*(1-ease(cl((p-.29)/.05)));if(v<=.01)return;
  const an=p*7+t*.04,c=Math.cos(an),s=Math.sin(an),sc=H*lerp(.9,.55,cl((p-.1)/.2));
  ctx.save();ctx.globalAlpha=v;ctx.globalCompositeOperation='lighter';
  for(const q of N){const x=q[0]*c-q[2]*s,z=q[0]*s+q[2]*c+2.6,k=1.6/z;ctx.fillStyle=`hsla(${q[3]<.5?210:30},90%,${70+q[3]*25}%,${cl(k*.7)})`;const r=k*(1.2+q[3]*2);ctx.fillRect(W/2+x*sc*k,H/2+q[1]*sc*k,r,r)}
  const m=cl((p-.2)/.08),g=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,40+m*140);g.addColorStop(0,`rgba(255,240,200,${.9*m})`);g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();
  lab('MILKY WAY',W/2-34,H/2+60+m*60,v*m)}
function lab(s,x,y,a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#4df3ff';ctx.font='11px JetBrains Mono,monospace';ctx.fillText(s,x,y);ctx.restore()}
function sky(){}
function milky(p,t){const al=ease(cl((p-.26)/.04))*(1-ease(cl((p-.5)/.05)));if(al<=0)return;const k=ease(cl((p-.27)/.25));
  const f=gal(MW,lerp(H*.22,H*3.4,k),lerp(.5,.9,k),t,W/2,H/2,al,.4-k*.4);
  if(p<.46){const[x,y]=f(.55,2.31),pu=6+3*Math.sin(t*4);ctx.save();ctx.globalAlpha=al*(1-cl((p-.38)/.08));ctx.strokeStyle=ctx.fillStyle='#4df3ff';ctx.shadowColor='#4df3ff';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(x,y,pu,0,6.283);ctx.stroke();ctx.fillRect(x-1.5,y-1.5,3,3);ctx.font='11px JetBrains Mono,monospace';ctx.fillText('SOL · YOU ARE HERE',x+16,y+4);ctx.restore()}}
function warpStars(p,t,dt){
  const sa=lerp(.3,1,cl((p-.3)/.1)),warp=cl((p-.38)/.08)*(1-cl((p-.74)/.06)),v=(.0004+warp*.03+(p>.78?.0007:0))*dt*60;
  ctx.lineCap='round';
  for(const s of S){
    const pz=s.z;s.z-=v;
    if(s.z<=.02){s.x=rnd()*2-1;s.y=rnd()*2-1;s.z=1;continue}
    const k=Math.max(W,H)*.25,q=Math.min(1,pz+v*15*warp),x1=W/2+s.x/s.z*k,y1=H/2+s.y/s.z*k,x0=W/2+s.x/q*k,y0=H/2+s.y/q*k;
    ctx.strokeStyle=`hsla(${s.h},90%,${75+warp*20}%,${cl(1.1-s.z)*(.45+warp*.55)*sa})`;ctx.lineWidth=(1-s.z)*(1.4+warp*1.5);
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  }
}
let simT=0,kk=0;
const PL=[['MERCURY',.39,2,'#a8a8a8',.4],['VENUS',.72,3.6,'#e8c47a',1.7],['EARTH',1,3.8,'#2f7fd0',3.1],['MARS',1.52,2.8,'#c8572f',4.4],['JUPITER',5.2,11,'#d9b48a',.9],['SATURN',9.58,9.5,'#e3cf9a',2.6],['URANUS',19.2,6,'#8fe0e8',5.2],['NEPTUNE',30.1,5.8,'#4a6bf0',3.8]];
const AB=Array.from({length:320},()=>({a:2.2+rnd(),t:rnd()*6.283}));
const YS=.38,WS=.7,thP=(i,q=simT)=>PL[i][4]+q*WS/Math.pow(PL[i][1],1.5);
function sunDir(){const th=thP(2),x=-Math.cos(th),y=-Math.sin(th)*YS,n=Math.hypot(x,y)||1;return[x/n,y/n]}
function dc(q,l0,l1){const u=cl((q.r-.5)/1.2),b=Math.cos(q.a)/Math.sqrt(q.r);return`hsla(${lerp(48,10,u)+b*14},100%,${lerp(l0,l1,u)+b*7}%,${cl(.62+b*.35)})`}
function disc(x,y,r,col,dx,dy){const g=ctx.createRadialGradient(x+dx*r*.45,y+dy*r*.45,r*.05,x,y,r*1.05);g.addColorStop(0,col);g.addColorStop(.55,col);g.addColorStop(1,'#04040c');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill()}
function solar(p,t){
  const a=ease(cl((p-.845)/.03))*(1-ease(cl((p-.93)/.02)));if(a<=.01)return;
  const Z=Math.pow(40,kk),u=Math.min(W,H*1.3)*.42/5.5,ps=Math.max(.6,u/60),te=thP(2),sx=W/2-Math.cos(te)*u*kk*Z,sy=H/2-Math.sin(te)*u*YS*kk*Z,la=Math.max(0,a*(1-kk*3));
  ctx.save();ctx.globalAlpha=a;ctx.lineWidth=1;ctx.strokeStyle='rgba(120,190,255,.16)';
  for(const pl of PL){const d=Math.sqrt(pl[1])*u*Z;ctx.beginPath();ctx.ellipse(sx,sy,d,d*YS,0,0,6.283);ctx.stroke()}
  ctx.fillStyle='rgba(200,190,170,.6)';
  for(const b of AB){const an=b.t+simT*WS/Math.pow(b.a,1.5),d=Math.sqrt(b.a)*u*Z;ctx.fillRect(sx+Math.cos(an)*d,sy+Math.sin(an)*d*YS,1.2,1.2)}
  const B=PL.map((pl,i)=>{const th=thP(i),d=Math.sqrt(pl[1])*u,y=Math.sin(th)*d*YS;return{i,pl,th,y,px:sx+Math.cos(th)*d*Z,py:sy+y*Z,r:pl[2]*ps*Math.pow(Z,i==2?1.1:.6)}});
  const planet=b=>{const dx0=sx-b.px,dy0=sy-b.py,n=Math.hypot(dx0,dy0)||1,dx=dx0/n,dy=dy0/n,{px,py,r,pl}=b;
    if(b.i==5){ctx.strokeStyle='rgba(227,207,154,.55)';ctx.lineWidth=Math.max(1,r*.35);ctx.beginPath();ctx.ellipse(px,py,r*2.1,r*2.1*YS,0,0,6.283);ctx.stroke()}
    if(b.i==2&&ESP)eDisc(px,py,r,dx,dy);else disc(px,py,r,pl[3],dx,dy);
    if(b.i==5){ctx.beginPath();ctx.ellipse(px,py,r*2.1,r*2.1*YS,0,0,Math.PI);ctx.stroke()}
    if(b.i==2&&r>6){ctx.strokeStyle='rgba(140,210,255,.5)';ctx.lineWidth=Math.max(1,r*.06);ctx.beginPath();ctx.arc(px,py,r*1.03,0,6.283);ctx.stroke();const m=b.th*13.4;disc(px+Math.cos(m)*r*3,py+Math.sin(m)*r*3*YS,r*.27,'#c4c4c4',dx,dy)}
    lab(pl[0],px+r+6,py+4,la)};
  B.filter(b=>b.y<0).forEach(planet);
  const sr=Math.max(9,u*.32)*Math.pow(Z,.4);
  ctx.save();ctx.globalCompositeOperation='lighter';let g=ctx.createRadialGradient(sx,sy,0,sx,sy,sr*6);g.addColorStop(0,'rgba(255,210,110,.7)');g.addColorStop(.3,'rgba(255,140,40,.2)');g.addColorStop(1,'rgba(255,100,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();
  g=ctx.createRadialGradient(sx,sy,0,sx,sy,sr*(1+.03*Math.sin(t*3)));g.addColorStop(0,'#fff8dc');g.addColorStop(.7,'#ffc547');g.addColorStop(1,'#ff8a1f');ctx.fillStyle=g;ctx.beginPath();ctx.arc(sx,sy,sr,0,6.283);ctx.fill();lab('SUN',sx+sr+8,sy+4,la);
  B.filter(b=>b.y>=0).forEach(planet);ctx.restore()}
function nebula(p){const a=ease(cl((p-.78)/.04))*(1-ease(cl((p-.82)/.04)));if(a<=.01)return;const gr=1+(p-.78)*5,hs=[280,200,330,190,20,260];
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<6;i++){const x=W/2+Math.cos(i*1.1+1)*W*.38*gr,y=H/2+Math.sin(i*1.7)*H*.35*gr,r=Math.max(W,H)*.35*gr,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`hsla(${hs[i]},90%,60%,${.38*a})`);g.addColorStop(1,`hsla(${hs[i]},90%,40%,0)`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.restore()}
function blackhole(p,t,dt){
  const v=ease(cl((p-.44)/.07))*(1-ease(cl((p-.76)/.04)));if(v<=.01)return;
  const R=lerp(6,H*.78,ease(cl((p-.46)/.3))),cx=W/2,cy=H/2,tl=.18,ct=Math.cos(tl),st=Math.sin(tl);
  ctx.save();ctx.globalAlpha=v;
  let g=ctx.createRadialGradient(cx,cy,R*.3,cx,cy,R*2);g.addColorStop(0,'rgba(255,160,50,.45)');g.addColorStop(.5,'rgba(255,90,30,.12)');g.addColorStop(1,'rgba(255,60,0,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.globalCompositeOperation='lighter';
  const pos=(q,sy,k)=>{const x=Math.cos(q.a)*q.r*R*k,y=Math.sin(q.a)*q.r*R*sy;return[cx+x*ct-y*st,cy+x*st+y*ct]};
  for(const q of D){q.a+=dt*1.4/Math.pow(q.r,1.5);const back=Math.sin(q.a)<0,c=dc(q,88,52);
    ctx.fillStyle=c;const z=q.s*(R/120+.6);
    if(back){let[x,y]=pos(q,.17,1);ctx.fillRect(x,y,z,z);[x,y]=pos(q,.62,.62);ctx.fillRect(x,y,z*1.2,z*1.2)}}
  ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#000';ctx.beginPath();ctx.arc(cx,cy,R*.34,0,6.283);ctx.fill();
  ctx.globalCompositeOperation='lighter';
  for(const q of D){if(Math.sin(q.a)>=0){const[x,y]=pos(q,.17,1);const z=q.s*(R/100+.7);ctx.fillStyle=dc(q,95,58);ctx.fillRect(x,y,z,z)}}
  ctx.strokeStyle='rgba(255,235,200,.95)';ctx.shadowColor='#ffb060';ctx.shadowBlur=30;ctx.lineWidth=Math.max(1,R*.012);
  ctx.beginPath();ctx.arc(cx,cy,R*.345,0,6.283);ctx.stroke();ctx.restore();
}
const TEX_DAY="/textures/earth-day.jpg";
const TEX_NIGHT="/textures/earth-night.jpg";
const TEX_CLOUD="/textures/earth-clouds.jpg";
let TD,TN,TC,ESP=null,cap=null,capX,capI,capT=0;const O=[0,0,0];
function loadTex(src,cb){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);cb(x.getImageData(0,0,im.width,im.height))};im.src=src}
function samp(im,u,v,ch){const w=im.width,h=im.height,x=u*w-.5,y=cl(v*h-.5,0,h-1.001),x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0,xa=((x0%w)+w)%w,xb=(xa+1)%w,d=im.data,a=(y0*w+xa)*4,b=(y0*w+xb)*4,c=((y0+1)*w+xa)*4,e=((y0+1)*w+xb)*4;
  for(let k=0;k<ch;k++)O[k]=(d[a+k]*(1-fx)+d[b+k]*fx)*(1-fy)+(d[c+k]*(1-fx)+d[e+k]*fx)*fy}
function earthPix(nx,ny,nz,spin,tl,L,lit,o){
  const ct=Math.cos(tl),st=Math.sin(tl),y2=ny*ct-nz*st,z2=ny*st+nz*ct,lat=Math.asin(cl(-y2,-1,1)),u=(((Math.atan2(nx,z2)+spin)/6.283185+.5)%1+1)%1,v=.5-lat/Math.PI;
  samp(TD,u,v,3);let r=O[0],g=O[1],b=O[2],c=0;
  if(TC){samp(TC,u,v,1);c=O[0]/255*.85}
  r=r*(1-c)+240*c;g=g*(1-c)+244*c;b=b*(1-c)+250*c;
  if(lit){const d=nx*L[0]+ny*L[1]+nz*L[2],k=cl((d+.12)/.47),m=k*k*(3-2*k),oc=cl((b-r)/90)*(1-c),hx=L[0],hy=L[1],hz=L[2]+1,hn=Math.hypot(hx,hy,hz),sp=Math.pow(Math.max(0,(nx*hx+ny*hy+nz*hz)/hn),70)*oc*.7*m;
    r*=.035+.965*m;g*=.035+.965*m;b*=.04+.96*m;
    if(TN){samp(TN,u,v,1);const n=O[0]/255*Math.pow(1-m,2)*(1-c*.8);r+=n*255;g+=n*190;b+=n*90}
    const rim=Math.pow(1-nz,3)*(.25+m*.9);r+=60*rim+sp*255;g+=140*rim+sp*255;b+=255*rim+sp*255}
  else{const rim=Math.pow(1-nz,3);r+=40*rim;g+=100*rim;b+=230*rim}
  o[0]=r;o[1]=g;o[2]=b}
function sprite(){const S=256,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S),d=im.data,o=[0,0,0];let i=0;
  for(let y=0;y<S;y++)for(let X=0;X<S;X++,i+=4){const nx=(X+.5-S/2)/(S/2),ny=(y+.5-S/2)/(S/2),q=nx*nx+ny*ny;if(q>=1)continue;const nz=Math.sqrt(1-q);earthPix(nx,ny,nz,.35,.35,null,false,o);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];d[i+3]=255}
  x.putImageData(im,0,0);return c}
function eDisc(x,y,r,dx,dy){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.clip();ctx.drawImage(ESP,x-r,y-r,2*r,2*r);
  const g=ctx.createRadialGradient(x+dx*r*.5,y+dy*r*.5,r*.1,x,y,r*1.1);g.addColorStop(0,'rgba(0,0,10,0)');g.addColorStop(.55,'rgba(0,0,10,.1)');g.addColorStop(1,'rgba(0,0,10,.93)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
loadTex(TEX_DAY,d=>{TD=d;ESP=sprite()});loadTex(TEX_NIGHT,d=>TN=d);loadTex(TEX_CLOUD,d=>TC=d);
let capK='',capY=0,capH=0,capR=0;
const NB=[-1.2864,36.8172],RAD=Math.PI/180,S1=48,Sa=()=>Math.max(W,H)*.75/6371,Sof=u=>Sa()*Math.pow(S1/Sa(),u);
const zoomU=q=>{const x=cl(q/.85);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
function viewP(u,ep){
  const Re0=Math.max(W,H)*.75,top0=lerp(H*1.15,H*.8,ep),Re=Sof(u)*6371,c=ease(cl(u/.6)),ph=NB[0]*RAD,la=NB[1]*RAD,p00=-.75,l00=.5+spinT*.012;
  const pos=(p0,l0)=>[Math.cos(ph)*Math.sin(la-l0),Math.cos(p0)*Math.sin(ph)-Math.sin(p0)*Math.cos(ph)*Math.cos(la-l0)];
  const[x0,y0]=pos(p00,l00),N0x=W/2+Re0*x0,N0y=top0+Re0-Re0*y0,p0=lerp(p00,ph,c),l0=lerp(l00,la,c),[x,y]=pos(p0,l0),Nx=lerp(N0x,W/2,c),Ny=lerp(N0y,H/2,c);
  return{Re,p0,l0,Nx,Ny,cx:Nx-Re*x,cy:Ny+Re*y,S:Sof(u)}}
function renderView(V,L){
  const rs=.4,{cx,cy,Re,p0,l0}=V,y0=Math.max(0,Math.floor(cy-Re)),y1=Math.min(H,Math.ceil(cy+Re));
  if(y0>=y1){capH=0;return}
  const cw=Math.ceil(W*rs),mh=Math.ceil(H*rs)+1;
  if(!cap||cap.width!==cw||cap.height!==mh){cap=document.createElement('canvas');cap.width=cw;cap.height=mh;capX=cap.getContext('2d');capI=capX.createImageData(cw,mh)}
  const nr=Math.min(mh,Math.ceil((y1-y0)*rs)),d=capI.data,o=[0,0,0];let i=0;
  for(let r=0;r<nr;r++){const ny=(y0+(r+.5)/rs-cy)/Re;for(let x=0;x<cw;x++,i+=4){const nx=((x+.5)/rs-cx)/Re,q=nx*nx+ny*ny;if(q>=1){d[i+3]=0;continue}const nz=Math.sqrt(1-q);earthPix(nx,ny,nz,l0,p0,L,true,o);d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];d[i+3]=cl(nz*14)*255}}
  capX.putImageData(capI,0,0,0,0,cw,nr);capY=y0;capR=nr;capH=nr/rs}
function earth(p,t){
  const ep=ease(cl((p-.92)/.08));if(ep<=0)return;
  const u=zoomU(qc),V=viewP(u,ep),ga=1-ease(cl((u-.42)/.16));if(ga<=.005)return;
  const{Re,cx,cy}=V;ctx.save();ctx.globalAlpha=cl(ep*2)*ga;
  if(Re<Math.max(W,H)*3){const g=ctx.createRadialGradient(cx,cy,Re*.96,cx,cy,Re*1.07);g.addColorStop(0,'rgba(90,170,255,0)');g.addColorStop(.4,'rgba(120,200,255,.75)');g.addColorStop(1,'rgba(40,100,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,Re*1.07,0,6.283);ctx.fill()}
  const sd=sunDir(),sx=sd[0],sy=-Math.abs(sd[1])-.25,sn=Math.hypot(sx,sy),Ld=[sx/sn*.8,sy/sn*.8,.55],now=performance.now(),key=[cx,cy,Re,V.p0,V.l0].map(v=>v.toFixed(3)).join();
  if(TD&&key!==capK&&(qc>0||!cap||now-capT>80)){capT=now;capK=key;renderView(V,Ld)}
  if(cap&&capH)ctx.drawImage(cap,0,0,cap.width,capR,0,capY,W,capH);else if(!TD){ctx.fillStyle='#0b3a7a';ctx.beginPath();ctx.arc(cx,cy,Re,0,6.283);ctx.fill()}
  if(u<.06){const top=cy-Re,gx=W/2+sx/sn*W*.4,gy=top+10+sy/sn*H*.2,g=ctx.createRadialGradient(gx,gy,0,gx,gy,W*.4);g.addColorStop(0,'rgba(255,210,140,.5)');g.addColorStop(1,'rgba(255,120,50,0)');ctx.globalAlpha*=1-u/.06;ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(0,top-H*.2,W,H*.6)}
  ctx.restore()}
// ---- Nairobi
const bo=x=>{const n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375};
const RIFT=[[1,35.9],[.2,36.1],[-.5,36.3],[-1,36.35],[-1.5,36.5],[-2.5,36.8]];
const REG=[['MOUNT KENYA',-.1521,37.3084],['KILIMANJARO',-3.0674,37.3556],['NAIVASHA',-.7717,36.35],['NAKURU',-.3031,36.08],['THIKA',-1.0333,37.0693],['MACHAKOS',-1.5177,37.2634],['MOMBASA',-4.0435,39.6682],['KISUMU',-.0917,34.768]];
const ROADS=[['A109 · MOMBASA RD',[[-1.2864,36.8172],[-1.301,36.84],[-1.3192,36.9275],[-1.37,37.1],[-1.9,37.6]]],['THIKA SUPERHIGHWAY',[[-1.2864,36.8172],[-1.26,36.86],[-1.18,36.93],[-1.0396,37.0693]]],['A104 · TO NAIVASHA',[[-1.2864,36.8172],[-1.2676,36.8108],[-1.25,36.75],[-1.17,36.64],[-.7167,36.4333]]],['NGONG RD',[[-1.2864,36.8172],[-1.3,36.78],[-1.3194,36.7076],[-1.3667,36.65]]]];
const PARK=[[-1.335,36.78],[-1.34,36.9],[-1.355,36.99],[-1.4,37.01],[-1.425,36.95],[-1.415,36.83],[-1.38,36.78]];
const PL2=[['WESTLANDS',-1.2676,36.8108],['KAREN',-1.3194,36.7076],['JKIA ✈',-1.3192,36.9275],['NGONG HILLS',-1.4533,36.6486],['EASTLEIGH',-1.2753,36.8486]];
function pin(x,y,al){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.shadowColor='#ff8a3d';ctx.shadowBlur=24;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-6,-14,-22,-26,-22,-44);ctx.arc(0,-44,22,Math.PI,0);ctx.bezierCurveTo(22,-26,6,-14,0,0);ctx.closePath();const g=ctx.createLinearGradient(0,-66,0,0);g.addColorStop(0,'#ffd08a');g.addColorStop(1,'#ff6a2b');ctx.fillStyle=g;ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#02030a';ctx.beginPath();ctx.arc(0,-44,8,0,6.283);ctx.fill();ctx.restore()}
function nairobi(t){
  const u=zoomU(qc);if(u<=.01||rcP>.16)return;
  const V=rcP>0?{S:pathRe(rcP)/6371,Nx:W/2,Ny:H/2}:viewP(u,1),S=V.S,Nx=V.Nx,Ny=V.Ny,ma=rcP>0?ease(cl((S-1.2)/2.5)):ease(cl((u-.32)/.18)),ra=cl((u-.04)/.1)*(1-ease(cl((u-.45)/.12)));
  const X=lon=>Nx+(lon-NB[1])*111.3*S,Y=lat=>Ny-(lat-NB[0])*110.6*S;
  const mono='11px JetBrains Mono,monospace',tx=(s,x,y,a,c)=>{ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=c||'#4df3ff';ctx.font=mono;ctx.fillText(s,x,y);ctx.restore()};
  const line=(pts,col,w,dash,a)=>{ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash||[]);ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(X(q[1]),Y(q[0])):ctx.moveTo(X(q[1]),Y(q[0])));ctx.stroke();ctx.restore()};
  const dot=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill()};
  if(ma>.005){
    ctx.save();ctx.globalAlpha=ma;ctx.fillStyle='rgba(3,8,18,.95)';ctx.fillRect(0,0,W,H);
    const bg=ctx.createRadialGradient(Nx,Ny,0,Nx,Ny,Math.max(W,H)*.7);bg.addColorStop(0,'rgba(12,50,70,.6)');bg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    const st=[1000,500,200,100,50,20,10,5,2,1,.5,.2].find(k=>k*S>=95)||.2,sp=st*S;
    ctx.strokeStyle='rgba(77,243,255,.07)';ctx.lineWidth=1;ctx.beginPath();
    for(let x=((Nx%sp)+sp)%sp;x<W;x+=sp){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=((Ny%sp)+sp)%sp;y<H;y+=sp){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();
    const reg=1-ease(cl((S-3)/5)),met=ease(cl((S-1.5)/3))*(1-ease(cl((S-30)/15))),cit=ease(cl((S-10)/14));
    if(reg>.01){
      line([[0,30],[0,45]],'#ff8a3d',1.2,[8,6],reg);tx('EQUATOR · 0°',16,Y(0)-6,reg,'#ff8a3d');
      line(RIFT,'rgba(165,107,255,.8)',2,[10,8],reg);tx('GREAT RIFT VALLEY',X(36.2)+10,Y(-.5),reg,'#a56bff');
      for(const r of REG){const x=X(r[2]),y=Y(r[1]);dot(x,y,3,'#4df3ff');tx(r[0],x+8,y+4,reg)}
      ctx.save();ctx.globalAlpha*=reg;ctx.strokeStyle='rgba(77,243,255,.5)';ctx.beginPath();ctx.ellipse(X(36.35),Y(-.7717),9*S,9*S,0,0,6.283);ctx.stroke();ctx.restore()}
    if(met>.01){
      ctx.save();ctx.globalAlpha*=met;ctx.fillStyle='rgba(70,200,120,.16)';ctx.strokeStyle='rgba(90,230,140,.7)';ctx.setLineDash([6,5]);ctx.beginPath();PARK.forEach((q,i)=>i?ctx.lineTo(X(q[1]),Y(q[0])):ctx.moveTo(X(q[1]),Y(q[0])));ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
      tx('NAIROBI NATIONAL PARK',X(36.84),Y(-1.385),met,'#5ae68c');
      for(const r of ROADS){line(r[1],'rgba(255,150,70,.6)',1.6,[],met);const e=r[1][r[1].length-1];tx(r[0],X(e[1])+6,Y(e[0])-6,met*.8,'#ffa860')}
      for(const r of PL2){const x=X(r[2]),y=Y(r[1]);dot(x,y,2.5,'#fff');tx(r[0],x+7,y+4,met*cl((S-4)/4))}}
    if(cit>.01){
      ctx.save();ctx.globalAlpha*=cit;ctx.strokeStyle='rgba(77,243,255,.35)';ctx.lineWidth=1;
      for(const k of [1,2.5,5]){ctx.setLineDash([3,6]);ctx.beginPath();ctx.arc(Nx,Ny,k*S,0,6.283);ctx.stroke();tx(k+' KM',Nx+k*S*.71+4,Ny-k*S*.71,1)}
      ctx.setLineDash([]);ctx.strokeStyle='rgba(255,170,90,.32)';const R=1.6*S,an=.5,ca=Math.cos(an),sa=Math.sin(an);
      ctx.beginPath();for(let i=-9;i<=9;i++){const d=i*.18*S,h=Math.sqrt(Math.max(0,R*R-d*d));ctx.moveTo(Nx+ca*d-sa*h,Ny+sa*d+ca*h);ctx.lineTo(Nx+ca*d+sa*h,Ny+sa*d-ca*h);ctx.moveTo(Nx-sa*d-ca*h,Ny+ca*d-sa*h);ctx.lineTo(Nx-sa*d+ca*h,Ny+ca*d+sa*h)}ctx.stroke();
      dot(X(36.814),Y(-1.29),.25*S,'rgba(70,200,120,.35)');tx('UHURU PARK',X(36.814)-58,Y(-1.29)+.25*S+14,1,'#5ae68c');
      dot(X(36.8233),Y(-1.2884),3,'#fff');tx('KICC',X(36.8233)+8,Y(-1.2884)-4,1);ctx.restore()}
    const nice=[1000,500,200,100,50,20,10,5,2,1,.5,.2].find(k=>k*S<=170)||.2,bw=nice*S;
    ctx.strokeStyle='#4df3ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,H-40);ctx.lineTo(24+bw,H-40);ctx.moveTo(24,H-46);ctx.lineTo(24,H-34);ctx.moveTo(24+bw,H-46);ctx.lineTo(24+bw,H-34);ctx.stroke();tx(nice+' KM',24,H-52,1);
    ctx.restore()}
  const pd=cl((qc-.76)/.08);
  if(pd>0){const y=Ny-(1-bo(pd))*H*.7;ctx.save();ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(Nx,Ny,14*pd,5*pd,0,0,6.283);ctx.fill();
    if(pd>=1)for(let i=0;i<3;i++){const k=((t*.5+i/3)%1);ctx.strokeStyle=`rgba(255,138,61,${.6*(1-k)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(Nx,Ny,10+k*90,(10+k*90)*.4,0,0,6.283);ctx.stroke()}
    ctx.restore();pin(Nx,y,rcP>0?ease(cl((S-10)/25)):1)}
  if(ra>.01){const pu=1+.2*Math.sin(t*5);ctx.save();ctx.globalAlpha=ra;ctx.strokeStyle='#ff8a3d';ctx.lineWidth=1.5;ctx.shadowColor='#ff8a3d';ctx.shadowBlur=12;ctx.beginPath();ctx.arc(Nx,Ny,14*pu,0,6.283);ctx.moveTo(Nx-26,Ny);ctx.lineTo(Nx-8,Ny);ctx.moveTo(Nx+8,Ny);ctx.lineTo(Nx+26,Ny);ctx.moveTo(Nx,Ny-26);ctx.lineTo(Nx,Ny-8);ctx.moveTo(Nx,Ny+8);ctx.lineTo(Nx,Ny+26);ctx.stroke();ctx.fillStyle='#ff8a3d';ctx.font=mono;ctx.fillText('NAIROBI · 1.29°S 36.82°E',Nx+30,Ny-10);ctx.restore()}
}

// ---- Wormhole + Silicon Valley
const WP=Array.from({length:240},()=>({a:rnd()*6.283,z:rnd(),l:.02+rnd()*.05}));
function wormhole(t){
  const w=wc;if(w<=.002)return;
  const cx=W/2,cy=H/2,dg=Math.hypot(W,H)*.62,open=ease(cl(w/.14)),R=dg*open,tw=cl((w-.14)/.48),fade=1-ease(cl((w-.62)/.1)),Rm=dg*1.15;
  if(fade>.003){
    ctx.save();ctx.globalAlpha=fade;ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.clip();
    ctx.fillStyle='#02030a';ctx.fillRect(0,0,W,H);
    let g=ctx.createRadialGradient(cx,cy,0,cx,cy,dg);const a0=.25+.75*tw*tw;
    g.addColorStop(0,`rgba(255,236,200,${a0})`);g.addColorStop(.07,`rgba(255,160,70,${a0*.6})`);g.addColorStop(.3,'rgba(110,50,200,.3)');g.addColorStop(1,'rgba(2,3,10,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<36;i++){const z=((i/36)+tw*4+t*.04)%1,r=Rm*Math.pow(z,2.3),hue=z<.5?lerp(40,280,z*2):lerp(280,190,(z-.5)*2);
      ctx.strokeStyle=`hsla(${hue},95%,${60+(1-z)*25}%,${Math.sin(z*Math.PI)*.8})`;ctx.lineWidth=1+z*5;ctx.setLineDash([r*.5+2,r*.15+2]);ctx.lineDashOffset=-(i*40+t*80+tw*600);
      ctx.beginPath();ctx.arc(cx,cy,r,0,6.283);ctx.stroke()}
    ctx.setLineDash([]);
    for(let k=0;k<7;k++){ctx.beginPath();for(let j=0;j<=40;j++){const z=j/40,r=Rm*Math.pow(z,2.3),a=k*6.283/7+z*5+t*.5+tw*7;j?ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r):ctx.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}
      ctx.strokeStyle=`hsla(${200+k*20},90%,70%,.25)`;ctx.lineWidth=1.5;ctx.stroke()}
    ctx.lineCap='round';
    for(const q of WP){const z=(q.z+tw*3+t*.08)%1,r=Rm*Math.pow(z,2.3),r0=Rm*Math.pow(Math.max(0,z-q.l),2.3),a=q.a+z*1.2;
      ctx.strokeStyle=`hsla(${190+z*100},90%,80%,${Math.sin(z*Math.PI)*.9})`;ctx.lineWidth=.8+z*2;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.stroke()}
    ctx.restore();
    if(open<.999){ctx.save();ctx.globalAlpha=fade;ctx.shadowColor='#4df3ff';ctx.shadowBlur=30;ctx.strokeStyle='rgba(165,107,255,.95)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.stroke();ctx.strokeStyle='rgba(77,243,255,.9)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,R*.97,0,6.283);ctx.stroke();ctx.restore()}
  }
  const fl=cl(1-Math.abs(w-.64)/.04);if(fl>0){ctx.fillStyle=`rgba(255,248,235,${fl})`;ctx.fillRect(0,0,W,H)}
}
const SVc=[37.3861,-122.0839];
const BAY=[[37.81,-122.48],[37.806,-122.42],[37.79,-122.385],[37.74,-122.375],[37.62,-122.375],[37.58,-122.33],[37.55,-122.25],[37.5,-122.2],[37.465,-122.13],[37.44,-122.09],[37.435,-122.03],[37.455,-121.98],[37.47,-122],[37.52,-122.04],[37.56,-122.12],[37.62,-122.15],[37.68,-122.2],[37.74,-122.27],[37.8,-122.31],[37.86,-122.3],[37.9,-122.32],[37.95,-122.36],[37.96,-122.43],[37.9,-122.48]];
const COAST=[[37.9,-122.52],[37.81,-122.5],[37.75,-122.51],[37.6,-122.5],[37.5,-122.48],[37.4,-122.4],[37.2,-122.4],[37.1,-122.35],[36.97,-122.02]];
const SVR=[['US-101',[[37.77,-122.4],[37.62,-122.4],[37.5,-122.25],[37.44,-122.14],[37.39,-122.08],[37.37,-122.03],[37.34,-121.89]]],['I-280',[[37.6,-122.45],[37.45,-122.27],[37.33,-122.07],[37.32,-121.93]]],['I-880',[[37.8,-122.3],[37.62,-122.15],[37.5,-122],[37.35,-121.92]]]];
const CITY=[['SAN FRANCISCO',37.7749,-122.4194,1],['OAKLAND',37.8044,-122.2712,1],['SAN JOSE',37.3382,-121.8863,1],['PALO ALTO',37.4419,-122.143,2],['MOUNTAIN VIEW',37.3861,-122.0839,2],['SUNNYVALE',37.3688,-122.0363,2],['CUPERTINO',37.323,-122.0322,3],['SANTA CLARA',37.3541,-121.9552,3],['MENLO PARK',37.453,-122.1817,3],['STANFORD',37.4275,-122.1697,3]];
function svmap(t){
  const sa=ease(cl((wc-.6)/.1));if(sa<.004)return;
  const zs=ease(cl((wc-.68)/.28)),S=2.2*Math.pow(10/2.2,zs),cx=W/2,cy=H/2,kx=88.4*S,ky=110.9*S,X=lon=>cx+(lon-SVc[1])*kx,Y=lat=>cy-(lat-SVc[0])*ky;
  const path=pts=>{ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(X(q[1]),Y(q[0])):ctx.moveTo(X(q[1]),Y(q[0])))},mono='11px JetBrains Mono,monospace';
  ctx.save();ctx.globalAlpha=sa;ctx.fillStyle='rgba(6,12,26,.97)';ctx.fillRect(0,0,W,H);
  const bg=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*.7);bg.addColorStop(0,'rgba(60,40,90,.5)');bg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  const st=[1000,500,200,100,50,20,10,5,2,1,.5].find(k=>k*S>=95)||.5,sp=st*S;
  ctx.strokeStyle='rgba(77,243,255,.07)';ctx.lineWidth=1;ctx.beginPath();for(let x=((cx%sp)+sp)%sp;x<W;x+=sp){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=((cy%sp)+sp)%sp;y<H;y+=sp){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();
  path(COAST.concat([[36.6,-124.5],[38.4,-124.5],[38.4,-122.52]]));ctx.closePath();ctx.fillStyle='rgba(14,60,110,.4)';ctx.fill();ctx.strokeStyle='rgba(77,243,255,.4)';ctx.stroke();
  path(BAY);ctx.closePath();ctx.fillStyle='rgba(14,60,110,.5)';ctx.fill();ctx.strokeStyle='rgba(77,243,255,.55)';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='rgba(77,243,255,.55)';ctx.font=mono;ctx.fillText('PACIFIC OCEAN',X(-123.2),Y(37.1));ctx.fillText('SAN FRANCISCO BAY',X(-122.25),Y(37.65));
  ctx.lineWidth=1.6;for(const r of SVR){ctx.strokeStyle='rgba(255,150,70,.6)';path(r[1]);ctx.stroke();const e=r[1][r[1].length-1];ctx.fillStyle='rgba(255,168,96,.8)';ctx.fillText(r[0],X(e[1])+6,Y(e[0])-6)}
  ctx.save();ctx.strokeStyle='rgba(255,138,61,.8)';ctx.setLineDash([10,8]);ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(X(-122.04),Y(37.39),26*S,13*S,.6,0,6.283);ctx.stroke();ctx.restore();
  ctx.fillStyle='#ff8a3d';ctx.font='700 '+Math.round(cl(S*2.2,11,22))+'px JetBrains Mono,monospace';ctx.fillText('S I L I C O N   V A L L E Y',X(-122.04)-.9*13*S*1.9,Y(37.39)+30*S*.5+34);
  ctx.font=mono;for(const c of CITY){if(c[3]>1&&S<(c[3]==2?3.8:7))continue;const x=X(c[2]),y=Y(c[1]);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,c[3]==1?4:2.8,0,6.283);ctx.fill();ctx.fillStyle='#4df3ff';ctx.fillText(c[0],x+8,y+(c[0]=='MOUNTAIN VIEW'?18:4))}
  const nice=[1000,500,200,100,50,20,10,5,2,1].find(k=>k*S<=170)||1,bw=nice*S;ctx.strokeStyle='#4df3ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,H-40);ctx.lineTo(24+bw,H-40);ctx.moveTo(24,H-46);ctx.lineTo(24,H-34);ctx.moveTo(24+bw,H-46);ctx.lineTo(24+bw,H-34);ctx.stroke();ctx.fillStyle='#4df3ff';ctx.fillText(nice+' KM',24,H-52);
  ctx.restore();
  const pd=cl((wc-.9)/.06);
  if(pd>0&&lv<.99){const hov=pd>=1?Math.sin(t*2.2)*5:0,lift=lv*H*.22,la=sa*(1-lv);ctx.save();ctx.globalAlpha=la;ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(cx,cy-lift,(14-hov*.6)*pd,(5-hov*.2)*pd,0,0,6.283);ctx.fill();
    if(pd>=1)for(let i=0;i<3;i++){const k=((t*.5+i/3)%1);ctx.strokeStyle=`rgba(255,138,61,${.6*(1-k)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,cy-lift,10+k*90,(10+k*90)*.4,0,0,6.283);ctx.stroke()}
    ctx.restore();pin(cx,cy-lift-hov-(1-bo(pd))*H*.7,la)}
}
// ---- Starship KO-1
const stg=document.getElementById('stag');
let IT0=0,introB=0,TRL=[];const SHP={x:0,y:0,h:-.12,ok:false};
const TRC=[[[.2,-.045],[.02,-.045],[-.05,-.066],[-.32,-.066]],[[.17,.045],[-.01,.045],[-.08,.068],[-.32,.068]],[[.12,0],[-.34,0]]];
function along(P,s){let L=0;const d=[];for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);d.push(l);L+=l}let r=s*L;for(let i=0;i<d.length;i++){if(r<=d[i]){const k=r/d[i];return[lerp(P[i][0],P[i+1][0],k),lerp(P[i][1],P[i+1][1],k)]}r-=d[i]}return P[P.length-1]}
// ================= SHIP DYNAMICS (readable on purpose) =================
// Units are arbitrary but self-consistent: the ship starts as a body orbiting the galaxy core,
// then its engines cancel gravity and fly it to a hover point in front of the camera.
const SHIP = {
  GM: 3.3e6,                    // gravitational parameter of the galaxy core
  eps: 100,                     // gravitational softening length
  core: [0, 0, -5940],          // where the core sits
  start: [330, -140, -5940],    // ship starts inside the galaxy disc, among the stars
  target: [0, 0.91, 0],         // hover point in front of the camera
  ignition: 0.6,                // seconds of coasting before the engines fire
  omega: 6, zeta: 1.1,          // guidance stiffness and damping
  aMax: 14000                   // engine limit (acceleration)
};

// Softened point-mass gravity:  a = -GM * d / (|d|^2 + eps^2)^(3/2)
function gravityAccel(pos, core, GM, eps) {
  const d = [pos[0] - core[0], pos[1] - core[1], pos[2] - core[2]];
  const k = Math.pow(d[0] * d[0] + d[1] * d[1] + d[2] * d[2] + eps * eps, 1.5);
  return d.map(x => -GM * x / k);
}

// Guidance: spring-damper toward the target, plus an engine term that cancels gravity.
function guidanceThrust(pos, vel, grav, P) {
  const Kp = P.omega * P.omega, Kd = 2 * P.zeta * P.omega;
  const want = [0, 1, 2].map(i => Kp * (P.target[i] - pos[i]) - Kd * vel[i]);  // desired net acceleration
  let thrust = want.map((w, i) => w - grav[i]);                                 // counter gravity
  const m = Math.hypot(thrust[0], thrust[1], thrust[2]);
  if (m > P.aMax) thrust = thrust.map(x => x * P.aMax / m);                     // engines have a limit
  return thrust;
}

// Integrate the flight at 300 Hz and keep one sample per 1/60 s.
function simulateShip(P) {
  const r = P.start.slice(), dx = P.start[0] - P.core[0], dy = P.start[1] - P.core[1];
  const rr = Math.hypot(dx, dy), vc = Math.sqrt(P.GM / rr);           // circular-orbit speed
  const v = [-dy / rr * vc, dx / rr * vc, 0], out = [], dt = 1 / 300;
  let next = 0;
  for (let t = 0; t <= 3.8; t += dt) {
    const g = gravityAccel(r, P.core, P.GM, P.eps);
    const thrust = t >= P.ignition ? guidanceThrust(r, v, g, P) : [0, 0, 0];
    for (let i = 0; i < 3; i++) { v[i] += (g[i] + thrust[i]) * dt; r[i] += v[i] * dt; }
    if (t >= next) { out.push([r[0], r[1], r[2], v[0], v[1], v[2], Math.hypot(thrust[0], thrust[1], thrust[2]) / P.aMax]); next += 1 / 60; }
  }
  return out;
}
const SIM = simulateShip(SHIP);
function simAt(T){const f=cl(T*60,0,SIM.length-1.001),i=Math.floor(f),k=f-i,A=SIM[i],B=SIM[i+1];return A.map((x,j)=>lerp(x,B[j],k))}
let ORBA=1,ORBT=0;
function orbAdv(ro){const n=performance.now(),dt=ORBT?Math.min(.05,(n-ORBT)/1000):0;ORBT=n;ORBA+=dt*.5*Math.pow(180/Math.max(ro,30),1.5);return ORBA}
function shipPose(p,t,A){
  const now=performance.now();if(!IT0)IT0=now;
  const T=(now-IT0)/1000;introT=T;const tt=cl((T-13)/4.6),b=Math.max(tt,cl(p*40)),e=ease(b);introB=b;
  const Ts=p>.001?1e3:T,q=simAt(Ts),sp=60/(60-q[2]),k1=H*.0875,L0=Math.min(W*.52,H*.95),hb=cl((Ts-3)/.5);
  const ro=A.sc*.5+22,a=orbAdv(ro),rt=A.tl+.5,ca=Math.cos(rt),sa=Math.sin(rt),ox=Math.cos(a)*ro,oy=Math.sin(a)*ro*.5,z=Math.sin(a);
  const P1=[A.x+ox*ca-oy*sa,A.y+ox*sa+oy*ca],P0=[W/2+q[0]*sp*k1,H/2+q[1]*sp*k1+Math.sin(t*1.3)*8*hb],Pc=[W*.16,H*.14],u=1-e;
  const x=u*u*P0[0]+2*u*e*Pc[0]+e*e*P1[0],y=u*u*P0[1]+2*u*e*Pc[1]+e*e*P1[1];
  const Lo=cl(A.sc*.12,20,H*.11)*(1+.3*z),FL=lerp(L0*sp,Lo,e);
  if(!SHP.ok){SHP.h=.15;SHP.x=x;SHP.y=y}
  if(b<=0&&Ts>=2.8){let d=-.12+Math.sin(t*.9)*.03-SHP.h;SHP.h+=Math.atan2(Math.sin(d),Math.cos(d))*.1}
  else{const dx=x-SHP.x,dy=y-SHP.y;if(Math.hypot(dx,dy)>.15){let d=Math.atan2(dy,dx)-SHP.h;d=Math.atan2(Math.sin(d),Math.cos(d));SHP.h+=d*.15}}
  SHP.x=x;SHP.y=y;SHP.ok=true;
  const vv=Math.hypot(q[3],q[4],q[5])+1e-6,fxs=1-.78*Math.abs(q[5])/vv*cl(vv/400);
  return{x,y,L:FL,z,b,e,h:SHP.h,fx:b>0?1:fxs,th:b<=0?(Ts<.6?.12:lerp(.25+.75*q[6],.3,hb)):b<1?.3+.7*Math.sin(Math.PI*b):.45,yaw:lerp(.8,.55+.45*Math.abs(Math.cos(a)),e),al:A.al,tr:Ts<3.2}}
function drawShip(S,t){
  if(S.al<=.01)return;
  if(S.b>.02||S.tr){const l=TRL[TRL.length-1];if(l&&Math.hypot(S.x-l[0],S.y-l[1])>260)TRL.length=0;TRL.push([S.x,S.y]);if(TRL.length>90)TRL.shift()}else TRL.length=0;
  ctx.save();ctx.globalAlpha=S.al;
  if(S.zz>.001){const px=S.x+Math.cos(S.h)*S.L*.25,py=S.y+Math.sin(S.h)*S.L*.25;ctx.translate(lerp(px,W/2,S.zz),lerp(py,H/2,S.zz));ctx.scale(S.zm,S.zm);ctx.translate(-px,-py)}
  if(TRL.length>2){ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(let i=1;i<TRL.length;i++){const k=i/TRL.length;ctx.strokeStyle=`hsla(${lerp(30,190,k)},95%,65%,${k*.45})`;ctx.lineWidth=S.L*.045*k;ctx.beginPath();ctx.moveTo(TRL[i-1][0],TRL[i-1][1]);ctx.lineTo(TRL[i][0],TRL[i][1]);ctx.stroke()}ctx.globalCompositeOperation='source-over'}
  if(S.e<.99){const g=ctx.createRadialGradient(S.x,S.y,0,S.x,S.y,S.L*.9);g.addColorStop(0,`rgba(2,3,12,${.45*(1-S.e)})`);g.addColorStop(1,'rgba(2,3,12,0)');ctx.fillStyle=g;ctx.fillRect(S.x-S.L,S.y-S.L,S.L*2,S.L*2)}
  ctx.translate(S.x,S.y);ctx.rotate(S.h);const sx=S.sx||1;ctx.scale(S.L*sx*(S.fx||1),S.L*S.yaw/sx);
  const u=1/S.L,th=S.th,fl=.9+.1*Math.sin(t*40)+.05*Math.sin(t*23),pulse=.5+.5*Math.sin(t*3);
  ctx.globalCompositeOperation='lighter';
  for(const sy of [-.06,0,.06]){const len=(.2+.5*th)*fl*(sy?1:1.25),g=ctx.createLinearGradient(-.46,0,-.46-len,0);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,sy?'rgba(255,170,80,.7)':'rgba(120,220,255,.75)');g.addColorStop(1,'rgba(255,80,20,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-.46,sy-.024);ctx.lineTo(-.46-len,sy);ctx.lineTo(-.46,sy+.024);ctx.closePath();ctx.fill();
    const h=ctx.createRadialGradient(-.47,sy,0,-.47,sy,.1);h.addColorStop(0,'rgba(255,200,140,.55)');h.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=h;ctx.fillRect(-.57,sy-.1,.2,.2)}
  ctx.globalCompositeOperation='source-over';
  for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(-.02,s*.07);ctx.lineTo(-.26,s*.2);ctx.lineTo(-.42,s*.34);ctx.lineTo(-.47,s*.33);ctx.lineTo(-.4,s*.09);ctx.closePath();
    const g=ctx.createLinearGradient(0,0,-.4,s*.3);g.addColorStop(0,'#3d4e6e');g.addColorStop(1,'#0e1426');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(77,243,255,.85)';ctx.lineWidth=1.4*u;ctx.stroke();
    ctx.strokeStyle='rgba(165,107,255,.75)';ctx.lineWidth=u;ctx.beginPath();ctx.moveTo(-.12,s*.11);ctx.lineTo(-.3,s*.22);ctx.lineTo(-.41,s*.22);ctx.stroke();
    for(const q of [[-.18,.14],[-.3,.22],[-.41,.22]]){ctx.fillStyle=`rgba(210,190,255,${.6+.4*pulse})`;ctx.beginPath();ctx.arc(q[0],s*q[1],.008,0,6.283);ctx.fill()}}
  ctx.beginPath();ctx.moveTo(.5,0);ctx.bezierCurveTo(.36,-.04,.2,-.095,-.02,-.1);ctx.lineTo(-.32,-.085);ctx.lineTo(-.46,-.05);ctx.lineTo(-.47,0);ctx.lineTo(-.46,.05);ctx.lineTo(-.32,.085);ctx.lineTo(-.02,.1);ctx.bezierCurveTo(.2,.095,.36,.04,.5,0);ctx.closePath();
  let g=ctx.createLinearGradient(0,-.1,0,.1);g.addColorStop(0,'#e4f1ff');g.addColorStop(.45,'#7f92b4');g.addColorStop(1,'#19213a');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.2*u;ctx.stroke();
  TRC.forEach((P,i)=>{ctx.strokeStyle='rgba(30,220,255,.85)';ctx.lineWidth=1.1*u;ctx.beginPath();P.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();
    ctx.fillStyle='#2af';for(const q of [P[0],P[P.length-1]]){ctx.beginPath();ctx.arc(q[0],q[1],.007,0,6.283);ctx.fill()}
    const d=along(P,(t*.5+i*.31)%1);ctx.globalCompositeOperation='lighter';const h=ctx.createRadialGradient(d[0],d[1],0,d[0],d[1],.04);h.addColorStop(0,'rgba(255,255,255,.95)');h.addColorStop(1,'rgba(77,243,255,0)');ctx.fillStyle=h;ctx.fillRect(d[0]-.04,d[1]-.04,.08,.08);ctx.globalCompositeOperation='source-over'});
  g=ctx.createRadialGradient(.22,-.008,0,.24,0,.1);g.addColorStop(0,'#e8ffff');g.addColorStop(.4,'#4df3ff');g.addColorStop(1,'#04384a');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(.25,0,.1,.03,0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=u;ctx.stroke();
  g=ctx.createRadialGradient(-.09,-.01,0,-.08,0,.06);g.addColorStop(0,'rgba(235,210,255,.95)');g.addColorStop(.5,'rgba(130,80,255,.75)');g.addColorStop(1,'rgba(40,20,90,.95)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(-.08,0,.055,0,6.283);ctx.fill();ctx.strokeStyle='rgba(200,170,255,.85)';ctx.lineWidth=u;ctx.stroke();
  const nd=[];for(let i=0;i<6;i++){const a=i*1.047+t*.8;nd.push([-.08+Math.cos(a)*.032,Math.sin(a)*.032])}
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.7*u;ctx.beginPath();nd.forEach((q,i)=>nd.forEach((r,j)=>{if(j>i){ctx.moveTo(q[0],q[1]);ctx.lineTo(r[0],r[1])}}));ctx.stroke();ctx.fillStyle='#fff';nd.forEach(q=>{ctx.beginPath();ctx.arc(q[0],q[1],.006,0,6.283);ctx.fill()});
  ctx.strokeStyle='rgba(77,243,255,.55)';ctx.lineWidth=1.2*u;ctx.setLineDash([.02,.015]);ctx.lineDashOffset=-t*.05;ctx.beginPath();ctx.ellipse(.07,0,.016,.17,0,0,6.283);ctx.stroke();ctx.setLineDash([]);
  const bl=Math.sin(t*4)>0;ctx.globalCompositeOperation='lighter';
  for(const [sy,c] of [[-1,'255,60,60'],[1,'70,255,120']]){const o=bl?1:.25,h=ctx.createRadialGradient(-.45,sy*.335,0,-.45,sy*.335,.045);h.addColorStop(0,`rgba(${c},${o})`);h.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=h;ctx.fillRect(-.5,sy*.335-.05,.1,.1)}
  const nb=ctx.createRadialGradient(.5,0,0,.5,0,.05);nb.addColorStop(0,'rgba(255,255,255,.9)');nb.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=nb;ctx.fillRect(.45,-.05,.1,.1);
  ctx.restore()}
// ---- Ship flight: Andromeda -> cosmic web -> Milky Way -> black hole
let ANDR=null;
function mwPos(r,a0,p,t){const k=ease(cl((p-.27)/.25)),sc=lerp(H*.22,H*3.4,k),ys=lerp(.5,.9,k),tl=.4-k*.4,a=a0+omegaPerSec(r,MW.meta)*t,x=Math.cos(a)*r*sc,y=Math.sin(a)*r*sc*ys,ct=Math.cos(tl),st=Math.sin(tl);return[W/2+x*ct-y*st,H/2+x*st+y*ct]}
function shipFlight(p,t){
  if(p<.07||p>.78||!ANDR)return;
  const sc=lerp(H*.22,H*3.4,ease(cl((p-.27)/.25)));
  let rr=Math.min(.38*H/sc,.95);rr*=1-ease(cl((p-.44)/.08));
  const Pm=mwPos(rr,rr*4.2,p,t);let P=Pm,L=H*.06,yaw=.75,th=.9,al=1,sx=1;
  if(p<.27){const A=ANDR,ro=A.sc*.5+22,a=orbAdv(ro),rt=A.tl+.5,ca=Math.cos(rt),sa=Math.sin(rt),ox=Math.cos(a)*ro,oy=Math.sin(a)*ro*.5,Pa=[A.x+ox*ca-oy*sa,A.y+ox*sa+oy*ca],e=ease(cl((p-.07)/.2)),bu=Math.sin(Math.PI*e)*H*.14,dx=Pm[0]-Pa[0],dy=Pm[1]-Pa[1],n=Math.hypot(dx,dy)||1;
    P=[lerp(Pa[0],Pm[0],e)-dy/n*bu,lerp(Pa[1],Pm[1],e)+dx/n*bu];L=lerp(cl(A.sc*.12,20,H*.11),H*.06,e)}
  if(p>=.5){const bm=ease(cl((p-.5)/.05)),R=lerp(6,H*.78,ease(cl((p-.46)/.3))),s=ease(cl((p-.52)/.22)),rho=R*lerp(1.1,.34,s),a=Math.PI/2+6*(s-1),ct=Math.cos(.18),st=Math.sin(.18),x=Math.cos(a)*rho,y=Math.sin(a)*rho*.17;
    P=[lerp(W/2,W/2+x*ct-y*st,bm),lerp(H/2,H/2+x*st+y*ct,bm)];
    L=H*.06*(1+.6*s)*(1-ease(cl((s-.55)/.45)));yaw=lerp(.75,.4,bm);th=.45;sx=1+3*Math.pow(cl((s-.5)/.5),2);al=1-ease(cl((p-.72)/.04))}
  const x=P[0],y=P[1];
  if(SHP.ok){const dx=x-SHP.x,dy=y-SHP.y;if(Math.hypot(dx,dy)>.3){let d=Math.atan2(dy,dx)-SHP.h;d=Math.atan2(Math.sin(d),Math.cos(d));SHP.h+=d*.15}}
  SHP.x=x;SHP.y=y;SHP.ok=true;
  if(L>=1.5)drawShip({x,y,L,z:0,b:1,e:1,h:SHP.h,th,yaw,al,sx},t);
  if(p<.5&&L>=1.5)lab('KO-1',x+L*.35,y-L*.3,.8*cl((p-.07)/.05)*(1-cl((p-.46)/.04)));
}
// ---- Captain in the cockpit
const ck=document.getElementById('ck'),kx=ck.getContext('2d'),sub=document.getElementById('sub'),subt=document.getElementById('subt'),vbtn=document.getElementById('vbtn');
const CAPIMG=new Image(),capC=document.createElement('canvas'),cx2=capC.getContext('2d');capC.width=1024;capC.height=1024;
let SKIN=[90,58,44];CAPIMG.onload=()=>{const t=document.createElement('canvas');t.width=t.height=1024;const x=t.getContext('2d');x.drawImage(CAPIMG,0,0);const d=x.getImageData(370,472,16,16).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}SKIN=[r/256,g/256,b/256]};
CAPIMG.src="/images/captain-cockpit.webp";
const SUBL='Captain Kael Orion of the KO-1. Hello — welcome to the world where space is quantifiable.',SAY='Captain Kael Orion of the K O one. Hello. Welcome to the world where space is quantifiable.';
let introT=0,SPK0=0,SPKEND=0,LASTB=0,MS=0,BL0=0,NBL=0;
function speak(){SPK0=performance.now();SPKEND=SPK0+6800}
const playVoice = () => {
  speak();
  vbtn.textContent = "↻ REPLAY";
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(SAY);
      u.rate = 0.96;
      u.pitch = 0.92;
      window.speechSynthesis.speak(u);
    } catch {}
  }
};
vbtn.addEventListener("click", playVoice, {signal});
function ckHide(){ck.style.display='none'}
const EYE=[[380,436],[632,434]],MT=652,MB=716;
function capDraw(now,m,bl,sway){
  const c=cx2,N=1024;c.clearRect(0,0,N,N);if(!CAPIMG.complete)return;
  const A=18*m,dx=sy=>sway*20*Math.pow(1-sy/N,1.6)+Math.sin(now*.0011)*2.4*(1-sy/N),shf=y=>A*(y<MT?0:y>MB?1:ease((y-MT)/(MB-MT)));
  for(let sy=0;sy<N;sy++){const a=shf(sy);c.drawImage(CAPIMG,0,sy,N,1,dx(sy),sy+a,N,1+(shf(sy+1)-a)+.6)}
  if(bl>.02)for(const e of EYE){const ex=e[0]+dx(e[1]),ey=e[1],yy=ey-36+bl*68;c.save();c.beginPath();c.ellipse(ex,ey,62,33,0,0,6.283);c.clip();
    const g=c.createLinearGradient(0,ey-36,0,yy);g.addColorStop(0,`rgb(${SKIN[0]*1.1},${SKIN[1]*1.1},${SKIN[2]*1.1})`);g.addColorStop(1,`rgb(${SKIN[0]*.75},${SKIN[1]*.75},${SKIN[2]*.75})`);c.fillStyle=g;c.fillRect(ex-68,ey-36,136,bl*68);
    c.strokeStyle='rgba(20,8,4,.85)';c.lineWidth=3.4;c.beginPath();c.moveTo(ex-60,yy);c.quadraticCurveTo(ex,yy+8*bl,ex+60,yy);c.stroke();c.restore()}
  c.globalCompositeOperation='source-atop';
  let g=c.createLinearGradient(0,N,0,340);g.addColorStop(0,'rgba(60,220,255,.2)');g.addColorStop(1,'rgba(60,220,255,0)');c.fillStyle=g;c.fillRect(0,0,N,N);
  g=c.createRadialGradient(512,400,240,512,440,680);g.addColorStop(0,'rgba(0,8,24,0)');g.addColorStop(1,'rgba(0,8,24,.22)');c.fillStyle=g;c.fillRect(0,0,N,N);
  c.fillStyle=`rgba(120,200,255,${.03+.02*Math.sin(now*.004)})`;c.fillRect(0,0,N,N);c.globalCompositeOperation='source-over'}
const TRL2=[[[20,150],[210,150],[270,215],[270,420]],[[20,330],[150,330],[205,385],[205,560]],[[1580,150],[1390,150],[1330,215],[1330,420]],[[1580,330],[1450,330],[1395,385],[1395,560]]];
const MINI=Array.from({length:260},(_,i)=>{const r=Math.pow(rnd(),.7);return{r,a:r*5+(i%2)*3.14+gauss()*.3}});
function holoGal(cx,cy,R,t,hue){kx.save();kx.globalCompositeOperation='lighter';const g=kx.createLinearGradient(0,cy,0,cy+60);g.addColorStop(0,`hsla(${hue},95%,60%,.35)`);g.addColorStop(1,'rgba(0,0,0,0)');kx.fillStyle=g;kx.beginPath();kx.moveTo(cx-18,cy+60);kx.lineTo(cx+18,cy+60);kx.lineTo(cx+R,cy);kx.lineTo(cx-R,cy);kx.fill();
  for(const q of MINI){const a=q.a+t*.7*(1.3-q.r),x=Math.cos(a)*q.r*R,y=Math.sin(a)*q.r*R*.35,ct=Math.cos(-.4),st=Math.sin(-.4);kx.fillStyle=`hsla(${hue+q.r*40},90%,${80-q.r*25}%,.85)`;kx.fillRect(cx+x*ct-y*st,cy-10+x*st+y*ct,1.8,1.8)}kx.restore()}
function drawCockpit(t,now,ci,m,bl,sway,on,P){
  if(ck.width!==Math.round(W*dpr)||ck.height!==Math.round(H*dpr)){ck.width=Math.round(W*dpr);ck.height=Math.round(H*dpr)}
  kx.setTransform(1,0,0,1,0,0);kx.clearRect(0,0,ck.width,ck.height);kx.setTransform(dpr,0,0,dpr,0,0);
  if(P.warp>.01){kx.save();kx.globalCompositeOperation='lighter';kx.translate(W/2,H/2);for(let i=0;i<80;i++){const a=i*2.399+.3,r0=40+((i*97)%300),len=(80+((i*53)%260))*P.warp*2.5;kx.strokeStyle=`hsla(${190+(i%5)*30},95%,${65+P.warp*20}%,${.5*Math.min(1,P.warp)})`;kx.lineWidth=1+(i%3);kx.beginPath();kx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);kx.lineTo(Math.cos(a)*(r0+len),Math.sin(a)*(r0+len));kx.stroke()}kx.restore()}
  if(ci<.01)return;
  const e=P.ez,sFit=Math.max(H/900,W/1600),xp=(a,b)=>Math.exp(lerp(Math.log(a),Math.log(b),e)),sx=xp(Math.max(P.rx/560,.001),sFit),sy=xp(Math.max(P.ry/385,.001),sFit),kk2=2.6*Math.pow(e,1.4);
  kx.translate(lerp(P.cx,W/2,e),lerp(P.cy,H/2,e));kx.rotate(lerp(P.rot,0,e));kx.scale(sx,sy);kx.translate(-800,-450);kx.globalAlpha=ci;
  kx.beginPath();kx.ellipse(800,450,560*(1+kk2),385*(1+kk2),0,0,6.283);kx.clip();
  let g=kx.createLinearGradient(0,-300,0,1200);g.addColorStop(0,'#0c1426');g.addColorStop(.5,'#18233f');g.addColorStop(1,'#070b16');kx.fillStyle=g;kx.fillRect(-1500,-900,4600,3000);
  kx.strokeStyle='rgba(120,170,255,.12)';kx.lineWidth=1.5;kx.beginPath();for(let x=-800;x<2400;x+=160){kx.moveTo(x,-500);kx.lineTo(x+(x<800?-60:60),1500)}for(let y=-200;y<1200;y+=130){kx.moveTo(-900,y);kx.lineTo(2500,y)}kx.stroke();
  TRL2.forEach((Q,i)=>{kx.strokeStyle='rgba(77,243,255,.55)';kx.lineWidth=2;kx.beginPath();Q.forEach((q,k)=>k?kx.lineTo(q[0],q[1]):kx.moveTo(q[0],q[1]));kx.stroke();const d=along(Q,(t*.25+i*.27)%1);kx.fillStyle='#bff';kx.shadowColor='#4df3ff';kx.shadowBlur=14;kx.beginPath();kx.arc(d[0],d[1],4,0,6.283);kx.fill();kx.shadowBlur=0});
  const CX=800,CY=450,RX=560,RY=385;
  kx.save();kx.beginPath();kx.ellipse(CX,CY,RX,RY,0,0,6.283);kx.clip();
  g=kx.createRadialGradient(CX,CY-80,40,CX,CY,RX);g.addColorStop(0,'#1a2742');g.addColorStop(1,'#04060c');kx.fillStyle=g;kx.fillRect(0,0,1600,900);
  kx.strokeStyle='rgba(0,0,0,.45)';kx.lineWidth=3;kx.beginPath();for(let x=260;x<1400;x+=70){kx.moveTo(x,60);kx.lineTo(x,840)}kx.stroke();
  kx.globalCompositeOperation='destination-out';kx.beginPath();kx.moveTo(330,270);kx.lineTo(470,300);kx.lineTo(470,410);kx.lineTo(330,445);kx.closePath();kx.moveTo(1270,270);kx.lineTo(1130,300);kx.lineTo(1130,410);kx.lineTo(1270,445);kx.closePath();kx.fill();kx.globalCompositeOperation='source-over';
  kx.strokeStyle='rgba(77,243,255,.8)';kx.lineWidth=4;kx.beginPath();kx.moveTo(330,270);kx.lineTo(470,300);kx.lineTo(470,410);kx.lineTo(330,445);kx.closePath();kx.moveTo(1270,270);kx.lineTo(1130,300);kx.lineTo(1130,410);kx.lineTo(1270,445);kx.closePath();kx.stroke();
  kx.globalCompositeOperation='lighter';g=kx.createLinearGradient(0,110,0,200);g.addColorStop(0,'rgba(120,220,255,.55)');g.addColorStop(1,'rgba(120,220,255,0)');kx.fillStyle=g;kx.fillRect(520,110,560,90);
  for(let i=0;i<2;i++){const x0=i?1130:300;for(let r=0;r<7;r++){kx.fillStyle=`rgba(77,243,255,${.25+.3*Math.abs(Math.sin(t*2+r*1.3+i))})`;kx.fillRect(x0+10,480+r*18,40+60*Math.abs(Math.sin(t*1.5+r+i*2)),8)}}
  for(let i=0;i<40;i++){const px=(i*137%1000)+300,py=((i*61+t*(8+i%5*4))%700)+80;kx.fillStyle='rgba(160,230,255,.35)';kx.fillRect(px,py,2,2)}
  kx.globalCompositeOperation='source-over';
  g=kx.createRadialGradient(CX,330,20,CX,330,380);g.addColorStop(0,'rgba(77,243,255,.3)');g.addColorStop(1,'rgba(77,243,255,0)');kx.fillStyle=g;kx.fillRect(300,40,1000,760);
  const seat=kx.createLinearGradient(0,80,0,800);seat.addColorStop(0,'#232d47');seat.addColorStop(1,'#0a0f1c');kx.fillStyle=seat;kx.beginPath();kx.roundRect(590,60,420,760,100);kx.fill();kx.strokeStyle='rgba(77,243,255,.7)';kx.lineWidth=3;kx.stroke();
  g=kx.createRadialGradient(800,270,60,800,290,230);g.addColorStop(0,'#2a3858');g.addColorStop(.7,'#141c30');g.addColorStop(1,'#0a0f1c');kx.fillStyle=g;kx.beginPath();kx.ellipse(800,292,196,222,0,0,6.283);kx.fill();kx.strokeStyle='rgba(77,243,255,.85)';kx.lineWidth=3;kx.shadowColor='#4df3ff';kx.shadowBlur=18;kx.stroke();kx.shadowBlur=0;
  kx.save();kx.globalCompositeOperation='lighter';for(let i=0;i<2;i++){kx.strokeStyle=i?'rgba(165,107,255,.6)':'rgba(77,243,255,.55)';kx.lineWidth=2;kx.setLineDash([14,10]);kx.lineDashOffset=-t*40*(i?-1:1);kx.beginPath();kx.ellipse(800,292,226+i*26,252+i*20,0,0,6.283);kx.stroke()}kx.restore();
  capDraw(now,m,bl,sway);kx.save();kx.translate(CX,70+240);kx.rotate(sway*.012);kx.drawImage(capC,-240,-240,480,480);kx.restore();
  
  kx.strokeStyle='rgba(255,138,61,.9)';kx.lineWidth=2.5;kx.beginPath();for(const sx0 of [-1,1])for(const sy0 of [-1,1]){const x=800+sx0*168,y=290+sy0*205;kx.moveTo(x-sx0*26,y);kx.lineTo(x,y);kx.lineTo(x,y-sy0*26)}kx.stroke();
  kx.fillStyle='rgba(255,138,61,.95)';kx.font='700 11px JetBrains Mono,monospace';kx.fillText('IDENTITY ● VERIFIED',944,120);kx.fillText('BIO ● NOMINAL',944,138);
  for(const sx0 of [628,972]){kx.fillStyle='#0d1428';kx.strokeStyle='rgba(77,243,255,.9)';kx.lineWidth=2.5;kx.beginPath();kx.roundRect(sx0-14,316,28,50,10);kx.fill();kx.stroke();kx.fillStyle=`rgba(77,243,255,${.5+.5*Math.sin(t*5)})`;kx.beginPath();kx.arc(sx0,341,4,0,6.283);kx.fill()}
  
  kx.beginPath();kx.moveTo(712,500);kx.bezierCurveTo(640,510,540,520,470,570);kx.lineTo(430,900);kx.lineTo(1170,900);kx.lineTo(1130,570);kx.bezierCurveTo(1060,520,960,510,888,500);kx.closePath();
  g=kx.createLinearGradient(0,500,0,780);g.addColorStop(0,'#f2f6ff');g.addColorStop(.5,'#b4c0da');g.addColorStop(1,'#4a5778');kx.fillStyle=g;kx.fill();
  kx.strokeStyle='rgba(40,60,100,.5)';kx.lineWidth=2;kx.beginPath();kx.moveTo(800,520);kx.lineTo(800,700);kx.moveTo(640,560);kx.quadraticCurveTo(700,600,716,700);kx.moveTo(960,560);kx.quadraticCurveTo(900,600,884,700);kx.stroke();
  kx.strokeStyle='#0f1730';kx.lineWidth=26;kx.beginPath();kx.moveTo(596,516);kx.lineTo(748,660);kx.moveTo(1004,516);kx.lineTo(852,660);kx.stroke();kx.strokeStyle='rgba(77,243,255,.8)';kx.lineWidth=2;kx.setLineDash([8,6]);kx.beginPath();kx.moveTo(596,516);kx.lineTo(748,660);kx.moveTo(1004,516);kx.lineTo(852,660);kx.stroke();kx.setLineDash([]);
  kx.fillStyle='#0b1226';kx.strokeStyle='rgba(77,243,255,.9)';kx.lineWidth=2;kx.beginPath();kx.roundRect(715,560,170,86,14);kx.fill();kx.stroke();
  kx.strokeStyle='#4df3ff';kx.lineWidth=2;kx.beginPath();for(let x=728;x<=872;x+=3){const u=(((x-728+t*70)%72)-36)/5,y=612-24*Math.exp(-u*u)+(Math.abs(u)<1.2?10*Math.exp(-(u+2)*(u+2)):0);x>728?kx.lineTo(x,y):kx.moveTo(x,y)}kx.stroke();
  kx.fillStyle='#bff';kx.font='700 11px JetBrains Mono,monospace';kx.fillText('O₂ 98%',728,580);kx.fillText('HR 62',826,580);kx.fillStyle='#ff8a3d';kx.beginPath();kx.roundRect(574,606,84,34,6);kx.fill();kx.fillStyle='#1a0c02';kx.font='700 15px Space Grotesk,sans-serif';kx.fillText('KO-1',590,629);
  for(const sx0 of [468,1132]){const dir=sx0<800?-1:1;g=kx.createRadialGradient(sx0,545,10,sx0,570,110);g.addColorStop(0,'#fafcff');g.addColorStop(.6,'#aab6d2');g.addColorStop(1,'#3a4668');kx.fillStyle=g;kx.beginPath();kx.ellipse(sx0,575,100,76,dir*.35,0,6.283);kx.fill();kx.strokeStyle='rgba(77,243,255,.9)';kx.lineWidth=3;kx.shadowColor='#4df3ff';kx.shadowBlur=12;kx.stroke();kx.shadowBlur=0;kx.fillStyle=`rgba(255,160,70,${.6+.4*Math.sin(t*4+dir)})`;kx.beginPath();kx.arc(sx0+dir*34,552,9,0,6.283);kx.fill()}
  kx.fillStyle='#d6dff2';kx.strokeStyle='rgba(77,243,255,.95)';kx.lineWidth=3;kx.beginPath();kx.ellipse(800,502,96,24,0,0,6.283);kx.fill();kx.stroke();kx.strokeStyle=`rgba(77,243,255,${.5+.5*Math.sin(t*3)})`;kx.lineWidth=5;kx.beginPath();kx.ellipse(800,508,86,20,0,.2,2.94);kx.stroke();
  kx.save();kx.translate(0,70);
  kx.beginPath();kx.moveTo(150,900);kx.lineTo(220,700);kx.bezierCurveTo(420,640,600,596,800,592);kx.bezierCurveTo(1000,596,1180,640,1380,700);kx.lineTo(1450,900);kx.closePath();
  g=kx.createLinearGradient(0,590,0,900);g.addColorStop(0,'#2b3756');g.addColorStop(.12,'#131b30');g.addColorStop(1,'#05070e');kx.fillStyle=g;kx.fill();
  kx.strokeStyle='rgba(77,243,255,.95)';kx.lineWidth=3;kx.shadowColor='#4df3ff';kx.shadowBlur=18;kx.beginPath();kx.moveTo(220,700);kx.bezierCurveTo(420,640,600,596,800,592);kx.bezierCurveTo(1000,596,1180,640,1380,700);kx.stroke();kx.shadowBlur=0;
  kx.fillStyle='rgba(2,10,20,.92)';kx.strokeStyle='rgba(77,243,255,.9)';kx.lineWidth=2;
  for(const r of [[360,665,200,90],[660,628,280,80],[1040,665,200,90]]){kx.beginPath();kx.roundRect(r[0],r[1],r[2],r[3],8);kx.fill();kx.stroke()}
  kx.fillStyle='#4df3ff';for(let i=0;i<16;i++){const h=4+(on?64*Math.abs(Math.sin(now*.012*(1+i%4*.35)+i*1.7)):6)*(.5+.5*Math.sin(i));kx.fillRect(680+i*16,668+(70-h)/2,9,h)}
  kx.fillStyle='rgba(77,243,255,.8)';kx.font='700 12px JetBrains Mono,monospace';kx.fillText('KO-1 · COMMAND',690,650);
  for(let i=0;i<12;i++){kx.fillStyle=Math.sin(t*3+i*2.1)>0?'#4df3ff':'#ff8a3d';kx.beginPath();kx.arc(300+i*90,780+Math.sin(i)*6,5,0,6.283);kx.fill()}
  holoGal(1140,650,58,t,200);
  kx.save();kx.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=i*.7+t*.8,b=i*1.9-t*.6,x=460+Math.cos(a)*38,y=630+Math.sin(b)*22;kx.fillStyle='rgba(190,150,255,.9)';kx.beginPath();kx.arc(x,y,3+Math.sin(t*3+i),0,6.283);kx.fill();kx.strokeStyle='rgba(190,150,255,.3)';kx.beginPath();kx.moveTo(x,y);kx.lineTo(460+Math.cos(a+.7)*38,630+Math.sin(b+1.9)*22);kx.stroke()}kx.restore();
  kx.restore();
  kx.restore();
  kx.save();kx.beginPath();kx.ellipse(CX,CY,RX,RY,0,0,6.283);kx.clip();
  kx.translate(800+Math.sin(t*.2)*90,430);kx.rotate(-.5);g=kx.createLinearGradient(-90,0,90,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(255,255,255,0)');kx.fillStyle=g;kx.fillRect(-90,-700,180,1400);kx.restore();
  kx.save();kx.beginPath();kx.ellipse(CX,CY,RX,RY,0,0,6.283);kx.clip();kx.fillStyle='rgba(77,243,255,.75)';kx.font='600 13px JetBrains Mono,monospace';
  [['VEL 0.82c',405,215],['HDG 037°',405,237],['NAV ▸ MILKY WAY',405,259],['CAPT. KAEL ORION',1035,215],['KO-1 NEURON-CLASS',1035,237],['LINK ● LIVE',1035,259]].forEach(q=>kx.fillText(q[0],q[1],q[2]));kx.restore();
  kx.save();kx.globalAlpha*=cl(e*2-.4);kx.shadowColor='#4df3ff';kx.shadowBlur=26;kx.strokeStyle='rgba(77,243,255,.9)';kx.lineWidth=3;kx.beginPath();kx.ellipse(CX,CY,RX+14,RY+14,0,0,6.283);kx.stroke();kx.shadowBlur=0;g=kx.createLinearGradient(0,60,0,840);g.addColorStop(0,'#8ea3c4');g.addColorStop(.5,'#2b3752');g.addColorStop(1,'#0e1528');kx.strokeStyle=g;kx.lineWidth=20;kx.beginPath();kx.ellipse(CX,CY,RX+24,RY+24,0,0,6.283);kx.stroke();kx.restore();
  const bl2=Math.sin(t*4)>0?1:.25;for(const q of [[70,470,'255,60,60'],[1530,470,'70,255,120']]){const h=kx.createRadialGradient(q[0],q[1],0,q[0],q[1],50);h.addColorStop(0,`rgba(${q[2]},${bl2})`);h.addColorStop(1,`rgba(${q[2]},0)`);kx.fillStyle=h;kx.fillRect(q[0]-50,q[1]-50,100,100)}
  kx.globalAlpha=1}
function commUpdate(S){
  const now=performance.now(),T=introT;
  if(!SPK0&&T>=4.8)speak();
  const k0=1-cl(S.b*8),zz=k0*ease(cl((T-2.8)/1.5))*(1-ease(cl((T-11.4)/1.4)));S.zz=zz;S.zm=1+8*zz;
  const ez=k0*ease(cl((T-3.4)/1.3))*(1-ease(cl((T-10.6)/1.3))),ci=k0*ease(cl((T-2.6)/.5))*(1-ease(cl((T-12.6)/.4))),warp=k0*(Math.sin(Math.PI*cl((T-2.8)/1.6))+Math.sin(Math.PI*cl((T-11.4)/1.4)));
  if(ci<.01&&warp<.01){ck.style.display='none';return}
  ck.style.display='block';
  if(!NBL)NBL=now+1800;if(now>NBL){BL0=now;NBL=now+2600+Math.random()*3200;if(Math.random()<.2)NBL=now+380}
  const bd=(now-BL0)/170,bl=bd>=0&&bd<=1?Math.sin(Math.PI*bd):0,on=SPK0&&now<SPKEND;
  let m=on?(.5+.5*Math.sin(now*.021))*(.55+.45*Math.abs(Math.sin(now*.0057))):0;m=Math.max(m*.85,cl(1-(now-LASTB)/170)*.9);MS+=(m-MS)*.4;
  const px=S.x+Math.cos(S.h)*S.L*.25,py=S.y+Math.sin(S.h)*S.L*.25;
  drawCockpit(now/1000,now,ci,MS,bl,Math.sin(now*.0007)*.6+Math.sin(now*.0013)*.4,on,{warp,ez,cx:lerp(px,W/2,zz),cy:lerp(py,H/2,zz),rx:.1*S.L*S.zm,ry:.03*S.L*S.yaw*S.zm,rot:S.h})}
function subUpdate(now,p){if(!SPK0){sub.style.opacity=0;return}const dt=(now-SPK0)/1000;subt.textContent=SUBL.slice(0,Math.floor(dt*15));sub.style.opacity=cl(dt/.4)*(1-cl((dt-8)/.7))*(1-cl(p*30))}
const caps=[...document.querySelectorAll('.cap')].map(e=>({e,k:e.dataset.r?'p':e.dataset.q?'q':e.dataset.g?'g':'w',r:(e.dataset.r||e.dataset.q||e.dataset.g||e.dataset.w).split(',').map(Number)}));const wh=document.getElementById('wormhole'),tag2=document.getElementById('tag2'),desc=document.getElementById('descent'),veil=document.getElementById('veil'),tag=document.getElementById('tag');
const spacer=$('#spacer'),bar=$('#bar'),dist=$('#dist');
const J=()=>spacer.offsetHeight-innerHeight*.35;
let cur=0,tgt=0,last=performance.now(),qT=0,qc=0,spinT=0,wT=0,wc=0,lv=0;
const onS=()=>tgt=cl(scrollY/Math.max(1,J()));addEventListener('scroll',onS,{signal,passive:true});onS();
function fmt(p){if(p<.86){const ly=2537000*Math.pow(1-p/.86,3);return ly>1?Math.round(ly).toLocaleString('en')+' LY':Math.round(ly*63241).toLocaleString('en')+' AU'}
  if(p<.935)return(30*Math.pow(1-(p-.86)/.075,2)).toFixed(1)+' AU';
  const km=Math.round(40000*Math.pow(1-(p-.935)/.065,2));return km>0?km.toLocaleString('en')+' KM ALT':'LANDED · 0 KM'}
let svActive = false;
function frame(now){
  if (disposed) return;
  if (document.hidden) { last = now; rafId = requestAnimationFrame(frame); return; }
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
  apStep(dt);
  const kCur=1-Math.exp(-4.5*dt),kSec=1-Math.exp(-5.0*dt);
  cur+=(tgt-cur)*kCur;if(Math.abs(tgt-cur)<1e-4)cur=tgt;
  const p=cur;codeUpdate(p,now,dt);kk=ease(cl((p-.9)/.035));simT+=dt*(1-kk);
  const dr=desc.getBoundingClientRect();qT=cl(-dr.top/(dr.height-innerHeight));qc+=(qT-qc)*kSec;if(Math.abs(qT-qc)<1e-4)qc=qT;spinT+=dt*(1-cl(qc*30));
  const wr=wh.getBoundingClientRect();wT=cl(-wr.top/(wr.height-innerHeight));wc+=(wT-wc)*kSec;if(Math.abs(wT-wc)<1e-4)wc=wT;
  const pr=pathEl.getBoundingClientRect();rT=cl(-pr.top/(pr.height-innerHeight));rcP+=(rT-rcP)*kSec;if(Math.abs(rT-rcP)<1e-4)rcP=rT;
  veil.style.opacity=cl((innerHeight-wr.bottom)/innerHeight*1.3);lv=cl((innerHeight-wr.bottom)/(innerHeight*.45));
  ctx.fillStyle='#02030a';ctx.fillRect(0,0,W,H);
  warpStars(p,t,dt);web(p,t);andro(p,t);milky(p,t);nebula(p);blackhole(p,t,dt);shipFlight(p,t);solar(p,t);sky(p,t);earth(p,t);nairobi(t);pathScene(t);svmap(t);wormhole(t);
  const f=cl(1-Math.abs(p-.78)/.03);
  if(f>0){ctx.fillStyle=`rgba(255,245,230,${f})`;ctx.fillRect(0,0,W,H)}
  for(const c of caps){const[a,b]=c.r,w=(b-a)*.28;const v=c.k=='q'?qc:c.k=='w'?wc:c.k=='g'?rcP:p,o=cl((v-a)/w)*cl((b-v)/w)*(c.k=='q'?1-cl(Math.max(wc*12,rcP*12)):c.k=='w'?1-lv:1);c.e.style.opacity=c===caps[0]?Math.max(o,ease(cl((introB-.65)/.35))*(1-cl(p/.06))):o;c.e.style.transform=`scale(${.9+.12*cl((v-a)/(b-a))}) translateZ(0)`}
  bar.style.transform=`scaleY(${p})`;dist.textContent=fmt(p);if(qc>.001){const fov=W/Sof(zoomU(qc));dist.textContent=qc>.84?'NAIROBI · 1.2864° S · 36.8172° E':'FIELD OF VIEW '+(fov>=10?Math.round(fov).toLocaleString('en'):fov.toFixed(1))+' KM'}tag.style.opacity=cl((qc-.8)*12)*(1-cl(Math.max(wc*12,rcP*12)));if(rcP>.001&&wc<=.001)dist.textContent='ROUTE 15,456 KM · COVERED '+Math.round(15456*.22*ease(cl((rcP-.2)/.65))).toLocaleString('en')+' KM';tag2.style.opacity=cl((wc-.9)*14)*(1-lv);tag2.style.translate='0 '+(-lv*70+Math.sin(now/450)*3)+'px';stg.style.opacity=(1-cl(introB*2.5))*(1-cl(p*30))*(1-cl((introT-2.4)/.4));subUpdate(performance.now(),p);vbtn.classList.toggle("visible", p < 0.08 && !AP.done);
  vbtn.style.opacity=String(cl(1-p*12));vbtn.style.pointerEvents=p<.08?"auto":"none";
  if (svWrap && svArt) {
    if (wc > 0.9 && !svActive) { svActive = true; svArt.dispatchEvent(new Event("ko-start")); }
    if (wc < 0.8 && svActive) { svActive = false; svArt.dispatchEvent(new Event("ko-reset")); }
    svWrap.style.opacity = String(cl((wc - 0.9) * 14) * (1 - lv));
  }if(wc>.001){const tw=cl((wc-.14)/.48);dist.textContent=wc>.9?'SILICON VALLEY · 37.3861° N · 122.0839° W':wc>.66?'EMERGING…':Math.round(15500*(1-tw)).toLocaleString('en')+' KM TO EXIT'}
  rafId = requestAnimationFrame(frame);
}
rafId = requestAnimationFrame(frame);
const loopBtn=document.getElementById('loop');if(loopBtn)loopBtn.addEventListener('click',apRestart,{signal});
// ---- Autopilot: a measured, physics-paced tour of the whole system
const AP={on:scrollY<40,t:0,started:false,done:false,speed:1,total:0,lbl:'',ch:[]},INTRO=17.6,apEl=id=>document.getElementById(id);
const absTop=e=>e.getBoundingClientRect().top+scrollY,pY=v=>()=>v*J(),qY=v=>()=>absTop(desc)+v*(desc.offsetHeight-innerHeight),wY=v=>()=>absTop(wh)+v*(wh.offsetHeight-innerHeight),rY=v=>()=>absTop(pathEl)+v*(pathEl.offsetHeight-innerHeight),secY=sel=>()=>absTop(document.querySelector(sel))-innerHeight*.06;
const SEQ=[[0,pY(0),'ANDROMEDA'],[11,pY(.14),'ANDROMEDA · REVOLVING AWAY'],[10,pY(.28),'LOCAL GROUP'],[12,pY(.46),'MILKY WAY'],[15,pY(.78),'EVENT HORIZON'],[6,pY(.86),'STELLAR NURSERY'],[10,pY(.93),'SOLAR SYSTEM'],[7,pY(1),'EARTH'],
 [2.5,secY('#home'),'HOME'],[9,secY('#home'),'HOME'],[4,qY(0),'DESCENT'],[16,qY(.5),'AFRICA · KENYA'],[10,qY(.84),'NAIROBI'],[7,qY(1),'NAIROBI'],[4,qY(1),'NAIROBI'],
 [3,rY(0),'THE PATH'],[5,rY(.14),'LIFT-OFF'],[6,rY(.32),'THE ROUTE'],[11,rY(.64),'IN FLIGHT'],[6,rY(.86),'SPACE FOLDS'],[2,wY(0),'WORMHOLE'],[6,wY(.15),'WORMHOLE'],[10,wY(.5),'TRANSIT'],[5,wY(.66),'EXIT HORIZON'],[9,wY(.88),'SILICON VALLEY'],[7,wY(1),'SILICON VALLEY'],[5,wY(1),'SILICON VALLEY'],
 [3,secY('#origin'),'ORIGIN'],[8,secY('#origin'),'ORIGIN'],[3,secY('#duality'),'DISCIPLINES'],[8,secY('#duality'),'DISCIPLINES'],[3,secY('#work'),'MISSIONS'],[9,secY('#work'),'MISSIONS'],[3,secY('#publications'),'PUBLICATIONS'],[9,secY('#publications'),'PUBLICATIONS'],[3,secY('#stats'),'TELEMETRY'],[5,secY('#stats'),'TELEMETRY'],[3,secY('#contact'),'CONTACT'],[8,secY('#contact'),'CONTACT']];
let apNC=null,apNT=0;function apNodesC(){const n=performance.now();if(!apNC||n-apNT>250){apNC=apNodes();apNT=n}return apNC}
function apNodes(){const T=[],Y=[];let c=0;for(const n of SEQ){c+=n[0];T.push(c);Y.push(n[1]())}AP.total=c;return[T,Y]}
function apY(t,nd){const[T,Y]=nd||apNodes(),n=T.length;if(t<=0)return Y[0];if(t>=T[n-1])return Y[n-1];
  const d=[];for(let i=0;i<n-1;i++)d.push((Y[i+1]-Y[i])/((T[i+1]-T[i])||1e-6));
  const m=[0];for(let i=1;i<n-1;i++)m.push(d[i-1]*d[i]<=0?0:2/(1/d[i-1]+1/d[i]));m.push(0);
  let i=0;while(i<n-2&&t>=T[i+1])i++;const h=T[i+1]-T[i]||1e-6,s=(t-T[i])/h,s2=s*s,s3=s2*s;
  return(2*s3-3*s2+1)*Y[i]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*Y[i+1]+(s3-s2)*h*m[i+1]}
function apLabel(t){let c=0;for(const n of SEQ){c+=n[0];if(t<=c)return n[2]}return SEQ[SEQ.length-1][2]}
function apBuild(){let c=0,last='';AP.ch=[];SEQ.forEach(n=>{if(n[2]!==last){AP.ch.push([c,n[2]]);last=n[2]}c+=n[0]});AP.total=c;
  const bar=apEl('apBar');bar.querySelectorAll('u').forEach(u=>u.remove());AP.ch.forEach(q=>{const u=document.createElement('u');u.style.left=(INTRO+q[0])/(INTRO+AP.total)*100+'%';bar.appendChild(u)})}
function apStop(){if(AP.on){AP.on=false;apUI()}}
function apUI(){apEl('apPlay').textContent=AP.on?'⏸':'▶'}
function apResume(){const nd=apNodes();if(scrollY<5){if(introT>=INTRO){AP.started=true;AP.t=0}}else{AP.started=true;let best=1e9,bt=0;for(let t=0;t<=AP.total;t+=.25){const d=Math.abs(apY(t,nd)-scrollY);if(d<best-1){best=d;bt=t}}AP.t=bt}AP.done=false;AP.on=true;apUI()}
function apRestart(){scrollTo({top:0,behavior:'instant'});IT0=0;SPK0=0;SHP.ok=false;TRL.length=0;NBL=0;ORBA=1;spinT=0;simT=0;cur=0;tgt=0;qT=0;qc=0;wT=0;wc=0;rT=0;rcP=0;apNC=null;AP.started=false;AP.t=0;AP.done=false;AP.speed=1;AP.on=true;apUI()}
function apStep(dt){
  if(AP.on){
    if(!AP.started){if(introT>=INTRO){AP.started=true;AP.t=0}}
    else{AP.t+=dt;scrollTo({top:apY(AP.t,apNodesC()),behavior:'instant'});onS();if(AP.t>=AP.total){AP.on=false;AP.done=true;apUI()}}
  }
  const el=AP.started?INTRO+AP.t:Math.min(introT,INTRO),lbl=!AP.started?(AP.on?'LAUNCH SEQUENCE':'MANUAL'):(AP.on||AP.done?apLabel(AP.t):'MANUAL · ▶ TO RESUME');
  if(lbl!==AP.lbl){AP.lbl=lbl;apEl('apLbl').textContent=lbl}
  apEl('apFill').style.transform=`scaleX(${cl(el/(INTRO+AP.total))})`}
addEventListener('resize',()=>{apNC=null;apBuild()},{signal});
['wheel','touchstart'].forEach(ev=>addEventListener(ev,apStop,{passive:true,signal}));
addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','End','Home',' '].includes(e.key))apStop()},{signal});
apEl('apPlay').addEventListener('click',()=>AP.on?apStop():apResume(),{signal});
apEl('apNext').addEventListener('click',()=>{
  if(!AP.started){AP.started=true;AP.t=0;AP.done=false;AP.on=true;apUI();return}
  const n=AP.ch.find(q=>q[0]>AP.t+.5);AP.t=n?n[0]:AP.total;if(!AP.on)apResume()
},{signal});
apEl('apBar').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect(),f=(e.clientX-r.left)/r.width*(INTRO+AP.total)-INTRO;if(f>=0){AP.started=true;AP.t=f;if(!AP.on){AP.on=true;apUI()}}},{signal});
apBuild();apUI();
// ---- Live source panel: prints the code that is actually running
let codePin=false,codeOp=0,codeT=0;
const codeEl=document.getElementById('code'),cpre=document.getElementById('cpre'),cbody=document.getElementById('cbody'),clive=document.getElementById('clive');
const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const hl=src=>esc(src).replace(/(\/\/.*)|\b(function|const|let|return|if|for|new)\b|\b(\d+\.?\d*(?:e[+-]?\d+)?)\b|(Math\.\w+)/g,(m,c,k,n,mm)=>c?`<span class="c">${c}</span>`:k?`<span class="k">${k}</span>`:n?`<span class="n">${n}</span>`:`<span class="m">${mm}</span>`);
cpre.innerHTML=hl([rotationCurve,omegaPerSec,gravityAccel,guidanceThrust].map(f=>f.toString()).join('\n\n'));
const pad=(x,n)=>String(x).padStart(n,' ');
function codeUpdate(p,now,dt=.016){
  const want=codePin&&p<.5;codeOp+=((want?1:0)-codeOp)*(1-Math.exp(-7.5*dt));codeEl.style.opacity=codeOp;if(codeOp<.02)return;
  const mh=Math.max(0,cpre.offsetHeight-cbody.clientHeight);cpre.style.transform=`translateY(${-(Math.sin(now/5200)*.5+.5)*mh}px)`;
  if(now-codeT<120)return;codeT=now;
  const rK=10,v=rotationCurve(rK,AND.meta.vFlat,AND.meta.rCore),om=v/rK,per=2*Math.PI/(om*KMS_PER_KPC_TO_RAD_PER_MYR),q=simAt(p>.001?1e3:introT),g=gravityAccel([q[0],q[1],q[2]],SHIP.core,SHIP.GM,SHIP.eps),sp=60/(60-q[2]);
  clive.textContent=`M31  particles ${AND.length.toLocaleString('en')}   1 s = ${MYR_PER_SEC} Myr\nr = ${rK} kpc  v = ${v.toFixed(0)} km/s  w = ${om.toFixed(1)} km/s/kpc  P = ${per.toFixed(0)} Myr\nSHIP t = ${Math.min(introT,3.8).toFixed(2)} s  z = ${q[2].toFixed(0)}  |v| = ${Math.hypot(q[3],q[4],q[5]).toFixed(0)} u/s\ng = ${Math.hypot(g[0],g[1],g[2]).toFixed(1)} u/s2  thrust = ${(q[6]*100).toFixed(0)} %  scale = ${sp.toFixed(3)}`}
const apCodeBtn=document.getElementById('apCode');apCodeBtn.addEventListener('click',()=>{codePin=!codePin;apCodeBtn.style.background=codePin?'var(--cy)':'';apCodeBtn.style.color=codePin?'#001015':''},{signal});
// ---- The Path: Nairobi -> Silicon Valley along the great circle
const pathEl=document.getElementById('path');let rT=0,rcP=0,PH={x:0,y:0,h:-2.5,ok:false},CLK={t:0,a:'',b:''};
const GCN=(()=>{const p1=NB[0]*RAD,l1=NB[1]*RAD,p2=SVc[0]*RAD,l2=SVc[1]*RAD,d=Math.acos(Math.sin(p1)*Math.sin(p2)+Math.cos(p1)*Math.cos(p2)*Math.cos(l2-l1)),o=[];
  for(let i=0;i<=240;i++){const t=i/240,A=Math.sin((1-t)*d)/Math.sin(d),B=Math.sin(t*d)/Math.sin(d),x=A*Math.cos(p1)*Math.cos(l1)+B*Math.cos(p2)*Math.cos(l2),y=A*Math.cos(p1)*Math.sin(l1)+B*Math.cos(p2)*Math.sin(l2),z=A*Math.sin(p1)+B*Math.sin(p2);o.push([Math.atan2(z,Math.hypot(x,y)),Math.atan2(y,x)])}return o})();
const gcAt=t=>{const f=cl(t,0,1)*240,i=Math.min(239,Math.floor(f)),k=f-i,a=GCN[i],b=GCN[i+1];return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]};
const MILE=[[.2,'SAHARA'],[.3,'MEDITERRANEAN'],[.4,'THE ALPS'],[.5,'NORTH ATLANTIC'],[.6,'GREENLAND'],[.8,'HUDSON BAY']];
const Rfit=()=>Math.min(W,H)*.44,sShipOf=r=>.22*ease(cl((r-.2)/.65));
function pathRe(r){const k=ease(cl(r/.14)),c1=ease(cl((r-.3)/.3));return Math.exp(lerp(Math.log(48*6371),Math.log(Rfit()),k))*(1+.9*c1)}
function pathV(r){const mid=gcAt(.5),sh=gcAt(sShipOf(r)),c0=ease(cl((r-.12)/.14)),c1=ease(cl((r-.3)/.3)),p0=lerp(lerp(NB[0]*RAD,mid[0],c0),sh[0],c1),l0=lerp(lerp(NB[1]*RAD,mid[1],c0),sh[1],c1);return{cx:W/2,cy:H/2,Re:pathRe(r),p0,l0}}
function proj(lat,lon,V,h){const dl=lon-V.l0,x=Math.cos(lat)*Math.sin(dl),y=Math.cos(V.p0)*Math.sin(lat)-Math.sin(V.p0)*Math.cos(lat)*Math.cos(dl),z=Math.sin(V.p0)*Math.sin(lat)+Math.cos(V.p0)*Math.cos(lat)*Math.cos(dl),k=V.Re*(1+h);return{x:V.cx+x*k,y:V.cy-y*k,z}}
function clocks(){const n=performance.now();if(n-CLK.t<1000)return CLK;CLK.t=n;const f=(tz)=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:tz,hour12:false}).format(new Date());CLK.a=f('Africa/Nairobi')+' EAT';const pt=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',timeZoneName:'short'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName');CLK.b=f('America/Los_Angeles')+' '+(pt?pt.value:'PT');return CLK}
function pathScene(t){
  if(rcP<=0||wc>.2)return;
  const r=rcP,V=pathV(r),S=V.Re/6371,ma=ease(cl((S-1.2)/2.5)),sw=1-cl(wc*10);
  ctx.save();
  if(ma<.99){
    ctx.globalAlpha=1-ma;
    if(V.Re<Math.max(W,H)*3){const g=ctx.createRadialGradient(V.cx,V.cy,V.Re*.96,V.cx,V.cy,V.Re*1.07);g.addColorStop(0,'rgba(90,170,255,0)');g.addColorStop(.4,'rgba(120,200,255,.75)');g.addColorStop(1,'rgba(40,100,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(V.cx,V.cy,V.Re*1.07,0,6.283);ctx.fill()}
    const sd=sunDir(),sx=sd[0],sy=-Math.abs(sd[1])-.25,sn=Math.hypot(sx,sy),Ld=[sx/sn*.8,sy/sn*.8,.55],key=[V.Re,V.p0,V.l0].map(v=>v.toFixed(3)).join();
    if(TD&&key!==capK){capK=key;renderView(V,Ld)}
    if(cap&&capH)ctx.drawImage(cap,0,0,cap.width,capR,0,capY,W,capH);
  }
  ctx.globalAlpha=1;
  const reveal=ease(cl((r-.14)/.16)),shipS=sShipOf(r),fold=ease(cl((r-.8)/.2)),hue=lerp(190,285,fold);
  if(reveal>.01){
    ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
    const seg=(s0,s1,w,a,dash)=>{ctx.setLineDash(dash||[]);ctx.lineWidth=w;let on=false;ctx.beginPath();for(let i=Math.floor(s0*240);i<=Math.ceil(s1*240)&&i<=240;i++){const q=GCN[i],s=i/240,P=proj(q[0],q[1],V,.1*Math.sin(Math.PI*s)*(1+fold));if(P.z>-.02){on?ctx.lineTo(P.x,P.y):ctx.moveTo(P.x,P.y);on=true}else on=false}ctx.strokeStyle=`hsla(${hue},95%,68%,${a})`;ctx.stroke();ctx.setLineDash([])};
    seg(0,reveal,9,.12);seg(0,reveal,1.4,.5,[2,7]);if(shipS>.002){seg(0,shipS,10,.22);seg(0,shipS,2.6,.95)}
    const SRC=SRC_AND;for(let i=0;i<36;i++){const s=((t*.05+i/36)%1)*reveal,q=gcAt(s),P=proj(q[0],q[1],V,.1*Math.sin(Math.PI*s)*(1+fold));if(P.z<.05)continue;const gh=11,gw=gh*GW/GH,ci=GLY.map.get(SRC[(i*17)%SRC.length]);ctx.globalAlpha=.9*cl(P.z*3);ctx.drawImage(GLY.cv,ci*GW,((Math.floor(hue/30)%12)*3+2)*GH,GW,GH,P.x-gw/2,P.y-gh/2,gw,gh)}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    ctx.font='11px JetBrains Mono,monospace';
    for(const m of MILE){if(m[0]>reveal)continue;const q=gcAt(m[0]),P=proj(q[0],q[1],V,.1*Math.sin(Math.PI*m[0])*(1+fold));if(P.z<.12)continue;ctx.globalAlpha=.85*cl(P.z*2.5);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(P.x,P.y,2.5,0,6.283);ctx.fill();ctx.fillStyle=`hsl(${hue},90%,75%)`;ctx.fillText(m[1],P.x+7,P.y-6)}
    const ck2=clocks();for(const c of [[0,'NAIROBI · SILICON SAVANNAH',ck2.a],[1,'SILICON VALLEY · CALIFORNIA',ck2.b]]){const q=gcAt(c[0]),P=proj(q[0],q[1],V,0);if(P.z<.05)continue;ctx.globalAlpha=cl(P.z*3)*(c[0]?reveal:1);ctx.fillStyle='#ff8a3d';ctx.beginPath();ctx.arc(P.x,P.y,5,0,6.283);ctx.fill();ctx.strokeStyle='rgba(255,138,61,.7)';ctx.lineWidth=1.5;const k=(t*.6)%1;ctx.beginPath();ctx.arc(P.x,P.y,6+k*22,0,6.283);ctx.globalAlpha*=1-k;ctx.stroke();ctx.globalAlpha=cl(P.z*3)*(c[0]?reveal:1);ctx.fillStyle='#fff';ctx.font='700 12px JetBrains Mono,monospace';ctx.fillText(c[1],P.x+12,P.y-8);ctx.fillStyle='#ff8a3d';ctx.fillText(c[2],P.x+12,P.y+8)}
    ctx.globalAlpha=1}
  const al=ease(cl((r-.16)/.06))*sw;
  if(al>.01){const q=gcAt(shipS),P=proj(q[0],q[1],V,.1*Math.sin(Math.PI*shipS)*(1+fold)+.015);
    if(!PH.ok){PH.x=P.x;PH.y=P.y;PH.ok=true}
    const dx=P.x-PH.x,dy=P.y-PH.y;if(Math.hypot(dx,dy)>.3){let d=Math.atan2(dy,dx)-PH.h;d=Math.atan2(Math.sin(d),Math.cos(d));PH.h+=d*.12}PH.x=P.x;PH.y=P.y;
    if(fold>0){ctx.save();for(let i=0;i<3;i++){const k=((t*.9+i/3)%1);ctx.strokeStyle=`rgba(190,140,255,${.7*(1-k)*fold})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,20+k*170*fold,0,6.283);ctx.stroke()}ctx.restore()}
    drawShip({x:P.x,y:P.y,L:lerp(H*.05,H*.1,ease(cl((r-.3)/.3))),z:0,b:1,e:1,h:PH.h,th:.9,yaw:.75,al,sx:1,fx:1,tr:true},t)}
  ctx.restore()}

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    ac.abort();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  };
}
