import bpy, math, sys
from mathutils import Vector, Matrix, Euler, Quaternion
pi=math.pi; rad=math.radians
C=dict(cream='#fbeed8',coral='#e4767a',berry='#b93f57',mari='#f2a83c',ink='#4a2433',corgi='#e58c35',seal='#7d5142',
 blue='#6f93bb',paleblue='#bcd3ea',white='#f8fafc',petal='#f8d9cf',blush='#f6c6bf',palemari='#f9dfab',pink='#efa09a',
 skin1='#b67d5b',skin2='#8f5a3d',skin3='#c08a66',hair='#3e222a',green='#7ba35a',eye='#35202a',sky='#6fa6d8',sage='#8fb39a')
def lin(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)
MATS={}
def _tree(name):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree
    return m,nt,nt.nodes['Principled BSDF']
def N(nt,t,**k):
    n=nt.nodes.new(t)
    for a,b in k.items():
        if isinstance(a,str) and a.startswith('i_'): n.inputs[a[2:]].default_value=b
        else: setattr(n,a,b)
    return n
def M(nt,op,a,b=None,c=None):
    n=nt.nodes.new('ShaderNodeMath'); n.operation=op
    for i,v in enumerate((a,b,c)):
        if v is None: continue
        if isinstance(v,(int,float)): n.inputs[i].default_value=v
        else: nt.links.new(v,n.inputs[i])
    return n.outputs[0]
def rings(nt):
    """noise that is streaky round the turning axis (local z): the mark of lac pressed on a spinning blank"""
    L=nt.links.new
    tc=N(nt,'ShaderNodeTexCoord'); oi=N(nt,'ShaderNodeObjectInfo'); s=N(nt,'ShaderNodeSeparateXYZ'); L(tc.outputs['Object'],s.inputs[0])
    x,y,z=s.outputs
    r=M(nt,'SQRT',M(nt,'ADD',M(nt,'MULTIPLY',x,x),M(nt,'MULTIPLY',y,y)))
    c=N(nt,'ShaderNodeCombineXYZ'); off=M(nt,'MULTIPLY',oi.outputs['Random'],37.)
    L(M(nt,'ADD',M(nt,'MULTIPLY',x,1.3),off),c.inputs[0]); L(M(nt,'MULTIPLY',y,1.3),c.inputs[1])
    L(M(nt,'ADD',M(nt,'MULTIPLY',z,75.),M(nt,'MULTIPLY',r,60.)),c.inputs[2])
    n=N(nt,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1; n.inputs['Detail'].default_value=3
    L(c.outputs[0],n.inputs['Vector']); return n.outputs['Fac'],(x,y,z,r),oi
def lac(key,paint=None,amt=.20,rough=.34,coat=.7):
    """satin lac. paint=(key2, fn(nt,x,y,z)->mask) lays a second colour with a crisp brushed edge"""
    nm=key if not paint else key+'_'+paint[2]
    if nm in MATS: return MATS[nm]
    m,nt,b=_tree('lac_'+nm); L=nt.links.new
    if key.startswith('skin'): amt=.07
    if key in('white','cream'): amt=.10
    f,(x,y,z,r),oi=rings(nt)
    col=N(nt,'ShaderNodeRGB'); col.outputs[0].default_value=lin(C[key]); out=col.outputs[0]
    if paint:
        c2=N(nt,'ShaderNodeRGB'); c2.outputs[0].default_value=lin(C[paint[0]])
        mx=N(nt,'ShaderNodeMix',data_type='RGBA'); L(paint[1](nt,x,y,z),mx.inputs[0]); L(out,mx.inputs[6]); L(c2.outputs[0],mx.inputs[7]); out=mx.outputs[2]
    hs=N(nt,'ShaderNodeHueSaturation'); L(out,hs.inputs['Color'])
    L(M(nt,'ADD',M(nt,'MULTIPLY',M(nt,'SUBTRACT',f,.5),amt*2.2),1.0),hs.inputs['Value'])
    L(hs.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.13
    bp=N(nt,'ShaderNodeBump'); bp.inputs['Strength'].default_value=.16; bp.inputs['Distance'].default_value=.006; L(f,bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    MATS[nm]=m; return m
def wood(ax=''):
    if 'wood'+ax in MATS: return MATS['wood'+ax]
    m,nt,b=_tree('ivory_wood'+ax); L=nt.links.new
    f,(x,y,z,r),oi=rings(nt)
    c=N(nt,'ShaderNodeCombineXYZ'); off=M(nt,'MULTIPLY',oi.outputs['Random'],19.)
    L(M(nt,'ADD',M(nt,'MULTIPLY',x,1.6 if ax else 20.),off),c.inputs[0]); L(M(nt,'MULTIPLY',y,20.),c.inputs[1]); L(M(nt,'MULTIPLY',z,20. if ax else 1.6),c.inputs[2])
    g=N(nt,'ShaderNodeTexNoise'); g.inputs['Scale'].default_value=1; g.inputs['Detail'].default_value=4; g.inputs['Distortion'].default_value=.6; L(c.outputs[0],g.inputs['Vector'])
    cr=N(nt,'ShaderNodeValToRGB'); L(g.outputs['Fac'],cr.inputs[0]); e=cr.color_ramp.elements
    e[0].position=.3; e[0].color=lin('#deb67e'); e[1].position=.66; e[1].color=lin('#f0d5a6')
    hs=N(nt,'ShaderNodeHueSaturation'); L(cr.outputs[0],hs.inputs['Color']); L(M(nt,'ADD',M(nt,'MULTIPLY',f,.3),.85),hs.inputs['Value']); L(hs.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=.5; b.inputs['Coat Weight'].default_value=.12; b.inputs['Coat Roughness'].default_value=.35
    bp=N(nt,'ShaderNodeBump'); bp.inputs['Strength'].default_value=.3; bp.inputs['Distance'].default_value=.006; L(f,bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
    
    if ax: nt.links.remove(hs.inputs['Value'].links[0]); nt.links.remove(b.inputs['Normal'].links[0])
    MATS['wood'+ax]=m; return m
def brass():
    if 'brass' in MATS: return MATS['brass']
    m,nt,b=_tree('brass'); b.inputs['Base Color'].default_value=lin('#dba94e'); b.inputs['Metallic'].default_value=1; b.inputs['Roughness'].default_value=.3
    MATS['brass']=m; return m
def cord(key='cream'):
    k='cord_'+key
    if k in MATS: return MATS[k]
    m,nt,b=_tree(k); L=nt.links.new
    b.inputs['Base Color'].default_value=lin(C[key]); b.inputs['Roughness'].default_value=.9; b.inputs['Sheen Weight'].default_value=.3
    tc=N(nt,'ShaderNodeTexCoord'); w=N(nt,'ShaderNodeTexWave'); mp=N(nt,'ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(.5,.8,.3); L(tc.outputs['Object'],mp.inputs[0]); L(mp.outputs[0],w.inputs['Vector'])
    w.inputs['Scale'].default_value=16; bp=N(nt,'ShaderNodeBump'); bp.inputs['Strength'].default_value=.7; bp.inputs['Distance'].default_value=.008
    L(w.outputs['Fac'],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); MATS[k]=m; return m
def cloth(key):
    k='cloth_'+key
    if k in MATS: return MATS[k]
    m,nt,b=_tree(k); L=nt.links.new; b.inputs['Base Color'].default_value=lin(C[key]); b.inputs['Roughness'].default_value=.85; b.inputs['Sheen Weight'].default_value=.25
    tc=N(nt,'ShaderNodeTexCoord'); n=N(nt,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=90; L(tc.outputs['Object'],n.inputs['Vector'])
    bp=N(nt,'ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.006; L(n.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); MATS[k]=m; return m
def mat(k):
    if not isinstance(k,str): return k
    return wood() if k=='wood' else wood('x') if k=='woodx' else brass() if k=='brass' else lac(k)
# ---------- profiles: lists of (r,z)
def spl(pts,n=10):
    P=[Vector(p) for p in pts]; P=[P[0]]+P+[P[-1]]; o=[]
    for i in range(1,len(P)-2):
        a,b,c,d=P[i-1:i+3]
        for j in range(n):
            t=j/n; o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    o.append(P[-2]); return [(max(0,v.x),v.y) for v in o]
def rnd(pts,rr=.02,n=5):
    """polyline with rounded corners; pts (r,z[,round])"""
    o=[]; k=len(pts)
    for i,p in enumerate(pts):
        v=Vector(p[:2]); q=p[2] if len(p)>2 else rr
        if i in(0,k-1) or q==0: o.append(tuple(v)); continue
        a=Vector(pts[i-1][:2])-v; b=Vector(pts[i+1][:2])-v
        q=min(q,a.length*.48,b.length*.48); A=v+a.normalized()*q; B=v+b.normalized()*q
        for j in range(n+1):
            t=j/n; o.append(tuple((1-t)**2*A+2*t*(1-t)*v+t*t*B))
    return [(max(0,r),z) for r,z in o]
def ball(r,sz=1.,n=28): return [(r*math.sin(pi*i/n),-r*sz*math.cos(pi*i/n)) for i in range(n+1)]
def _cut(pl,ax,v):
    o=[]; 
    for a,b in zip(pl,pl[1:]):
        o.append(a)
        if (a[ax]-v)*(b[ax]-v)<-1e-12:
            t=(v-a[ax])/(b[ax]-a[ax]); o.append(tuple(a[i]+(b[i]-a[i])*t for i in(0,1)))
    return o+[pl[-1]]
COL=None
def link(o,parent=None,loc=(0,0,0),rot=(0,0,0),scale=None):
    bpy.context.scene.collection.objects.link(o); o.parent=parent; o.location=loc
    if isinstance(rot,Quaternion): o.rotation_euler=rot.to_euler()
    else: o.rotation_euler=rot
    if scale: o.scale=scale
    return o
def E(name,parent=None,loc=(0,0,0),rot=(0,0,0)):
    o=bpy.data.objects.new(name,None); o.empty_display_size=.1; return link(o,parent,loc,rot)
def lathe(name,pl,mt,parent=None,loc=(0,0,0),rot=(0,0,0),bands=None,gz=(),gr=(),gw=.011,gd=.006,seg=72,scale=None,sharp=38):
    """turned form round local z. bands=[(z_up_to,mat)...]; gz: cut lines at heights; gr: cut lines on the top face at radii. cuts show bare wood"""
    bands=bands or [(1e9,mt)]
    for z,_ in bands[:-1]: pl=_cut(pl,1,z)
    zmx=max(p[1] for p in pl); cuts=[]
    for g in gz:
        pl=_cut(_cut(_cut(pl,1,g-gw/2),1,g+gw/2),1,g); cuts.append(('z',g))
    for g in gr:
        pl=_cut(_cut(_cut(pl,0,g-gw/2),0,g+gw/2),0,g); cuts.append(('r',g))
    def iscut(r,z):
        for k,g in cuts:
            if k=='z' and abs(z-g)<gw/2-1e-6: return k
            if k=='r' and abs(r-g)<gw/2-1e-6 and z>zmx*.3: return k
    P=[]
    for r,z in pl:
        k=iscut(r,z)
        P.append((r-gd,z) if k=='z' else (r,z-gd) if k=='r' else (r,z))
    mats=[]; 
    def mi(m):
        m=mat(m)
        if m not in mats: mats.append(m)
        return mats.index(m)
    V=[];F=[];FM=[]; idx=[]
    for r,z in P:
        if r<1e-5: V.append((0,0,z)); idx.append([len(V)-1]*seg)
        else:
            s=len(V); V+=[(r*math.cos(2*pi*i/seg),r*math.sin(2*pi*i/seg),z) for i in range(seg)]; idx.append(list(range(s,s+seg)))
    for j in range(len(P)-1):
        zm=(pl[j][1]+pl[j+1][1])/2; rm=(pl[j][0]+pl[j+1][0])/2
        m=next(mm for zz,mm in bands if zm<=zz)
        if iscut(rm,zm): m='wood' if m!='wood' else 'seal'
        k=mi(m); a,b=idx[j],idx[j+1]
        for i in range(seg):
            i2=(i+1)%seg; f=[a[i],a[i2],b[i2],b[i]]; f=list(dict.fromkeys(f))
            if len(f)>2: F.append(f); FM.append(k)
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F)
    for m in mats: me.materials.append(m)
    me.polygons.foreach_set('material_index',FM); me.validate(); 
    me.shade_smooth(); me.set_sharp_from_angle(angle=rad(sharp)); me.update()
    o=bpy.data.objects.new(name,me); o['pl']=[c for p in pl for c in p]; return link(o,parent,loc,rot,scale)
def surf(o,z,phi):
    """point and outward normal on a turned form, at height z and angle phi, in its local space"""
    f=list(o['pl']); pl=list(zip(f[::2],f[1::2]))
    for a,b in zip(pl,pl[1:]):
        if min(a[1],b[1])<=z<=max(a[1],b[1]) and abs(a[1]-b[1])>1e-9:
            t=(z-a[1])/(b[1]-a[1]); r=a[0]+(b[0]-a[0])*t; d=Vector((b[0]-a[0],b[1]-a[1])).normalized()
            n=Vector((d.y*math.cos(phi),d.y*math.sin(phi),-d.x)); return Vector((r*math.cos(phi),r*math.sin(phi),z)),n
    raise ValueError(z)
def stick(o,z,phi,out=0.):
    p,n=surf(o,z,phi); return dict(parent=o,loc=p+n*out,rot=Vector((0,0,1)).rotation_difference(n))
def box(name,sx,sy,sz,mt,parent=None,loc=(0,0,0),rot=(0,0,0),bev=.018):
    x,y,z=sx/2,sy/2,sz/2; V=[(a,b,c) for a in(-x,x) for b in(-y,y) for c in(-z,z)]
    F=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); me.materials.append(mat(mt)); o=bpy.data.objects.new(name,me)
    b=o.modifiers.new('bev','BEVEL'); b.width=bev; b.segments=4; me.shade_smooth(); w=o.modifiers.new('wn','WEIGHTED_NORMAL'); return link(o,parent,loc,rot)
def tube(name,pts,r,mt,parent=None,loc=(0,0,0),rot=(0,0,0),cyc=False):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=5; cu.resolution_u=16; cu.use_fill_caps=True
    s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1); s.use_cyclic_u=cyc
    for p,c in zip(s.bezier_points,pts): p.co=c; p.handle_left_type=p.handle_right_type='AUTO'
    cu.materials.append(mat(mt)); return link(bpy.data.objects.new(name,cu),parent,loc,rot)
def ringt(name,R,r,mt,parent=None,loc=(0,0,0),rot=(0,0,0),n=20,**k):
    return lathe(name,[(R+r*math.cos(2*pi*i/n-pi/2),r*math.sin(2*pi*i/n-pi/2)) for i in range(n+1)],mt,parent,loc,rot,**k)
def bandana(name,key,parent,loc,rot,r1=.15,r2=.24,top=0,drop=.07,tip=.2,wid=1.1):
    """a small piece of cotton: cone of cloth, pointed at local angle 0"""
    n=96; m=14; V=[];F=[]
    for j in range(m+1):
        for i in range(n):
            a=-pi+2*pi*i/n; t=max(0,1-abs(a)/wid); d=drop+tip*(t**1.15)
            s=j/m; rr=r1+(r2-r1)*min(1,(s*d/(drop+tip*.55))**.75)+.006*math.sin(a*7)*s
            V.append((rr*math.cos(a),rr*math.sin(a),top-s*d))
    for j in range(m):
        for i in range(n):
            k=(i+1)%n; F.append((j*n+i,(j+1)*n+i,(j+1)*n+k,j*n+k))
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); me.materials.append(cloth(key)); me.shade_smooth()
    o=bpy.data.objects.new(name,me); s=o.modifiers.new('sol','SOLIDIFY'); s.thickness=.014; s.offset=1; return link(o,parent,loc,rot)
# ---------- shared parts
def pin(parent,loc,rot=(0,0,0),r=.018): return lathe('pin',ball(r,.6,12),'brass',parent,loc,rot,seg=24)
def wheel(name,parent,loc,r=.13,w=.07,key='coral',side=1):
    """axis along parent's y; faces +y if side=1"""
    e=E(name+'_hub',parent,loc)
    pl=rnd([(0,-w/2),(r*.97,-w/2,.012),(r,0,.03),(r*.97,w/2,.012),(r*.34,w/2,.006),(r*.3,w/2+.012,.006),(0,w/2+.012)],.01)
    lathe(name,pl,key,e,(0,0,0),(-side*pi/2,0,0),gr=[r*.62,r*.84],gw=.010,bands=None)
    return e
def eye(parent_kw,r=.045,kind='dark'):
    o=lathe('eye',ball(r,.45,16),'eye',seg=36,**parent_kw); return o
def disc_stand(key,band):
    R=1.2; pl=rnd([(0,-.13),(R-.05,-.13,.02),(R,-.10,.03),(R,-.03,.03),(R-.035,0,.02),(0,0)],.02,6)
    return lathe('stand',pl,key,None,bands=[(-.082,'wood'),(-.048,band),(-.022,'wood'),(9,key)],gr=[R-.12,R-.165,.78],gw=.012,gd=.006,seg=200)
# ---------- corgi and cat on wheels
def animal(kind,parent=None,loc=(0,0,0),yaw=0,wheels='coral',s=1.):
    """+x forward. returns dict of controls"""
    R=E(kind+'_root',parent,loc,(0,0,yaw)); R.scale=(s,s,s); B=E(kind+'_body',R); d=dict(root=R,body=B,kind=kind)
    X=(0,pi/2,0) # local z -> +x
    dog=kind=='corgi'
    wr=.135; d['wr']=wr
    if dog:
        H=.43; ax=(.27,-.30); wy=.215
        pl=spl([(0,-.50),(.12,-.485),(.19,-.42),(.215,-.28),(.205,-.05),(.205,.14),(.225,.30),(.20,.42),(.11,.49),(0,.505)],8)
        lathe('corgi_trunk',pl,'corgi',B,(0,0,H),X,bands=[(.305,'corgi'),(9,'cream')],gz=[.30,-.02,.03,-.36])
        for x in ax:
            for y in(-1,1):
                f=x>0
                lathe('leg',rnd([(0,-.16),(.055,-.16),(.066,-.10),(.075,0),(.095,.10),(.07,.17),(0,.17)],.03),'corgi',B,(x,y*.125,wr+.115),(0,0,0),bands=[(-.03,'cream'),(9,'corgi')],gz=[-.03],seg=40)
        T=E('tail',B,(-.47,0,H+.11),(0,-.75,0)); lathe('tail_bob',spl([(0,-.03),(.035,0),(.05,.05),(.088,.12),(.075,.19),(0,.225)],8),'corgi',T,bands=[(.03,'wood'),(.155,'corgi'),(9,'cream')],gz=[.155],seg=40); d['tail']=[T]
        nk=(.33,0,H+.12); HP=(.42,0,H+.41)
    else:
        H=.47; ax=(.24,-.26); wy=.185
        pl=spl([(0,-.42),(.10,-.405),(.165,-.34),(.18,-.22),(.16,-.02),(.16,.14),(.18,.26),(.16,.35),(.08,.405),(0,.415)],8)
        lathe('cat_trunk',pl,'cream',B,(0,0,H),X,gz=[-.04,.01,.06,-.3])
        for x in ax:
            for y in(-1,1):
                lathe('leg',rnd([(0,-.17),(.045,-.17),(.056,-.12),(.055,0),(.078,.14),(.06,.2),(0,.2)],.03),'cream',B,(x,y*.105,wr+.12),(0,0,0),bands=[(.03,'seal'),(9,'cream')],gz=[.03],seg=40)
        d['tail']=beadtail(B,(-.39,0,H+.07),(0,-.95,0),8,curl=.22)
        nk=(.29,0,H+.10); HP=(.37,0,H+.37)
    lathe('neck',rnd([(0,-.05),(.15,-.05),(.115,.22),(0,.22)],.01),'cream',B,nk,(0,.38,0),gz=[.10])
    # wheels with a hole drilled a little off centre: that is what makes the toy waddle
    d['wheels']=[]; d['axx']=ax
    for i,x in enumerate(ax):
        lathe('axle',rnd([(0,-wy-.03),(.017,-wy-.03),(.017,wy+.03),(0,wy+.03)],.004),'wood',B,(x,0,wr),(pi/2,0,0),seg=20)
        for y in(-1,1): d['wheels'].append((wheel('wheel',R,(x,y*wy,wr),wr,.065,wheels,y),i))
    # neck cloth
    bandana('bandana','coral' if dog else 'blue',B,(nk[0]+.045,0,nk[2]+.125),(0,.30,0),r1=.125,r2=.20,drop=.055,tip=.17,wid=1.0)
    kt=E('knot',B,(nk[0]-.09,0,nk[2]+.13)); 
    for y in(-1,1): lathe('knot_end',spl([(0,0),(.03,.03),(.042,.075),(.02,.12),(0,.13)],6),cloth('coral' if dog else 'blue'),kt,(0,0,0),(y*1.0,-1.5,0),scale=(.45,1,1),seg=24)
    lathe('tag',rnd([(0,-.01),(.045,-.01),(.045,.01),(0,.01)],.006),'brass',B,(nk[0]+.215,0,nk[2]-.055),(0,pi/2-.1,0),seg=36)
    h=E(kind+'_head',B,HP); d['head']=h; head(kind,h); return d
def head(kind,h):
    X=(0,pi/2,0); L=bpy.data
    if kind=='corgi':
        # turned on the nose axis: cream front, orange back, blaze brushed on
        pl=spl([(0,-.20),(.13,-.185),(.225,-.11),(.262,.0),(.25,.085),(.195,.15),(.140,.18),(.122,.215),(.106,.255),(.06,.285),(0,.29)],8)
        def blaze(nt,x,y,z): # up is -x
            w=M(nt,'MULTIPLY_ADD',z,.16,.03)
            a=M(nt,'LESS_THAN',M(nt,'ABSOLUTE',y),w); up=M(nt,'LESS_THAN',x,0.)
            jaw=M(nt,'GREATER_THAN',M(nt,'ADD',M(nt,'MULTIPLY',x,.95),z),.15)
            return M(nt,'MAXIMUM',M(nt,'MULTIPLY',a,up),jaw)
        o=lathe('corgi_skull',pl,lac('corgi',('cream',blaze,'blaze')),h,(0,0,0),X,seg=96)
        lathe('nose',ball(.046,.8,16),'eye',o,(-.045,0,.275),(0,0,0),scale=(.8,1.1,.8),seg=32)
        for y in(-1,1):
            k=stick(o,.118,pi-y*rad(50),-.006); eye(k,.044)
            q=stick(o,.115,pi-y*rad(52)); p,n=surf(o,.126,pi-y*rad(54)); lathe('glint',ball(.0095,.6,8),'white',o,p+n*.0125,seg=12)
            # ear: one turned drop, sawn in half, flat side forward
            e=E('ear',h,(-.02,y*.130,.17),(y*-.36,-.04,y*.20))
            drop=spl([(0,-.05),(.08,-.03),(.122,.05),(.130,.15),(.103,.25),(.052,.325),(0,.342)],8)
            lathe('ear_back',drop,'corgi',e,scale=(.34,1,1),seg=48)
            lathe('ear_in',[(r*.70,z*.78+.022) for r,z in drop],'pink',e,(.030,0,0),scale=(.26,1,1),seg=48)
        # mouth and tongue
        m=[]
        for i in range(-5,6):
            a=i/5; m.append((.105+.012*abs(a)-.03*a*a, a*.085, .285-.055*a*a))
        pts=[]
        for i in range(-4,5):
            ph=i/4*rad(62); z=.222-.035*abs(i/4)**2; p,n=surf(o,z,ph); pts.append(p+n*.001)
        tube('mouth',pts,.0065,'eye',o)
        p,n=surf(o,.285,0); lathe('tongue',ball(.034,1.3,14),'coral',o,p+Vector((.012,0,-.018)),(0,.15,0),scale=(.35,1,.9),seg=28) if False else None
        lathe('tongue',ball(.036,1.25,14),'coral',h,(.222,0,-.128),(0,-.25,0),scale=(.42,1,1),seg=28)
    else:
        pl=spl([(0,-.18),(.12,-.17),(.205,-.10),(.235,0),(.225,.075),(.18,.13),(.10,.158),(0,.165)],8)
        def mask(nt,x,y,z): # the seal mask, brushed on, with a cream blaze between the eyes
            ya=M(nt,'ABSOLUTE',y); up=M(nt,'MULTIPLY',x,-1.)
            ex=M(nt,'DIVIDE',M(nt,'SUBTRACT',M(nt,'SUBTRACT',ya,.095),M(nt,'MULTIPLY',M(nt,'SUBTRACT',up,.02),.35)),.078); ey=M(nt,'DIVIDE',M(nt,'SUBTRACT',up,.022),.088)
            e=M(nt,'LESS_THAN',M(nt,'ADD',M(nt,'MULTIPLY',ex,ex),M(nt,'MULTIPLY',ey,ey)),1.)
            return M(nt,'MULTIPLY',e,M(nt,'GREATER_THAN',z,0.))
        o=lathe('cat_skull',pl,lac('cream',('seal',mask,'mask')),h,(0,0,0),X,seg=96,scale=(.93,1.07,1))
        for y in(-1,1):
            ph=pi-y*math.atan2(.092,.016); e=E('eyeset',**stick(o,next(z for z in [i/1000 for i in range(160,60,-1)] if surf(o,z,0)[0].x>=.0934),ph,-.006))
            e.rotation_euler=e.rotation_euler
            lathe('iris',rnd([(0,0),(.046,0),(.043,.014,.006),(0,.018)],.006),'sky',e,seg=40)
            lathe('pupil',ball(.030,.3,12),'eye',e,(0,0,.016),seg=28)
            w=E('w',o,(0,0,0)); g=surf(o,.15,0)
            lathe('glint',ball(.010,.5,8),'white',o,e.location+Vector((-.013,-.010,.022)),seg=14)
            a=E('ear',h,(-.03,y*.128,.135),(y*-.34,-.06,y*.25))
            cone=rnd([(0,-.04),(.105,-.03,.03),(.08,.07,.06),(.016,.185,.016),(0,.19)],.02)
            lathe('ear_back',cone,'seal',a,scale=(.5,1,1),seg=48)
            lathe('ear_in',[(r*.62,z*.68+.01) for r,z in cone],'pink',a,(.025,0,0),scale=(.42,1,1),seg=48)
        mz=E('muz',h,(.152,0,-.062))
        for y in(-1,1): lathe('cheek',ball(.052,.8,16),'white',mz,(0,y*.036,0),(0,pi/2,0),seg=36)
        for y in(-1,1): tube('lip',[(.036,0,.012),(.043,y*.010,-.016),(.040,y*.028,-.020),(.034,y*.040,-.010)],.005,'eye',mz)
        lathe('nose',ball(.02,.8,12),'pink',mz,(.038,0,.035),(0,pi/2,0),scale=(.8,1.25,1),seg=24)
def beadtail(parent,loc,rot,n=9,curl=.13,key='seal',r0=.058,r1=.10):
    """graded beads threaded on a cord, each one hinged on the last"""
    out=[]; p=parent; l=loc; ro=rot
    for i in range(n):
        t=i/(n-1); r=r0+(r1-r0)*math.sin(min(1,t*1.25)*pi/2); r*= (1 if t<.72 else 1-((t-.72)/.28)**1.6*.42)
        e=E('tail%d'%i,p,l,ro); h=.074+.02*t; e['base']=list(e.rotation_euler)
        lathe('bead',[(q,z+h*.5) for q,z in ball(r,min(1,h*.60/r),20)],key,e,seg=44)
        out.append(e); p=e; l=(0,0,h-.004); ro=(0,curl if i<n*.5 else -curl*1.35,0)
    return out
def pose_animal(d,x,ph=0,ecc=.022,bob=0.,bobph=0.,wag=0.):
    """x = distance rolled. wheel centres stay at height r, the off-centre pins lift front and back out of step"""
    wr=d['wr']; th=x/wr; zs=[]
    for i,axx in enumerate(d['axx']): zs.append(ecc*math.sin(th*1.0+ph+(0 if i==0 else 2.2)))
    for w,i in d['wheels']:
        w.location.x=d['axx'][i]; w.rotation_euler=(0,th,0)
    a,b=d['axx']; pitch=-math.atan2(zs[0]-zs[1],a-b); mid=(zs[0]*(-b)+zs[1]*a)/(a-b)
    d['body'].rotation_euler=(0,pitch,0); d['body'].location=(d['wr']*math.sin(-pitch),0,mid+d['wr']*(1-math.cos(pitch)))
# ---------- people
def person(name,body,skin,parent=None,loc=(0,0,0),yaw=0,hem='berry',shoes='ink',trous='cream',H=1.0,lines=(),legs=True,dots=()):
    """+x is the way they face"""
    R=E(name+'_root',parent,loc,(0,0,yaw)); d=dict(root=R)
    for y in(-1,1):
        L=E('hip',R,(0,y*.095,.34)); d['leg'+('L' if y>0 else 'R')]=L
        lathe('shin',rnd([(0,-.30),(.05,-.30),(.058,-.2),(.07,.06),(0,.06)],.02),trous,L,seg=36,gz=[-.2])
        lathe('shoe',spl([(0,-.10),(.055,-.09),(.072,-.02),(.066,.06),(.035,.12),(0,.13)],6),shoes,L,(.035,0,-.282),(0,pi/2,0),scale=(.8,1,1),seg=36)
    T=E(name+'_torso',R,(0,0,.34)); d['torso']=T
    pl=rnd([(0,-.10),(.285,-.10,.03),(.285,-.05,.04),(.205,.38,.25),(.165,.47,.05),(.185,.60,.12),(.205,.78,.12),(.10,.90,.06),(.078,.93,.01),(.07,.99,.01),(0,.99)],.02,8)
    bands=[(-.045,hem),(-.015,'wood'),(.45,body),(.475,'wood'),(.50,hem),(.525,'wood'),(.915,body),(9,'wood')]
    d['coat']=lathe(name+'_body',pl,body,T,bands=bands,gz=list(lines),seg=96)
    if dots:
        for z,k,n,rr in dots:
            for i in range(n): lathe('dot',ball(rr,.35,10),k,**stick(d['coat'],z,2*pi*(i+.5)/n,-.001),seg=20)
    for y in(-1,1):
        S=E('shoulder',T,(0,y*.185,.79)); d['arm'+('L' if y>0 else 'R')]=S
        pin(S,(0,y*.062,0),(-y*pi/2,0,0),.02)
        lathe('arm',rnd([(0,.05),(.045,.05,.03),(.058,0,.04),(.05,-.16,.05),(.036,-.36,.01),(0,-.36)][::-1],.02),body,S,seg=36,bands=[(-.335,'wood'),(-.29,hem),(-.27,'wood'),(9,body)])
        lathe('hand',ball(.055,1.,18),skin,S,(0,0,-.40),seg=32); S.rotation_euler=(-y*.0+y*.17,0,0)
    h=E(name+'_head',T,(0,0,.97)); d['head']=h
    sk=lathe('face',spl([(0,-.005),(.10,.01),(.19,.09),(.222,.21),(.205,.32),(.13,.41),(0,.44)],8),skin,h,seg=96); d['face']=sk
    for y in(-1,1):
        eye(stick(sk,.215,y*rad(27),-.004),.0245)
        b=[]; 
        for i in range(5):
            a=i/4; p,n=surf(sk,.268+.016*math.sin(a*pi),y*rad(16+22*a)); b.append(p+n*.001)
        tube('brow',b,.0065,'eye',sk)
    m=[]
    for i in range(-4,5):
        a=i/4; p,n=surf(sk,.118+.022*a*a,a*rad(19)); m.append(p+n*.001)
    tube('smile',m,.0065,'eye',sk)
    lathe('nose',ball(.022,1.2,12),skin,**stick(sk,.165,0,.004),seg=24)
    return d
def aim(S,target):
    """swing an arm so the hand points at a world-space target; returns nothing"""
    bpy.context.view_layer.update(); p=S.parent.matrix_world.inverted()@Vector(target)-S.location
    q=Vector((0,0,-1)).rotation_difference(p.normalized()); S.rotation_euler=q.to_euler()
def hand(S,l=.40):
    bpy.context.view_layer.update(); return S.matrix_world@Vector((0,0,-l))
def setcord(o,pts,f=None):
    s=o.data.splines[0]
    for i,(p,c) in enumerate(zip(s.bezier_points,pts)):
        p.co=c
    # explicit handles so keyed points stay smooth
    n=len(pts); P=[Vector(c) for c in pts]
    for i,p in enumerate(s.bezier_points):
        a=P[max(0,i-1)]; b=P[min(n-1,i+1)]; t=(b-a)/6 if 0<i<n-1 else (b-a)/3
        p.handle_left_type=p.handle_right_type='FREE'; p.handle_left=P[i]-t; p.handle_right=P[i]+t
        if f is not None:
            for k in('co','handle_left','handle_right'): p.keyframe_insert(k,frame=f)
def sag(a,b,s,n=7):
    a,b=Vector(a),Vector(b); return [a.lerp(b,i/(n-1))-Vector((0,0,s*4*(i/(n-1))*(1-i/(n-1)))) for i in range(n)]
# ---------- studio
def studio():
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear()
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.render.film_transparent=True
    s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.exposure=0
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; bg=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value=lin('#fff0e2'); bg.inputs[1].default_value=.42
    def area(n,loc,tgt,sx,sy,p,c):
        l=bpy.data.lights.new(n,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=p; l.color=lin(c)[:3]; o=bpy.data.objects.new(n,l); link(o,None,loc)
        o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
    area('LGT_key_window',(-3.6,-3.4,5.0),(0,0,.7),2.0,2.6,270,'#fff1de')
    area('LGT_fill',(4.5,-4.0,2.2),(0,0,.8),2.5,3,60,'#ffeae0')
    area('LGT_rim',(2.6,4.2,4.0),(0,0,.9),2.4,1.4,170,'#fff4e6')
    cam=bpy.data.cameras.new('CAM'); cam.lens=127; co=bpy.data.objects.new('CAM_main',cam); el=rad(13); D=9.7; tg=Vector((0,0,.84))
    link(co,None,tg+Vector((0,-D*math.cos(el),D*math.sin(el)))); co.rotation_euler=(tg-co.location).to_track_quat('-Z','Y').to_euler(); s.camera=co
    c=s.cycles; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=5; c.diffuse_bounces=3; c.glossy_bounces=3; c.sample_clamp_indirect=4; c.seed=3; c.use_animated_seed=False
    s.render.use_persistent_data=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.resolution_percentage=100
    return s
def shot(path,px,spp):
    s=bpy.context.scene; s.render.resolution_x=s.render.resolution_y=px; s.cycles.samples=spp; s.render.filepath=path; bpy.ops.render.render(write_still=True)
