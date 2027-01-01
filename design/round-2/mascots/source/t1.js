const fs=require('fs'),{chromium}=require('playwright');(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1800,height:1150}});
await p.setContent(`<body style="margin:0;background:#1FA58A"><style>.c{display:inline-block;width:440px}.c svg{width:440px;overflow:visible}</style><script>${fs.readFileSync('art.js')}${fs.readFileSync('rig.js')}
const poses=[['leo',{},'open'],['leo',{up1:1,w1x:115,w1y:-262,h1:196,hr:-10},'open'],['leo',{up0:1,up1:1,w0x:-58,w0y:-470,h0:207,w1x:58,w1y:-470,h1:153,hy:14,reach:1},'smile'],['leo',{lid:.3,lidr:16,hr:14,hx:-20,earL:-13,earR:13,lx:.3,px:.8},'sad'],['luna',{},'smile'],['luna',{up1:1,w1x:190,w1y:-320,h1:185,hr:-8},'smile'],['luna',{up1:1,w1x:60,w1y:-420,h1:200,reach:1,lid:1,lx:-1,hr:-14,ly:-.4},'smile'],['luna',{lid:.3,lidr:12,hr:14,hx:10,lx:-.6,px:-.8},'sad']];
for(const [k,o,m] of poses){const d=document.createElement('div');d.className='c';d.innerHTML=rigSVG(k).back;document.body.append(d);applyPose(parts([d]),k,{...REST,...o},m,'')}
<\/script>`);await p.screenshot({path:'t1.png'});await b.close()})()
