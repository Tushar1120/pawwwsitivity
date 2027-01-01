from lib import *
S=lambda t,k=1,p=0: math.sin(2*pi*(k*t+p))
def key(f,*objs):
    for o in objs:
        o.keyframe_insert('location',frame=f); o.keyframe_insert('rotation_euler',frame=f)
def paw(parent,key,s=1.,z=0):
    for x,y,r in((0,-.022,.048),(-.062,.03,.022),(-.022,.062,.024),(.022,.062,.024),(.062,.03,.022)):
        lathe('paw',ball(r*s,.35,12),key,parent,(x*s,y*s,z),seg=28)
def parent():
    disc_stand('petal','coral')
    d=person('parent','coral','skin1',None,(-.47,.22,0),rad(-58),hem='berry',shoes='berry',lines=[.10,.20,.62],dots=[(.15,'cream',18,.019),(.70,'mari',14,.011)])
    h=d['head']; hair(d,'bun')
    # dupatta: a cord-edged cloth drape is beyond the lathe, so it is a turned ring collar
    ringt('dupatta',.095,.04,'berry',d['torso'],(0,0,.905),scale=(1.1,1.25,.9))
    dog=animal('corgi',None,(.41,-.33,0),rad(-40),s=1.06)
    hx=Vector((-.02,-.18,.78)); lead=tube('lead',[(0,0,0)]*7,.011,cord('cream'))
    tog=lathe('toggle',ball(.04,1.2,14),'mari',seg=28,gz=[0])
    other=d['armR']; other.rotation_euler=(-.16,-.12,0)
    armb=d['armR'].rotation_euler.copy()
    def pose(t,f=None):
        x=.085*S(t); b=Vector((.41,-.33,0))+Vector((math.cos(rad(-40)),math.sin(rad(-40)),0))*x
        dog['root'].location=b; pose_animal(dog,x*1.5,ph=.3,ecc=.03)
        dog['head'].rotation_euler=(.08*S(t,1,.2),.05*S(t,2,.1),-.34+.10*S(t,1,.05)); T=dog['tail'][0]; T.rotation_euler=(.42*S(t,4),-.75,0)
        d['head'].rotation_euler=(-.05+.19*S(t,1,-.12),.10,.22+.06*S(t,1,.1)); d['torso'].rotation_euler=(.018*S(t,1,-.2),.015,0)
        aim(d['armL'],hx+Vector((.03*S(t),0,.012*S(t,1,.1)))); d['armR'].rotation_euler=(armb[0],armb[1]+.08*S(t,1,.3),0)
        a=hand(d['armL']); bpy.context.view_layer.update(); e=dog['body'].matrix_world@Vector((.26,0,.72))
        setcord(lead,sag(a,e,.07-.03*S(t)),f); tog.location=a-Vector((0,0,.0)); tog.rotation_euler=(.5,.3,0)
        tog.location=a+Vector((0,0,-.075))
        if f is not None: key(f,dog['root'],dog['body'],dog['head'],T,d['head'],d['torso'],d['armL'],d['armR'],tog,*[w for w,_ in dog['wheels']])
    return pose
def hair(d,kind):
    h=d['head']; f=d['face']
    pl=list(zip(list(f['pl'])[::2],list(f['pl'])[1::2]))
    # cap: same turning as the head, one skin larger, tipped back so the hairline rises at the brow
    cap=E('hair',h,(0,0,.21),(0,-.50 if kind=='turban' else -.66,0))
    c=[(r,z-.21) for r,z in pl if z>=.2]; c=[(c[0][0]*.9,c[0][1]-.0)]+[(r*1.055+.006,z*1.06+.005) for r,z in c]; c[-1]=(0,c[-1][1])
    lathe('hair_cap',c,'hair',cap,seg=96,gz=[.10] if kind=='bun' else [])
    if kind=='bun':
        b=E('bun',h,(-.15,0,.44),(0,-.62,0)); lathe('bun',ball(.10,.9,20),'hair',b,gz=[.0,.04],seg=48)
        for i in range(15): # gajra: a string of jasmine beads
            a=2*pi*i/15; lathe('jasmine',ball(.0235,1,10),'white',b,(.102*math.cos(a),.102*math.sin(a),-.055),seg=18)
        for y in(-1,1): 
            p,n=surf(f,.13,y*rad(82)); lathe('earring',ball(.022,1.1,12),'brass',h,p+n*.014,seg=24)
def caretaker():
    disc_stand('palemari','mari')
    d=person('carer','mari','skin2',None,(-.52,.22,0),rad(-50),hem='berry',shoes='ink',trous='white',lines=[.06,.62,.66],dots=[(.02,'berry',20,.017)])
    hair(d,'turban'); h=d['head']
    tb=E('turban',h,(-.015,0,.335),(0,-.16,0))
    for z,R,r,k in((0,.168,.062,'berry'),(.062,.135,.056,'coral'),(.112,.085,.052,'berry')): ringt('wrap',R,r,k,tb,(0,0,z))
    lathe('tb_top',ball(.055,1,16),'mari',tb,(0,0,.15),seg=32)
    f=d['face']; [bpy.data.objects.remove(o) for o in list(f.children) if o.name.startswith('smile')]
    for y in(-1,1):
        pts=[]
        for k in range(6):
            a=k/5; p,n=surf(f,.136-.014*math.sin(pi*a)+.030*a*a,y*rad(1+27*a)); pts.append(p+n*.003)
        m=tube('moustache',pts,.0165,'hair',f)
        for q,w in zip(m.data.splines[0].bezier_points,(.75,1,1,.85,.6,.25)): q.radius=w
    ringt('collar',.09,.03,'berry',d['torso'],(0,0,.915))
    P=[Vector((.53,.17,0)),Vector((-.01,-.55,0))]; yw=[rad(-36),rad(-36)]
    dog=animal('corgi',None,P[0],yw[0],s=.86); cat=animal('cat',None,P[1],yw[1],wheels='blue',s=.86)
    L=[tube('lead',[(0,0,0)]*7,.011,cord(k)) for k in('coral','blue')]
    def pose(t,f=None):
        for i,(a,p) in enumerate(((dog,.0),(cat,.16))):
            x=.10*S(t,1,-p); a['root'].location=P[i]+Vector((math.cos(yw[i]),math.sin(yw[i]),0))*x
            pose_animal(a,x*1.5/.86,ph=.3+i*1.4,ecc=.028)
            a['head'].rotation_euler=(.05*S(t,1,.3+p*2),.085*S(t,2,.1+i*.45),.12*S(t,1,.1+i*.4)-(.42,.50)[i])
        dog['tail'][0].rotation_euler=(.42*S(t,4),-.75,0)
        for i,e in enumerate(cat['tail']): e.rotation_euler=(e['base'][0]+.075*S(t,1,-.05*i),e['base'][1],e['base'][2])
        # walker strides in place: the hips drop as the legs open
        x=.06*S(t,1,.05); d['root'].location=Vector((-.52,.22,0))+Vector((math.cos(rad(-50)),math.sin(rad(-50)),0))*x
        g=.20+.10*S(t); d['legL'].rotation_euler=(0,-g,0); d['legR'].rotation_euler=(0,g,0); drop=-.34*(1-math.cos(g))*.9
        d['root'].location.z=drop+.012; d['torso'].rotation_euler=(.02*S(t),.06+.015*S(t,2),.0); d['head'].rotation_euler=(.04*S(t,1,.2),-.02+.03*S(t,2,.2),.10*S(t,1,.4))
        aim(d['armL'],(.0+.03*S(t),.10,.93)); aim(d['armR'],(-.80+.03*S(t,1,-.16),-.10,.88))
        for c,a,arm in((L[0],dog,'armL'),(L[1],cat,'armR')):
            p=hand(d[arm]); bpy.context.view_layer.update(); e=a['body'].matrix_world@Vector((.24 if a is dog else .2,0,.70)); setcord(c,sag(p,e,.05+.02*S(t,1,.1)),f)
        if f is not None: key(f,d['root'],d['legL'],d['legR'],d['torso'],d['head'],d['armL'],d['armR'],*[o for a in(dog,cat) for o in(a['root'],a['body'],a['head'],*a['tail'],*[w for w,_ in a['wheels']])])
    return pose
def sitcat(parent,loc,yaw):
    R=E('luna',parent,loc,(0,0,yaw)); d=dict(root=R)
    pl=spl([(0,0),(.19,.0),(.225,.07),(.22,.16),(.17,.30),(.125,.42),(.10,.50),(0,.52)],8)
    lathe('luna_body',pl,'cream',R,(-.02,0,0),gz=[.20,.24,.06],seg=80)
    for y in(-1,1):
        lathe('fore',rnd([(0,-.0),(.05,0),(.06,.03),(.042,.12),(.05,.26),(.03,.36),(0,.36)],.03),'cream',R,(.205,y*.066,0),(0,-.20,0),bands=[(.15,'seal'),(9,'cream')],gz=[.15],seg=36)
        lathe('toe',ball(.056,.7,16),'seal',R,(.235,y*.068,.035),seg=32)
    d['tail']=beadtail(E('tr',R,(-.06,.17,.075),(0,0,-1.25)),(0,0,0),(0,-1.25,0),8,curl=.32)
    bandana('bandana','blue',R,(.0,0,.50),(0,.12,0),r1=.11,r2=.19,drop=.055,tip=.16,wid=1.0)
    lathe('tag',rnd([(0,-.01),(.042,-.01),(.042,.01),(0,.01)],.006),'brass',R,(.195,0,.29),(0,pi/2-.25,0),seg=36)
    h=E('luna_head',R,(.03,0,.655)); d['head']=h; head('cat',h); return d
def vet():
    disc_stand('paleblue','blue')
    d=person('vet','white','skin3',None,(-.22,.10,0),rad(-46),hem='blue',shoes='blue',trous='blue',lines=[.14,.18])
    hair(d,'crop'); h=d['head']; plait=beadtail(h,(-.19,0,.14),(0,-2.75,0),8,curl=-.03,key='hair',r0=.05,r1=.058)
    ringt('tie',.042,.014,'coral',plait[-2],(0,0,.02)); lathe('crown',ringt('tmp',.1,.02,'hair')['pl'] and ball(.01),'hair',h,(-.1,0,.3))
    bpy.data.objects.remove(bpy.data.objects['tmp']); f=d['face']
    for y in(-1,1):
        p,n=surf(f,.215,y*rad(26)); q=Vector((0,0,1)).rotation_difference(Vector((n.x,n.y,0)).normalized()); ringt('lens',.058,.0065,'brass',h,p+n*.022,q,seg=40,n=10)
        a,n1=surf(f,.225,y*rad(44)); b,n2=surf(f,.235,y*rad(86)); tube('temple',[a+n1*.02,(a+b)/2+(n1+n2)*.022,b+n2*.012],.0055,'brass',h)
    a,n1=surf(f,.225,rad(9)); b,n2=surf(f,.225,rad(-9)); tube('bridge',[a+n1*.03,(a+b)/2+Vector((.036,0,.008)),b+n2*.03],.0055,'brass',h)
    T=d['torso']; 
    for z in(.60,.69): 
        p,n=surf(d['coat'],z,0); lathe('button',ball(.02,.5,12),'blue',T,p,Vector((0,0,1)).rotation_difference(n),seg=24)
    ringt('collar',.09,.032,'blue',T,(0,0,.915))
    # table: three turned pieces
    tb=E('table',None,(.395,-.14,0)); H=.50
    lathe('tb_leg',rnd([(0,0),(.27,0),(.27,.04),(.10,.09,.06),(.06,.16,.04),(.10,.24,.06),(.055,.32,.04),(.085,H-.09),(0,H-.09)],.02),'wood',tb,gz=[.24],bands=[(.045,'blue'),(.21,'wood'),(.27,'coral'),(9,'wood')])
    lathe('tb_top',rnd([(0,H-.09),(.37,H-.09),(.40,H-.045,.03),(.38,H,.02),(0,H)],.02),'white',tb,bands=[(H-.07,'wood'),(H-.02,'blue'),(9,'white')],gr=[.30,.33],seg=120)
    cat=sitcat(None,(.40,-.14,H),rad(-100))
    steth=tube('steth',[(0,0,0)]*8,.020,cord('berry'),T); bell=E('bell',None)
    lathe('bell',rnd([(0,-.03),(.082,-.03,.01),(.074,.004,.01),(.03,.02),(.022,.06),(.03,.085),(0,.085)],.008),'wood',bell,bands=[(-.008,'brass'),(.03,'wood'),(.05,'coral'),(9,'wood')],seg=40)
    yoke=tube('yoke',[(.07,-.13,.80),(-.03,-.125,.90),(-.11,0,.945),(-.03,.125,.90),(.10,.14,.80),(.205,.075,.66),(.225,.0,.60)],.020,cord('berry'),T)
    tube('yoke2',[(.07,-.13,.80),(.19,-.08,.68),(.225,0,.60)],.020,cord('berry'),T)
    lathe('yjoin',ball(.026,1.3,12),'wood',T,(.227,0,.585),seg=24)
    def pose(t,f=None):
        for i,e in enumerate(plait[1:]): e.rotation_euler=(.025*S(t,1,-.05*i),e['base'][1]-.0,0)
        u=.5-.5*math.cos(2*pi*t); u=u*u*(3-2*u) # lean in, listen, come back
        plait[0].rotation_euler.y=plait[0]['base'][1]-.02-.20*u # the plait keeps hanging straight down
        d['torso'].rotation_euler=(0,.03+.15*u,0); d['head'].rotation_euler=(-.10*u,.05+.06*u,-.16+.22*u)
        cat['head'].rotation_euler=(.05*S(t,1,.1),.03*S(t,1,.3),.16-.42*u)
        for i,e in enumerate(cat['tail']): e.rotation_euler=(e['base'][0]+.10*S(t,1,-.06*i),e['base'][1],e['base'][2])
        tgt=Vector((.27,-.31,.84)); aim(d['armR'],tgt+Vector((-.09*(1-u),-.03*(1-u),.02*(1-u)))); aim(d['armL'],(-.06,.30,.62))
        p=hand(d['armR'],.42); cdir=(Vector((.40,-.32,.80))-p).normalized(); bell.location=p+cdir*.075; bell.rotation_euler=Vector((0,0,-1)).rotation_difference(cdir).to_euler()
        bpy.context.view_layer.update(); I=T.matrix_world.inverted(); q=I@(p-cdir*.01); setcord(steth,sag((.227,0,.56),q,.13,8),f)
        if f is not None: key(f,T,d['head'],cat['head'],d['armR'],d['armL'],bell,*cat['tail'],*plait)
    return pose
def shop():
    disc_stand('blush','berry')
    R=E('cart',None,(0,.05,0),(0,0,rad(-24))); R.scale=(.88,)*3; W,Dp=1.50,.74; z0=.27
    box('floor',W+.06,Dp+.04,.06,'woodx',R,(0,0,z0+.03)); 
    # counter: upright turned staves rather than flat board
    n=15
    for i in range(n):
        x=-W/2+.05+i*(W-.10)/(n-1); lathe('stave',rnd([(0,0),(.048,0),(.048,.38),(0,.38)],.012),'coral' if i%2 else 'petal',R,(x,-Dp/2+.03,z0+.06),seg=28,bands=[(.045,'wood'),(.335,'coral' if i%2==0 else 'cream'),(9,'wood')])
    for s in(-1,1):
        for j in range(5): lathe('stave',rnd([(0,0),(.048,0),(.048,.38),(0,.38)],.012),'coral',R,(s*(W/2-.05),-Dp/2+.03+(j+1)*.118,z0+.06),seg=28,bands=[(.045,'wood'),(.335,'cream' if j%2==0 else 'coral'),(9,'wood')])
    zc=z0+.44; box('counter',W+.12,Dp+.10,.055,'woodx',R,(0,-.01,zc+.027)); zt=zc+.055
    wh=[]
    for x in(-.50,.50):
        for y in(-1,1): wh.append(wheel('cartwheel',R,(x,y*(Dp/2+.055),.235),.235,.075,'mari',y))
        lathe('axle',rnd([(0,-Dp/2-.06),(.02,-Dp/2-.06),(.02,Dp/2+.06),(0,Dp/2+.06)],.004),'wood',R,(x,0,.235),(pi/2,0,0),seg=20)
    # four turned posts
    for x in(-1,1):
        for y in(-1,1):
            hp=.66 if y<0 else .86
            lathe('post',rnd([(0,0),(.05,0),(.05,.05),(.03,.08),(.036,.2,.05),(.028,hp/2),(.036,hp-.18,.05),(.03,hp-.06),(.045,hp-.03),(.045,hp),(0,hp)],.012),'wood',R,(x*(W/2-.03),y*(Dp/2-.03),zt),seg=32,bands=[(.06,'berry'),(hp-.07,'wood'),(9,'berry')])
    # awning: lacquered dowels laid side by side
    yf,yb=-Dp/2-.20,Dp/2+.04; zf,zb=zt+.60,zt+.90; Lx=W+.24; k=13; ln=math.hypot(yb-yf,zb-zf); ang=math.atan2(zb-zf,yb-yf)
    beads=[]
    for i in range(k):
        x=-Lx/2+Lx/k*(i+.5); r=Lx/k/2; c='coral' if i%2==0 else 'cream'
        lathe('awn',rnd([(0,0),(r*.99,0,.02),(r*.99,ln,.02),(0,ln)],.02),c,R,(x,yf,zf),(ang-pi/2,0,0) if False else (-(pi/2-ang),0,0),seg=32,bands=[(.03,'wood'),(ln-.03,c),(9,'wood')])
        B=E('bead',R,(x,yf+.03,zf-.02)); beads.append(B); tube('thr',[(0,0,0),(0,0,-.06),(0,0,-.12)],.006,cord('cream'),B)
        lathe('b1',ball(.03,1,14),'mari' if i%2 else 'berry',B,(0,0,-.085),seg=24); lathe('b2',spl([(0,-.05),(.028,-.035),(.036,0),(.014,.035),(0,.04)],6),'berry' if i%2 else 'mari',B,(0,0,-.15),seg=24)
    lathe('ridge',rnd([(0,-Lx/2-.05),(.05,-Lx/2-.05),(.05,Lx/2+.05),(0,Lx/2+.05)],.02),'wood',R,(0,yb-.01,zb+.02),(0,pi/2,0),bands=[(-Lx/2,'berry'),(Lx/2,'wood'),(9,'berry')],seg=32)
    # goods
    st=E('rings',R,(-.47,-.12,zt)); lathe('rod',rnd([(0,0),(.15,0),(.15,.03),(.02,.035),(.02,.40),(0,.40)],.008),'wood',st,seg=40)
    for i,(rr,c) in enumerate(((.145,'berry'),(.125,'mari'),(.105,'blue'),(.085,'coral'))): # bowls stacked like a ring toss
        lathe('bowl',rnd([(0,.03+i*.078),(rr*.66,.03+i*.078,.01),(rr,.10+i*.078,.02),(rr*.9,.108+i*.078,.006),(0,.106+i*.078)],.01),c,st,gz=[.06+i*.078],seg=56)
    lathe('knob',ball(.04,1,14),'wood',st,(0,0,.40),seg=28)
    for x,y,r,hh,c,lid in((-.10,-.10,.115,.26,'cream','coral'),(.15,-.16,.095,.18,'blue','wood'),(.02,.14,.10,.28,'mari','berry'),(.47,.10,.12,.24,'petal','blue')):
        j=E('jar',R,(x,y,zt)); lathe('jar',rnd([(0,0),(r*.86,0,.02),(r,.05,.04),(r,hh-.05,.05),(r*.72,hh,.015),(0,hh)],.02),c,j,gz=[hh*.35,hh*.35+.03],seg=56)
        lathe('lid',rnd([(0,hh),(r*.84,hh),(r*.84,hh+.035),(r*.3,hh+.06),(0,hh+.06)],.012),lid,j,seg=48); lathe('k',ball(.03,1,12),'wood' if lid!='wood' else 'coral',j,(0,0,hh+.082),seg=24)
    for i in range(3): lathe('bone_biscuit',ringt('tmp',.05,.022,'wood')['pl'] and rnd([(0,0),(.07,0),(.07,.03),(0,.03)],.012),'corgi' if i%2 else 'wood',R,(.42+i*.012,-.20-i*.008,zt+i*.031),seg=40,gr=[.04])
    for o in [o for o in bpy.data.objects if o.name.startswith('tmp')]: bpy.data.objects.remove(o)
    # sign, hung on a cord, turning
    G=E('sign',R,(.0,yf-.0,zb+.30)); 
    for y in(-1,1):
        q=E('face',G,(0,y*.019,0),(pi/2 if y<0 else -pi/2,0,0)); paw(q,'berry',1.35,.004)
    lathe('signdisc',rnd([(0,-.018),(.20,-.018),(.20,.018),(0,.018)],.01),'cream',G,(0,0,0),(pi/2,0,0),bands=None,seg=72)
    ringt('signrim',.20,.022,'mari',G,(0,0,0),(pi/2,0,0))
    G.location=(-.34,0,zb+.33); lathe('signpost',rnd([(0,-.48),(.022,-.48),(.022,-.20),(0,-.20)],.005),'wood',G,seg=20)
    # parakeet on a perch
    Pq=E('perch',R,(.42,.06,zb-.02)); lathe('pp',rnd([(0,-.1),(.022,-.1),(.022,.17),(0,.17)],.005),'wood',Pq,seg=20); lathe('pbar',rnd([(0,-.17),(.024,-.17),(.024,.17),(0,.17)],.01),'wood',Pq,(0,0,.17),(0,pi/2,0),bands=[(-.14,'berry'),(.14,'wood'),(9,'berry')],seg=24)
    b=E('bird',Pq,(0,0,.19),(0,0,rad(-34))); bd=E('bd',b,(0,0,0),(0,.28,0))
    lathe('bird_body',spl([(0,-.02),(.06,.0),(.105,.09),(.10,.18),(.075,.24),(.085,.30),(.095,.35),(.06,.415),(0,.43)],8),'green',bd,gz=[.245],seg=56,gw=.016)
    ringt('neckring',.074,.012,'coral',bd,(0,0,.247)); lathe('bt',rnd([(0,-.30),(.018,-.30),(.045,-.05),(.03,.05),(0,.05)],.014),'green',bd,(-.045,0,.02),(0,.45,0),scale=(.5,1,1),seg=28,bands=[(-.22,'mari'),(9,'green')])
    lathe('beak',spl([(0,0),(.034,.005),(.028,.035),(.01,.062),(0,.066)],6),'berry',bd,(.082,0,.335),(0,2.0,0),seg=24)
    for y in(-1,1):
        lathe('wing',spl([(0,-.12),(.04,-.06),(.06,.04),(.045,.11),(0,.14)],6),'green',bd,(-.02,y*.095,.10),(0,.15,0),scale=(1,.3,1),seg=32,gz=[-.02,.03])
        q=E('ey',bd,(.045,y*.073,.355),(-y*pi/2+y*.35,0,y*-.3)); lathe('e1',ball(.026,.4,12),'white',q,seg=24); lathe('e2',ball(.015,.5,10),'eye',q,(0,0,.008),seg=18)
        lathe('ft',ball(.018,1,10),'coral',b,(.0,y*.04,.003),seg=18)
    def pose(t,f=None):
        for i,B in enumerate(beads): B.rotation_euler=(.10*S(t,1,-.02*i),.26*S(t,1,-.055*i),0)
        G.rotation_euler=(0,0,rad(24)-.0+rad(38)*S(t)); 
        # two hops, rest between
        hp=0
        for c in(.18,.34):
            u=(t-c)/.13
            if 0<u<1: hp=.075*4*u*(1-u)
        bq=1-.06*math.exp(-((t-.16)/.03)**2)-.05*math.exp(-((t-.325)/.025)**2)-.05*math.exp(-((t-.49)/.03)**2)
        b.location.z=.19+hp; bd.scale=(1/bq**.5,1/bq**.5,bq); bd.rotation_euler=(.06*S(t),.28+.06*S(t,1,.25),.22*S(t,1,.4))
        x=.02*S(t); R.location=Vector((-.02,.02,0))+Vector((math.cos(rad(-24)),math.sin(rad(-24)),0))*x
        for w in wh: w.rotation_euler=(0,x/.235,0)
        if f is not None:
            key(f,G,b,bd,R,*beads,*wh); bd.keyframe_insert('scale',frame=f)
    return pose
SC=dict(parent=parent,caretaker=caretaker,vet=vet,shop=shop)
NF=72; HERO=dict(parent=.12,caretaker=.10,vet=.40,shop=.66)
if __name__=='__main__':
    import os
    nm,mode=sys.argv[-2:]; here=os.path.dirname(os.path.abspath(__file__)); s=studio(); pose=SC[nm]()
    if mode.startswith('test'):
        px=int(mode[4:] or 640)
        ts=[0.]; 
        pose(HERO[nm]); shot(f'{here}/t_{nm}.png',px,24)
    elif mode.startswith('strip'):
        for i in range(6): pose(i/6); shot(f'{here}/s_{nm}_{i}.png',360,16)
    elif mode=='still':
        pose(HERO[nm]); shot(f'{here}/out/{nm}.png',1200,256)
    elif mode=='loop':
        os.makedirs(f'{here}/fr/{nm}',exist_ok=True)
        for f in range(NF):
            p=f'{here}/fr/{nm}/{f:03d}.png'
            if os.path.exists(p): continue
            pose(f/NF); shot(p,576,48)
    elif mode=='blend':
        s.render.fps=24; s.frame_start=1; s.frame_end=NF
        for f in range(NF+1): pose(f/NF,f+1)
        s.render.resolution_x=s.render.resolution_y=1200; s.cycles.samples=256; s.render.filepath='//render_'
        bpy.ops.wm.save_as_mainfile(filepath=f'{here}/out/{nm}.blend',compress=True)
