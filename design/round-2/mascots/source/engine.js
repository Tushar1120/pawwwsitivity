/* ---------- behaviour ---------- */
const TAU=Math.PI*2,sin=Math.sin,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const EDGE={leo:808,luna:650};
/* seconds each one-shot lasts, and what follows it */
const DUR={leo:{wave:2,petted:1.9,sleepy:4.2,wake:1,celebrate:2.1,nod:1.1,error:2.6,point:2.4,curious:2.2,liked:1.5,rise:.8},
          luna:{wave:2.8,petted:3,sleepy:5.5,wake:1.8,celebrate:2.8,nod:1.6,error:3,point:3,curious:2.8,liked:2.2,rise:1.5}};
const NEXT={sleepy:'sleep'};
const SPR={leo:{k:210,d:15,ak:190,ad:19},luna:{k:62,d:14.5,ak:70,ad:15}};
const arm=(M,o,i,x,y,h)=>{const R=(M.peek?ART[M.key].peekRest:ART[M.key].rest)[i];o['up'+i]=1;o[`w${i}x`]=x-R[0];o[`w${i}y`]=y-R[1];o['h'+i]=h};
const hop=(t,T,h)=>{const u=(t%T)/T;return -h*4*u*(1-u)};
/* each state returns o: spring targets, a: added motion, m: mouth, e: eyes, look: 0..1 how much the pointer counts */
const ST={
leo:{
 idle:(t,M)=>({o:{},a:{tail:M.burst*9*sin(t*19)},m:'open',look:1}),
 hover:(t,M)=>({o:{hy:-16,hr:M.L.x*7,br:M.L.x*3.2,sy:1.025,sx:.99,earL:3,earR:-3},a:{tail:11*sin(t*21)},m:'open',look:1.15}),
 wave:(t,M)=>{const o={hr:-7,hx:-8,br:-1.5};const k=t<1.65;if(k)arm(M,o,1,M.peek?900:884,M.peek?770:850,-166);return{o,a:{h1:k?17*sin(t*15)*ease(t*4):0,tail:10*sin(t*20)},m:'open',look:.4}},
 petted:(t,M)=>({o:{hy:14,sy:.97,sx:1.015,blush:.75,earL:-7,earR:7,hr:M.L.x*6},a:{hr:5*sin(t*11),tail:13*sin(t*24),by:0},m:'open',e:'happy',look:.5}),
 liked:(t,M)=>({o:{hy:-24,earL:3,earR:-3,blush:.5},a:{by:t<.9?hop(t,.45,60):0,tail:13*sin(t*24)},m:'open',e:t>.15&&t<1.3?'happy':'',look:.6}),
 nod:(t,M)=>({o:{earL:3,earR:-3},a:{by:t<.84?hop(t,.42,52):0,sy:t<.84?.02*sin(t*15):0,tail:12*sin(t*24)},m:'open',e:t>.2?'happy':'',look:.5}),
 sleepy:(t,M)=>{const y=t>.5&&t<1.5,d=ease((t-1.4)/2.4);return{o:{lid:y?.9:.35+.45*d,hy:y?-14:12+42*d,hr:y?-4:4+8*d,earL:-5-4*d,earR:5+4*d,ly:.5*d},a:{hy:t>2?6*sin(t*2.2):0},m:y?'oh':'smile',look:.15}},
 sleep:(t,M)=>M.peek?{o:{lid:1,hy:62,hr:7,earL:-8,earR:8},a:{hy:5*sin(t*1.9)},m:'smile',look:0}:{o:{hy:60,sy:.8,lid:1},m:'smile',look:0,alt:'sleep',al:{sy:1+.016*sin(t*1.9),sx:1-.006*sin(t*1.9)}},
 wake:(t,M)=>({o:{hy:-20,earL:5,earR:-5,sy:1.03},a:{hr:16*sin(t*26)*Math.max(0,1-t/.75),tail:8*sin(t*22)},m:t<.35?'oh':'open',look:.4}),
 celebrate:(t,M)=>{if(M.peek){const o={hy:-46,by:-60};arm(M,o,0,262,640,164);arm(M,o,1,954,640,-164);o.reach=1;return{o,a:{by:hop(t,.48,46),h0:12*sin(t*14),h1:-12*sin(t*14)},m:'open',e:'happy',look:0}}
   if(t<.2)return{o:{sy:.84,sx:1.08,hy:24},m:'open',look:0};
   if(t<1.5){const u=((t-.2)%.65)/.65;return{o:{sy:.84,sx:1.08},m:'open',e:'happy',look:0,alt:'play',al:{y:-205*4*u*(1-u),r:(t<.85?-1:1)*7*sin(u*Math.PI),sy:1+.05*sin(u*TAU)-(u<.08||u>.92?.1:0),sx:1-.03*sin(u*TAU)+(u<.08||u>.92?.07:0)}}}
   return{o:{blush:.5},a:{tail:13*sin(t*24)},m:'open',e:'happy',look:.3}},
 error:(t,M)=>({o:t<.45?{hr:-9,earL:4,earR:-4,hy:-8}:{hr:10,hx:-8,hy:26,earL:-13,earR:13,lid:.3,lidr:15,ly:.35,py:.8,sy:.975},m:t<.45?'oh':'sad',look:.1}),
 private:(t,M)=>{const o={lid:1,hy:16,earL:-6,earR:6};arm(M,o,0,441,M.peek?655:650,207);arm(M,o,1,776,M.peek?661:656,-207);o.reach=1;return{o,a:{tail:3*sin(t*5),hr:1.5*sin(t*2.4)},m:'smile',look:0}},
 point:(t,M)=>{const o={},v=M.toward();const i=v.x>=0?1:0,s=i?1:-1;const S=ART.leo.shoulder[i];if(t<2.05)arm(M,o,i,S[0]+v.x*120+s*50,(M.peek?760:S[1])+v.y*110,Math.atan2(-v.x,v.y)*180/Math.PI);o.mitt=1;o.br=v.x*2.5;o.hr=v.x*5;o.hx=v.x*10;return{o,a:{rx:s*7*sin(t*9)*(t<1.8),tail:9*sin(t*18)},m:'open',look:1.2,tgt:1}},
 curious:(t,M)=>({o:{hr:15,hx:-10,hy:4,earL:5,earR:-6},m:'smile',look:.7}),
 run:(t,M)=>{const w=t*15;return{o:{sy:.85},m:'open',look:0,alt:'run',al:{y:-30-34*sin(w),r:3.5*sin(w+1.1),sx:1+.025*sin(w)},pc:{nearF:12+26*sin(w),farF:14+24*sin(w-.5),nearH:-14-26*sin(w),farH:-12-22*sin(w-.5)}}},
 rise:(t,M)=>({o:{by:M.peek?-10:0,earL:4,earR:-4},a:{tail:10*sin(t*20)},m:'open',look:.6})
},
luna:{
 idle:(t,M)=>({o:{lid:.06},a:{tail:4*sin(t*1.5)},m:'smile',look:M.ignore>0?-.55:.9}),
 hover:(t,M)=>t<.9&&M.cold?{o:{lid:.3,hr:-M.L.x*5},a:{tail:7*sin(t*3)},m:'smile',look:-.8}:{o:{hr:M.L.x*9,hx:M.L.x*12,hy:-4,br:M.L.x*1.5,lid:.12},a:{tail:7*sin(t*2.4)},m:'smile',look:1},
 wave:(t,M)=>{const o={hr:-7,hx:-4};if(t>.25&&t<2.3)arm(M,o,1,M.peek?640:625,M.peek?600:748,-173);return{o,a:{h1:t>.9&&t<2.2?10*sin((t-.9)*7.2):0,tail:5*sin(t*1.8)},m:'smile',look:.5}},
 petted:(t,M)=>t<.75?{o:{lid:.42,hr:-M.L.x*8||5},m:'smile',look:-.9}:{o:{hr:(M.L.x||.5)*12,hx:(M.L.x||.5)*16,hy:8,blush:.5,earL:-4,earR:4},a:{rx:1.3*sin(t*70),tail:9*sin(t*2.6)},m:'smile',e:'happy',look:.3},
 liked:(t,M)=>({o:{lid:t>.4&&t<1.5?1:.2,hr:7,blush:.3,hy:-6},a:{tail:10*sin(t*3)},m:'smile',look:.7}),
 nod:(t,M)=>({o:{hy:t>.2&&t<.75?24:0,ly:t>.2&&t<.75?.5:0,lid:t>.3&&t<1.1?1:.15},a:{tail:7*sin(t*2.6)},m:'smile',look:.5}),
 sleepy:(t,M)=>{const y=t>1&&t<2.4,d=ease((t-2.2)/2.6);return{o:{lid:y?.95:.4+.5*d,hy:y?-16:6+40*d,hr:y?-5:-3-6*d,earL:y?-6:0,earR:y?6:0},a:{tail:3*sin(t*1.2)},m:y?'open':'smile',look:.1}},
 sleep:(t,M)=>M.peek?{o:{lid:1,hy:50,hr:-6,earL:-4,earR:4},a:{hy:4*sin(t*1.25)},m:'smile',look:0}:{o:{hy:50,sy:.85,lid:1},m:'smile',look:0,alt:'sleep',al:{sy:1+.013*sin(t*1.25),sx:1-.005*sin(t*1.25)}},
 wake:(t,M)=>({o:{lid:t<.6?.75:t<1?.35:t<1.3?.9:.15,hy:t<1?10:-4,sy:t>.3&&t<1.1?1.045:1,sx:t>.3&&t<1.1?.985:1,hr:-3},a:{tail:6*sin(t*2.2)},m:t>.35&&t<1?'open':'smile',look:.3}),
 celebrate:(t,M)=>{if(M.peek){const o={hy:-30,by:-34};arm(M,o,1,655,545,-170);return{o,a:{h1:10*sin(t*6),by:8*sin(t*5)},m:'open',e:'happy',look:0}}
   if(t<.25)return{o:{sy:.88,hy:20},m:'smile',look:0};
   if(t<2)return{o:{sy:.88},m:'smile',e:'happy',look:0,alt:'play',al:{y:0,x:t>.6?9*sin(t*17):0,sy:t>.6?1:1,r:0},pc:{tail:t>.5?15*sin(t*7):0}};
   return{o:{blush:.45,hy:-6},a:{tail:8*sin(t*2.6)},m:'smile',e:'happy',look:.3}},
 error:(t,M)=>({o:{hr:t<.5?0:-11,hx:t<.5?0:6,lid:t<.5?0:.36,lidr:t<.5?0:-4,earR:t<.3?0:9,earL:t<.3?0:-4,hy:4},a:{tail:t<1.4?10*sin(t*6):0},m:t<.35?'oh':'sad',look:.5}),
 private:(t,M)=>({o:{lid:1,lx:-1,ly:-.5,hr:-11,hx:-16,hy:-10,earR:-3},a:{tail:6*sin(t*1.8)},m:'smile',look:0}),
 point:(t,M)=>{const o={},v=M.toward();const i=v.x>=0?1:0,s=i?1:-1;const S=ART.luna.shoulder[i];if(t>.5&&t<2.6)arm(M,o,i,S[0]+v.x*100+s*60,(M.peek?600:S[1])+v.y*100,Math.atan2(-v.x,v.y)*180/Math.PI);o.mitt=1;o.hr=v.x*4;o.lid=.15;return{o,a:{tail:5*sin(t*2)},m:'smile',look:1.1,tgt:1}},
 curious:(t,M)=>({o:{hr:-14,hx:8,hy:4,earR:-5},a:{tail:6*sin(t*2)},m:'smile',look:.8}),
 run:(t,M)=>{const w=t*6.4;return{o:{sy:.88},m:'smile',look:0,alt:'run',al:{y:-9+9*sin(2*w),r:.9*sin(2*w+1)},pc:{nearF:13*sin(w),farH:13*sin(w+.35),farF:-13*sin(w),nearH:-13*sin(w+.35),tail:6*sin(w*.6)}}},
 rise:(t,M)=>({o:{lid:.25},a:{tail:5*sin(t*2)},m:'smile',look:.5})
}};
const KEYT={wave:.9,petted:1.3,liked:.8,nod:.6,sleepy:3.4,sleep:1,wake:.6,celebrate:1.9,error:1.5,private:1,point:1.2,curious:1,run:.25,hover:1.2,idle:0,rise:.7};
/* alternate full-body poses, traced from the approved sheets */
const ALT={leo:{sleep:{s:2.95},play:{s:2.75},run:{s:2.5,dy:-20}},luna:{sleep:{s:2.95},play:{s:2.55,dx:60},run:{s:2.5}}};
function poseSVG(id,cls=''){const v=POSES[id],g=(l,n='')=>`<g${n}>`+l.map(([c,d])=>`<path fill="${c}" fill-rule="evenodd" d="${d}"/>`).join('')+'</g>',pc=f=>(v.pieces||[]).filter(x=>!!x.front===f).map(x=>g(x.paths,` data-l="${x.n}"`)).join('');
  return `<svg class="${cls}" viewBox="0 0 ${v.w} ${v.h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${pc(false)}${g(v.paths)}${pc(true)}</svg>`}
const ALL=new Set();
let PAUSED=false,STILL=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PTR={x:0,y:0,t:-99,down:false};
class Mascot{
 constructor(el,o={}){this.el=el;this.o=o;this.peek=!!o.peek;this.frontEl=o.front||null;this.sleepAfter=o.sleepAfter||0;this.vis=true;this.burst=0;this.ignore=0;this.cold=true;this.L={x:0,y:0};this.tgt=null;this.base='idle';this.load(o.key||'leo');
  ALL.add(this);this.io=new IntersectionObserver(e=>{this.vis=e[0].isIntersecting},{rootMargin:'60px'});this.io.observe(el);
  if(o.hit){const h=o.hit;h.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){this.over=true;if(this.state=='idle')this.set('hover')}});
   h.addEventListener('pointerleave',()=>{this.over=false;this.lastOver=performance.now();if(this.state=='hover')this.set('idle')});
   h.addEventListener('click',()=>{if(o.onPet&&o.onPet()===false)return;this.pet()});}
 }
 load(key){this.key=key;const A=ART[key],[x,y,w,h]=A.vb,s=rigSVG(key,null,{split:true,peek:this.peek});this.el.dataset.key=key;this.el.style.aspectRatio=w+'/'+h;
  let html=`<div class="rig">${s.back}</div>`;
  if(!this.peek)for(const n in ALT[key]){const a=ALT[key][n],v=POSES[key+'-'+n];html+=`<div class="alt" data-a="${n}" style="width:${(v.w*a.s/w*100).toFixed(2)}%;left:${((A.cx-x+(a.dx||0)-v.w*a.s/2)/w*100).toFixed(2)}%;bottom:${((y+h-A.ground-(a.dy||0)+(-8))/h*100).toFixed(2)}%;opacity:0">${poseSVG(key+'-'+n)}</div>`}
  const fr=`<div class="rig rigf">${s.front}</div>`;
  if(this.frontEl){this.frontEl.dataset.key=key;this.frontEl.style.aspectRatio=w+'/'+h;this.frontEl.innerHTML=fr+'<div class="fx"></div>'}else html+=fr+'<div class="fx"></div>';
  this.el.innerHTML=html;const roots=this.frontEl?[this.el,this.frontEl]:[this.el];this.P=parts(roots);this.rigs=roots.flatMap(r=>[...r.querySelectorAll('.rig')]);this.fx=(this.frontEl||this.el).querySelector('.fx');
  this.alts={};this.el.querySelectorAll('.alt').forEach(a=>{const L={};a.querySelectorAll('[data-l]').forEach(g=>L[g.dataset.l]=g);this.alts[a.dataset.a]={e:a,L,o:0,v:POSES[key+'-'+a.dataset.a]}});
  this.x={...REST};this.v={};for(const k in REST)this.v[k]=0;this.altO=0;this.altN=null;this.pop=1;this.popV=0;this.lx=this.ly=0;this.nextBlink=1;this.blinkT=-1;this.nextEar=2;this.clock=0;this.state='idle';this.t=0;this.mouth='smile';this.eye='';
  if(this.peek){this.edge=(1-(EDGE[key]-y)/h)*100;this.el.style.transform=`translateY(${this.edge}%)`;if(this.frontEl)this.frontEl.style.transform=`translateY(${this.edge}%)`}
  this.render({},{}, .016);
 }
 set(st,o={}){if(PAUSED)return;if(st=='hover'&&this.key=='luna')this.cold=performance.now()-(this.lastOver||-1e9)>4000;
  this.state=st;this.t=0;this.after=o.after||null;this.tgt=o.target||(st=='point'?this.tgt:null);this.hold=o.hold||0;
  if(st=='petted')this.hearts(this.key=='leo'?6:3,this.key=='leo'?0:800);if(st=='liked')this.hearts(this.key=='leo'?4:2,this.key=='leo'?100:400);
  if(st=='celebrate')this.confetti(this.key=='leo'?250:600);
  if(st=='rise'&&this.peek&&!STILL){this.x.by=520;this.v.by=0}
  this.o.onState&&this.o.onState(st,this);
  if(STILL)this.still();
 }
 pet(){if(['sleep','sleepy'].includes(this.state))this.set('wake');else this.set('petted')}
 rest(){this.set(this.base=='idle'&&this.over?'hover':this.base)}
 face(){const r=this.el.getBoundingClientRect(),A=ART[this.key],[x,y,w,h]=A.vb,k=r.width/w;return{x:r.left+(A.cx-x)*k,y:r.top+(A.head.y+A.head.s*(this.key=='leo'?780:680)-y)*k,k}}
 toward(){let p=this.point();const f=this.face();let x=p.x-f.x,y=p.y-f.y-90*f.k;let d=Math.hypot(x,y)||1;x/=d;y/=d;x=(x<0?-1:1)*Math.max(.8,Math.abs(x));y=clamp(y,-.6,.6);d=Math.hypot(x,y);return{x:x/d,y:y/d}}
 point(){if(this.tgt){const r=this.tgt.getBoundingClientRect();if(r.width)return{x:r.left+r.width*(this.tgtX??.5),y:r.top+r.height/2}}return PTR.t>-50?PTR:{x:this.face().x+200,y:this.face().y+80}}
 still(){ // reduced motion: one clear pose per state, no travel
  const st=this.state,t=KEYT[st]??0;const S=ST[this.key][st](t,this);this.snap=true;this.render(S,{},1);this.snap=false}
 step(dt){
  if(PAUSED)return;
  if(STILL){this.t+=dt;const D=DUR[this.key][this.state];if(D&&this.t>Math.max(D,2)){this.state=NEXT[this.state]||this.base;this.t=0;this.o.onState&&this.o.onState(this.state,this);this.still()}return}
  this.clock+=dt;this.t+=dt;const D=this.hold||DUR[this.key][this.state];
  if(D&&this.t>=D){const a=this.after;this.after=null;if(a)a();else{const n=NEXT[this.state];n?this.set(n):this.rest()}}
  if(this.sleepAfter){const idle=performance.now()/1000-Math.max(PTR.t,this.wokeAt||0);if(idle>this.sleepAfter&&['idle','hover'].includes(this.state))this.set('sleepy')}
  // small random life
  this.nextBlink-=dt;if(this.nextBlink<0){this.blinkT=0;this.nextBlink=this.key=='leo'?(Math.random()<.22?.28:1.6+Math.random()*3.2):3+Math.random()*4.5}
  this.nextEar-=dt;if(this.nextEar<0){const e=Math.random()<.5?'earL':'earR';this.v[e]+=(e=='earL'?-1:1)*(this.key=='leo'?170:60);this.nextEar=2+Math.random()*4}
  if(this.key=='leo'){this.nb=(this.nb??2)-dt;if(this.nb<0){this.bt=1.1;this.nb=3+Math.random()*3}this.bt=(this.bt||0)-dt;this.burst+=((this.bt>0?1:0)-this.burst)*Math.min(1,dt*8)}
  else{this.ni=(this.ni??6)-dt;if(this.ni<0){this.ignore=1.8;this.ni=7+Math.random()*7}this.ignore-=dt}
  const f=this.face(),p=this.point(),dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy),recent=this.tgt||performance.now()/1000-PTR.t<6;
  const g=recent?Math.min(1,d/110)/(d||1):0;this.L={x:dx*g,y:dy*g};
  this.render(ST[this.key][this.state](this.t,this),null,dt);
 }
 render(S,_,dt){
  const key=this.key,c=SPR[key],T={...REST,...(S.o||{})},a=S.a||{},lk=S.look||0,snap=this.snap;
  const LX=clamp(this.L.x*lk,-1,1),LY=clamp(this.L.y*lk,-1,1);
  if(!(S.o&&'lx'in S.o))T.lx=LX*.85;if(!(S.o&&'ly'in S.o))T.ly=LY*.8;T.px=LX;if(!(S.o&&'py'in S.o))T.py=LY;
  T.hr+=T.lx*3.5;T.hx+=T.lx*9;T.hy+=T.ly*7;
  const sub=snap?1:Math.max(1,Math.ceil(dt/.009));
  for(const k in REST){ if(snap){this.x[k]=T[k];this.v[k]=0;continue}
   if(k=='lid'){const sp=key=='leo'?16:7;this.x[k]+=(T[k]-this.x[k])*(1-Math.exp(-dt*sp));if(Math.abs(T[k]-this.x[k])<.004)this.x[k]=T[k];continue}
   if(k=='mitt'){this.x[k]=T[k];continue}
   if(k=='blush'||k=='reach'||k=='px'||k=='py'){this.x[k]+=(T[k]-this.x[k])*(1-Math.exp(-dt*(key=='leo'?15:6.5)));continue}
   const A=/^(w|h[01]|up)/.test(k),K=A?c.ak:c.k,Dm=A?c.ad:c.d*(k[0]=='l'||k=='br'?1.5:1);
   // one arm channel set: when lowering, keep the arm shown until it is back at rest
   for(let i=0;i<sub;i++){this.v[k]+=((T[k]-this.x[k])*K-this.v[k]*Dm)*dt/sub;this.x[k]+=this.v[k]*dt/sub}}
  const q={...this.x};
  if(!snap){const br=key=='leo'?2.5:1.55;q.sy+=.011*sin(this.clock*br);q.hy+=2.6*sin(this.clock*br-.7);for(const k in a)q[k]+=a[k]}
  for(const i of[0,1]){if(snap){q['up'+i]=T['up'+i];continue}const far=Math.hypot(this.x[`w${i}x`],this.x[`w${i}y`])+Math.abs(this.x['h'+i]);q['up'+i]=T['up'+i]>0||far>9?clamp(far/120,.02,1):0;if(T['up'+i]==0&&far<9){q[`w${i}x`]=q[`w${i}y`]=q['h'+i]=0}}
  if(this.blinkT>=0){const B=key=='leo'?.17:.62;this.blinkT+=dt;const u=this.blinkT/B;if(u>=1)this.blinkT=-1;else q.lid=Math.max(q.lid,u<.35?ease(u/.35):u<.55?1:1-ease((u-.55)/.45))}
  this.mouth=S.m||'smile';this.eye=S.e||'';
  applyPose(this.P,key,q,this.mouth,this.eye,this.peek);
  // swap with the full-body poses, hidden by a quick squash
  if(!this.peek){const n=S.alt||null;if(n!==this.altN){if(n){this.pop=.82;this.popV=1.5}this.altN=n}
   if(snap)this.pop=1;else for(let i=0;i<sub;i++){this.popV+=((1-this.pop)*(key=='leo'?260:110)-this.popV*(key=='leo'?15:15))*dt/sub;this.pop+=this.popV*dt/sub}
   let m=0;for(const k in this.alts){const A=this.alts[k],to=k===n?1:0;A.o=snap?to:clamp(A.o+(to?1:-1)*1,0,1);m=Math.max(m,A.o);const s=A.e.style;const vis=A.o>0;if(vis!==A.vis){s.visibility=vis?'visible':'hidden';A.vis=vis}if(!vis)continue;s.opacity=A.o;
     const al=k===n&&S.al||{},u=100*this.el.clientWidth/ART[key].vb[2]/100;if(k===n)A.al=al;const z=A.al||al;
     s.transform=`translate(${((z.x||0)*u).toFixed(2)}px,${((z.y||0)*u).toFixed(2)}px) rotate(${(z.r||0).toFixed(2)}deg) scale(${((z.sx||1)*(2-this.pop)).toFixed(4)},${((z.sy||1)*this.pop).toFixed(4)})`;
     if(k===n&&S.pc)for(const l in S.pc){const pc=A.v.pieces.find(x=>x.n==l);if(pc&&A.L[l])A.L[l].setAttribute('transform',`rotate(${S.pc[l].toFixed(2)} ${pc.jx} ${pc.jy})`)}}
   const ro=m?0:1;this.rigs.forEach(r=>{if(r._o!==ro){r.style.opacity=ro;r._o=ro}})}
 }
 bit(svg,x,y,frames,o){const e=document.createElement('i');e.innerHTML=svg;const[vx,vy,w,h]=ART[this.key].vb;e.style.left=(x-vx)/w*100+'%';e.style.top=(y-vy)/h*100+'%';this.fx.append(e);const an=e.animate(frames,{fill:'both',...o});an.onfinish=()=>e.remove();an.oncancel=()=>e.remove()}
 hearts(n,delay){if(STILL||PAUSED)return;const u=this.el.clientWidth/260,A=ART[this.key],slow=this.key=='luna';for(let i=0;i<n;i++){const s=(slow?15:13)+Math.random()*9,side=i%2?1:-1,x=A.cx+side*(350+Math.random()*120),dx=side*(8+Math.random()*26)*u,dy=-(60+Math.random()*50)*u,c=slow?'#C0455C':i%3?'#F2646A':'#C0455C';
  this.bit(`<svg viewBox="0 0 24 22" width="${s*u+4}"><path fill="${c}" d="M12 21C5 16 1 11.5 1 7A6 6 0 0 1 12 4A6 6 0 0 1 23 7C23 11.5 19 16 12 21Z"/></svg>`,x,360+Math.random()*120,[{transform:'translate(-50%,0) scale(0)',opacity:1},{transform:`translate(-50%,${dy*.35}px) scale(1.1) rotate(${side*-8}deg)`,opacity:1,offset:.25},{transform:`translate(calc(-50% + ${dx}px),${dy}px) scale(.9) rotate(${side*12}deg)`,opacity:0}],{duration:slow?1900:1150,delay:delay+i*(slow?330:130),easing:'ease-out'})}}
 confetti(delay){if(STILL||PAUSED)return;const u=this.el.clientWidth/260,A=ART[this.key],C=['#E98C8F','#F6B95A','#C0455C','#6A9AB8','#F7C8C0','#EB9544'];const shp=[c=>`<svg viewBox="0 0 10 16" width="${8*u}"><rect width="10" height="16" rx="3" fill="${c}"/></svg>`,c=>`<svg viewBox="0 0 10 10" width="${9*u}"><circle cx="5" cy="5" r="5" fill="${c}"/></svg>`,c=>`<svg viewBox="0 0 30 28" width="${20*u}"><g fill="${c}"><ellipse cx="5" cy="12" rx="4" ry="5"/><ellipse cx="11.500" cy="5.500" rx="4" ry="5.500"/><ellipse cx="19.500" cy="5.500" rx="4" ry="5.500"/><ellipse cx="26" cy="12" rx="4" ry="5"/><path d="M15 12c5 0 9 6 9 10s-4 5-9 4c-5 1-9 0-9-4s4-10 9-10Z"/></g></svg>`];
  for(let i=0;i<18;i++){const an=-Math.PI/2+(Math.random()-.5)*2.5,r=(80+Math.random()*85)*u,x=Math.cos(an)*r,y=sin(an)*r*.95,ro=(Math.random()-.5)*540;
   this.bit(shp[i%3](C[i%6]),A.cx,620,[{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) rotate(${ro*.6}deg) scale(1)`,opacity:1,offset:.38,easing:'cubic-bezier(.4,0,.8,.6)'},{transform:`translate(calc(-50% + ${x*1.25}px),calc(-50% + ${y+120*u}px)) rotate(${ro}deg) scale(.9)`,opacity:0}],{duration:1500+Math.random()*700,delay:delay+Math.random()*120,easing:'cubic-bezier(.1,.7,.3,1)'})}}
 /* used by tests and by the key-frame strips: run a state from rest to time t with a fixed step */
 sim(st,t,pre=.6,from='idle'){this.load(this.key);this.nextBlink=99;this.nextEar=99;const L=this.L;const go=(s,T)=>{this.state=s;this.t=0;if(s=='rise')this.x.by=520;for(let i=0;i<T*120;i++){this.t+=1/120;this.clock+=1/120;this.nextBlink=99;this.render(ST[this.key][s](this.t,this),null,1/120)}};go(from,pre);go(st,t)}
}
let lastT=0;
function loop(now){const dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;if(!window.FREEZE)ALL.forEach(m=>{if(m.vis)m.step(dt)});requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const touchP=e=>{const was=performance.now()/1000-PTR.t;PTR.x=e.clientX;PTR.y=e.clientY;PTR.t=performance.now()/1000;if(was>.5)ALL.forEach(m=>{if(m.sleepAfter&&['sleep','sleepy'].includes(m.state)&&m.t>.8)m.set('wake')})};
addEventListener('pointermove',touchP,{passive:true});addEventListener('pointerdown',touchP,{passive:true});
addEventListener('keydown',()=>{PTR.t=performance.now()/1000;const r=document.activeElement&&document.activeElement.getBoundingClientRect();if(r&&document.activeElement!==document.body){PTR.x=r.left+r.width/2;PTR.y=r.top+r.height/2}ALL.forEach(m=>{if(m.sleepAfter&&m.state=='sleep')m.set('wake')})});
