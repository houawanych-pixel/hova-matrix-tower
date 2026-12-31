import numpy as np
from PIL import Image, ImageDraw, ImageFont
from tex_field import field
import json
J=json.load(open('data/plan.json')); W,H=640,360; A=Image.new('RGB',(W*4,H*4)); fb=lambda z:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf',z)
def put(k,im):
    im=im.convert('RGB'); r=max(W/im.width,H/im.height); im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS); x,y=(im.width-W)//2,(im.height-H)//2; A.paste(im.crop((x,y,x+W,y+H)),((k%4)*W,(k//4)*H))
for k,n in enumerate(['homelancer','chronicle','evertail','global-mecha-strike','homelancer-beta','chronicle-clash-battle','homelancer-tabletop','ai-race','cobra-remission','hova-arena','aurora-intel','chanobi','hovagi-cooling','terraform-terrain-staging']): put(k,Image.open(f'art/{n}.webp'))
im=Image.new('RGB',(W*2,H*2),(8,10,26)); d=ImageDraw.Draw(im); r=np.random.default_rng(4); n=170
for i in range(n):
    t=i/n; a=(.15+.85*abs(np.sin(t*9)*np.sin(t*23+1)))*np.sin(np.pi*t); x=60+t*(W*2-120); c=(int(80+140*t),int(120+90*(1-t)),255); d.line([(x,H-a*190),(x,H+a*190)],fill=c,width=5)
d.text((W,H*2-120),'ECHO VISION',font=fb(66),fill=(225,235,255),anchor='mm'); put(14,im)
im=Image.new('RGB',(W*2,H*2),(10,9,12)); d=ImageDraw.Draw(im)
hx=[(W+430*np.cos(a)*1.0,H+250*np.sin(a)) for a in np.arange(6)*np.pi/3]; d.line(hx+[hx[0],hx[1]],fill=(214,164,72),width=9,joint='curve'); h=230; tw=(1.32+1.31)*h
for L,o in(('H',0),('M',1.32)):
    for p in J[L]: 
        for q,ring in enumerate(p): d.polygon([(W-tw/2+(o+a)*h,H-115+(1-b)*h) for a,b in ring],fill=(236,190,104))
put(15,im); A.save('tex/screens.jpg',quality=86)
# parquet: planks laid in a brick bond, each its own piece of walnut
w=np.asarray(Image.open('tex/walnut.png').convert('RGB')).astype(float)/255; n=1024; o=np.zeros((n,n,3)); rr=np.random.default_rng(6); pw=128
for c in range(n//pw):
    off=int(rr.integers(0,512)); 
    for j in range(2):
        y0=(off+j*512)%n; sx,sy=rr.integers(0,n,2); t=np.roll(w,(sy,sx),(0,1))[:512,:pw]*rr.uniform(1.0,1.7)+rr.uniform(0,.035); ys=(np.arange(512)+y0)%n; o[ys[:,None],np.arange(c*pw,(c+1)*pw)[None]]=t; o[ys[:3],c*pw:(c+1)*pw]*=.45
    o[:,c*pw:c*pw+2]*=.45
Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save('tex/parquet.jpg',quality=88)
f=field(512,.4,30,256,seed=2)*.012+field(512,1.4,2,30,seed=3)*.006; Image.fromarray((np.clip(np.array([.105,.080,.145])+f[...,None],0,1)**.8*255).astype('uint8')).save('tex/carpet.jpg',quality=85)
