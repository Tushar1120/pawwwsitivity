"""Shared drawing kit. Standard library plus Pillow (text measurement only).
Text that would overflow its box raises an error, so a clipped label cannot ship."""
from pathlib import Path
from html import escape
from PIL import ImageFont
import glob
OUT=Path(__file__).resolve().parents[1]/'rendered'; WIRE=Path(__file__).resolve().parents[2]/'wireframes'
INK='#173B38'; SUB='#4E6260'; TEAL='#176B61'; WARM='#F7DEC0'; RED='#A32232'; AMB='#8B4D13'; LINE='#7B8C89'
CANVAS='#F7F5EF'; CARD='#FFFFFF'; MINT='#DDEEEA'; PINK='#F8E4E4'; GREY='#ECEEEB'
FAM="Ubuntu, 'Segoe UI', Roboto, 'Noto Sans', Arial, sans-serif"
BW=' font-weight="700"'; DA=' stroke-dasharray="6 5"'; ME=' marker-end="url(#a)"'; MS=' marker-start="url(#s)"'
def _f(b):
    for pat in ([ '/usr/share/fonts/**/Ubuntu-B.ttf'] if b else ['/usr/share/fonts/**/Ubuntu-R.ttf'])+['/usr/share/fonts/**/Ubuntu*wdth*.ttf','/usr/share/fonts/**/DejaVuSans.ttf']:
        g=glob.glob(pat,recursive=True)
        if g: return g[0]
_c={}
def tw(s,size,b=False):
    k=(b,); 
    if k not in _c: _c[k]=ImageFont.truetype(_f(b),100)
    return _c[k].getlength(s)*size/100*(1.03 if b else 1.02)
def wrap(s,size,w,b=False):
    out=[]
    for para in s.split('\n'):
        cur=''
        for word in para.split(' '):
            t=(cur+' '+word).strip()
            if tw(t,size,b)<=w or not cur: cur=t
            else: out.append(cur); cur=word
            if tw(cur,size,b)>w: err(f'word too wide: {cur!r} size {size} w {w}')
        out.append(cur)
    return out
ERR=[]
def err(m): ERR.append(m)
def finish():
    for e in ERR: print('OVERFLOW',e)
    raise SystemExit(1 if ERR else 0)
class Fig:
    def __init__(s,name,w,h,title='',sub='',bg='#FFFFFF',desc=None,out=None):
        s.n,s.w,s.h,s.t,s.b,s.bg=name,w,h,title,[],bg; s.desc=desc or sub or title; s.out=out or OUT
        if title: s.text(40,48,title,26,True); 
        if sub: s.para(40,76,sub,15,w-80,color=SUB)
    def raw(s,x): s.b.append(x)
    def text(s,x,y,t,size=14,b=False,color=INK,a='start',maxw=None):
        wd=tw(t,size,b); lo=x if a=='start' else x-wd/2 if a=='middle' else x-wd
        if lo<0 or lo+wd>s.w+1: err(f'{s.n}: text off canvas {t!r}')
        if maxw and wd>maxw: err(f'{s.n}: {t!r} {wd:.0f}>{maxw}')
        s.b.append(f'<text x="{x:g}" y="{y:g}" font-size="{size}"{BW if b else ""} fill="{color}" text-anchor="{a}">{escape(t)}</text>')
    def para(s,x,y,t,size,w,b=False,color=INK,a='start',lh=1.35):
        L=wrap(t,size,w,b)
        for i,l in enumerate(L): s.text(x,y+i*size*lh,l,size,b,color,a)
        return y+len(L)*size*lh
    def rect(s,x,y,w,h,fill=CARD,stroke=LINE,r=10,dash=False,sw=1.4):
        s.b.append(f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"{DA if dash else ""}/>')
    def box(s,x,y,w,h,title,body='',fill=CARD,stroke=LINE,dash=False,ts=15,bs=13,tc=INK,center=False,pad=12):
        s.rect(x,y,w,h,fill,stroke,dash=dash)
        T=wrap(title,ts,w-2*pad,True) if title else []; B=wrap(body,bs,w-2*pad) if body else []
        need=len(T)*ts*1.25+(5 if B and T else 0)+len(B)*bs*1.35+2*pad-4
        if need>h+(5 if center else 1): err(f'{s.n}: box {title!r} needs {need:.0f} has {h}')
        cy=y+pad+ts*.85 if not center else y+(h-(need-2*pad+4))/2+ts*.85
        cx,a=(x+w/2,'middle') if center else (x+pad,'start')
        for l in T: s.text(cx,cy,l,ts,True,tc,a); cy+=ts*1.25
        cy+=(5 if B and T else 0)+(bs-ts)*.85
        for l in B: s.text(cx,cy,l,bs,False,tc if tc!=INK else SUB,a); cy+=bs*1.35
    def line(s,pts,color=TEAL,arrow=True,dash=False,sw=2,both=False):
        d='M'+' L'.join(f'{x:g} {y:g}' for x,y in pts)
        s.b.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{sw}"{DA if dash else ""}{ME if arrow else ""}{MS if both else ""}/>')
    def tag(s,x,y,t,fill=TEAL,color='#FFFFFF',size=12):
        w=tw(t,size,True)+16; s.rect(x,y,w,size+10,fill,fill,r=(size+10)/2,sw=0); s.text(x+8,y+size+2.5,t,size,True,color); return w
    def circ(s,x,y,r,fill=MINT,stroke='none'): s.b.append(f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>')
    def save(s):
        o=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}" role="img" aria-labelledby="t d" font-family="{FAM}"><title id="t">{escape(s.t or s.n)}</title><desc id="d">{escape(s.desc)}</desc><defs><marker id="a" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0 0L9 4L0 8Z" fill="{TEAL}"/></marker><marker id="s" markerWidth="9" markerHeight="8" refX="1" refY="4" orient="auto"><path d="M9 0L0 4L9 8Z" fill="{TEAL}"/></marker></defs><rect width="{s.w}" height="{s.h}" fill="{s.bg}"/>'''+'\n'.join(s.b)+'</svg>'
        for d in {s.out,OUT}: d.mkdir(exist_ok=True,parents=True); (d/f'{s.n}.svg').write_text(o)
        print('ok',s.n)
