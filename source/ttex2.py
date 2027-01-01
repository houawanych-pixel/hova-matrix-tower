# cedar boards, slate tile, pool mosaic, turf and the golf picture
import numpy as np; from PIL import Image,ImageDraw,ImageFilter
R=np.random.default_rng(11); n=1024; sv=lambda a,f,q=88:Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save('tex/'+f,quality=q)
def fbm(h,w,sx,sy,seed):
    r=np.random.default_rng(seed); o=np.zeros((h,w)); a=1
    for k in range(5):
        gy,gx=max(1,min(h,int(sy*2**k))),max(1,min(w,int(sx*2**k))); g=r.standard_normal((gy,gx)); g=np.pad(g,((0,1),(0,1)),'wrap'); y=np.linspace(0,gy,h,endpoint=False); x=np.linspace(0,gx,w,endpoint=False); iy,ix=y.astype(int),x.astype(int); fy,fx=(y-iy)[:,None],(x-ix)[None]; fy=fy*fy*(3-2*fy); fx=fx*fx*(3-2*fx)
        o+=a*((g[iy][:,ix]*(1-fx)+g[iy][:,ix+1]*fx)*(1-fy)+(g[iy+1][:,ix]*(1-fx)+g[iy+1][:,ix+1]*fx)*fy); a*=.5
    return o/o.std()
# cedar: horizontal boards like the sauna room in the photo
o=np.zeros((n,n,3)); b=8; h=n//b; cols=np.array([(.52,.27,.12),(.60,.34,.17),(.44,.21,.09),(.66,.40,.21),(.55,.30,.14)])
for i in range(b):
    cut=int(R.integers(200,800)); 
    for x0,x1 in((0,cut),(cut,n)):
        c=cols[R.integers(5)]*R.uniform(.9,1.1); g=fbm(h,n,3,9,int(R.integers(1e6)))*.07+np.sin(fbm(h,n,2,3,int(R.integers(1e6)))*5)*.05; t=c*(1+g[...,None]*1.3); o[i*h:(i+1)*h,x0:x1]=t[:,x0:x1]
    o[i*h:i*h+4]*=.35; o[i*h:(i+1)*h,cut:cut+3]*=.4
sv(o**1.1,'cedar.jpg')
# slate: 2x1 running bond, near black with light joints
f=fbm(n,n,6,6,3)*.02+fbm(n,n,40,40,4)*.008; o=np.stack([.115+f,.12+f,.128+f],-1)
for r_ in range(4):
    for c in range(2):
        y0=r_*256; x0=(c*512+(r_%2)*256)%n; k=R.uniform(.75,1.3); xs=(np.arange(512)+x0)%n; o[y0:y0+256,xs]*=k; o[y0:y0+5]=.33; o[y0:y0+256,xs[:5]]=.33
sv(o,'slate.jpg')
# mosaic: small glass tiles in blues, a few gold
m=64; s=n//m; o=np.zeros((n,n,3))+.55
for y in range(m):
    for x in range(m):
        c=np.array((.03,.30,.42))*R.uniform(.55,1.7)+np.array((0,R.uniform(0,.12),R.uniform(0,.14))); c=np.array((.72,.50,.20)) if R.random()<.02 else c; o[y*s+1:y*s+s-1,x*s+1:x*s+s-1]=c
sv(o,'mosaic.jpg')
g=R.random((n,n)); g=(g+np.roll(g,1,0)+np.roll(g,2,0))/3; f=fbm(n,n,5,5,8)*.03; sv(np.stack([.045+g*.05+f*.3,.20+g*.16+f,.075+g*.06+f*.3],-1),'turf.jpg')
# golf hole at dusk
W,H=1280,760; im=Image.new('RGB',(W,H)); d=ImageDraw.Draw(im)
for y in range(H): t=min(1,y/420); d.line([(0,y),(W,y)],fill=tuple(int(a+(b-a)*t) for a,b in zip((70,120,190),(255,205,150))))
d.ellipse([930,300,1010,380],fill=(255,240,205))
for k,(c,y0,am,fr) in enumerate(((( 96,110,150),350,46,1.3),((70,98,110),392,34,2.1),((38,84,62),430,20,3.7))): d.polygon([(0,H)]+[(x,y0-am*np.sin(x/W*6.28*fr+k*2)-am*.5*np.sin(x/W*6.28*fr*2.3+k)) for x in range(0,W+8,8)]+[(W,H)],fill=c)
for i in range(150):
    x=R.integers(0,W); far=abs(x-640)/640; 
    if far<.28: continue
    y=448+far*70+R.integers(-8,16); s=18+far*60; c=int(R.integers(0,26)); d.ellipse([x-s*.6,y-s*1.7,x+s*.6,y-s*.2],fill=(22+c,64+c,38+c//2)); d.line([(x,y-s*.4),(x,y)],fill=(50,36,24),width=3)
d.polygon([(0,470),(W,470),(W,H),(0,H)],fill=(52,112,48)); d.polygon([(600,470),(720,470),(980,H),(250,H)],fill=(96,164,70))
for i in range(7): y=480+i*i*6; d.polygon([(600-(y-470)*1.2,y),(720+(y-470)*.9,y),(720+(y-470)*.95+4,y+6+i*3),(600-(y-470)*1.25-4,y+6+i*3)],fill=(112,180,80))
d.ellipse([560,452,790,500],fill=(140,205,104)); d.ellipse([800,488,930,512],fill=(232,214,166)); d.ellipse([440,500,545,522],fill=(232,214,166)); d.line([(690,470),(690,372)],fill=(245,245,245),width=4); d.polygon([(692,374),(744,390),(692,408)],fill=(212,40,44))
im.filter(ImageFilter.GaussianBlur(.8)).save('tex/golfpic.jpg',quality=90)
