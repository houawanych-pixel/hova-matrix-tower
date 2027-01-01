# Original tablet art: crowned, feather-frilled four-limbed dragon guarding a hexagon core. Drawn as a height map from splines.
import numpy as np, json
from PIL import Image
from scipy.ndimage import gaussian_filter as G
from tex_field import field
N=400; W,Hh=3.0,3.2; w,h=int(W*N),int(Hh*N)
X,Y=np.meshgrid((np.arange(w)+.5)/N-1.5,Hh-(np.arange(h)+.5)/N); Z=np.zeros((h,w)); GL=np.zeros((h,w))
def cr(p,n=40):
    p=np.array(p,float); q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); o=[]
    for i in range(1,len(q)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None]; a,b,c,d=q[i-1:i+3]
        o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
    return np.vstack([*o,p[-1:]])
def near(pts,pad):
    # nearest distance, arc length, signed side, radius
    P=pts[:,:2]; x0,x1=P[:,0].min()-pad,P[:,0].max()+pad; y0,y1=P[:,1].min()-pad,P[:,1].max()+pad
    i0,i1=max(0,int((x0+1.5)*N)),min(w,int((x1+1.5)*N)+1); j0,j1=max(0,int((Hh-y1)*N)),min(h,int((Hh-y0)*N)+1)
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
            bl=(Sd*belly>R*.32); H=np.where(bl,z0+R*k*np.sqrt(np.clip(1-u**2,0,1))+.010*np.abs(((A/(scale*1.2))%1)*2-1),H)
    Z[q]=np.where(m,np.maximum(Z[q],H),Z[q])
def poly(pts,fn):
    from matplotlib.path import Path
    P=Path(pts); m=P.contains_points(np.c_[X.ravel(),Y.ravel()]).reshape(h,w); Z[m]=np.maximum(Z[m],fn(X[m],Y[m]))
def sm(p,n=14): return cr(p,n)
# ------- wings (left drawn, right mirrored) feather-blade membranes
def wing(sx):
    S=np.array([sx,1]); root=np.array([.20,1.72]); el=np.array([.62,2.42]); wr=np.array([.98,2.72])
    tips=[(1.30,2.86),(1.36,2.30),(1.28,1.78),(1.08,1.36),(.74,1.16)]
    rb=np.array([.24,1.40])
    # membranes
    seq=[wr]+[np.array(t) for t in tips]
    for i in range(len(tips)):
        a=np.array(tips[i]); b=np.array(tips[i+1]) if i+1<len(tips) else rb; o=wr if i<4 else el
        mid=(a+b)/2+(o-(a+b)/2)*.22; edge=sm([a,mid,b],14)[:,:2]; pl=np.vstack([o,edge,root if i==4 else o])*S
        d=(b-a)/np.linalg.norm(b-a)
        poly(pl,lambda x,y,o=o,a=a,b=b:.030+.012*np.sin((np.arctan2(y-o[1],x*sx-o[0]))*46)+.022*np.clip(np.hypot(x*sx-o[0],y-o[1]),0,1))
    for i,t in enumerate(tips):
        t=np.array(t); o=wr if i<4 else el; m=(o+t)/2+np.array([.05,.05]) if i<4 else (o+t)/2+np.array([.05,0])
        tube([(*(o*S),.034),(*(m*S),.024),(*(t*S),.006)],.055,1.0)
    tube([(*(root*S),.085),(*((root+el)/2+[-.02,.03])*S,.062) if 0 else (*(((root+el)/2+np.array([-.03,.05]))*S),.066),(*(el*S),.054),(*(wr*S),.040)],.07,1.1,.045)
    c=wr+np.array([.02,.0]); tube([(*(c*S),.030),(*((c+[-.02,.12])*S),.018),(*((c+[-.09,.20])*S),.003)],.08,1.1)
    # shoulder feathers
    for q in range(7):
        a=root+(el-root)*(q/7+.05); b=a+np.array([.16+.02*q,-.20-.012*q]); tube([(*(a*S),.018),(*(((a+b)/2+[.03,.01])*S),.030),(*(b*S),.003)],.075+.002*q,.8)
wing(1); wing(-1)
# ------- tail: long coil around the hexagon core
core=np.array([0,.66]); 
tail=[(-.10,1.52,.205),(.10,1.34,.20),(.42,1.10,.165),(.62,.74,.125),(.50,.36,.105),(.12,.22,.09),(-.34,.25,.075),(-.66,.50,.060),(-.80,.86,.046),(-.98,1.06,.032),(-1.16,1.02,.018)]
tube(tail,.105,.95,.062,-1)
tube([(-1.10,1.04,.02),(-1.24,1.16,.05),(-1.36,1.30,.004)],.05,.8); tube([(-1.10,1.02,.02),(-1.28,1.00,.045),(-1.42,.92,.004)],.05,.8)
for i,(x,y,a) in enumerate([(.70,1.00,.1),(.76,.72,-.2),(.68,.42,-.7),(.42,.20,-1.2),(.05,.10,-1.6),(-.36,.13,-1.9),(-.72,.36,-2.5),(-.87,.72,-2.9)]):
    s=.11-.008*i; tube([(x-.05*np.cos(a),y-.05*np.sin(a),.03),(x+s*np.cos(a),y+s*np.sin(a),.003)],.05,.9)
# hexagon core
ang=np.arange(6)*np.pi/3; hx=lambda r:np.c_[core[0]+r*np.cos(ang),core[1]+r*np.sin(ang)]
def hexd(r): 
    d=np.max([ (X-core[0])*np.cos(a+np.pi/6)+(Y-core[1])*np.sin(a+np.pi/6) for a in ang],axis=0); return d/ (r*np.cos(np.pi/6))
hd=hexd(.27); m=hd<1; Z[m]=np.maximum(Z[m],.075-.05*np.clip((hd[m]-.86)/.14,0,1)); g=(hd>.62)&(hd<.72); Z[g]=.045; GL[g]=1; g=hd<.30; Z[g]=.10-.08*hd[g]; GL[g]=1
# ------- body + S neck
body=[(-.05,1.47,.215),(-.10,1.56,.238),(-.04,1.72,.25),(.08,1.96,.19),(.14,2.18,.145),(.05,2.40,.12),(-.12,2.52,.105),(-.27,2.54,.095)]
tube(body,.10,.95,.066,1)
for i in range(11):   # dorsal blades follow the neck
    p=cr([b[:2]+(0,) for b in body],40); k=int(len(p)*(.30+.058*i)); a=p[k,:2]; t=p[min(k+3,len(p)-1),:2]-p[k-3,:2]; t/=np.linalg.norm(t); n=np.array([t[1],-t[0]]); r=np.interp(k,np.linspace(0,len(p)-1,len(body)),[b[2] for b in body])
    q0=a+n*r*.7; q1=a+n*(r+.12)-t*.07; tube([(*q0,.034),(*((q0+q1)/2-t*.0),.026),(*q1,.003)],.09,.9)
# limbs
def limb(p,z,claw): 
    tube(p,z,1.0,.05); e=np.array(p[-1][:2])
    for a in claw: 
        t=np.array([np.cos(a),np.sin(a)]); tube([(*e,.030),(*(e+t*.09),.024),(*(e+t*.14+np.array([0,-.03])),.003)],z+.03,1.1)
limb([(.10,1.62,.12),(.34,1.44,.085),(.40,1.20,.060),(.26,.98,.045)],.14,(-2.0,-2.6,-3.2,-1.4))
limb([(-.22,1.62,.12),(-.44,1.42,.085),(-.42,1.16,.060),(-.24,.96,.045)],.14,(-1.2,-.6,0,-1.8))
limb([(-.16,1.24,.13),(-.42,.98,.095),(-.36,.66,.062),(-.50,.44,.046)],.09,(-2.7,-3.3,-2.1,2.4))
# ------- head, looking left, mouth open, crown of antlers
tube([(-.20,2.56,.118),(-.32,2.57,.108),(-.46,2.53,.078),(-.62,2.49,.050),(-.70,2.47,.034)],.20,1.0)
tube([(-.24,2.47,.070),(-.38,2.40,.050),(-.52,2.34,.036),(-.62,2.33,.018)],.17,1.0)
tube([(-.26,2.66,.030),(-.40,2.645,.034),(-.50,2.60,.012)],.30,1.0)   # brow
for i in range(6): x=-.44-.042*i; tube([(x,2.455-.004*i,.013),(x-.008,2.40,.002)],.25,1)
for i in range(4): x=-.42-.045*i; tube([(x,2.385-.018*i,.011),(x-.004,2.43-.012*i,.002)],.22,1)
e=np.hypot((X+.385)/1.6,(Y-2.592))<.021; Z[e]=.315; GL[e]=1
tube([(-.665,2.485,.010),(-.685,2.485,.008)],.245,1)
for b in ([(-.20,2.64,.040),(-.06,2.80,.032),(.10,2.92,.022),(.30,2.98,.004)],[(-.06,2.80,.026),(-.04,2.92,.018),(.02,3.03,.003)],[(.10,2.92,.020),(.18,2.86,.014),(.30,2.86,.003)],
          [(-.28,2.66,.036),(-.24,2.82,.028),(-.16,2.96,.018),(-.14,3.06,.003)],[(-.24,2.82,.022),(-.34,2.92,.014),(-.38,3.02,.003)],
          [(-.16,2.56,.050),(-.02,2.62,.040),(.12,2.62,.004)],[(-.16,2.48,.045),(-.04,2.48,.034),(.02,2.42,.004)]): tube(b,.17,1.1)
for y0,c in((2.36,1),(2.30,1.3)): tube([(-.36,2.40,.016),(-.42,y0-.08,.012),(-.36,y0-.20*c,.003)],.16,1)
# ------- frame + own glyphs (built from hexagon strokes)
R=np.random.default_rng(12); bx=np.maximum(np.abs(X)-1.5,np.maximum(-Y,Y-Hh)); fr=bx>-.045; back=Z<=0
rough=field(1024,1.5,2,300,seed=5); rough=np.asarray(Image.fromarray(rough.astype('f4')).resize((w,h),Image.BICUBIC))
Z=np.where(back,.0,Z+.012)
Z[fr]=np.maximum(Z[fr],.075); 
def glyph(cx,cy,s):
    V=[(np.cos(a),np.sin(a)) for a in np.pi/6+ang]+[(0,0)]; E=[(0,1),(1,2),(2,3),(3,4),(4,5),(5,0)]+[(6,i) for i in range(6)]
    for k in R.choice(12,R.integers(4,7),replace=False):
        a,b=E[k]; pts=np.array([[cx+s*V[a][0],cy+s*V[a][1],0],[cx+s*V[b][0],cy+s*V[b][1],0]]); q,D,*_=near(pts,.03); m=(D<.0085)&(Z[q]<.03); Z[q]=np.where(m,-.035,Z[q]); GL[q]=np.where(m,1,GL[q])
for sx in(-1,1):
    for i in range(6): glyph(sx*1.36,.22+.155*i if sx>0 else (.20+.13*i if i<4 else 9),.052)
for i in range(7): 
    x=-1.02+.34*i
    if abs(x)>.05: glyph(x,.0+.095,.030)
H=G(Z,1.0)+rough*.0035; cr_=field(1024,1.3,2,9,seed=44); cr_=np.asarray(Image.fromarray(np.abs(cr_).astype('f4')).resize((w,h),Image.BICUBIC)); H-=.005*np.exp(-cr_/.016)
np.save('data/relief_full.npy',H.astype('f4'))
gh,gw=np.gradient(G(H,.8)*N); nz=1/np.sqrt(gh**2+gw**2+1); nx,ny=-gw*nz,gh*nz
Image.fromarray(((np.dstack([nx,ny,nz])*.5+.5)*255).astype('uint8')).resize((960,1024),Image.LANCZOS).save('tex/tablet_n.png')
cav=np.clip((G(H,14)-H)*9,-.35,1); alb=np.array([.40,.325,.215])*(1-.75*np.clip(cav,0,1))[...,None]*(1+.10*rough[...,None])*(1+.25*np.clip(-cav,0,1))[...,None]
def sv(a,p): Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).resize((960,1024),Image.LANCZOS).save(p)
sv(alb**(1/1.6),'tex/tablet.png'); g=np.clip(G(GL,1)+G(GL,7)*1.1,0,1)[...,None]*np.array([.25,.75,1.]); sv(g,'tex/tablet_e.png')
L=np.clip(nx*-.55+ny*.6+nz*.58,0,1); sv(alb**(1/1.6)*(L[...,None]*1.5+.12)+g*.8,'out/tablet_prev.png')
