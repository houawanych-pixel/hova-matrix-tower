# dressing, desk, throne, statues, ring lights, tablet
from build import *
E_=.0
def L_(y0): return FR((0,1,0),(0,0,1),(1,0,0),(4.15,0,0))
LF=FR((0,1,0),(0,0,1),(1,0,0),(4.15,0,0)); RT=FR((0,1,0),(0,0,1),(-1,0,0),(35.85,0,0))
BK=FR((1,0,0),(0,0,1),(0,-1,0),(0,19.85,0)); FT=FR((1,0,0),(0,0,1),(0,1,0),(0,4.15,0))
def pil(p,c,fr,w=1.0,z0=0,top=7.3,led=True):
    # pilaster outline drawn in plan, run up the wall: marble shaft, black plinth, gold bands, light slots in both flanks
    o,U,V,W=fr; f=FR(U,W,V,o); h=w/2
    sh=[(-h,0),(-h,.16),(-h+.07,.16),(-h+.07,.26),(-h+.13,.32),(-h+.20,.32),(-h+.20,.30),(-h+.23,.30),(-h+.23,.35)]
    sh=sh+[(-a,b) for a,b in sh[::-1]]; S=lambda q,k=0:[[(c+a*(1+k),b*(1+k)) for a,b in q]]
    p.ext(S(sh),z0+.52,top,'marble_wall',f,cap0=False,cap1=False)
    pl=[(-h-.03,0),(-h-.03,.33),(-h+.05,.41),(h-.05,.41),(h+.03,.33),(h+.03,0)]
    p.ext([[(c+a,b) for a,b in pl]],z0,z0+.46,'marble_black',f,bevel=.02,cap0=False)
    p.ext([[(c+a*.985,b*.98) for a,b in pl]],z0+.46,z0+.53,'gold',f,bevel=.012,cap0=False)
    p.ext([[(c+a*.985,b*.98) for a,b in pl]],top-.14,top-.06,'gold',f,bevel=.012)
    if led:
        for s in(-1,1): p.ext(rect(*sorted((c+s*(h-.012),c+s*(h-.052)))[:1],.17,sorted((c+s*(h-.012),c+s*(h-.052)))[1],.185),z0+.6,top-.2,'led_warm',f)
def panel(p,a,b,c,d,fr,mat='walnut',g=.035,lift=.05):
    p.ext(rect(a,b,c,d),0,.02,mat,fr,cap0=False); p.ext(rect(a+g,b+g,c-g,d-g),.02,lift,mat,fr,bevel=.018,cap0=False)
    if c-a>.7 and d-b>.7:
        p.ext(frame(a+.16,b+.16,c-.16,d-.16,.018),lift,lift+.008,'gold',fr,cap0=False)
def dress(P):
    g=P('side_glass'); p=P('pilasters'); tr=P('trim')
    for fr,x in((LF,4),(RT,36)):
        for i,(a,b) in enumerate(((4.15,8),(8,12),(12,16),(16,19.85))):
            y=6+4*i; o=[(a,0),(y-.6,0),(y-.6,2.2),(y+.6,2.2),(y+.6,0),(b,0),(b,7.3),(a,7.3)]
            g.ext([o],0,.05,'glass_black',fr,cap0=False)
            la,lb=a+(.98 if i==0 else .5),b-(.98 if i==3 else .5)
            for u in(la+.05,lb-.07): tr.ext(rect(u,.02,u+.02,7.2),.05,.062,'gold',fr,cap0=False)
            for z in(2.55,4.9): tr.ext(rect(la,z,lb,z+.014),.05,.058,'gold',fr,cap0=False)
            tr.ext(rect(y-.008,2.3,y+.008,7.2),.05,.056,'gold',fr,cap0=False)
        for c in(4.65,8,12,16,19.35): pil(p,c,fr)
    w=P('wood')
    for c in(8.3,11.7,16.95,23.05,28.3,31.7): pil(p,c,BK)
    rows=((.0,.95),(.99,4.0),(4.04,7.3))
    for a,b in((4.5,7.8),(12.2,16.45),(23.55,27.8),(32.2,35.5)):
        n=2 if b-a<4 else 3; w.ext(rect(a-.05,0,b+.05,7.35),0,.012,'bronze',BK,cap0=False)
        for z0,z1 in rows:
            for k in range(n): panel(w,a+(b-a)*k/n+.01,z0,a+(b-a)*(k+1)/n-.01,z1,BK)
    for c in(10,30):
        w.ext([[(c-1.25,0),(c-1.25,7.35),(c+1.25,7.35),(c+1.25,0),(c+.6,0),(c+.6,2.2),(c-.6,2.2),(c-.6,0)]],0,.012,'bronze',BK,cap0=False)
        for s in(-1,1): panel(w,*sorted((c+s*.62,c+s*1.2))[:1],0,sorted((c+s*.62,c+s*1.2))[1],2.24,BK)
        panel(w,c-1.2,2.28,c+1.2,4.0,BK); panel(w,c-1.2,4.04,c+1.2,7.3,BK)
    # main portal: black marble surround, tall walnut leaves above the 2.8 m doors, gold hexagon seal
    b=P('portal'); b.ext([[(17.45,0),(17.45,7.3),(22.55,7.3),(22.55,0),(22.12,0),(22.12,2.92),(17.88,2.92),(17.88,0)]],0,.09,'marble_black',BK,bevel=.02,cap0=False)
    for a,c in((17.95,19.97),(20.03,22.05)): panel(b,a,3.1,c,6.7,FR(BK[1],BK[2],BK[3],BK[0]+np.array([0,-.09,0])),'walnut')
    b.ext([[(17.72,0),(17.72,6.98),(22.28,6.98),(22.28,0),(22.2,0),(22.2,6.9),(17.8,6.9),(17.8,0)]],.09,.13,'gold',BK,bevel=.012,cap0=False)
    b.ext([[(17.6,0.02),(17.6,7.1),(22.4,7.1),(22.4,0.02),(22.37,.02),(22.37,7.07),(17.63,7.07),(17.63,0.02)]],.09,.10,'led_warm',BK,cap0=False)
    hx=lambda r,cx=20,cz=4.9:[(cx+r*1.0*math.cos(a),cz+r*math.sin(a)) for a in np.arange(6)*math.pi/3]
    b.ext([hx(.98)],.09,.19,'marble_black',BK,bevel=.02,cap0=False); b.ext([hx(1.0),hx(.90)],.17,.22,'gold',BK,bevel=.01,cap0=False)
    logo(b,20,4.9-.30,.60,BK,.19,.225)
    # banner walls: walnut behind, marble post at the window
    for m in(1,-1):
        X=lambda u:u if m==1 else 40-u
        q0,q1=sorted((X(4.45),X(9.2))); w.ext(rect(q0,0,q1,7.35),0,.012,'bronze',FT,cap0=False)
        for z0,z1 in rows:
            for k in range(3):
                a,c=sorted((X(4.5+(9.15-4.5)*k/3+.01),X(4.5+(9.15-4.5)*(k+1)/3-.01))); panel(w,a,z0,c,z1,FT)
        pil(p,X(9.5),FT,.7)
        banner(P('banner_'+('L' if m==1 else 'R')),4.6 if m==1 else 30.9)
    # cornice, own profile, all round the solid walls
    pr=[(0,7.3),(0,8),(-.55,8),(-.55,7.93),(-.50,7.90),(-.42,7.90),(-.42,7.80),(-.34,7.70),(-.34,7.60),(-.40,7.56),(-.40,7.38),(-.36,7.34),(-.30,7.34),(-.30,7.30)]
    mt=['plaster','plaster','gold','gold','plaster','plaster','plaster','plaster','gold','marble_black','gold','gold','plaster','plaster']
    P('cornice').sweep([(-a,b) for a,b in pr],[(9.98,4.15,0),(4.15,4.15,0),(4.15,19.85,0),(35.85,19.85,0),(35.85,4.15,0),(30.02,4.15,0)],'plaster',mats=mt)
    c=P('ceiling_trim')
    # domed recess: lip, cove light, stepped rings
    C=lambda r,z=0:circ(20,8,r,64,z)
    c.sweep([(0,7.96),(.05,7.96),(.07,8.0),(.07,8.10),(0,8.10)],C(5.53),'gold',closed=True)
    c.sweep([(-.10,8.44),(-.02,8.44),(-.02,8.48),(-.10,8.48)],C(5.6),'led_warm',closed=True)
    for r,h in((4.9,8.40),(3.3,8.34)): c.sweep([(-.10,h),(.10,h),(.14,h+.04),(.14,8.5),(-.14,8.5),(-.14,h+.04)],C(r),'gold',closed=True,mats=['gold','gold','plaster','plaster','plaster','gold'])
    for x in(10.6,29.4):   # ceiling light lines sit straight above the gold floor lines
        c.ext(frame(x-.14,5.0,x+.14,19.2,.05),7.965,8.0,'gold'); c.ext(rect(x-.09,5.05,x+.09,19.15),7.985,8.0,'led_warm')
    s=P('ceiling_slats')
    for x0,x1 in((4.75,10.3),(29.7,35.25)):
        n=20
        for i in range(n):
            a=x0+(x1-x0)*(i+.2)/n; b=a+(x1-x0)/n*.6; s.ext(rect(a,4.75,b,19.25),7.90,8.0,'walnut',cap1=False) if 0 else s.add([(a,4.75,7.9),(b,4.75,7.9),(b,19.25,7.9),(a,19.25,7.9),(a,4.75,8),(b,4.75,8),(b,19.25,8),(a,19.25,8)],[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'walnut')
    for x,y in[(x,y) for x in(12.2,14.4,25.6,27.8) for y in(15.6,18)]+[(17,18),(20,18),(23,18),(20,15.6)]+[(12.2,12.6),(27.8,12.6)]:
        oc=lambda r:[(x+r*math.cos(a),y+r*math.sin(a)) for a in np.arange(12)*math.pi/6]
        c.ext([oc(.13),oc(.09)],7.975,8,'gold'); c.ext([oc(.09)],7.99,8,'led_warm')
    # stair nosings: gold edge + light under each lip
    n=P('step_trim')
    for i in range(5):
        k=i*.36; z=.9-.18*i; q=[(30+k,4.16,0),(30+k,6.4+k,0),(10-k,6.4+k,0),(10-k,4.16,0)]
        n.sweep([(-.03,z+.004),(.014,z+.004),(.018,z-.004),(.018,z-.026),(.0,z-.030),(-.03,z-.030)],q,'gold')
        n.sweep([(.0,z-.040),(.010,z-.040),(.010,z-.052),(.0,z-.052)],q,'led_soft')
def logo(p,cx,z,h,fr,w0,w1,mirror=False,mat='gold',bevel=.008):
    t=(1.32+1.31)*h; s=-1 if mirror else 1
    for L,o in(('H',0),('M',1.32)):
        for pl in J[L]: p.ext([[(cx+s*(-t/2+(o+a)*h),z+b*h) for a,b in r] for r in pl],w0,w1,mat,fr,bevel=bevel if h>.3 else .003,cap0=False)
def banner(p,x0):
    nx,nz=46,26; W=4.5; f=lambda u:.085+.045*math.sin(u*math.pi*9+.6)+.018*math.sin(u*math.pi*21)
    vs=[];uv=[]
    for back in(0,1):
        for j in range(nz+1):
            t=j/nz
            for i in range(nx+1):
                u=i/nx; bot=2.0-.85*(1-abs(2*u-1)); z=6.93+(bot-6.93)*t; amp=.25+.75*t
                vs.append((x0+W*u,4.24+f(u)*amp-back*.012,z)); uv.append((1-u,1-(6.93-z)/5.8))
    F=[];n=(nx+1)*(nz+1)
    for j in range(nz):
        for i in range(nx):
            a=j*(nx+1)+i; q=(a,a+1,a+nx+2,a+nx+1); F.append(q)
    p.adduv(vs[:n],F,uv[:n],'banner')
    pr=[(.0,-.045),(.04,-.03),(.055,0),(.04,.03),(0,.045),(-.04,.03),(-.055,0),(-.04,-.03)]
    p.sweep([(a,b+6.97) for a,b in pr],[(x0-.0,4.30,0),(x0+W,4.30,0)],'gold',smooth=True)
    for x in(x0+.05,x0+W-.05): p.loft([[(x+s*r*math.cos(a)*0+s*0+d,4.30+r*math.cos(a),6.97+r*math.sin(a)) for a in np.arange(8)*math.pi/4] for d,r in((-.09,.02),(-.05,.075),(0,.09),(.05,.075),(.09,.02)) for s in(1,)],'gold')
def oct_(cx,cy,hx,hy,k): return [[(cx-hx+k,cy-hy),(cx+hx-k,cy-hy),(cx+hx,cy-hy+k),(cx+hx,cy+hy-k),(cx+hx-k,cy+hy),(cx-hx+k,cy+hy),(cx-hx,cy+hy-k),(cx-hx,cy-hy+k)]]
def desk(P):
    d=P('desk'); kx=1.55
    def pl(m,k,kn=.52):   # plan outline with a knee bay on the chair side
        a=oct_(20,4.8,6-m,.6-m,k)[0]; y=4.2+m
        return [[a[0],(20-kx,y),(20-kx+.12,y+kn),(20+kx-.12,y+kn),(20+kx,y)]+a[1:]]
    d.ext(pl(.10,.22),.9,.98,'gold',cap0=False); d.ext(pl(.085,.22),.985,1.0,'led_warm',cap0=False); d.ext(pl(.10,.22),.98,1.02,'marble_black',cap0=False)
    d.ext(pl(.05,.25),1.02,1.56,'marble_black',bevel=.02,both=True); d.ext(pl(.02,.26),1.575,1.615,'gold',bevel=.01,both=True); d.ext(pl(.06,.25),1.55,1.58,'marble_black',cap0=False,cap1=False)
    a=oct_(20,4.8,6,.6,.27); d.ext(a,1.615,1.70,'marble_black',bevel=.02,both=True)
    i=oct_(20,4.8,5.76,.46,.08)[0]; o=oct_(20,4.8,5.80,.50,.10)[0]; d.ext([o,i[::-1]],1.698,1.712,'gold',bevel=.004,cap0=False)
    fr=FR((1,0,0),(0,0,1),(0,1,0),(0,5.35,0))   # front, faces the doors
    for s in(-1,1):
        for q in range(4):
            u0=20+s*(1.35+q*1.10); a_,b_=sorted((u0,u0+s*1.02)); d.ext(frame(a_,1.09,b_,1.49,.018),0,.012,'gold',fr,bevel=.003,cap0=False)
            d.ext([[((a_+b_)/2+.12*math.cos(t),1.29+.12*math.sin(t)) for t in np.arange(6)*math.pi/3]],0,.022,'marble_black',fr,bevel=.01,cap0=False)
    hx=lambda r:[(20+r*1.9*math.cos(a) if abs(math.cos(a))>.9 else 20+r*2.0*math.cos(a),1.29+r*math.sin(a)) for a in np.arange(6)*math.pi/3]
    d.ext([hx(.30)],0,.05,'marble_black',fr,bevel=.012,cap0=False); d.ext([hx(.31),hx(.285)],.04,.062,'gold',fr,bevel=.004,cap0=False)
    logo(d,20,1.29-.155,.31,fr,.05,.075,mirror=True)
    s=P('desk_screen'); x0,x1,y0,y1=14.3,25.7,4.4,5.2; z=1.716
    s.adduv([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)],[(0,1,2,3)],[(0,0),(1,0),(1,1),(0,1)],'screen',False)
def chair(P):
    c=P('chair'); cx,cy=20,3.3; z0=.9
    XZ=lambda y:FR((1,0,0),(0,0,1),(0,1,0),(cx,y,0))
    for h0,h1,hx,k,m in((0,.07,.56,.16,'marble_black'),(.07,.10,.53,.15,'gold'),(.10,.30,.46,.13,'marble_black'),(.30,.34,.50,.14,'gold')): c.ext(oct_(cx,cy,hx,hx,k),z0+h0,z0+h1,m,bevel=.012,cap0=False)
    # tall gothic back: gold outer blade frame, black inner field; top kept at the drawn 2.85 m
    hf=[(.40,1.24),(.42,1.55),(.45,2.05),(.47,2.36),(.455,2.52),(.475,2.60),(.44,2.60),(.40,2.52),(.34,2.56),(.335,2.68),(.31,2.56),(.24,2.58),(.20,2.63),(.17,2.74),(.145,2.63),(.08,2.68),(.035,2.76)]
    o=hf+[(0,2.85)]+[(-a,b) for a,b in hf[::-1]]
    c.ext([o],-.50,-.42,'gold',XZ(cy),bevel=.014,both=True)
    hi=[(.335,1.30),(.35,1.60),(.375,2.05),(.38,2.30),(.33,2.42),(.22,2.47),(.10,2.53)]; inn=hi+[(0,2.57)]+[(-a,b) for a,b in hi[::-1]]
    c.ext([inn],-.43,-.405,'leather',XZ(cy),cap0=False); 
    big=[(a*1.09,1.27+(b-1.27)*1.035) for a,b in inn]; c.ext([big,inn[::-1]],-.42,-.375,'gold',XZ(cy),bevel=.012,cap0=False)
    c.ext([[(.055*math.cos(a),2.66+.055*math.sin(a)) for a in np.arange(6)*math.pi/3]],-.42,-.385,'led_blue',XZ(cy),bevel=.012,cap0=False)
    def tuft(fn,nu,nv,a,b,amp):
        vs=[fn(i/nu,j/nv,0) for j in range(nv+1) for i in range(nu+1)]; out=[]
        for j in range(nv+1):
            for i in range(nu+1):
                u,v=i/nu,j/nv; s,t=(u*a+v*b)/1,(u*a-v*b)/1; e=min(1,min(u,1-u)*9)*min(1,min(v,1-v)*9)
                out.append(fn(u,v,amp*(.35+.65*(abs(math.sin(math.pi*s)*math.sin(math.pi*t)))**.45)*max(e,0)**.5))
        c.add(out,[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)],'leather',True)
        for s in range(-12,24):
            for t in range(-24,24):
                u=(s+t)/2/a; v=(s-t)/2/b
                if .08<u<.92 and .06<v<.94:
                    p0=np.array(fn(u,v,amp*.36)); p1=np.array(fn(u,v,amp*.36+.012)); U=np.array(fn(u+.01,v,0))-np.array(fn(u,v,0)); V=np.array(fn(u,v+.01,0))-np.array(fn(u,v,0)); U/=np.linalg.norm(U); V/=np.linalg.norm(V)
                    r=lambda q,k:[tuple(q+U*k*math.cos(w)+V*k*math.sin(w)) for w in np.arange(6)*math.pi/3]; c.loft([r(p0,.014),r(p1,.008)],'gold')
    bk=FR((1,0,0),(0,0,1),(0,-1,0),(cx,cy-.50,0))   # rear of the throne: black field, gold line, seal
    c.ext([[(a*.93,1.34+(b-1.34)*.985) for a,b in inn]],0,.012,'marble_black',bk,bevel=.004,cap0=False); c.ext([[(a*.84,1.40+(b-1.34)*.93) for a,b in inn],[(a*.80,1.42+(b-1.34)*.905) for a,b in inn][::-1]],.012,.022,'gold',bk,bevel=.003,cap0=False)
    h6=lambda r:[(r*math.cos(a),1.98+r*math.sin(a)) for a in np.arange(6)*math.pi/3]
    c.ext([h6(.235),h6(.212)],.012,.034,'gold',bk,bevel=.005,cap0=False); logo(c,0,1.98-.065,.13,bk,.012,.034)
    wd=lambda v:np.interp(1.33+v*1.20,[1.3,1.6,2.05,2.3,2.42,2.47,2.53],[.325,.34,.365,.37,.32,.21,.09])
    tuft(lambda u,v,h:(cx+(1-2*u)*wd(v),cy-.405+h,1.33+v*1.20),36,60,3,5,.055)
    c.ext(oct_(cx,cy+.05,.43,.44,.08),z0+.34,z0+.40,'marble_black',bevel=.015); 
    tuft(lambda u,v,h:(cx+(2*u-1)*.36,cy-.36+v*.80,1.30+h*1.2),30,34,3,3,.055)
    # arms: one side drawn, mirrored. scrolled front, pad on top
    side=[(-.44,1.24),(-.44,1.62),(-.30,1.645),(.30,1.645),(.40,1.635),(.455,1.59),(.46,1.53),(.42,1.49),(.37,1.51),(.375,1.55),(.33,1.56),(.28,1.52),(.27,1.44),(.32,1.36),(.44,1.30),(.46,1.24)]
    for s in(-1,1):
        fr=FR((0,1,0),(0,0,1),(s,0,0),(cx+s*.385,cy,0)); c.ext([side],0,.10,'gold',fr,bevel=.012,both=True)
        c.ext([[(-.36,1.30),(-.36,1.55),(.20,1.55),(.20,1.46),(.27,1.32)]],-.012,.112,'marble_black',fr,bevel=.008,both=True)
        rows=[]
        for v,hw_,ht in((-.38,.035,.01),(-.34,.052,.035),(0,.056,.045),(.28,.056,.042),(.38,.050,.028),(.42,.030,.0)):
            rows.append([(cx+s*.435+hw_*a,cy+v,1.640+ht*b) for a,b in((-1,0),(-.92,.6),(-.5,1),(.5,1),(.92,.6),(1,0))])
        c.loft(rows,'leather')
def rings(P):
    for r,z,nm in((4.2,7.1,'ring_big'),(2.6,6.4,'ring_small')):
        p=P(nm); pr=[(-.10,.16),(-.10,.13),(-.075,.12),(-.075,-.10),(-.10,-.11),(-.10,-.14),(-.05,-.16),(.05,-.16),(.10,-.14),(.10,-.11),(.085,-.10),(.085,.12),(.10,.13),(.10,.16)]
        mt=['gold','gold','led_ring','gold','gold','gold','led_ring','gold','gold','gold','gold','gold','gold','gold']
        p.sweep(pr,circ(20,8,r,96,z),'gold',closed=True,mats=mt)
        for k in range(6):
            a=math.pi/6+k*math.pi/3; x,y=20+r*math.cos(a),8+r*math.sin(a); q=lambda h:[(x+h*math.cos(t),y+h*math.sin(t)) for t in np.arange(6)*math.pi/3]
            p.ext([q(.010)],z+.15,8.5,'gold'); p.ext([q(.035)],z+.14,z+.22,'gold',bevel=.012); p.ext([q(.06)],8.46,8.5,'gold',bevel=.0)
def statues(P):
    q=np.load(os.path.join(HERE,'data','statue.npz')); V,F=q['v'],q['f']
    for nm,x in(('statue_L',6.6),('statue_R',33.4)):
        p=P(nm); fr=FR((1,0,0),(0,0,1),(0,1,0),(x,7,0))
        for h0,h1,h,k,m in((0,.12,.80,.10,'marble_black'),(.12,.16,.75,.10,'gold'),(.16,.26,.70,.10,'marble_black'),(.26,.92,.62,.09,'marble_black'),(.92,.97,.66,.10,'gold'),(.97,1.07,.70,.10,'marble_black')): p.ext(oct_(x,7,h,h,k),h0,h1,m,bevel=.018,cap0=False)
        for s,(U,W) in enumerate((((-1,0,0),(0,1,0)),((0,1,0),(1,0,0)),((0,-1,0),(-1,0,0)))):
            f=FR(U,(0,0,1),W,(x,7,0)); p.ext(frame(-.44,.36,.44,.82,.018),.62,.635,'gold',f,bevel=.004,cap0=False)
            if s==0: logo(p,0,.45,.28,f,.62,.64)
        p.add([(x+a*1.06,7+b*1.06,1.085+c*1.06) for a,b,c in V],F.tolist(),'statue',True)
def tablet(P):
    # built in the RISEN position (lift top 0.25 m); at rest the whole group sits 3.95 m lower
    p=P('tablet'); H=np.load(os.path.join(HERE,'data','relief.npz'))['h']; nz,nx=H.shape; z0=.25
    rng=np.random.default_rng(4); edge=lambda i,n:min(i,n-1-i)
    ch=rng.normal(0,1,(4,400)); ch=np.array([np.convolve(c,np.ones(9)/9,'same') for c in ch])
    for s in(1,-1):
        vs=[];uv=[]
        for j in range(nz):
            for i in range(nx):
                x=-1.5+3*i/(nx-1); z=3.2-3.2*j/(nz-1); h=.33+H[j,i]*1.0
                if i in(0,nx-1): x-=np.sign(x)*(.012+.030*abs(ch[0 if i else 1][j])); h-=.03
                if j==0: z-=.012+.035*abs(ch[2][i]); h-=.03
                if j==nz-1: h-=.02
                vs.append((20+s*x,11.5+s*min(h,.4) if 0 else 11.5-0+s*(min(h,.40)),z0+z)); uv.append((i/(nx-1),1-j/(nz-1)))
        F=[(j*nx+i,(j+1)*nx+i,(j+1)*nx+i+1,j*nx+i+1) for j in range(nz-1) for i in range(nx-1)]
        F=[f[::-1] for f in F]; p.adduv(vs,F[:] if s==1 else F,uv,'stone'); 
        if s==1: A=vs
        else: B=vs
    # close the four edges between the two carved faces
    loop=[(0,i) for i in range(nx)]+[(j,nx-1) for j in range(1,nz)]+[(nz-1,i) for i in range(nx-2,-1,-1)]+[(j,0) for j in range(nz-2,0,-1)]
    m=lambda j,i:B[j*nx+(nx-1-i)]
    vs=[A[j*nx+i] for j,i in loop]+[m(j,i) for j,i in loop]; k=len(loop); uv=[((a[0]-18.5)/3*.98,(a[1]-10.9)*.25+a[2]*.2) for a in vs]
    p.adduv(vs,[(k+t,k+(t+1)%k,(t+1)%k,t) for t in range(k)],uv,'stone_side',False)
    l=P('lift'); l.ext(oct_(20,11.5,2.35,1.15,.15),0,.25,'steel',bevel=.02,both=True); l.ext(oct_(20,11.5,2.355,1.155,.15),.10,.15,'led_blue')
    l.ext([oct_(20,11.5,1.95,.85,.12)[0],oct_(20,11.5,1.87,.77,.10)[0][::-1]],.24,.262,'led_blue',cap0=False)
    for a in(-1,1):
        for b in(-1,1): l.ext(oct_(20+a*2.05,11.5+b*.92,.10,.10,.04),.25,.33,'gold',bevel=.02,cap0=False)
def vaultkit(P):
    v=P('vault_kit')
    for a in(-1,1):
        for b in(-1,1):
            x,y=20+a*2.46,11.5+b*1.06
            v.ext([[(x+a*.0,y-.08),(x+a*.14,y-.08),(x+a*.14,y+.08),(x,y+.08),(x,y+.03),(x+a*.05,y+.03),(x+a*.05,y-.03),(x,y-.03)]],-4,-.62,'steel')
            v.ext([[(x+a*.05,y-.025),(x+a*.06,y-.025),(x+a*.06,y+.025),(x+a*.05,y+.025)]],-3.9,-.7,'led_blue')
    v.ext([oct_(20,11.5,2.62,1.42,.2)[0],oct_(20,11.5,2.42,1.22,.17)[0][::-1]],-4,-3.96,'led_blue'); 
    v.ext([oct_(20,11.5,3.0,1.8,.3)[0],oct_(20,11.5,2.62,1.42,.2)[0][::-1]],-4,-3.93,'gold',bevel=.012,cap0=False)
def panes(P): pass
ALL=[shell,window,doors,hatch,dress,desk,chair,rings,statues,tablet,vaultkit]
