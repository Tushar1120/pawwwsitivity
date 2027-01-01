const fs=require('fs'),{chromium}=require('playwright');(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1700,height:1300}});
const im=f=>'data:image/png;base64,'+fs.readFileSync(f,'base64');
await p.setContent(`<body style="margin:0;background:#1a9f85"><div style="display:flex"><img src="${im('leo_wave.png')}" height=640><div class=c></div><img src="${im('leo_head.png')}" height=520></div><div style="display:flex"><img src="${im('luna_wave.png')}" height=640><div class=c></div><img src="${im('luna_head.png')}" height=520></div><style>.c svg{height:640px}</style><script>${fs.readFileSync('art.js')}${fs.readFileSync('rig.js')}
[['leo',{up1:1,w1x:115,w1y:-262,h1:196,hr:-10},'open'],['luna',{up1:1,w1x:190,w1y:-320,h1:185,hr:-8},'smile']].forEach(([k,o,m],i)=>{const d=document.querySelectorAll('.c')[i];d.innerHTML=rigSVG(k).back;applyPose(parts([d]),k,{...REST,...o},m,'')})
<\/script>`);await p.screenshot({path:'cmp.png'});await b.close()})()
