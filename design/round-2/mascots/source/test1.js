const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const[w,hash]of[[1280,''],[1280,'#luna-dark'],[390,'']]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message,e.stack.slice(0,300)));
await p.goto('file:///tmp/claude-0/s/737347989414/scratchpad/v2/mascot/leo-and-luna.html'+hash);await p.waitForTimeout(1500);
const H=await p.evaluate(()=>document.body.scrollHeight);for(let y=0;y<H;y+=500){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(350)}await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(900);
console.log(w,await p.evaluate(()=>document.documentElement.scrollWidth));
await p.screenshot({path:`full-${w}${hash.slice(1)}.png`,fullPage:true})}await b.close()})()
