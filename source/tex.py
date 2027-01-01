import numpy as np, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter as G, map_coordinates
rng=np.random.default_rng(7)
def field(n,beta,lo=1,hi=1e9,sx=1,sy=1,seed=0):
    r=np.random.default_rng(seed); f=np.fft.rfft2(r.standard_normal((n,n)))
    ky=np.fft.fftfreq(n)*n; kx=np.fft.rfftfreq(n)*n; k=np.hypot(kx[None]*sx,ky[:,None]*sy); k[0,0]=1
    f*=k**(-beta)*(k>=lo)*(k<=hi); a=np.fft.irfft2(f,s=(n,n)); return (a-a.mean())/a.std()
def warp(a,dx,dy):
    n=a.shape[0]; y,x=np.mgrid[0:n,0:n]; return map_coordinates(a,[(y+dy)%n,(x+dx)%n],order=1,mode='wrap')
def marble(n,s,base,vein,warm,k=1,wid=.03):
    w1=field(n,1.9,seed=s+1)*n*.035; w2=field(n,1.9,seed=s+2)*n*.035
    out=np.ones((n,n,3))*np.array(base); cl=field(n,2.0,seed=s+3); out+=(cl*.022)[...,None]
    V=np.zeros((n,n))
    for i,(lo,hi,w,a) in enumerate([(1,3,wid,1),(2,6,wid*.8,.6),(5,14,wid*.9,.3)]):
        f=warp(field(n,1.2,lo,hi,1.0,1.7,seed=s+10+i),w1*(1.3-i*.3),w2*(1.3-i*.3)); m=np.clip(field(n,1.6,1,8,seed=s+20+i)*.6+.55,0,1.4)
        V+=a*m*(np.exp(-np.abs(f)/w)+.35*np.exp(-np.abs(f)/(w*5)))
    V=np.clip(V,0,1.2)[...,None]; return out,V
def save(a,p,**k): Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(p,**k)
b,V=marble(2048,100,(.80,.79,.785),None,None,wid=.028)
W=b*(1-V)+V*np.array([.34,.35,.39]); g2=np.clip(field(2048,1.8,2,20,seed=333)-1.1,0,1)[...,None]; W=W*(1-g2*.25)+g2*.25*np.array([.66,.55,.40])
save(W,'tex/marble_wall.png')
# floor: 2x2 slabs of 1.2 m x 2, each slab cut from a different place, hairline joints  (texture = 4.8 m)
F=np.zeros_like(W); t=512
for i in range(4):
    for j in range(4):
        oy,ox=rng.integers(0,2048,2); q=np.roll(W,(oy,ox),(0,1))[:t,:t]
        if rng.random()<.5: q=q[:,::-1]
        F[i*t:(i+1)*t,j*t:(j+1)*t]=q*(1+rng.uniform(-.015,.015))
for i in range(4): F[i*t:i*t+2]*=.72; F[:,i*t:i*t+2]*=.72
save(F,'tex/marble_floor.png')
b,V=marble(1024,500,(.020,.020,.026),None,None,wid=.02)
K=b*.8+np.clip(V,0,1)*np.array([.62,.42,.17])*.75
_,V2=marble(1024,640,(0,0,0),None,None,wid=.012); K+=V2*np.array([.5,.5,.55])*.22
save(K,'tex/marble_black.png')
n=1024; r=field(n,1.5,1,60,sx=9,sy=.6,seed=70); d=warp(field(n,1.6,1,200,sx=.35,sy=9,seed=71) if 0 else field(n,1.3,1,300,sx=1,sy=14,seed=71),field(n,1.9,seed=72)*18,0*r)
fi=field(n,.6,20,500,sx=1,sy=30,seed=73); g=np.clip(.5+.22*d+.07*fi,0,1)[...,None]
save(np.array([.085,.040,.020])*(1-g)+np.array([.30,.155,.075])*g,'tex/walnut.png')
# ---- banner 4.5 x 5.8 m
J=json.load(open('data/plan.json'))
def letters(d,x,y,h,fill,adv=1.32):
    for L,o in(('H',0),('M',adv)):
        for p in J[L]:
            for k,ring in enumerate(p): d.polygon([(x+(o+a)*h,y+(1-b)*h) for a,b in ring],fill=fill if k==0 else None)
bw,bh=768,990; im=Image.new('RGB',(bw,bh),(58,22,110)); d=ImageDraw.Draw(im); dam=(field(1024,1.0,8,60,seed=81)[:bh,:bw]*1.6)
hw=lambda c,r:[(c[0]+r*np.cos(a),c[1]+r*np.sin(a)) for a in np.arange(6)*np.pi/3]
for yy in range(-1,14):
    for xx in range(-1,9):
        c=(xx*108+(yy%2)*54,yy*94); d.polygon(hw(c,30),outline=(72,32,130))
for m,w in((26,7),(42,2)): d.line([(m,0),(m,bh-150+ (m)*.0),(bw/2,bh-m*1.0-4),(bw-m,bh-150),(bw-m,0)],fill=(214,164,72),width=w,joint='curve')
gold=(236,190,104); H=200; tw=(1.32+1.31)*H; letters(d,(bw-tw)/2+4,250,H,gold)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf',44); T='HOVA MATRIX'; s=9; tot=sum(d.textlength(c,font=f)+s for c in T); x=(bw-tot)/2
for c in T: d.text((x,492),c,font=f,fill=gold); x+=d.textlength(c,font=f)+s
d.line([(150,476),(bw-150,476)],fill=gold,width=3)
a=np.asarray(im,float)+dam[...,None]; save(a/255,'tex/banner.png')
# ---- desk screen 11.4 x 0.8 m
sw,sh=2048,144; S=2; im=Image.new('RGB',(sw*S,sh*S),(2,14,44)); d=ImageDraw.Draw(im); B=(70,170,255); LB=(170,225,255); w,h=sw*S,sh*S
for x in range(0,w,36): d.line([(x,0),(x,h)],fill=(4,28,74),width=1)
for y in range(0,h,36): d.line([(0,y),(w,y)],fill=(4,28,74),width=1)
d.rectangle([8,8,w-9,h-9],outline=B,width=4)
c=(w/2,h/2)
for r,k in((126,3),(112,8),(82,2)): d.ellipse([c[0]-r,c[1]-r,c[0]+r,c[1]+r],outline=B,width=k)
for q in range(48):
    a=q*np.pi/24; d.line([(c[0]+132*np.cos(a),c[1]+132*np.sin(a)),(c[0]+(140)*np.cos(a),c[1]+140*np.sin(a))],fill=LB,width=3)
letters(d,c[0]-1.315*56,c[1]-28,56,LB)
ft=lambda z:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf',z)
d.text((c[0]-620,c[1]-34),'TAP THE DESK',font=ft(54),fill=LB); d.text((c[0]+190,c[1]-34),'RAISE THE TABLET',font=ft(54),fill=LB)
r2=np.random.default_rng(3)
def panel(x,wd,t,kind):
    d.rectangle([x,34,x+wd,h-34],outline=(40,110,200),width=3); d.text((x+14,42),t,font=ft(24),fill=B)
    x0,y0,x1,y1=x+16,82,x+wd-16,h-48
    if kind==0:
        p=np.cumsum(r2.normal(0,1,60)); p=(p-p.min())/np.ptp(p); pts=[(x0+(x1-x0)*i/59,y1-(y1-y0)*v) for i,v in enumerate(p)]; d.line(pts,fill=LB,width=4)
    if kind==1:
        for i in range(24): v=r2.uniform(.15,1); xx=x0+(x1-x0)*i/24; d.rectangle([xx,y1-(y1-y0)*v,xx+(x1-x0)/36,y1],fill=B)
    if kind==2:
        for i in range(70): xx,yy=r2.uniform(x0,x1-50),r2.uniform(y0,y1-24); d.rectangle([xx,yy,xx+r2.uniform(10,46),yy+r2.uniform(8,22)],outline=(50,140,230),width=2)
        d.ellipse([(x0+x1)/2-14,(y0+y1)/2-14,(x0+x1)/2+14,(y0+y1)/2+14],fill=(255,200,90))
    if kind==3:
        for i in range(6): d.rectangle([x0,y0+i*26,x0+(x1-x0)*r2.uniform(.4,1),y0+i*26+9],fill=(60,140,220))
for x,wd,t,k in((40,420,'HOMELANCER',0),(490,330,'CHRONICLE CLASH',1),(850,420,'CITY MAP',2),(2850,420,'ECHO VISION',0),(3300,330,'TOWER',3),(3660,396,'VAULT',1)): panel(x,wd,t,k)
im.resize((sw,sh),Image.LANCZOS).save('tex/screen.png')
