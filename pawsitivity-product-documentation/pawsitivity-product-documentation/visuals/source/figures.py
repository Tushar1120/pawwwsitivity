"""Diagrams that need deliberate layout. Flow, sequence, state and ER diagrams live in *.mmd."""
from figkit import *
# ---------- competitor positioning
f=Fig('competitor-positioning',1000,620,'Competitive positioning','Placement is analyst judgment from public product claims. It does not show usage, quality or market share.')
X,Y,W,H=120,110,840,440
f.rect(X,Y,W,H,CANVAS,'#C9D2CF',4); f.line([(X+W/2,Y),(X+W/2,Y+H)],'#B9C5C2',False,True,1.2); f.line([(X,Y+H/2),(X+W,Y+H/2)],'#B9C5C2',False,True,1.2)
for i,l in enumerate(['Social','first']): f.text(108,Y+20+i*17,l,14,True,a='end')
for i,l in enumerate(['Services','first']): f.text(108,Y+H-28+i*17,l,14,True,a='end')
f.text(X,Y+H+24,'Works anywhere',14,True); f.text(X+W,Y+H+24,'Built around nearby',14,True,a='end')
for x,y,t,c in [(150,140,'Instagram',GREY),(330,175,'WhatsApp',GREY),(330,235,'Dogster (closed)',PINK),(560,190,'PawDates',MINT),(790,215,'SpotTail',MINT),(640,245,'PetMets',MINT),(790,265,'PawBond',MINT),(570,285,'DogPack',MINT),(600,350,'Pawspert',CARD),(780,400,'PetBacker',CARD),(630,455,'ThePetNest',CARD),(150,470,'Supertails',CARD),(400,430,'Sploot',PINK),(790,500,'Google Maps',GREY)]:
    f.box(x,y,140,36,t,fill=c,center=True,ts=14)
f.box(720,130,210,50,'Pawsitivity (intended)',fill=WARM,stroke=AMB,center=True,ts=15)
x=120
for t,c in [('Everyday substitute',GREY),('Pet social app',MINT),('Pet services',CARD),('Moved away from community',PINK),('Proposed',WARM)]:
    f.rect(x,586,16,16,c,LINE,3); f.text(x+22,599,t,13,color=SUB); x+=tw(t,13)+52
f.save()
# ---------- growth loop
f=Fig('growth-loop',1000,520,'Local engagement loop and expansion gate','The loop must turn on its own in one area before a second area opens.')
P=[(40,120,'1  Join and add a pet','Google sign-in, 18+, first pet'),(280,120,'2  Choose an area','Named neighborhood, no address'),(520,120,'3  See local posts','Real members only, no filler accounts'),(520,270,'4  Comment or reply','This is the North Star event'),(280,270,'5  Get an answer','Reason to come back this week'),(40,270,'6  Invite a neighbor','Consented link, no contact upload')]
for x,y,t,b in P: f.box(x,y,200,92,t,b,fill=WARM if t[0]=='4' else MINT)
f.line([(240,166),(278,166)]);f.line([(480,166),(518,166)]);f.line([(620,212),(620,268)]);f.line([(520,316),(482,316)]);f.line([(280,316),(242,316)]);f.line([(140,270),(140,214)])
f.rect(765,120,195,242,CARD,AMB,dash=True); f.text(780,146,'Gate before area 2',15,True,AMB)
yy=170
for t in ['Members keep returning after week 4','Most nearby searches find something useful','Reports handled on time']: yy=f.para(780,yy,'• '+t,13,166,color=SUB)+8
f.para(780,yy+2,'If not: fix, narrow or stop.',13,166,True)
f.line([(720,316),(763,316)],AMB,True,True)
f.box(40,400,920,86,'What breaks the loop','An empty first feed · replies that never come · unwanted contact · a WhatsApp group that already does the job. Each one is measured in the beta (see 08, analytics validation).',fill=PINK,stroke=RED)
f.save()
# ---------- feature architecture
f=Fig('feature-architecture',1000,640,'Feature architecture by release','Every capability is listed under the release that first needs it.')
cols=[('M1  Closed social beta',MINT,[('Identity','Google sign-in, 18+, roles, multiple pets'),('Community','Feed, posts, comments, likes, follows'),('Nearby','Named areas, list and map, search'),('Activity','In-app notifications')]),
('M2  Directory and founders',CARD,[('Shops','Reviewed listing and contact'),('Veterinarians','Registration check before listing'),('Caretakers','Service area, home address hidden'),('Founding offer','Capped, audited grants')]),
('Gated: needs its own decision',WARM,[('Feeder discovery','Off until legal and welfare review'),('Paid benefits (M3)','After retention and price evidence'),('iOS login option','Depends on platform decision')])]
for i,(t,c,it) in enumerate(cols):
    x=40+i*312; f.rect(x,105,296,378,CANVAS,'#C9D2CF'); f.text(x+16,133,t,16,True)
    for j,(a,b) in enumerate(it): f.box(x+14,150+j*82,268,72,a,b,fill=c)
f.rect(40,498,920,76,TEAL,TEAL); f.text(56,525,'Safety foundation, live before any public surface',16,True,'#FFFFFF')
f.text(56,552,'Consent and visibility · block and report · moderation and appeals · admin roles and audit · deletion · analytics without location',14,color='#FFFFFF')
f.text(40,608,'Not planned: bookings, payments for care, direct messages, breeding or animal sales, diagnosis, live location.',14,True,RED)
f.save()
# ---------- system context
f=Fig('system-context',1000,600,'System context','Who uses the system and what it depends on. Dashed items are off at launch.')
f.box(350,215,300,190,'Pawsitivity','Mobile app, staff web console and one backend.\n\nOwns: accounts, pets, areas, posts, listings, consent, moderation, founding grants.',fill=MINT,stroke=TEAL,ts=20,bs=14)
for y,t,b in [(110,'Pet parents','Post, reply, find neighbors'),(215,'Shops, vets, caretakers','Submit and maintain a listing'),(320,'Animal feeders','Optional, coarse area only'),(425,'Moderators and reviewers','Separate staff login')]:
    f.box(40,y,220,78,t,b,dash='feeders' in t); f.line([(260,y+39),(348,min(max(y+39,235),385))],dash='feeders' in t)
for y,t,b,d in [(110,'Google identity','Proves who signed in',0),(215,'Map tiles','Area shapes, no member location',0),(320,'Push service','Generic text only',1),(425,'App-store billing','Paid plans, M3',1)]:
    f.box(740,y,220,78,t,b,dash=bool(d)); f.line([(652,min(max(y+39,235),385)),(738,y+39)],dash=bool(d))
f.box(350,430,300,72,'Public registers','Vet registration, checked by a person',fill=CARD); f.line([(500,407),(500,428)])
f.text(40,560,'Outside the boundary: care delivery, emergency response, payments between users and providers.',14,True,SUB)
f.save()
# ---------- system architecture
f=Fig('system-architecture',1000,690,'Proposed MVP architecture','One deployable backend with clear internal modules. Proposal only; nothing here is built.')
f.box(40,105,270,70,'Mobile app','React Native, Android first',fill=MINT); f.box(365,105,270,70,'Web pages','Legal, support, deletion request',fill=MINT); f.box(690,105,270,70,'Staff console','Separate login with MFA',fill=WARM)
f.rect(40,215,920,235,CANVAS,TEAL); f.text(56,241,'Application server (modular monolith, TypeScript)',16,True)
for x in (175,500,825): f.line([(x,175),(x,213)])
f.box(56,255,888,48,'Policy layer: every read and write passes consent, block, status and role checks here',fill=TEAL,stroke=TEAL,tc='#FFFFFF',center=True)
for i,(t,b) in enumerate([('Identity','accounts, roles, sessions'),('Community','pets, posts, comments'),('Places','areas, listings, search'),('Trust','reports, cases, audit'),('Membership','grants, plans')]): f.box(56+i*179,318,172,66,t,b,bs=12.5)
f.box(56,395,888,42,'Background jobs: image cleaning · notifications · deletion · consent expiry · analytics',fill=GREY,center=True,ts=14)
for x in (155,385,615,845): f.line([(x,450),(x,488)])
for x,t,b,c in [(40,'PostgreSQL + PostGIS','Source of truth, job queue, text search. Mumbai region',MINT),(270,'Object storage','Private originals, cleaned copies served by short-lived links',MINT),(500,'Restricted evidence','Vet documents and case files, separate bucket and keys',WARM),(730,'Logs and metrics','No names, text or location',GREY)]: f.box(x,490,222 if x<730 else 230,98,t,b,fill=c)
f.box(40,608,920,62,'Grow only when measured','Read replica → separate job worker → search engine. No microservices planned.',fill=CARD,dash=True)
f.save()
# ---------- area model
f=Fig('area-model',1000,600,'Why named areas resist position tracking','The same attacker, two designs. Based on the attack described in evidence E31.')
f.rect(40,105,445,390,PINK,RED); f.text(60,134,'Common design: distance shown or sorted',16,True,RED)
import math
vx,vy=265,300
for ax,ay in [(140,225),(385,235),(250,430)]:
    r=math.hypot(ax-vx,ay-vy); f.b.append(f'<clipPath id="c{ax}"><rect x="42" y="145" width="441" height="348"/></clipPath><circle cx="{ax}" cy="{ay}" r="{r:.1f}" fill="none" stroke="{RED}" stroke-width="1.6" stroke-dasharray="5 4" clip-path="url(#c{ax})"/>'); f.circ(ax,ay,7,INK)
f.circ(vx,vy,9,RED); f.box(290,322,180,62,'Home found','Three circles meet here',fill=CARD,stroke=RED,ts=14,bs=12.5); f.rect(54,464,330,24,PINK,PINK,3,sw=0); f.text(60,480,'Black dots: positions the attacker pretends to be at',13,color=SUB)
f.rect(515,105,445,390,MINT,TEAL); f.text(535,134,'Pawsitivity: named area only',16,True,TEAL)
for i,(x,y,w,h,n,c) in enumerate([(535,155,195,145,'Willow Ward',WARM),(735,155,205,145,'Lake End',CARD),(535,305,195,145,'Station Side',CARD),(735,305,205,145,'Old Market',CARD)]):
    f.rect(x,y,w,h,c,LINE,4); f.text(x+12,y+24,n,14,True)
f.para(547,205,'10+ members agreed to appear. No position inside the area is given.',13,170,color=SUB); f.para(747,355,'Has 3 members, but looks the same as an empty area.',13,180,color=SUB)
f.text(535,480,'Moving inside an area changes nothing on screen',13,color=SUB)
f.box(40,508,920,82,'What this does not solve','A member can still reveal a home in a photo or caption. Patient fake accounts could fill a quiet area to expose one person. Neighbors may recognize each other in the street.',fill=CARD,dash=True)
f.save()
# ---------- privacy boundaries
f=Fig('privacy-boundaries',1000,700,'Privacy data flow and trust boundaries','Solid arrows carry data. Red text marks data that must never cross a line.')
f.rect(40,105,270,480,CANVAS,TEAL,dash=True); f.text(56,130,'A  Member device',16,True)
f.box(56,146,238,84,'GPS fix','Used once on the phone to suggest an area, then dropped',fill=PINK,stroke=RED); f.box(56,262,238,66,'Area chosen','Example: Willow Ward',fill=MINT); f.box(56,360,238,84,'Photo','Location data is removed here first, before upload'); f.box(56,476,238,84,'Consent switches','Nearby on or off; feeder; analytics',fill=MINT)
f.line([(175,230),(175,260)])
f.rect(350,105,370,480,CANVAS,TEAL,dash=True); f.text(366,130,'B  Pawsitivity servers',16,True)
f.box(366,146,338,66,'Policy layer','Consent, block, status, group size'); f.box(366,232,338,66,'Core records','Account, pets, posts, area name',fill=MINT); f.box(366,360,338,66,'Image cleaning','Removes metadata again, makes safe copies'); 
f.box(366,476,162,92,'Evidence vault','Vet papers, case files',fill=WARM,stroke=AMB); f.box(542,476,162,92,'Consent and audit log','Who, what, when',fill=GREY)
f.line([(294,295),(364,190)]); f.line([(294,402),(364,396)]); f.line([(294,530),(330,530),(330,578),(623,578),(623,570)]); f.line([(535,212),(535,230)]); f.line([(535,360),(535,300)])
f.rect(760,105,200,343,CANVAS,TEAL,dash=True); f.text(776,130,'C  Outside',16,True); f.rect(760,458,200,127,CANVAS,AMB,dash=True)
f.box(776,146,168,84,'Other members','See area name and allowed profile'); f.box(776,250,168,84,'Map and push vendors','No member location'); f.box(776,354,168,84,'Analytics view','Counts of 10 or more only'); f.box(776,476,168,92,'D  Staff only','Role-limited, MFA, every view logged',fill=WARM,stroke=AMB)
f.line([(704,180),(774,180)]); f.line([(774,522),(706,522)],AMB)
f.line([(704,265),(740,265),(740,292),(774,292)]); f.line([(740,292),(740,396),(774,396)])
f.box(40,605,920,72,'The app never sends A → B:  latitude or longitude, home address, contact list','Never crosses B → C:  distance, precise position, feeding places, vet documents, reporter identity',fill=PINK,stroke=RED,tc=RED,ts=15,bs=15)
f.save()
# ---------- roadmap
f=Fig('delivery-roadmap',1000,600,'Delivery roadmap by gate','Order is fixed by evidence. No dates are given because team size and budget are undecided.')
S=[('M0','Learn','Interviews in both cities. Clickable prototype. Choose one cluster.',MINT),('M1','Closed social beta','Invited parents in one cluster. Feed, pets, nearby, safety.',MINT),('M2','Directory + founders','Reviewed shops, vets, caretakers. Founding offer opens.',CARD),('M3','Paid test','Optional extras for members or businesses.',WARM)]
G=[('G1','Problem is real and repeated; people will share an area'),('G2','Members return, feed is useful, reports handled on time'),('G3','Retained use, honest listings, terms reviewed')]
for i,(k,t,b,c) in enumerate(S):
    x=40+i*240; f.box(x,110,200,130,f'{k}  {t}',b,fill=c)
    if i<3: f.line([(x+200,175),(x+238,175)])
for i,(k,t) in enumerate(G):
    x=160+i*240; f.b.append(f'<path d="M{x+100} 262 l26 26 l-26 26 l-26 -26z" fill="{TEAL}"/>'); f.text(x+100,293,k,14,True,'#FFFFFF','middle'); f.line([(x+100,262),(x+100,190)],TEAL,False,True,1.4); f.para(x+100,336,t,13,190,a='middle',color=SUB)
f.rect(40,410,920,66,CANVAS,AMB,dash=True); f.text(56,436,'G4  Feeder discovery',15,True,AMB); f.text(56,460,'Separate track. Opens only after legal advice and welfare-partner review, whatever the milestone.',14,color=SUB)
f.box(40,492,920,80,'At every gate the founder can also stop or pivot','If people do not return, do not add categories or a paywall. Re-test the care-service idea from the December board review instead.',fill=PINK,stroke=RED)
f.save()
# ---------- ecosystem
f=Fig('ux-ecosystem',1000,560,'Product ecosystem','The pet parent is at the center. Everyone else is useful only if parents are active.')
f.box(370,205,260,140,'Pet parent and pets','Posts daily life, asks neighbors, finds local help',fill=MINT,stroke=TEAL,ts=20,bs=14,center=True)
for x,y,t,b,l,d in [(40,120,'Nearby parents','Replies, tips, familiar faces','',0),(40,340,'Animal feeders','Community welfare, opt-in only','',1),(720,105,'Pet shops','Correct hours and contact','',0),(720,235,'Veterinarians','Checked registration','',0),(720,365,'Caretakers','Service area and contact','',0)]:
    f.box(x,y,240,86,t,b,dash=bool(d),fill=WARM if x>500 else CARD)
f.line([(280,163),(368,235)],both=True); f.line([(280,383),(368,320)],dash=True,both=True)
f.line([(720,148),(632,225)]); f.line([(720,278),(632,278)]); f.line([(720,408),(632,325)])
f.rect(40,480,920,54,TEAL,TEAL); f.text(500,513,'Consent · visibility · block and report · moderation: the same rules for every role',16,True,'#FFFFFF','middle')
f.save()
# ---------- IA
f=Fig('ux-ia',1000,620,'Information architecture','Four tabs. Safety and privacy are never more than two taps from You.')
T=[('Home',['Local feed · SC-09','Following view','Create post · SC-10','Post and comments · SC-11, 12']),('Nearby',['List · SC-13','Map · SC-14','Search and filter · SC-15','Person, pet, provider · SC-16–18']),('Activity',['Replies and follows · SC-24','Review outcomes','Safety notices']),('You',['Pets · SC-05, 06','Location and visibility · SC-08','Safety · SC-31','Account and data · SC-32, 33','Notifications · SC-40'])]
f.box(400,100,200,46,'Signed-in app',fill=TEAL,stroke=TEAL,tc='#FFFFFF',center=True,ts=16)
f.line([(500,146),(500,168),(145,168)],arrow=False);f.line([(500,168),(855,168)],arrow=False)
for i,(t,it) in enumerate(T):
    x=40+i*237; f.line([(x+104,168),(x+104,188)]); f.box(x,190,209,46,t,fill=MINT,stroke=TEAL,center=True,ts=17)
    for j,l in enumerate(it): f.box(x,250+j*42,209,36,'',l,bs=12.5,pad=9)
f.box(40,480,300,110,'Before sign-in','Welcome SC-01 → Google SC-02 → role SC-03 → profile SC-04 → area SC-07',fill=CANVAS)
f.box(356,480,300,110,'Appears only when relevant','My listing SC-19–22 · Founding status SC-26 · Plans SC-27, 28 (off) · Feeder SC-23 (off)',fill=WARM)
f.box(672,480,288,110,'Separate staff console','Sign-in SC-34 · queue and case SC-35, 36 · verification SC-37 · audit SC-38, 39',fill=GREY)
f.save()
# ---------- journey
f=Fig('ux-journey',1000,600,'Pet-parent journey: new to the area','Asha is a fictional persona. Feelings and pain points are hypotheses to test in interviews.')
st=[('Hears about it','A vet desk poster or a neighbor','Curious, wary',2),('Joins','Google sign-in, adds Pip','Quick enough?',3),('Picks an area','Reads what others will see','Worried about privacy',1),('First visit','Sees posts, or an empty feed','Make or break',2),('First reply','Asks about a quiet park','Welcomed',5),('Comes back','Reply notice next day','It is useful',4)]
f.text(40,130,'Stage',13,True,SUB); f.text(40,216,'Feeling',13,True,SUB); f.text(40,420,'Design',13,True,SUB); f.text(40,436,'response',13,True,SUB)
pts=[]
D=['Say plainly who it is for','Pet can be skipped, then prompted','Preview before anything is visible','Honest empty state with one prompt','Notify the asker fast','One notice, no streak pressure']
for i,(t,b,e,v) in enumerate(st):
    x=110+i*143; f.box(x,105,133,92,t,b,fill=MINT,ts=14,bs=12.5,pad=9); y=360-v*25; pts.append((x+66,y)); f.box(x,400,133,86,'',D[i],bs=13,pad=9)
for v,l in [(5,'good'),(1,'low')]: f.text(98,364-v*25,l,12,color=SUB,a='end')
f.line(pts,AMB,False,sw=2.5)
for (x,y),s in zip(pts,st): f.circ(x,y,7,AMB); f.text(x,y+(-14 if s[3]>=3 else 24),s[2],12.5,True,a='middle',maxw=143)
f.box(40,510,920,64,'Where this journey most likely fails','Stage 4. If the first feed is empty, nothing later matters. That is why the beta recruits one area at a time.',fill=PINK,stroke=RED)
f.save()
# ---------- founding allocation
f=Fig('founding-allocation',1000,600,'Founding-member allocation','One claim, one transaction, one permanent record.')
for i,(t,b,c) in enumerate([('Offer active?','Founder approved the cap (50 or 500), terms and area',MINT),('Eligible?','Adult, verified, onboarding complete, one pet, not on hold',CARD),('Accepts terms','Member reads the benefit list and claims',CARD),('Atomic claim','Lock offer, check no prior grant, take next number',WARM),('Granted','Number, terms version, time recorded',MINT)]):
    x=40+i*187; f.box(x,110,172,120,t,b,fill=c); 
    if i<4: f.line([(x+172,170),(x+185,170)])
for i,(t,b) in enumerate([('Offer off or paused','Free core as normal. No countdown.'),('Not yet eligible','Shows what is missing. No place is held.'),('Already granted','Same number returned. Nothing consumed.'),('Cap reached','Clear message. Free core as normal.')]):
    x=[40,227,414,601][i]; f.box(x,285,172,92,t,b,fill=GREY); f.line([(x+86,230),(x+86,283)],dash=True)
f.box(788,285,172,92,'Later changes','Never reissued. Never transferred.',fill=GREY); f.line([(874,230),(874,283)],dash=True)
f.text(40,415,'What happens to the grant afterwards',16,True)
for i,(t,b) in enumerate([('Deletes, returns by day 14','Same grant comes back'),('Deletes for good','Grant ends, number stays used'),('Suspended','Paused; back if appeal succeeds'),('Buys a paid plan','Grant stays separate'),('Staff correction','Two people, reason, within cap')]): f.box(40+i*187,432,172,92,t,b,ts=14)
f.text(40,565,'Rules: SR-16.01 to 16.08, 16.11 and 16.12. Provisional until the founder approves the cap and terms.',14,color=SUB)
f.save()
finish()
