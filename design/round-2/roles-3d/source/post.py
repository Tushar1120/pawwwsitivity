"""lay a soft warm contact shadow under the stand (no catcher: cleaner rim, same on light and dark cards)"""
import numpy as np
from PIL import Image
_c={}
def clean(im,strength=.36):
    im=im.convert('RGBA'); w,h=im.size
    if w not in _c:
        y,x=np.mgrid[0:h,0:w]; x=(x/w-.5)/.5; y=y/h
        d=np.sqrt((x/.875)**2+((y-.846)/.147)**2); a=1/(1+np.exp((d-1.0)/.022)); a*=np.clip((y-.80)/.12,0,1)**1.5
        a*=np.clip((1-y)/.015,0,1); s=np.zeros((h,w,4),np.float32); s[...,:3]=(92,52,38); s[...,3]=a*255*strength
        _c[w]=Image.fromarray(s.astype(np.uint8),'RGBA')
    return Image.alpha_composite(_c[w],im)
if __name__=='__main__':
    import sys; clean(Image.open(sys.argv[1])).save(sys.argv[2])
