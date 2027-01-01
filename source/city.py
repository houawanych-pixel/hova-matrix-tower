# night city: 3 cut-out skyline layers (near / mid / far) + sky, own design
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from tex_field import field
def tower(d,e,rng,x,w,base,top,tone,lit,style,S):
    # d: colour, e: emission ; setbacks, lit windows, edge lights, crown
    n=rng.integers(1,5); y=base; hh=base-top; cx=x+w/2; cw=w
    segs=np.sort(rng.uniform(.35,.95,n-1)) if n>1 else []; ys=[0,*segs,1]
    acc=[(70,170,255),(255,190,90),(160,110,255),(90,230,255),(255,235,200)][rng.choice(5,p=[.3,.3,.12,.13,.15])]
    for i in range(n):
        y1=base-hh*ys[i]; y0=base-hh*ys[i+1]; a,b=cx-cw/2,cx+cw/2
        e.rectangle([a-2*S,y0-1,b+2*S,y1],fill=(0,0,0)); d.rectangle([a,y0,b,y1],fill=tuple(tone)); d.rectangle([a+cw*.55,y0,b,y1],fill=tuple(int(c*.72) for c in tone))
        sx=max(3,int(S*rng.choice([3,4,5]))); sy=max(4,int(S*rng.choice([5,6,7]))); 
        if style<.9:
            band=rng.random()<.25
            for yy in np.arange(y0+sy,y1-sy*.5,sy):
                rowlit=lit*rng.choice([.3,1,1.7]) 
                for xx in np.arange(a+sx*.6,b-sx*.8,sx):
                    if rng.random()<(rowlit if not band else (rng.random()<.8)*rowlit*1.4):
                        c=np.array([(255,206,128),(255,232,190),(150,200,255),(255,170,80)][rng.choice(4,p=[.45,.25,.22,.08])])*rng.uniform(.35,1)
                        e.rectangle([xx,yy,xx+sx*.55,yy+sy*.45],fill=tuple(c.astype(int)))
        else:
            for q in np.linspace(a+cw*.12,b-cw*.12,max(2,int(cw/(9*S)))): e.line([(q,y0+2),(q,y1)],fill=tuple(int(c*.8) for c in acc),width=max(1,int(S)))
        if rng.random()<.16:
            for q in(a,b): e.line([(q,y0),(q,y1)],fill=tuple(int(c*.7) for c in acc),width=max(1,int(1.0*S)))
        if rng.random()<.22: e.line([(a,y0),(b,y0)],fill=tuple(int(c*.8) for c in acc),width=max(1,int(1.2*S)))
        cw*=rng.uniform(.55,.85)
    yt=base-hh
    k=rng.random()
    if k<.45:
        sp=hh*rng.uniform(.08,.28); d.polygon([(cx-cw*.22,yt),(cx+cw*.22,yt),(cx+1.2*S,yt-sp),(cx-1.2*S,yt-sp)],fill=tuple(tone)); e.line([(cx,yt),(cx,yt-sp)],fill=acc,width=max(1,int(1.4*S))); e.ellipse([cx-2*S,yt-sp-2*S,cx+2*S,yt-sp+2*S],fill=(255,70,60))
    elif k<.7: d.polygon([(cx-cw*.6,yt),(cx+cw*.6,yt),(cx+cw*.6,yt-hh*.09)],fill=tuple(tone)); e.line([(cx-cw*.6,yt),(cx+cw*.6,yt-hh*.09)],fill=tuple(int(c*.5) for c in acc),width=max(1,int(S)))
def layer(W,H,seed,n,wr,hr,base,tone,lit,S,name,hero=0,haze=None):
    rng=np.random.default_rng(seed); D=Image.new('RGBA',(W,H),(0,0,0,0)); E=Image.new('RGB',(W,H)); d=ImageDraw.Draw(D); e=ImageDraw.Draw(E)
    xs=np.sort(rng.uniform(-.02,1.0,n)); order=rng.permutation(n); items=[]
    for q in order: items.append((xs[q]*W,rng.uniform(*wr)*S,rng.uniform(*hr)))
    for q in range(hero): items.insert(int(n*.5),(W*(.12+.76*(q+rng.uniform(.2,.8))/hero),wr[1]*S*1.25,hr[1]*1.45))
    items.sort(key=lambda t:-t[2])
    for x,w,h in items:
        t=np.array(tone)*rng.uniform(.7,1.25); 
        m=Image.new('RGB',(1,1)); e.rectangle([x,H*base-H*h*.98,x+w,H],fill=(0,0,0)) if False else None
        # occlude emission behind this tower
        cxm=int(x+w/2)
        tower(d,e,rng,x,w,H*base,H*base-H*h,t.astype(int),lit,rng.random(),S)
    d.rectangle([0,H*base-2,W,H],fill=tuple(int(c*.6) for c in tone))
    a=np.asarray(D).astype(float)/255; em=np.asarray(E).astype(float)/255
    bl=np.asarray(E.filter(ImageFilter.GaussianBlur(5*S))).astype(float)/255
    A=np.clip(np.maximum(a[...,3],em.max(2)*1.0),0,1); C=a[...,:3]*a[...,3:]+em+bl*.8
    if haze is not None:
        y=np.linspace(0,1,H)[:,None,None]; hz=np.clip((y-base+.42)/.42,0,1)**2; C=C*(1-hz*.45)+hz*.45*np.array(haze)
    Image.fromarray((np.clip(np.dstack([C,A]),0,1)*255).astype('uint8')).save(name)
S=2
layer(4096,1024,5,230,(16,34),(.10,.36),.70,(20,28,62),.32,1.3,'tex/city_far.png',7,(.10,.17,.42))
layer(4096,1024,11,120,(26,52),(.12,.44),.80,(13,17,38),.36,2,'tex/city_mid.png',5,(.09,.13,.34))
layer(4096,1024,23,52,(46,84),(.06,.26),.92,(7,9,20),.40,3,'tex/city_near.png',0,(.10,.08,.2))
# sky: deep blue, clouds lit from below, stars
H,W=1024,2048; y=np.linspace(0,1,H)[:,None]; sky=np.array([.010,.018,.065])*(1-y[...,None])+np.array([.055,.12,.36])*y[...,None]; sky=np.broadcast_to(sky,(H,W,3)).copy()
n=field(2048,1.55,1,300,sx=1,sy=2.4,seed=9)[:H]; m=np.clip(n*.55+.05+(y-.45)*.4,0,1)**1.3; l=np.clip(field(2048,1.7,2,200,sx=1,sy=2.4,seed=9)[:H]-np.roll(n,14,0),-1,1)
sky+=m[...,None]*np.array([.05,.085,.23])*(1+l[...,None]*1.1); st=np.random.default_rng(1).random((H,W)); stv=(st>.9993)*(1-m)*(1-y)
sky+=stv[...,None]*.9; Image.fromarray((np.clip(sky,0,1)*255).astype('uint8')).save('tex/sky.png')
p=Image.open('tex/sky.png').resize((4096,2048)).crop((0,700,4096,1724)).convert('RGBA')
for q in('far','mid','near'): i=Image.open(f'tex/city_{q}.png'); p.alpha_composite(i)
p.convert('RGB').resize((2048,512)).save('out/city.png')
