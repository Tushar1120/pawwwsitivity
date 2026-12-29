"""Conceptual mobile and staff wireframes. All people, pets, businesses and places are fictional."""
from figkit import *
PW,PH=276,560
class Sheet(Fig):
    def __init__(s,name,title,sub,n=4,h=770):
        super().__init__(name,40+n*(PW+28)+12,h,title,sub,bg='#FFFFFF',out=WIRE); s.i=0
    def phone(s,cap,note,tab=None,bar=None,back=False):
        x=40+s.i*(PW+28); y=104; s.i+=1; s.x,s.y=x,y
        s.rect(x-6,y-6,PW+12,PH+12,INK,INK,26,sw=0); s.rect(x,y,PW,PH,CANVAS,CANVAS,20,sw=0)
        s.text(x+16,y+21,'9:41',11,True); s.rect(x+PW-38,y+12,22,10,CANVAS,INK,3,sw=1); s.rect(x+PW-36,y+14,14,6,INK,INK,1,sw=0)
        if bar:
            if back: s.b.append(f'<path d="M{x+24} {y+41} l-7 7 l7 7" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>')
            s.text(x+(36 if back else 16),y+54,bar,18,True,maxw=PW-60)
        if tab is not None:
            s.b.append(f'<path d="M{x} {y+PH-54} h{PW} v34 a20 20 0 0 1 -20 20 h{-(PW-40)} a20 20 0 0 1 -20 -20z" fill="{CARD}"/>'); s.line([(x,y+PH-54),(x+PW,y+PH-54)],'#D5DBD8',False,sw=1)
            for j,t in enumerate(['Home','Nearby','Activity','You']):
                cx=x+PW/8+j*PW/4; on=j==tab; c=TEAL if on else SUB
                if on: s.rect(cx-22,y+PH-48,44,22,MINT,MINT,11,sw=0)
                s.icon(['home','pin','bell','user'][j],cx,y+PH-37,c); s.text(cx,y+PH-13,t,11,on,c,'middle')
        s.text(x,y+PH+30,cap,13.5,True,maxw=PW); s.para(x,y+PH+49,note,12,PW,color=SUB)
        return x,y
    def icon(s,k,x,y,c=TEAL):
        d={'home':'M-7 0L0-7L7 0M-5-1V6H5V-1','pin':'M0 8C-6 1-6-1-6-2A6 6 0 0 1 6-2C6-1 6 1 0 8Z','bell':'M-6 4H6C4 2 4-1 4-2A4 4 0 0 0-4-2C-4-1-4 2-6 4M-1.5 7H1.5','user':'M-6 7C-6 2 6 2 6 7M0 0A3.5 3.5 0 1 0 0-7A3.5 3.5 0 1 0 0 0','heart':'M0 6C-8 0-6-6-2.5-6C-1-6 0-4.500-4C0-4.5 1-6 2.5-6C6-6 8 0 0 6Z','chat':'M-7-6H7V4H-1L-5 7V4H-7Z','flag':'M-5 8V-7H6L3-3L6 1H-5','lock':'M-5-1H5V7H-5ZM-3-1V-3A3 3 0 0 1 3-3V-1','check':'M-6 0L-2 4L6-5','plus':'M-6 0H6M0-6V6'}[k].replace('C-1-6 0-4.500-4C0-4.5 1-6','C-1-6 0-5 0-4C0-5 1-6')
        s.b.append(f'<path transform="translate({x:g} {y:g})" d="{d}" fill="none" stroke="{c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')
    def pet(s,x,y,w,h,kind='dog',bg=WARM):
        s.rect(x,y,w,h,bg,bg,10,sw=0); k=min(w,h)/100; cx,cy=x+w/2,y+h/2+6*k; c='#B98A58' if kind=='dog' else '#6F7F7B'
        ear=(f'M-26-14C-44-22-40 14-30 16C-24 8-24-4-26-14ZM26-14C44-22 40 14 30 16C24 8 24-4 26-14Z' if kind=='dog' else 'M-25-10L-24-38L-6-24ZM25-10L24-38L6-24Z')
        s.b.append(f'<g transform="translate({cx:.1f} {cy:.1f}) scale({k:.3f})"><ellipse cx="0" cy="0" rx="27" ry="25" fill="{c}"/><path d="{ear}" fill="{"#8A6239" if kind=="dog" else "#56645F"}"/><circle cx="-10" cy="-3" r="3.2" fill="{INK}"/><circle cx="10" cy="-3" r="3.2" fill="{INK}"/><ellipse cx="0" cy="8" rx="{11 if kind=="dog" else 7}" ry="8" fill="#F3E4D2"/><ellipse cx="0" cy="4" rx="4" ry="3" fill="{INK}"/><path d="M-5 11Q0 15 5 11" stroke="{INK}" stroke-width="1.8" fill="none"/></g>')
    def btn(s,x,y,w,t,kind='p',h=44):
        fc,st,tc={'p':(TEAL,TEAL,'#FFFFFF'),'s':(CARD,LINE,INK),'d':(RED,RED,'#FFFFFF'),'x':(GREY,GREY,SUB)}[kind]
        s.rect(x,y,w,h,fc,st,8); s.text(x+w/2,y+h/2+5,t,14.5,True,tc,'middle',maxw=w-12)
    def field(s,x,y,w,l,v,ph=False,h=40):
        s.text(x,y+11,l,12,True); s.rect(x,y+17,w,h,CARD,LINE,8); s.text(x+11,y+17+h/2+5,v,13.5,color=SUB if ph else INK,maxw=w-20)
    def sw(s,x,y,on):
        s.rect(x,y,38,22,TEAL if on else '#A9B5B2','none',11,sw=0); s.circ(x+(27 if on else 11),y+11,8,'#FFFFFF')
    def chips(s,x,y,L,sel=0):
        for i,t in enumerate(L):
            w=tw(t,12.5,i==sel)+20; s.rect(x,y,w,28,TEAL if i==sel else CARD,TEAL if i==sel else LINE,14); s.text(x+10,y+18.5,t,12.5,i==sel,'#FFFFFF' if i==sel else INK); x+=w+7
    def av(s,x,y,l,c=MINT): s.circ(x,y,15,c); s.text(x,y+5,l,13,True,a='middle')
# 1 onboarding
s=Sheet('ux-wire-onboarding','Joining: four short screens','Fictional people and places. Copy is draft.')
x,y=s.phone('SC-01  Welcome','Age box starts empty. Google opens only after it is ticked.')
s.pet(x+24,y+52,108,118,'dog'); s.pet(x+144,y+52,108,118,'cat',MINT); yy=s.para(x+24,y+212,'Know the pets and people in your neighborhood',21,228,True,lh=1.25); s.para(x+24,yy+10,'Share your day, ask a local question, find care contacts.',14,228,color=SUB)
s.rect(x+24,y+366,20,20,TEAL,TEAL,4); s.icon('check',x+34,y+376,'#FFFFFF'); s.text(x+54,y+381,'I am 18 or older',14); s.btn(x+24,y+406,228,'Continue with Google'); s.para(x+24,y+478,'By continuing you accept the Terms and Privacy notice.',12,228,color=SUB); s.text(x+24,y+530,'Your exact location is never shown.',12,True,TEAL)
x,y=s.phone('SC-03  Choose profile type','Shown after one tap. Nothing is preselected.',bar='How will you use it?')
for j,(t,b,k) in enumerate([('Pet parent','I live with one or more pets',1),('Pet shop','I run a shop or pet business',0),('Veterinarian','I am registered to practise',0),('Pet caretaker','I board, sit, walk or groom',0)]):
    s.rect(x+16,y+76+j*88,244,78,MINT if k else CARD,TEAL if k else LINE,12,sw=2.2 if k else 1.2); s.text(x+32,y+106+j*88,t,16,True); s.text(x+32,y+128+j*88,b,13,color=SUB); s.circ(x+238,y+115+j*88,9,TEAL if k else CARD,TEAL if k else LINE); 
    if k: s.icon('check',x+238,y+115+j*88,'#FFFFFF')
s.para(x+16,y+444,'You can feed street animals too. That is a setting, not a profile type.',12,244,color=SUB); s.btn(x+16,y+496,244,'Continue')
x,y=s.phone('SC-05  Add a pet','Only name and species are required.',bar='Add your pet',back=True)
s.pet(x+93,y+76,90,90,'dog'); s.text(x+138,y+186,'Change photo',13,True,TEAL,'middle'); s.field(x+16,y+200,244,'Name','Pip'); s.text(x+16,y+278,'Species',12,True); s.chips(x+16,y+287,['Dog','Cat','Other']); s.field(x+16,y+330,244,'Breed (optional)','Indie'); s.field(x+16,y+398,116,'Age (optional)','1–3 years'); s.field(x+144,y+398,116,'Sex (optional)','Skip',True); s.btn(x+16,y+476,244,'Save pet'); s.text(x+138,y+542,'Skip for now',13.5,True,TEAL,'middle')
x,y=s.phone('SC-07  Choose your area','Area and visibility are separate choices.',bar='Pick your area',back=True)
s.para(x+16,y+80,'We use an area name, never your address.',13.5,244,color=SUB); s.btn(x+16,y+118,244,'Suggest from my phone','s'); s.text(x+138,y+184,'or choose',12.5,color=SUB,a='middle')
for j,(n,k) in enumerate([('Willow Ward',1),('Lake End',0),('Station Side',0)]): s.rect(x+16,y+196+j*52,244,44,MINT if k else CARD,TEAL if k else LINE,8,sw=2 if k else 1.2); s.text(x+30,y+223+j*52,n,14.5,bool(k))
s.rect(x+16,y+366,244,112,CARD,LINE,12); s.text(x+30,y+392,'Let neighbors find me',14.5,True); s.sw(x+208,y+377,False); s.para(x+30,y+416,'Off. Nearby does not list you. Your posts say "Lakeside", not your area.',12.5,216,color=SUB); s.btn(x+16,y+496,244,'Continue')
s.save()
# 2 community
s=Sheet('ux-wire-community','Everyday use: feed, neighbors, map, person','Fictional people and places. The map shows areas, never homes.')
x,y=s.phone('SC-09  Home feed','Newest first. The area is always named.',0,'Willow Ward')
s.chips(x+16,y+68,['Local','Following']); s.rect(x+218,y+62,42,38,TEAL,TEAL,10); s.icon('plus',x+239,y+81,'#FFFFFF')
s.rect(x+12,y+110,252,298,CARD,'#D5DBD8',12); s.av(x+36,y+136,'A',WARM); s.text(x+60,y+133,'Asha with Pip',14,True); s.text(x+60,y+149,'Willow Ward · today',12,color=SUB); s.pet(x+24,y+162,228,136,'dog'); yy=s.para(x+24,y+320,'First walk after the rain. Any quiet parks around here?',13.5,226); s.icon('heart',x+34,y+386); s.text(x+48,y+391,'8',13,True); s.icon('chat',x+82,y+386); s.text(x+98,y+391,'3 replies',13,True); s.text(x+240,y+391,'•••',13,True,SUB,'middle')
s.rect(x+12,y+418,252,82,CARD,'#D5DBD8',12); s.av(x+36,y+444,'D'); s.text(x+60,y+441,'Dev with Miso',14,True); s.text(x+60,y+457,'Willow Ward · yesterday',12,color=SUB); s.text(x+24,y+486,'Which clinic is calm with cats?',13.5)
x,y=s.phone('SC-13  Nearby list','No distances and no "closest first".',1,'Nearby')
s.rect(x+16,y+66,244,38,CARD,LINE,19); s.text(x+32,y+90,'Search in Willow Ward',13.5,color=SUB); s.chips(x+16,y+114,['People','Pets','Shops','Vets'],0)
for j,(n,b,k,l) in enumerate([('Asha','Pip · dog','dog','Follow'),('Dev','Miso and Juno · cats','cat','Follow'),('Farah','Bruno · dog','dog','Following')]):
    yy=y+154+j*82; s.rect(x+12,yy,252,74,CARD,'#D5DBD8',12); s.pet(x+22,yy+11,52,52,k,WARM if k=='dog' else MINT); s.text(x+84,yy+28,n,14.5,True); s.text(x+84,yy+46,b,12.5,color=SUB); s.text(x+84,yy+62,'In Willow Ward',12,color=TEAL)
s.btn(x+12,y+408,122,'List','p',36); s.btn(x+142,y+408,122,'Map','s',36); s.para(x+16,y+466,'Shown only because each person chose to appear.',12,240,color=SUB)
x,y=s.phone('SC-14  Map','Small and empty areas look identical.',1,'Nearby map')
s.chips(x+16,y+66,['All','People','Shops','Vets'],0); s.rect(x+12,y+106,252,290,'#E6EDE9','#C9D2CF',12)
for d,c in [(f'M{x+20} {y+116} h120 l14 90 l-134 18z','#F7DEC0'),(f'M{x+150} {y+116} h106 v104 l-90 -14z','#FFFFFF'),(f'M{x+20} {y+234} l136 -18 l22 100 l-158 8z','#FFFFFF'),(f'M{x+168} {y+214} l88 14 v100 l-66 -4z','#FFFFFF')]: s.b.append(f'<path d="{d}" fill="{c}" stroke="{LINE}" stroke-width="1.3" stroke-linejoin="round"/>')
s.text(x+34,y+148,'Willow Ward',13,True); s.text(x+34,y+166,'10+ members',12,color=SUB); s.text(x+172,y+150,'Lake End',13,True); s.text(x+34,y+266,'Station Side',13,True); s.text(x+190,y+266,'Old',13,True); s.text(x+190,y+283,'Market',13,True)
s.circ(x+110,y+190,11,TEAL); s.icon('pin',x+110,y+190,'#FFFFFF'); s.text(x+24,y+350,'● Approved shopfront',12,color=TEAL); s.text(x+24,y+370,'No number: nothing to show yet',12,color=SUB); s.btn(x+12,y+408,122,'List','s',36); s.btn(x+142,y+408,122,'Map','p',36); s.para(x+16,y+466,'The list has the same results.',12,240,color=SUB)
x,y=s.phone('SC-16  Person','Block and report sit on every profile.',1,'Farah',True)
s.circ(x+138,y+114,36,MINT); s.text(x+138,y+125,'F',30,True,a='middle'); s.text(x+138,y+174,'Farah',18,True,a='middle'); s.text(x+138,y+194,'Willow Ward',13,color=SUB,a='middle'); s.btn(x+68,y+206,140,'Follow','p',38)
s.text(x+16,y+272,'Pets',14,True); s.rect(x+12,y+282,252,70,CARD,'#D5DBD8',12); s.pet(x+22,y+291,52,52,'dog'); s.text(x+84,y+312,'Bruno',14.5,True); s.text(x+84,y+331,'Labrador · 4–7 years',12.5,color=SUB)
s.text(x+16,y+380,'Recent post',14,True); s.rect(x+12,y+390,252,56,CARD,'#D5DBD8',12); s.text(x+24,y+423,'Bruno met a tortoise today.',13.5); s.btn(x+12,y+458,122,'Report','s',38); s.btn(x+142,y+458,122,'Block','s',38)
s.save()
# 3 posting
s=Sheet('ux-wire-posting','Pets and posting','Fictional people and pets. Covers multiple pets, composing, replies and notices.')
x,y=s.phone('SC-06  My pets','Each pet has its own visibility.',3,'My pets',True)
for j,(n,b,k,v) in enumerate([('Pip','Dog · Indie · 1–3 years','dog','Visible with my profile'),('Miso','Cat · 8 years or older','cat','Hidden from Nearby')]):
    yy=y+76+j*118; s.rect(x+12,yy,252,108,CARD,'#D5DBD8',12); s.pet(x+22,yy+12,60,60,k,WARM if k=='dog' else MINT); s.text(x+94,yy+30,n,16,True); s.text(x+94,yy+50,b,12.5,color=SUB); s.text(x+94,yy+68,v,12.5,True,TEAL if j==0 else AMB); s.text(x+24,yy+95,'Edit',13,True,TEAL); s.text(x+74,yy+95,'Archive',13,True,TEAL); s.text(x+146,yy+95,'Delete',13,True,RED)
s.btn(x+12,y+322,252,'Add another pet','s'); s.para(x+16,y+392,'If you delete a pet, old posts stay but no longer name it.',12.5,240,color=SUB)
x,y=s.phone('SC-10  New post','The audience is stated before publishing.',bar='New post',back=True)
s.pet(x+16,y+72,244,138,'dog'); s.field(x+16,y+222,244,'Describe photo (optional)','Pip on a wet path'); s.field(x+16,y+290,244,'Caption','First walk after the rain.'); s.text(x+16,y+372,'Which pet?',12,True); s.chips(x+16,y+381,['Pip','Miso','None'])
s.rect(x+16,y+420,244,66,WARM,WARM,10); s.para(x+28,y+441,'Members across Lakeside can see this. Check for house numbers.',12.5,222); s.btn(x+16,y+498,244,'Publish')
x,y=s.phone('SC-11/12  Post and replies','A failed reply keeps its text.',0,'Post',True)
s.av(x+32,y+90,'A',WARM); s.text(x+56,y+87,'Asha with Pip',14,True); s.text(x+56,y+103,'Willow Ward · today',12,color=SUB); s.para(x+16,y+130,'First walk after the rain. Any quiet parks around here?',14,244); s.icon('heart',x+26,y+176); s.text(x+40,y+181,'8 likes',13,True)
for j,(n,b) in enumerate([('Farah','Try the lake path before 7. Few cyclists then.'),('Dev','Second that. Shaded too.')]):
    yy=y+198+j*82; s.rect(x+12,yy,252,74,CARD,'#D5DBD8',12); s.text(x+24,yy+22,n,13.5,True); s.text(x+244,yy+20,'•••',12,True,SUB,'middle'); s.para(x+24,yy+42,b,13,228)
s.rect(x+12,y+368,252,66,PINK,RED,10); s.text(x+24,y+390,'Reply not sent. Text kept.',13,True,RED); s.text(x+24,y+416,'Try again',13.5,True,TEAL); s.rect(x+12,y+446,190,42,CARD,LINE,21); s.text(x+28,y+472,'Thank you! Going now',13); s.btn(x+208,y+446,56,'Send','p',42)
x,y=s.phone('SC-24  Activity','Details appear only inside the app.',2,'Activity')
s.chips(x+16,y+68,['All','Replies','Safety'])
for j,(k,a,b,n) in enumerate([('chat','Farah replied to you','Today',1),('user','Dev follows you','Today',1),('heart','Farah liked Pip\'s photo','Yesterday',0),('flag','Your report was reviewed','Yesterday',0)]):
    yy=y+110+j*76; s.rect(x+12,yy,252,66,MINT if n else CARD,'#D5DBD8',12); s.icon(k,x+34,yy+33); s.text(x+56,yy+29,a,13.5,bool(n)); s.text(x+56,yy+48,b,12,color=SUB)
s.text(x+138,y+438,'You are up to date',13,color=SUB,a='middle')
s.save()
# 4 safety/membership
s=Sheet('ux-wire-safety','Control, founding status, report and leave','Benefit names and numbers are placeholders until the founder approves terms.')
x,y=s.phone('SC-08  Location and visibility','Denied permission never blocks the app.',3,'Location',True)
s.rect(x+12,y+72,252,70,CARD,'#D5DBD8',12); s.text(x+26,y+98,'Browsing area',13,color=SUB); s.text(x+26,y+122,'Willow Ward',16,True); s.text(x+250,y+116,'Change',13.5,True,TEAL,'end')
s.rect(x+12,y+152,252,106,CARD,'#D5DBD8',12); s.text(x+26,y+180,'Let neighbors find me',14.5,True); s.sw(x+212,y+164,True); s.para(x+26,y+204,'They see your name, pets and "Willow Ward" after 7 days here. We ask again in 90 days.',12.5,222,color=SUB)
s.rect(x+12,y+268,252,86,WARM,WARM,12); s.text(x+26,y+294,'Phone location is off',14,True); s.para(x+26,y+316,'That is fine. You chose this area by hand.',12.5,222); s.btn(x+12,y+368,252,'Hide me now','s'); s.para(x+16,y+434,'Hiding takes effect within a minute for new views.',12.5,240,color=SUB)
x,y=s.phone('SC-26  Founding status','No countdown, no pressure.',3,'Founding member',True)
s.rect(x+12,y+72,252,112,TEAL,TEAL,14); s.text(x+28,y+104,'Founding member',18,True,'#FFFFFF'); s.text(x+28,y+130,'Number 27 · terms version 1',13,color='#FFFFFF'); s.text(x+28,y+162,'Active',14,True,'#F7DEC0'); s.text(x+16,y+212,'What you have',14,True)
for j,t in enumerate(['Listed extras, free for life of service','[Benefit list to be approved]','Community stays free for everyone']): s.icon('check',x+26,y+234+j*28); s.text(x+42,y+239+j*28,t,12.5,maxw=222)
s.text(x+16,y+334,'What it does not include',14,True); s.para(x+16,y+356,'Extras added later, unless we say so. It cannot be sold or moved to another account.',12.5,242,color=SUB); s.btn(x+12,y+424,252,'Read the full terms','s')
x,y=s.phone('SC-29  Report','Reason first. Blocking is offered here too.',bar='Report this post',back=True)
for j,t in enumerate(['Shows where someone lives','Sexual images without consent','Child at risk or under 18','Harassment, or a blocked person back','Animal cruelty','Selling or breeding animals','Scam or fake profile','Something else']):
    yy=y+70+j*37; s.rect(x+12,yy,252,32,MINT if j==0 else CARD,TEAL if j==0 else LINE,8); s.circ(x+30,yy+16,7,TEAL if j==0 else CARD,TEAL if j==0 else LINE); s.text(x+46,yy+21,t,12,j==0,maxw=212)
s.rect(x+12,y+376,20,20,CARD,LINE,4); s.text(x+40,y+391,'Also block this person',13.5); s.para(x+16,y+418,'They are not told who reported. This is not an emergency service.',12.5,240,color=SUB); s.btn(x+12,y+452,252,'Send report')
x,y=s.phone('SC-33  Delete account','Effects and the 14-day window are stated.',bar='Delete account',back=True)
yy=y+84
for t in ['Your profile, pets and posts disappear within a minute.','You have 14 days to change your mind. Sign in to cancel.','After that, we erase your data within 30 days.','A few safety or legal records may be kept, locked, for a set time.','Paid plans bought in an app store must be cancelled there.']: s.icon('check',x+24,yy); yy=s.para(x+42,yy+4,t,13,218)+8
s.rect(x+12,y+366,252,50,PINK,RED,10); s.para(x+24,y+387,'After 14 days a founding place cannot return.',12.5,230,color=RED); s.btn(x+12,y+430,252,'Confirm with Google','d'); s.btn(x+12,y+484,252,'Keep my account','s')
s.save()
# 5 providers
s=Sheet('ux-wire-providers','Listings, feeder opt-in and plans','Businesses are fictional. Feeder and plan screens are designed but switched off.')
x,y=s.phone('SC-20  Vet listing form','Documents go to a private channel.',bar='Your listing',back=True)
s.field(x+16,y+72,244,'Name shown','Dr Ritu Rao'); s.field(x+16,y+140,244,'Clinic','Willow Pet Clinic'); s.field(x+16,y+208,244,'Registration number','Private to reviewers',True); s.field(x+16,y+276,244,'State council','Choose',True); s.rect(x+16,y+348,244,48,CARD,TEAL,10,True); s.icon('lock',x+38,y+372); s.text(x+56,y+377,'Add registration document',13.5,True,TEAL); s.para(x+16,y+418,'Members see "Registration checked" and the date, never the document.',12.5,244,color=SUB); s.btn(x+16,y+480,244,'Send for review')
x,y=s.phone('SC-18  Provider details','States what was checked and when.',1,'Clinic',True)
s.rect(x+12,y+72,252,196,CARD,'#D5DBD8',12); s.text(x+26,y+102,'Willow Pet Clinic',17,True); s.text(x+26,y+122,'Dr Ritu Rao · veterinarian',13,color=SUB); s.rect(x+26,y+134,224,28,MINT,MINT,8); s.icon('check',x+40,y+148); s.text(x+56,y+153,'Registration checked 3 Dec 2026',12,True,TEAL); s.text(x+26,y+186,'Mon–Sat, 10:00–18:00',13.5); s.text(x+26,y+206,'Dogs, cats · check-ups, vaccines',13); s.text(x+26,y+226,'12 Lake Road, Willow Ward',13.5); s.text(x+26,y+252,'Hours confirmed by clinic 9 days ago',12,color=SUB)
s.btn(x+12,y+282,252,'Call clinic'); s.btn(x+12,y+334,252,'Report wrong details','s'); s.para(x+16,y+402,'We check registration, not quality or availability. In an emergency call a clinic directly.',12.5,240,color=SUB)
x,y=s.phone('SC-23  Feeder opt-in (gated)','Hidden until legal and welfare review.',bar='Show as a feeder?',back=True)
s.tag(x+16,y+68,'OFF AT LAUNCH',AMB); s.para(x+16,y+116,'Members in your area would see that you help feed animals.',14,244); s.rect(x+12,y+158,252,92,CARD,'#D5DBD8',12); s.text(x+26,y+184,'They would see',13,True); s.text(x+26,y+206,'Kiran · feeder',14); s.text(x+26,y+226,'Willow Ward',13,color=SUB)
s.rect(x+12,y+260,252,106,PINK,RED,12); s.text(x+26,y+286,'Think before you turn this on',13.5,True,RED); s.para(x+26,y+308,'Some feeders face hostility or legal claims. We never show places, times or routes.',12.5,224); s.text(x+26,y+396,'Show me as a feeder',14.5,True); s.sw(x+212,y+381,False); s.btn(x+12,y+424,252,'Not now','s')
x,y=s.phone('SC-27  Plans (gated)','No checkout until pricing is approved.',3,'Plans',True)
s.tag(x+16,y+66,'OFF AT LAUNCH',AMB); s.rect(x+12,y+98,252,136,MINT,TEAL,12); s.text(x+26,y+126,'Free',17,True); s.text(x+250,y+126,'Your plan',13,True,TEAL,'end')
for j,t in enumerate(['Feed, posts and replies','Nearby and search','Every safety and privacy tool']): s.icon('check',x+34,y+150+j*26); s.text(x+50,y+155+j*26,t,13)
s.rect(x+12,y+246,252,158,CARD,LINE,12); s.text(x+26,y+274,'Plus',17,True); s.text(x+250,y+274,'[price to test]',13,color=SUB,a='end'); s.text(x+34,y+302,'[Extras to be approved]',13,color=SUB); s.para(x+26,y+328,'Renews monthly. Cancel in your app store at any time. You keep Free.',12.5,224,color=SUB); s.para(x+26,y+374,'Safety is never a paid extra.',13,224,True); s.btn(x+12,y+418,252,'Not available yet','x')
s.save()
# 6 states
s=Sheet('ux-wire-states','When things are not ideal','The same screens in empty, offline, denied and restricted states.',5)
x,y=s.phone('SC-09  Loading','Shapes match content; progress is announced.',0,'Willow Ward')
s.chips(x+16,y+68,['Local','Following'])
for j in range(2):
    yy=y+110+j*196; s.rect(x+12,yy,252,186,CARD,'#D5DBD8',12); s.circ(x+36,yy+28,15,GREY); s.rect(x+60,yy+16,110,11,GREY,GREY,5,sw=0); s.rect(x+60,yy+33,70,9,GREY,GREY,4,sw=0); s.rect(x+24,yy+56,228,94,GREY,GREY,8,sw=0); s.rect(x+24,yy+160,170,11,GREY,GREY,5,sw=0)
x,y=s.phone('SC-09  Empty','Honest. No invented activity.',0,'Lake End')
s.chips(x+16,y+68,['Local','Following']); s.pet(x+78,y+138,120,120,'cat',MINT); s.text(x+138,y+294,'No posts here yet',18,True,a='middle'); s.para(x+138,y+318,'Lake End is new. Say hello, or look at another area.',13.5,216,a='middle',color=SUB); s.btn(x+32,y+374,212,'Write the first post'); s.btn(x+32,y+426,212,'Change area','s')
x,y=s.phone('SC-09  Offline','Old posts are dated. Nearby is hidden.',0,'Willow Ward')
s.rect(x+12,y+68,252,54,WARM,WARM,10); s.text(x+26,y+90,'You are offline',13.5,True); s.text(x+26,y+109,'Showing posts saved at 8:10',12.5); s.rect(x+12,y+132,252,96,CARD,'#D5DBD8',12); s.av(x+36,y+158,'A',WARM); s.text(x+60,y+155,'Asha with Pip',14,True); s.text(x+60,y+171,'Willow Ward',12,color=SUB); s.text(x+24,y+206,'First walk after the rain.',13.5)
s.rect(x+12,y+240,252,92,CARD,AMB,12,True); s.text(x+26,y+266,'Draft saved on this phone',13.5,True,AMB); s.para(x+26,y+288,'It is not published. We will ask you before sending it.',12.5,224,color=SUB); s.btn(x+12,y+346,252,'Try again')
x,y=s.phone('SC-13  Permission denied','Manual choice does the same job.',1,'Nearby')
s.circ(x+138,y+150,38,MINT); s.icon('pin',x+138,y+150); s.text(x+138,y+222,'Choose an area by hand',17,True,a='middle'); s.para(x+138,y+248,'You turned off phone location. Nothing else changes.',13.5,220,a='middle',color=SUB); s.btn(x+32,y+306,212,'Choose area'); s.text(x+138,y+378,'Open phone settings',13.5,True,TEAL,'middle')
x,y=s.phone('SC-11  Restricted','Same message for blocked, removed, private.',0,'Post',True)
s.circ(x+138,y+170,38,GREY); s.icon('lock',x+138,y+170,SUB); s.text(x+138,y+242,'This is not available',17,True,a='middle'); s.para(x+138,y+268,'It may have been removed, or you may not have access.',13.5,220,a='middle',color=SUB); s.btn(x+32,y+326,212,'Back to Home')
s.save()
# 7 admin
f=Fig('ux-wire-admin',1200,680,'Staff console: moderation workbench','SC-35 and SC-36. Synthetic case. Wide layout for desktop.',out=WIRE)
f.rect(40,100,1120,540,CANVAS,LINE,12); f.rect(40,100,1120,46,INK,INK,12); f.text(60,129,'Pawsitivity staff',15,True,'#FFFFFF'); f.text(1140,129,'Moderator · session ends in 14 min',13,color='#FFFFFF',a='end')
f.text(60,176,'Queue',17,True); x=60
for t,c in [('Urgent 1',RED),('New 2',TEAL),('Appeals 1',AMB)]: x+=f.tag(x,188,t,c)+8
for j,(a,b,c,d,col) in enumerate([('C-104','Shows where someone lives','Post · due in 3 h','Urgent',RED),('C-103','Fake profile','Profile · due in 20 h','New',TEAL),('C-101','Wrong shop hours','Listing · due in 2 d','New',TEAL),('C-097','Appeal: post removed','Needs a second reviewer','Appeal',AMB)]):
    y=222+j*98; f.rect(60,y,310,88,MINT if j==0 else CARD,TEAL if j==0 else LINE,10); f.text(76,y+26,a,14,True); f.text(354,y+26,d,12.5,True,col,'end'); f.text(76,y+49,b,14); f.text(76,y+70,c,12.5,color=SUB)
f.rect(390,162,430,458,CARD,LINE,10); f.text(410,192,'Case C-104',17,True); f.text(800,192,'Critical',13,True,RED,'end'); f.text(410,216,'Reported today 08:14 · 1 reporter (identity hidden)',13,color=SUB)
f.rect(410,232,390,138,CANVAS,LINE,8); f.text(426,258,'Evidence snapshot',13,True); f.para(426,282,'Photo of a cat at a gate. House number visible. Caption names the street.',14,358); f.rect(426,322,180,32,CARD,LINE,6); f.text(516,343,'View image (logged)',13,True,TEAL,'middle')
f.text(410,398,'Policy',13,True); f.text(410,418,'P-02 Precise location of a private person',14); f.text(410,448,'Earlier actions on this account',13,True); f.text(410,468,'None',14,color=SUB); f.text(410,498,'Author and reporter',13,True); f.para(410,518,'Author sees the reason and how to appeal. The reporter gets an outcome note.',13,390,color=SUB); f.text(410,590,'Opened by you at 08:31. This view is recorded.',12.5,color=SUB)
f.rect(840,162,300,458,CARD,LINE,10); f.text(858,192,'Decide',17,True)
for j,(t,k) in enumerate([('Hide post now',1),('Remove post',0),('Restrict account',0),('No violation',0)]): y=208+j*42; f.rect(858,y,264,36,MINT if k else CARD,TEAL if k else LINE,8); f.circ(876,y+18,7,TEAL if k else CARD,TEAL if k else LINE); f.text(894,y+23,t,14,bool(k))
f.text(858,400,'Reason (required)',13,True); f.rect(858,408,264,72,CARD,LINE,8); f.para(870,430,'House number visible. Ask author to crop and repost.',13,240)
f.rect(858,496,264,44,TEAL,TEAL,8); f.text(990,523,'Confirm and record',15,True,'#FFFFFF','middle'); f.rect(858,550,264,44,CARD,LINE,8); f.text(990,577,'Escalate',15,True,a='middle')
f.save(); finish()
