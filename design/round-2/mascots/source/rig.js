/* One rig for both characters. Everything that moves is a transform or an opacity. */
let UID=0;
function rigSVG(key,pose,o={}){ // static builder, used live and for the Figma frames
  const A=ART[key],u='r'+(++UID),H=A.head,ec=i=>Array.isArray(A.eyeClip)?A.eyeClip[i]:A.eyeClip;
  const eye=i=>`<g data-p="eye${i}" transform="translate(${A.eyes[i].x} ${A.eyes[i].y})"><g data-p="eo${i}"><g clip-path="url(#${u}e${i})">${A.eye(i)}<g data-p="lid${i}">${A.lid}</g></g>${A.lash?`<g data-p="lash${i}">${A.lash[i]}</g>`:''}</g><g data-p="ec${i}" opacity="0">${A.closed}</g><g data-p="eh${i}" opacity="0">${A.happy}</g></g>`;
  const arm=i=>`<g data-p="up${i}" opacity="0">${A.upper}</g>`;
  const hand=i=>`<g data-p="hand${i}" opacity="0"><g data-p="fore${i}">${A.fore}</g><g data-p="palm${i}">${i?A.palm:`<g transform="scale(-1 1)">${A.palm}</g>`}</g><g data-p="mitt${i}" opacity="0">${A.mitt}</g></g>`;const pkp=i=>`<g data-p="pk${i}" opacity="0">${A.peek}</g>`;
  const vb=A.vb.join(' ');
  const open=c=>`<svg class="${c}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">`;
  const defs=`<defs><clipPath id="${u}h"><path d="${A.headShape}"/></clipPath><clipPath id="${u}e0">${ec(0)}</clipPath><clipPath id="${u}e1">${ec(1)}</clipPath></defs>`;
  const back=`<g data-p="root"><g data-p="bodyAll">${o.peek?'':A.back}<g data-p="body"><g>${A.body}</g><g data-p="leg0">${A.leg[0]}</g><g data-p="leg1">${A.leg[1]}</g>${A.chest||''}</g></g>${arm(0)}${arm(1)}<g data-p="neck">${A.neck}</g>
  <g data-p="head"><g transform="translate(${H.x} ${H.y}) scale(${H.s})"><g data-p="earL">${A.earL.d}</g><g data-p="earR">${A.earR.d}</g><path fill="${A.headFill}" d="${A.headShape}"/><g clip-path="url(#${u}h)"><g data-p="marks">${A.marks}</g></g>
  <g data-p="blush" opacity="0" fill="${A.cheek}"><ellipse cx="${A.eyes[0].x-(key=='leo'?95:60)}" cy="${A.eyes[0].y+(key=='leo'?165:115)}" rx="58" ry="32"/><ellipse cx="${A.eyes[1].x+(key=='leo'?95:60)}" cy="${A.eyes[1].y+(key=='leo'?165:115)}" rx="58" ry="32"/></g>
  <g data-p="face">${eye(0)}${eye(1)}<g data-p="snout">${Object.entries(A.mouths).map(([k,d])=>`<g data-p="m_${k}" opacity="${k=='smile'?1:0}">${d}</g>`).join('')}${A.nose}</g></g></g></g></g>`;
  const ed=o.peek?({leo:808,luna:650})[key]:0,cl=(id,y)=>`<clipPath id="${u}${id}"><rect x="-900" y="-900" width="3400" height="${900+y}"/></clipPath>`;
  const front=o.peek?`<defs>${cl('ca',ed+6)}${cl('cb',ed+40)}</defs><g clip-path="url(#${u}cb)"><g data-p="root2"><g>${pkp(0)}${pkp(1)}</g></g></g><g clip-path="url(#${u}ca)"><g data-p="root3">${hand(0)}${hand(1)}</g></g>`:`<g data-p="root2">${hand(0)}${hand(1)}</g>`;
  return o.split?{back:open('rb')+defs+back+'</svg>',front:open('rf')+front+'</svg>'}:{back:open('rb')+defs+back+front+'</svg>',front:''};
}
/* neutral pose: every channel the springs chase */
const REST={hx:0,hy:0,hr:0,lx:0,ly:0,px:0,py:0,lid:0,lidr:0,earL:0,earR:0,tail:0,by:0,sx:1,sy:1,br:0,rx:0,
 up0:0,up1:0,w0x:0,w0y:0,w1x:0,w1y:0,h0:0,h1:0,mitt:0,reach:0,blush:0,tag:0};
function applyPose(P,key,p,m,eyeMode,peek){ // P: part lookup, p: pose numbers, m: mouth name
  const A=ART[key],H=A.head,T=(n,v)=>{const e=P[n];if(e&&e._t!==v){e.setAttribute('transform',v);e._t=v}},O=(n,v)=>{const e=P[n];v=Math.round(v*100)/100;if(e&&e._o!==v){e.setAttribute('opacity',v);e._o=v}},r=n=>Math.round(n*100)/100;
  const g=A.ground,c=A.cx, root=`translate(${r(p.rx)} ${r(p.by)}) rotate(${r(p.br)} ${c} ${g}) translate(${c} ${g}) scale(${r(p.sx)} ${r(p.sy)}) translate(${-c} ${-g})`;
  T('root',root);T('root2',root);T('root3',root);
  const hx=H.x+H.px*H.s,hy=H.y+H.py*H.s;
  const sway=p.hx*.25;
  T('neck',`translate(${r(p.hx*.45)} ${r(p.hy*.45)}) rotate(${r(p.hr*.35)} ${r(hx)} ${r(hy)})`);
  T('head',`translate(${r(p.hx)} ${r(p.hy)}) rotate(${r(p.hr+H.rot)} ${r(hx)} ${r(hy)})`);
  T('tag',`rotate(${r(p.tag-p.hr*.3)} ${A.tagP[0]} ${A.tagP[1]})`);
  T('earL',`translate(${r(-p.lx*13)} ${r(-p.ly*12)}) rotate(${r(p.earL)} ${A.earL.px} ${A.earL.py})`);
  T('earR',`translate(${r(-p.lx*13)} ${r(-p.ly*12)}) rotate(${r(p.earR)} ${A.earR.px} ${A.earR.py})`);
  T('marks',`translate(${r(p.lx*17)} ${r(p.ly*13)})`);T('face',`translate(${r(p.lx*26)} ${r(p.ly*19)})`);T('blush',`translate(${r(p.lx*20)} ${r(p.ly*14)})`);T('snout',`translate(${r(p.lx*12)} ${r(p.ly*8)})`);
  O('blush',p.blush);
  T('tail',`rotate(${r(p.tail)} ${A.tail.px} ${A.tail.py})`);
  for(const i of[0,1]){
    const k=key=='leo'?[-p.px*9+0,-p.py*9]:[p.px*24,p.py*17];
    T('pupil'+i,key=='leo'?`translate(${r(p.px*13)} ${r(p.py*13)})`:`translate(${r(k[0])} ${r(k[1])})`);
    if(key=='leo')T('eye'+i,`translate(${r(A.eyes[i].x+p.px*9)} ${r(A.eyes[i].y+p.py*8)})`);
    const l=Math.max(0,Math.min(1,p.lid)),[a,b]=A.lidTravel;
    T('lid'+i,`rotate(${r((i?-1:1)*-p.lidr)}) translate(0 ${r(a+(b-a)*l)})`);
    const shut=l>.93, hap=eyeMode=='happy';
    O('eo'+i,(shut||hap)?0:1);O('ec'+i,shut&&!hap?1:0);O('eh'+i,hap?1:0);
    // arms
    const up=i?p.up1:p.up0,on=up>.015,S=A.shoulder[i],hxo=p.hx*up,hyo=p.hy*up;
    const R=peek?A.peekRest[i]:A.rest[i], W=[R[0]+(i?p.w1x:p.w0x)+hxo,R[1]+(i?p.w1y:p.w0y)+hyo];
    const show=on;
    if(peek){O('pk'+i,show?0:1);T('pk'+i,`translate(${r(R[0])} ${r(R[1])})`)}else O('leg'+i,show?0:1);
    O('hand'+i,show?1:0);O('up'+i,show&&!peek?1:0);
    const dx=W[0]-S[0],dy=W[1]-S[1],L=Math.hypot(dx,dy),an=Math.atan2(-dx,dy)*180/Math.PI;
    T('up'+i,`translate(${S[0]} ${S[1]}) rotate(${r(an)}) scale(1 ${r(Math.max(.15,L/A.upLen))})`);
    T('hand'+i,`translate(${r(W[0])} ${r(W[1])}) rotate(${r(i?p.h1:p.h0)}) scale(${key=='leo'?.98:.9})`);
    const ho=i?p.h1:p.h0,sc=key=='leo'?.98:.9;let da=((an-ho+540)%360)-180;T('fore'+i,`rotate(${r(da*p.reach)}) scale(1 ${r(1+(Math.max(1,(L+55)/150/sc)-1)*p.reach)})`);
    const pal=p.mitt<.5&&Math.abs(ho)>78;O('palm'+i,pal?1:0);O('mitt'+i,pal?0:1);O('fore'+i,Math.min(1,up*3));
  }
  for(const k in A.mouths)O('m_'+k,k==m?1:0);
}
const parts=els=>{const P={};els.forEach(e=>e.querySelectorAll('[data-p]').forEach(n=>P[n.dataset.p]=n));return P};
