# Original guardian: hex-crested sentinel, both hands on a grounded greatsword. Sculpted as a distance field, half + mirror.
import numpy as np
from skimage.measure import marching_cubes
s=.0085; xs=np.arange(-.62,.62,s); ys=np.arange(-.44,.52,s); zs=np.arange(-.03,2.74,s)
Xf,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij'); X=np.abs(Xf); P=np.stack([X,Y,Z],-1).astype('f4')
def cap(a,b,r1,r2,sc=(1,1,1)):
    a,b=np.array(a),np.array(b); q=(P-a)/np.array(sc); v=(b-a)/np.array(sc); t=np.clip((q@v)/(v@v),0,1); return np.linalg.norm(q-t[...,None]*v,axis=-1)-(r1+(r2-r1)*t)
def ell(c,r): 
    q=(P-np.array(c))/np.array(r); k=np.linalg.norm(q,axis=-1); return (k-1)*min(r)
def bx(c,h,r=.01,rx=0,rz=0,ry=0):
    q=P-np.array(c)
    for a,(i,j) in((rx,(1,2)),(ry,(0,2)),(rz,(0,1))):
        if a: ca,sa=np.cos(a),np.sin(a); u=q[...,i]*ca+q[...,j]*sa; w=-q[...,i]*sa+q[...,j]*ca; q=q.copy(); q[...,i]=u; q[...,j]=w
    d=np.abs(q)-(np.array(h)-r); return np.linalg.norm(np.maximum(d,0),axis=-1)+np.minimum(d.max(-1),0)-r
def su(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def shell(d,t): return np.abs(d+t)-t
D=np.full(X.shape,9.,'f4'); 
def U(*g):
    global D
    for d in g: D=np.minimum(D,d)
def seam(d,z0,w=.006,dep=.007): return d+dep*np.exp(-((Z-z0)/w)**2)
# feet + legs
for i in range(4): U(np.maximum(ell((.16+.012*i,.17-.055*i,.0),(.072,.085,.058+.016*i)),-Z-.0))
U(seam(cap((.165,.0,.10),(.165,.0,.54),.066,.098,(1,1.12,1)),.13))
U(bx((.165,.088,.36),(.016,.03,.17),.012,rx=-.10)); U(np.maximum(cap((.165,.0,.50),(.165,0,.56),.108,.114,(1,1.1,1)),0*Z-1))
U(ell((.165,.045,.63),(.085,.09,.075)), bx((.165,.125,.64),(.034,.03,.060),.012,rx=.1), ell((.245,.02,.635),(.03,.065,.055)))
U(seam(cap((.160,.0,.70),(.125,-.005,1.10),.098,.128,(1,1.08,1)),.80), np.maximum(cap((.160,0,.74),(.158,0,.78),.110,.112,(1,1.08,1)),-1))
# tassets: three overlapping flared plates each side + centre tabard
for i in range(3):
    z=1.17-.085*i; U(np.maximum(shell(cap((.13,.0,z+.06),(.165+.012*i,.0,z-.05),.155+.004*i,.178+.012*i,(1,1.0,1)),.011),np.maximum(np.abs(Z-z)-.056,.028-X)))
tb=np.maximum(np.abs(Y-(.195+.05*np.clip(1.15-Z,0,1)))-.010,np.maximum(X-(.075+.03*(1.2-Z))-0*.004,np.maximum(Z-1.2,(.62+X*.55)-Z))); U(tb-.004)
U(bx((0,0,1.215),(.185,.150,.036),.03), bx((0,.158,1.215),(.052,.022,.046),.010))
# torso
w=ell((0,-.005,1.36),(.165,.135,.20)); ch=su(ell((.075,.02,1.63),(.165,.165,.215)),ell((0,0,1.66),(.235,.155,.20)),.05); t=su(w,ch,.05)
t=np.minimum(t,ell((0,0,1.36),(.176,.146,.10))); 
for z in(1.30,1.36,1.42): t=seam(t,z,.005,.008)
U(t); kv=np.maximum(shell(ch-.012,.008),np.maximum(1.50+X*.75-Z,Z-1.80)); U(kv)
hexd=np.maximum(X*np.cos(np.pi/6)+np.abs(Z-1.645)*.5,np.abs(Z-1.645)); U(np.maximum(hexd-.052,np.abs(Y-.178)-.022)); D=np.maximum(D,-np.maximum(np.maximum(hexd-.034,.022-hexd),.188-Y))
U(np.maximum(shell(cap((0,-.01,1.80),(0,-.005,1.97),.125,.092),.012),np.maximum(Z-1.955,1.78-Z)))  # gorget
# pauldrons: 4 lames, raised rim
for i in range(4):
    c=(.318+.022*i,-.005,1.80-.060*i); r=np.array((.150-.008*i,.150-.006*i,.125)); d=np.maximum(ell(c,r),-(Z-(c[2]-.045))); d=np.maximum(d,.17-X); U(d)
U(np.maximum(ell((.27,-.01,1.845),(.135,.150,.125)),.13-X))
U(cap((0,-.01,1.78),(0,.0,2.02),.090,.080))
# arms: elbows out, both hands stacked on the grip
U(cap((.375,-.01,1.72),(.405,.045,1.50),.074,.066), ell((.408,.045,1.455),(.074,.078,.070)), bx((.462,.035,1.455),(.022,.048,.052),.010))
U(cap((.395,.075,1.42),(.150,.262,1.312),.072,.050), cap((.325,.13,1.390),(.275,.170,1.368),.079,.075))
h1=np.minimum(np.linalg.norm((np.stack([Xf,Y,Z],-1)-np.array([.035,.290,1.335]))/np.array([1.25,1,.85]),axis=-1)-.052,np.linalg.norm((np.stack([Xf,Y,Z],-1)-np.array([-.035,.290,1.255]))/np.array([1.25,1,.85]),axis=-1)-.052)
U(h1, cap((.150,.262,1.312),(.055,.285,1.297),.052,.046))
for i in range(4): U(bx((.0,.338,1.360-.0+.0-.034*i),(.050,.014,.0135),.008))
# greatsword
yb=.292; bw=.056-.012*np.clip((1.12-Z)/1.12,0,1)-.05*np.clip((.10-Z)/.10,0,1)**1.5; bl=(np.abs(X)/np.maximum(bw,.004)+np.abs(Y-yb)/.024-1)*.018; bl=np.maximum(bl,np.maximum(Z-1.14,.0-Z)); bl=np.maximum(bl,-np.maximum(np.maximum(X-.012,.42-Z),.010-np.abs(Y-yb)))
U(bl, cap((0,yb,1.12),(0,yb,1.44),.021,.019), bx((0,yb,1.155),(.075,.034,.034),.012), cap((.05,yb,1.155),(.205,yb,1.115),.024,.016), ell((.212,yb,1.112),(.028,.026,.030)), np.maximum(np.maximum(X*.866+np.abs(Z-1.475)*.5,np.abs(Z-1.475))-.040,np.abs(Y-yb)-.028))
# helm
K=1.2; O_=(P,X,Y,Z); X=X/K; Y=(Y-.0)/K; Z=(Z-1.90)/K+1.945; P=np.stack([X,Y,Z],-1).astype('f4')
he=su(ell((0,.0,2.115),(.112,.135,.150)),bx((0,.045,2.05),(.078,.085,.085),.05),.05); he=np.maximum(he,1.925-Z)
vis=np.maximum(shell(ell((0,.012,2.09),(.122,.148,.150)),.010),np.maximum(Z-2.165+X*.30,np.maximum(.02-Y,1.955+X*.35-Z))); U(he,vis)
U(bx((0,.150,2.08),(.010,.022,.105),.007,rx=.12))
D=np.maximum(D,-np.maximum(np.abs(Z-(2.108+X*.22))-.0095,np.maximum(np.maximum(.012-X,X-.095),.055-Y)))
for i in range(4): D=np.maximum(D,-np.maximum(np.maximum(np.abs(X-(.030+.018*i))-.0045,np.abs(Z-2.015+.004*i)-.022),.06-Y))
cre=np.maximum(np.abs(X)-.013-.006*np.sin(np.arctan2(Z-2.10,Y+.02)*22),np.maximum(np.hypot((Y+.030)/1.12,Z-2.105)-.255,.140-np.hypot(Y+.01,Z-2.11))); cre=np.maximum(cre,np.maximum(2.02-Z,Y-.10-.25*(Z-2.25))); U(cre)
for k in range(3): U(cap((.105,-.02+.0*k,2.15+.02*k),(.150+.015*k,-.075-.02*k,2.245+.055*k),.018,.003))
P,X,Y,Z=O_
# cape: shoulders to floor with real folds
ang=X/.40; cw=.30+.13*np.clip((1.85-Z)/1.85,0,1); fold=.022*np.clip((1.9-Z)/1.2,0,1)*np.sin(X*46+1.2+Z*.8)+.010*np.sin(X*91)*np.clip((1.4-Z)/1.4,0,1)
yc=-.165-.085*np.clip((1.85-Z)/1.85,0,1)**.7+.55*X**2*1.1+fold; cape=np.maximum(np.abs(Y-yc)*.80-.013,np.maximum(X-cw,np.maximum(Z-1.86,.012-Z))); U(cape)
U(ell((.205,.115,1.80),(.030,.020,.030)))
U(np.maximum(np.hypot(Xf,Y*1.0)-.42,np.abs(Z+.010)-.020))
v,f,_,_=marching_cubes(np.pad(D,1,constant_values=1),0,spacing=(s,)*3); v=v+np.array([xs[0],ys[0],zs[0]])-s
import bpy
me=bpy.data.meshes.new('s'); me.from_pydata(v.tolist(),[],f[:,::-1].tolist()); me.update()
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
o=bpy.data.objects.new('s',me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active=o
m=o.modifiers.new('r','SMOOTH'); m.factor=.5; m.iterations=2
d=o.modifiers.new('d','DECIMATE'); d.ratio=15000/len(f)
q=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); V=np.array([p.co[:] for p in q.vertices],'f4'); F=np.array([p.vertices[:] for p in q.polygons],'i4')
print(len(f),len(F),V.min(0),V.max(0)); np.savez_compressed('data/statue.npz',v=V,f=F)
