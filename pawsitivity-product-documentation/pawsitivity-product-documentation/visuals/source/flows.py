"""Decision flows and lifecycles, laid out to stay readable at page width."""
from figkit import *
_b=Fig.box
def _box(s,*a,**k):
    k.setdefault("pad",9); k.setdefault("ts",14.5); k.setdefault("bs",12.5); return _b(s,*a,**k)
Fig.box=_box
def dia(f,x,y,w,h,t,fill=WARM):
    f.b.append(f'<path d="M{x+w/2} {y} L{x+w} {y+h/2} L{x+w/2} {y+h} L{x} {y+h/2}Z" fill="{fill}" stroke="{AMB}" stroke-width="1.4"/>')
    L=wrap(t,13.5,w*.6,True)
    for i,l in enumerate(L): f.text(x+w/2,y+h/2+5+(i-(len(L)-1)/2)*17,l,13.5,True,a='middle')
def lab(f,x,y,t,a='middle'):
    w=tw(t,12.5); lo=x-w/2-3 if a=='middle' else x-3
    f.rect(lo,y-12,w+6,16,'#FFFFFF','#FFFFFF',2,sw=0); f.text(x,y,t,12.5,color=INK,a=a)
# role onboarding
f=Fig('ux-role-flow',1000,560,'Role-specific onboarding','Everyone shares sign-in, area and safety settings. Only public listings wait for staff review.')
f.box(40,245,130,80,'Google sign-in','18+ and terms',fill=MINT); f.box(200,245,120,80,'Choose type','One main profile',fill=WARM,stroke=AMB); f.line([(170,285),(198,285)])
rows=[('Pet parent',[('Your name','Photo optional'),('First pet','Can be skipped')]),('Pet shop',[('Business','Hours, contact'),('Address','Confirm right to show it')]),('Vet',[('Clinic','Services, hours'),('Registration','Private document')]),('Caretaker',[('Services','Species, experience'),('Service area','Home stays hidden')])]
for i,(r,b) in enumerate(rows):
    y=105+i*108; f.line([(320,285),(338,285),(338,y+37),(358,y+37)]); f.box(360,y,112,74,r,fill=GREY,center=True); 
    for j,(t,d) in enumerate(b): f.box(492+j*146,y,130,74,t,d); f.line([((472 if j==0 else 622),y+37),(490+j*146,y+37)])
f.box(800,105,160,74,'Home feed','Area, then visibility',fill=MINT); f.line([(768,142),(798,142)])
f.box(800,245,160,110,'Staff review','Approve, ask for changes, or reject with a reason',fill=WARM,stroke=AMB)
for y in (250,358,466): f.line([(768,y),(784,y),(784,300)],arrow=False)
f.line([(784,300),(798,300)]); f.line([(880,355),(880,398)]); f.box(800,400,160,74,'Listing public','Can be paused any time',fill=MINT); f.para(800,498,'Rejected listings can be appealed.',12.5,160,color=SUB)
f.save()
# social
f=Fig('ux-social-flow',1000,560,'Feed and social interaction','Access is checked on every read, not only when a post is published.')
f.box(40,115,150,76,'Write a post','Pet, photo, caption',fill=MINT); dia(f,220,98,180,110,'Checks pass?'); f.box(440,115,150,76,'Clean photos','Location data removed'); f.box(630,115,150,76,'Published once','Retries do not repeat it',fill=MINT)
f.line([(190,153),(218,153)]); f.line([(400,153),(438,153)]); lab(f,419,146,'Yes'); f.line([(590,153),(628,153)])
f.box(220,242,180,62,'Draft kept','Reason shown',fill=PINK,stroke=RED); f.line([(310,208),(310,240)]); lab(f,328,228,'No')
dia(f,800,98,170,110,'May this person see it?'); f.line([(780,153),(798,153)])
f.box(800,242,170,62,'Neutral message','Never says why',fill=GREY); f.line([(885,208),(885,240)]); lab(f,903,228,'No')
f.line([(970,153),(984,153),(984,325),(705,325),(705,346)]); lab(f,745,330,'Yes')
f.box(630,348,150,76,'Read the post','Feed or direct link',fill=MINT); f.box(380,348,190,76,'Comment or reply','Counts toward the North Star',fill=WARM,stroke=AMB); f.line([(630,386),(572,386)]); f.box(800,348,170,76,'Like or follow','Supporting signal only'); f.line([(780,386),(798,386)])
f.box(200,348,140,76,'Author notified','In-app'); f.line([(380,386),(342,386)]); f.box(40,348,120,76,'Author returns','Replies',fill=MINT); f.line([(200,386),(162,386)]); f.line([(100,424),(100,450),(475,450),(475,426)]); lab(f,290,454,'conversation continues')
f.box(630,470,340,58,'Report or block','On every post, comment and profile',fill=PINK,stroke=RED); f.line([(705,424),(705,468)])
f.save()
# location
f=Fig('ux-location-decision',1000,640,'Location and visibility decisions','Choosing an area lets a member browse. It never makes them visible. That is a second, separate choice.')
f.rect(40,100,920,210,CANVAS,'#C9D2CF'); f.text(56,126,'1  Choose an area to browse',16,True)
dia(f,56,150,170,110,'How to set it?'); f.box(290,142,150,62,'Explain why','Then ask the phone'); dia(f,480,132,150,96,'Allowed?'); f.box(680,150,140,60,'Match on phone','GPS dropped'); f.box(290,238,150,56,'Pick by hand','Named areas',fill=MINT); f.box(850,170,96,92,'Confirm area','Browse',fill=MINT,stroke=TEAL)
f.line([(226,205),(258,205),(258,173),(288,173)]); lab(f,258,166,'Phone'); f.line([(258,205),(258,266),(288,266)]); lab(f,258,284,'By hand'); f.line([(440,180),(478,180)]); f.line([(630,180),(678,180)]); lab(f,653,173,'Yes'); f.line([(555,228),(555,266),(442,266)]); lab(f,574,248,'No'); f.line([(820,190),(848,190)]); f.line([(365,294),(365,302),(898,302),(898,264)])
f.rect(40,330,920,200,CANVAS,'#C9D2CF'); f.text(56,356,'2  Decide whether neighbors can find you',16,True)
dia(f,56,385,170,110,'Let neighbors find me?'); f.box(290,362,170,56,'Hidden','This is the default',fill=GREY); dia(f,290,428,170,96,'5+ members in area?'); f.box(530,362,170,56,'Still hidden','Looks empty',fill=GREY); f.box(530,446,170,62,'Visible','By area name only',fill=WARM,stroke=AMB)
f.line([(226,440),(258,440),(258,390),(288,390)]); lab(f,258,384,'No'); f.line([(258,440),(258,476),(288,476)]); lab(f,258,494,'Yes'); f.line([(460,476),(528,476)]); lab(f,494,469,'Yes'); f.line([(375,428),(375,422),(494,422),(494,390),(528,390)]); lab(f,494,384,'No')
f.box(750,362,196,156,'Visibility stops when','• switched off\n• phone permission is revoked, until the area is confirmed again\n• 90 days pass without renewal',fill=PINK,stroke=RED); f.line([(700,476),(748,476)])
f.box(40,550,920,64,'Never sent, stored or shown','Latitude and longitude, distance, home address, live movement, or a count that would reveal a small group.',fill=PINK,stroke=RED)
f.save()
# moderation
f=Fig('ux-moderation',1000,590,'Moderation, escalation and appeal','Blocking works at once and needs no review. Reports follow this path.')
f.box(40,115,150,74,'Member report','Reporter stays private',fill=MINT); f.box(40,215,150,74,'Lawful order','Checked by counsel',fill=WARM,stroke=AMB); f.box(230,160,150,84,'Case opened','Evidence copied, legal clock set'); dia(f,415,147,160,110,'Critical?'); f.box(620,115,150,74,'Alert on-call','Hide first if needed',fill=PINK,stroke=RED); f.box(810,160,150,84,'Trained reviewer','Policy and context')
f.line([(190,152),(210,152),(210,190),(228,190)]); f.line([(190,252),(210,252),(210,214),(228,214)]); f.line([(380,202),(413,202)]); f.line([(560,192),(590,192),(590,152),(618,152)]); lab(f,592,146,'Yes'); f.line([(770,152),(790,152),(790,185),(808,185)]); f.line([(495,257),(495,272),(790,272),(790,220),(808,220)]); lab(f,640,276,'No, standard queue')
dia(f,810,310,150,104,'Policy broken?'); f.line([(885,244),(885,308)]); f.box(810,450,150,62,'Close case','Tell reporter',fill=GREY); f.line([(885,414),(885,448)]); lab(f,903,434,'No')
f.box(610,325,160,74,'Act','Hide, remove or restrict',fill=WARM,stroke=AMB); f.line([(810,362),(772,362)]); lab(f,791,355,'Yes'); f.box(410,325,160,74,'Tell the author','Reason and how to appeal'); f.line([(610,362),(572,362)]); dia(f,225,310,150,104,'Appeal?'); f.line([(410,362),(377,362)])
f.box(225,450,150,62,'Closed','Record expires',fill=GREY); f.line([(300,414),(300,448)]); lab(f,318,434,'No'); f.box(40,325,150,74,'Second reviewer','Not the first one'); f.line([(225,362),(192,362)]); lab(f,208,355,'Yes'); f.box(40,450,150,62,'Final outcome','Upheld or restored',fill=MINT); f.line([(115,399),(115,448)])
f.text(40,555,'Proposed deadlines: intimate imagery 2 h · lawful order 3 h · other critical 24 h · grievance reply 24 h, resolved within 7 days.',13.5,True,AMB)
f.save()
# subscription
f=Fig('subscription-lifecycle',1000,500,'Subscription lifecycle','Paid plans are switched off until M3. Free core is where every path ends.')
f.box(40,120,190,90,'Free core','Feed, nearby, all safety tools',fill=MINT,stroke=TEAL,ts=17); f.box(290,120,170,90,'Pending','Store confirms payment'); f.box(520,120,190,90,'Paid active','Extras switched on',fill=WARM,stroke=AMB,ts=17); f.box(780,105,180,64,'Grace period','Renewal failed'); f.box(780,195,180,64,'Cancelled','Active to period end')
f.line([(230,150),(288,150)]); lab(f,259,143,'choose'); f.line([(290,185),(232,185)]); lab(f,260,202,'fails'); f.line([(460,165),(518,165)]); lab(f,488,158,'paid'); f.line([(710,145),(778,130)],both=True); f.line([(710,185),(778,220)])
f.line([(870,259),(870,300),(135,300),(135,212)]); f.line([(960,137),(976,137),(976,300),(870,300)],arrow=False); lab(f,375,304,'period ends, not renewed, refunded or charged back')
f.line([(615,210),(615,300)],arrow=False)
f.box(40,345,440,96,'Founding grant: a separate record','Not a subscription. It has no renewal and no price, so billing events cannot remove it.',fill=TEAL,stroke=TEAL,tc='#FFFFFF',ts=16,bs=14)
f.box(520,345,440,96,'What a member can use','Free core + valid founding grant + active paid plan. The server works this out on each request.',fill=CANVAS,ts=16,bs=14)
f.text(40,475,'Deleting the account does not cancel a store subscription. The app says so and links to the store page.',13.5,color=SUB)
f.save()
# deletion
f=Fig('account-deletion',1000,430,'Account deletion timeline','Works in the app and on a public web page. Times are provisional targets.')
f.line([(60,250),(945,250)],sw=3)
for x,w,t,s,b,c in [(40,200,'Request confirmed','Day 0','Re-check with Google. Consequences shown.',MINT),(265,210,'Hidden','Within 60 seconds','Profile, pets, posts and listing vanish. Sessions end.',MINT),(500,210,'Can change mind','Days 1–14','Sign in to cancel. Founding grant comes back too.',WARM),(735,225,'Erased','By day 44','Records and photos purged within 30 days of day 14.',PINK)]:
    f.box(x,108,w,104,t,b,fill=c); f.circ(x+w/2,250,8,TEAL); f.text(x+w/2,280,s,14,True,a='middle')
f.box(40,310,445,84,'Backups','Expire within 90 days. If one is restored, the deletion list is replayed before traffic opens.'); f.box(515,310,445,84,'What may remain, locked','Case evidence, audit entries and the used founding number, each with its own expiry.',fill=GREY)
f.save(); finish()
