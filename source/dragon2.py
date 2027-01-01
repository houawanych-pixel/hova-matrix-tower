# v2 tablet art, card shaped 2.1 x 3.15 m (4:6). Own design: antler-crowned guardian roaring over a hexagon core.
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
from tex_field import field
N=440; W,Hh=2.1,3.15; w,h=int(W*N),int(Hh*N)
X,Y=np.meshgrid((np.arange(w)+.5)/N-W/2,Hh-(np.arange(h)+.5)/N); Z=np.zeros((h,w)); GL=np.zeros((h,w))
def cr(p,n=40):
    p=np.array(p,float); q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); o=[]
    for i in range(1,len(q)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None]; a,b,c,d=q[i-1:i+3]
        o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
    return np.vstack([*o,p[-1:]])
def near(pts,pad):
    # nearest distance, arc length, signed side, radius
    P=pts[:,:2]; x0,x1=P[:,0].min()-pad,P[:,0].max()+pad; y0,y1=P[:,1].min()-pad,P[:,1].max()+pad
    i0,i1=max(0,int((x0+W/2)*N)),min(w,int((x1+W/2)*N)+1); j0,j1=max(0,int((Hh-y1)*N)),min(h,int((Hh-y0)*N)+1)
    x,y=X[j0:j1,i0:i1],Y[j0:j1,i0:i1]; D=np.full(x.shape,9.); A=np.zeros(x.shape); Sg=np.zeros(x.shape); R=np.zeros(x.shape); s=0
    for a,b in zip(pts,pts[1:]):
        v=b[:2]-a[:2]; L=np.hypot(*v); 
        if L<1e-6: continue
        t=np.clip(((x-a[0])*v[0]+(y-a[1])*v[1])/L**2,0,1); dx,dy=x-a[0]-t*v[0],y-a[1]-t*v[1]; d=np.hypot(dx,dy); r=a[2]+(b[2]-a[2])*t; k=d-r<D-R if False else d<D
        D=np.where(k,d,D); A=np.where(k,s+t*L,A); Sg=np.where(k,np.sign(v[0]*dy-v[1]*dx),Sg); R=np.where(k,r,R); s+=L
    return (slice(j0,j1),slice(i0,i1)),D,A,Sg*D,R,s
def tube(p,z0,k=1.0,scale=None,belly=False,n=40):
    pts=cr(p,n); q,D,A,Sd,R,L=near(pts,.25); m=D<R; u=np.clip(D/np.maximum(R,1e-6),0,1); H=z0+R*k*np.sqrt(np.clip(1-u**2,0,1))
    if scale:
        a=A/scale; b=Sd/(scale*.62); row=np.floor(a); fx=(b+.5*(row%2))%1-.5; fy=a%1; e=np.hypot(fx*1.0,fy*.9-.05)
        H=H+scale*.20*(np.clip(1-e*1.35,0,1)-.35)*(u<.93)
        if belly:
            bl=(Sd*belly>R*.32); H=np.where(bl,z0+R*k*np.sqrt(np.clip(1-u**2,0,1))+.020*np.abs(((A/(scale*1.2))%1)*2-1),H)
    Z[q]=np.where(m,np.maximum(Z[q],H),Z[q])
def poly(pts,fn):
    from matplotlib.path import Path
    P=Path(pts); m=P.contains_points(np.c_[X.ravel(),Y.ravel()]).reshape(h,w); Z[m]=np.maximum(Z[m],fn(X[m],Y[m]))
def sm(p,n=14): return cr(p,n)

def fill(pts,z):
    from matplotlib.path import Path
    m=Path(pts).contains_points(np.c_[X.ravel(),Y.ravel()]).reshape(h,w); Z[m]=z
# ---- wings: raised, tall, few clean blades
def wing(sx):
    S=np.array([sx,1]); root=np.array([.16,1.62]); el=np.array([.50,2.20]); wr=np.array([.76,2.74]); tips=[(.985,2.42),(.985,1.86),(.90,1.36),(.66,1.00)]; rb=np.array([.18,1.30])
    for i,t in enumerate(tips):
        a=np.array(t); b=np.array(tips[i+1]) if i+1<len(tips) else rb; o=wr if i<3 else el; mid=(a+b)/2+(o-(a+b)/2)*.20
        pl=np.vstack([o,sm([a,mid,b],16)[:,:2],root if i==3 else o])*S
        poly(pl,lambda x,y,o=o:.035+.055*np.clip(np.hypot(x*sx-o[0],y-o[1])/1.4,0,1)+.006*np.sin(np.arctan2(y-o[1],x*sx-o[0])*38))
    top=np.array([.985,2.42]); pl=np.vstack([wr,sm([wr,(.90,2.66),top],10)[:,:2]])*S; poly(pl,lambda x,y:.05+0*x)
    for i,t in enumerate(tips):
        t=np.array(t); o=wr if i<3 else el; m=(o+t)/2+np.array([.05,.03]); tube([(*(o*S),.040),(*(m*S),.028),(*(t*S),.006)],.075,1.1)
    tube([(*(root*S),.105),(*(((root+el)/2+np.array([-.02,.05]))*S),.085),(*(el*S),.066),(*(((el+wr)/2+np.array([-.02,.02]))*S),.052),(*(wr*S),.050)],.10,1.1,.055)
    tube([(*(wr*S),.042),(*((wr+[.06,.14])*S),.028),(*((wr+[.03,.29])*S),.003)],.11,1.1)
wing(1); wing(-1)
# ---- tail coil + core
core=np.array([.04,.50])
tube([(-.10,1.42,.245),(-.05,1.17,.250),(.13,.96,.222),(.46,.86,.165),(.70,.62,.130),(.66,.34,.108),(.36,.17,.092),(0,.145,.080),(-.40,.19,.066),(-.70,.40,.052),(-.80,.70,.038),(-.70,.94,.024),(-.58,1.00,.010)],.142,1.0,.080,-1)
for p in([(-.60,.98,.02),(-.50,1.10,.045),(-.50,1.24,.003)],[(-.60,.99,.02),(-.70,1.12,.045),(-.82,1.18,.003)]): tube(p,.10,.9)
for x,y,a in((.82,.70,.35),(.80,.36,-.35),(.50,.10,-1.1)): tube([(x-.08*np.cos(a),y-.08*np.sin(a),.040),(x+.10*np.cos(a),y+.10*np.sin(a),.003)],.10,1)
ang=np.arange(6)*np.pi/3
hd=np.max([(X-core[0])*np.cos(a+np.pi/6)+(Y-core[1])*np.sin(a+np.pi/6) for a in ang],axis=0)/(.235*np.cos(np.pi/6))
m=hd<1; Z[m]=np.maximum(Z[m],.13-.07*np.clip((hd[m]-.86)/.14,0,1)); g=(hd>.62)&(hd<.73); Z[g]=.085; GL[g]=1; g=hd<.36; Z[g]=.16-.10*hd[g]; GL[g]=1
# ---- body: one strong S from chest to jaw
bd=[(-.10,1.36,.200),(-.07,1.46,.262),(.12,1.64,.235),(.30,1.88,.200),(.33,2.12,.178),(.20,2.32,.165),(.06,2.38,.150)]
tube(bd,.14,1.0,.080,1)
bp=cr([(x,y,0) for x,y,_ in bd],40)
for i in range(8):
    k=int(len(bp)*(.24+.082*i)); a=bp[k,:2]; t=bp[min(k+3,len(bp)-1),:2]-bp[k-3,:2]; t/=np.linalg.norm(t); n=np.array([t[1],-t[0]]); r=np.interp(k,np.linspace(0,len(bp)-1,len(bd)),[b[2] for b in bd])
    q0=a+n*r*.72; q1=a+n*(r+.17)-t*.10; tube([(*q0,.050),(*((q0+q1)/2),.036),(*q1,.003)],.13,1)
def limb(p,z,claw):
    tube(p,z,1.05,.06); e=np.array(p[-1][:2])
    for a in claw: t=np.array([np.cos(a),np.sin(a)]); tube([(*e,.040),(*(e+t*.10),.034),(*(e+t*.19+np.array([0,-.035])),.003)],z+.05,1.15)
limb([(-.24,1.40,.135),(-.54,1.22,.100),(-.56,.94,.074),(-.30,.74,.056)],.24,(-.25,-.8,-1.4,-2.1))
limb([(.18,1.34,.130),(.46,1.24,.095),(.50,1.00,.070),(.36,.76,.054)],.27,(-1.2,-1.8,-2.4,-3.0))
# ---- head: big, turned left, roaring
O=np.array([.10,2.42]); sc=.70; ca,sa=np.cos(-.02),np.sin(-.02)
def hp(p): return [(*(O+sc*np.array([x*ca-y*sa,x*sa+y*ca])),r*sc) for x,y,r in p]
def hq(p): return [q[:2] for q in hp([(x,y,0) for x,y in p])]
B=.30
for p in([(.10,-.10,.10),(.34,-.16,.075),(.60,-.10,.004)],[(.08,-.24,.09),(.30,-.36,.07),(.54,-.38,.004)]): tube(hp(p),B-.06,1.0)   # cheek blades
fill(hq([(.02,-.10),(-.40,-.12),(-.92,-.20),(-.90,-.52),(-.60,-.62),(-.25,-.50),(.0,-.30)]),.055)     # open mouth
tube(hp([(-.10,-.30,.055),(-.36,-.40,.060),(-.60,-.42,.040),(-.74,-.35,.008)]),.07,1)                  # tongue
tube(hp([(.06,-.20,.150),(-.14,-.42,.120),(-.42,-.585,.085),(-.70,-.66,.062),(-.86,-.62,.030)]),B-.05,1.1)
tube(hp([(.10,.02,.215),(-.12,.05,.200),(-.40,.015,.150),(-.68,-.03,.110),(-.90,-.075,.085),(-.985,-.12,.050)]),B,1.0)
tube(hp([(.13,-.02,.205),(.0,.03,.205),(-.14,.04,.195)]),B+.012,1.0,.045)
tube(hp([(-.50,.10,.035),(-.74,.055,.034),(-.92,.02,.022)]),B+.085,1)                                    # snout ridge
tube(hp([(.04,.20,.055),(-.18,.205,.070),(-.38,.13,.045),(-.52,.045,.008)]),B+.10,1.1)                  # brow
for i in range(9):
    x=-.30-.075*i; L=(.10,.12,.10,.13,.11,.13,.12,.22,.15)[i]; y=-.105-.012*i; tube(hp([(x,y,.026 if L<.2 else .036),(x-.012,y-L*.55,.020 if L<.2 else .028),(x-.004,y-L,.002)]),B+.03,1.2,n=10)
for i in range(7):
    x=-.30-.082*i; L=(.09,.10,.12,.10,.12,.20,.10)[i]; y=-.46-.030*i; tube(hp([(x,y,.024 if L<.2 else .033),(x+.012,y+L*.55,.018),(x+.004,y+L,.002)]),B+.02,1.2,n=10)
ex,ey=hq([(-.27,.085)])[0]; u=(X-ex)*.97+(Y-ey)*.26; v=-(X-ex)*.26+(Y-ey)*.97; e=np.hypot(u/.052,v/.022)<1; Z[e]=B+.12; GL[e]=1
nx_,ny_=hq([(-.90,-.03)])[0]; e=np.hypot(X-nx_,(Y-ny_)*1.6)<.018; Z[e]-=.05
for p in([(.06,.16,.085),(.30,.34,.074),(.56,.50,.058),(.74,.72,.040),(.74,.96,.004)],[(.40,.40,.055),(.42,.62,.042),(.34,.82,.004)],[(.62,.56,.046),(.84,.56,.032),(1.00,.66,.004)],
         [(-.06,.20,.075),(.06,.44,.062),(.10,.70,.046),(.02,.92,.004)],[(.08,.52,.046),(-.10,.66,.034),(-.18,.82,.004)]): tube(hp(p),B-.02,1.15)
# ---- frame, glyph column, light in the cracks
R=np.random.default_rng(12); bx=np.maximum(np.abs(X)-W/2,np.maximum(-Y,Y-Hh)); fr=bx>-.040; bk=Z<=0
rough=field(1024,1.5,2,300,seed=5); rs=lambda a:np.asarray(Image.fromarray(a.astype('f4')).resize((w,h),Image.BICUBIC)); rough=rs(rough)
Z[fr]=np.maximum(Z[fr],.07)
for k in range(11):
    a=k*2*np.pi/11+R.uniform(-.12,.12); a0=a; p=core+.25*np.array([np.cos(a),np.sin(a)]); pts=[(*p,0)]
    for _ in range(14): a=a0+R.uniform(-.62,.62); p=p+R.uniform(.07,.15)*np.array([np.cos(a),np.sin(a)]); pts.append((*p,0))
    q,D,A,*_=near(np.array(pts),.03); wd=.0052*np.clip(1.25-A/1.7,.12,1); m=(D<wd)&bk[q]&~fr[q]; Z[q]=np.where(m,-.05,Z[q]); GL[q]=np.maximum(GL[q],np.where(m,np.clip(1.1-A/1.5,.15,1),0))
H=G(Z,1.3)+rough*.0035
SC=.52; H=H*SC; print('relief depth',H.min(),H.max()); np.save('data/relief_full.npy',H.astype('f4'))
gh,gw=np.gradient(G(H,.8)*N*1.25); nz=1/np.sqrt(gh**2+gw**2+1); nx,ny=-gw*nz,gh*nz; TS=(832,1248)
Image.fromarray(((np.dstack([nx,ny,nz])*.5+.5)*255).astype('uint8')).resize(TS,Image.LANCZOS).save('tex/tablet_n.png')
cav=np.clip((G(H,16)-H)*13,-.4,1); alb=np.array([.40,.335,.235])*(1-.78*np.clip(cav,0,1))[...,None]*(1+.10*rough[...,None])*(1+.42*np.clip(-cav,0,1))[...,None]
def sv(a,p): Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).resize(TS,Image.LANCZOS).save(p)
sv(alb**(1/1.6),'tex/tablet.png'); g=np.clip(GL+G(GL,6)*.9,0,1)[...,None]*np.array([.25,.75,1.]); sv(g,'tex/tablet_e.png')
L=np.clip(nx*-.5+ny*.62+nz*.6,0,1); sv(alb**(1/1.6)*(L[...,None]*1.5+.10)+g*.8,'out/tablet_prev.png')
