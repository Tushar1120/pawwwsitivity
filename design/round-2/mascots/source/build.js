const fs=require('fs');const b=f=>fs.readFileSync('../../../dz/'+f,'base64');
const T=JSON.parse(fs.readFileSync('traced.json'));const P={};for(const k of['leo-sleep','leo-play','leo-run','leo-curious','luna-sleep','luna-play','luna-run','luna-curious'])P[k]=T[k];
const LR=P['leo-run'],O='#EB9544',C='#FDF0D9',F='#F3DFC0';
LR.paths.push([C,'M342 238L350 262C352 276 362 288 384 300L402 276L410 246Z'],['#E8CFAE','M262 296L320 318C306 325 285 328 262 327Z'],[O,'M276 292L340 262L350 270C366 282 372 296 360 310C336 330 300 322 276 304Z'],['#CF9320','M403 247a14 14 0 1 1-.1 0Z'],['#EDAB28','M403 247a14 13 0 1 1-.1 0Z'],['#FBA8AF','M322 99L352 97L342 112L332 121Z'],[O,'M442 94L450 94L455 107L444 110Z'],[O,'M50 240L58 232L90 250L90 299L60 290Z']);
LR.pieces=[{n:'farF',front:false,jx:394,jy:270,paths:[['#D98A3C','M374 256C380 246 400 246 420 250L412 291L388 290C374 284 370 268 374 256Z'],[F,'M418 250C436 256 448 258 458 266C470 280 464 294 446 295C435 295 428 291 408 290C410 278 414 264 418 250Z']]},
{n:'farH',front:false,jx:100,jy:292,paths:[['#D98A3C','M84 276L150 284L150 300C134 308 112 308 98 306Z'],[F,'M68 296C76 284 96 284 110 300C102 312 92 328 72 329C56 327 57 312 68 296Z']]},
{n:'nearH',front:true,jx:68,jy:266,paths:[[O,'M27 260C34 250 44 246 55 247C66 236 92 240 97 262C100 284 82 296 57 293Z'],[C,'M27 260L48 267C45 275 47 285 57 293C45 297 40 318 20 318C5 316 2 300 10 285Z']]},
{n:'nearF',front:true,jx:318,jy:292,paths:[[O,'M294 292C296 272 322 264 342 268C360 272 374 290 367 297L344 333C322 331 296 318 294 292Z'],[C,'M344 333C351 322 347 312 354 308C362 306 367 302 367 296C374 298 378 301 384 302C400 303 412 312 412 325C412 337 400 345 386 345C375 345 365 338 344 333Z']]}];
// a row of little houses
const H=(x,w,h,c,r,base,door=1)=>`<path fill="${c}" d="M${x} ${base-h}h${w}v${h}h${-w}Z"/><path fill="${r}" d="M${x-7} ${base-h}L${x+w/2} ${base-h-34}L${x+w+7} ${base-h}Z"/>${door?`<path fill="${r}" d="M${x+w/2-9} ${base}v-26a9 9 0 0 1 18 0v26Z"/>`:''}<rect x="${x+8}" y="${base-h+12}" width="13" height="15" rx="3" fill="var(--card)"/><rect x="${x+w-21}" y="${base-h+12}" width="13" height="15" rx="3" fill="var(--card)"/>`;
const row=B=>H(8,62,78,'var(--h3)','var(--h2)',B)+H(80,56,112,'var(--h2)','var(--h1)',B)+H(146,66,66,'var(--card)','var(--h1)',B)+H(222,58,100,'var(--h3)','var(--h2)',B)+H(290,54,70,'var(--h1)','var(--h2)',B)+`<path fill="var(--ground)" d="M362 ${B}v-40a14 24 0 1 1 8 0v40Z"/>`;
const lane=`<circle cx="330" cy="52" r="26" fill="var(--h1)"/>`+row(262)+`<path fill="var(--ground)" d="M0 260H390V290H0Z"/>`;
let h=fs.readFileSync('page.html','utf8');const R=(k,v)=>{h=h.split('%'+k+'%').join(v)};
R('BAL',b('bal.woff2'));R('MU4',b('mu4.woff2'));R('MU6',b('mu6.woff2'));R('LANE',lane);R('HOUSES',row(180));
R('ART',fs.readFileSync('art.js','utf8')+'\nconst LANE='+JSON.stringify(lane)+';');R('POSES',JSON.stringify(P));R('RIG',fs.readFileSync('rig.js','utf8'));R('ENGINE',fs.readFileSync('engine.js','utf8'));R('APP',fs.readFileSync('app.js','utf8'));
fs.writeFileSync('../leo-and-luna.html',h);console.log((h.length/1e6).toFixed(2)+'MB');
