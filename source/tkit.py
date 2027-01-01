# tower furniture kit. Every piece is drawn as an outline, then extruded, swept or lofted. Origin on the floor, front = +y.
from hovakit import *
import build2
XZ=lambda y=0:FR((-1,0,0),(0,0,1),(0,1,0),(0,y,0))       # draw on the front face, extrude toward +y
YZ=lambda x=0:FR((0,1,0),(0,0,1),(1,0,0),(x,0,0))         # draw the side view, extrude along x
def oc(cx,cy,hx,hy,k): return [[(cx-hx+k,cy-hy),(cx+hx-k,cy-hy),(cx+hx,cy-hy+k),(cx+hx,cy+hy-k),(cx+hx-k,cy+hy),(cx-hx+k,cy+hy),(cx-hx,cy+hy-k),(cx-hx,cy-hy+k)]]
def ng(cx,cy,r,n,a0=0): return [(cx+r*math.cos(a0+2*math.pi*i/n),cy+r*math.sin(a0+2*math.pi*i/n)) for i in range(n)]
def rr(hx,hy,r,n=3):
    o=[]
    for sx,sy,a in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(n+1): t=math.radians(a+90*i/n); o.append((sx*(hx-r)+r*math.cos(t),sy*(hy-r)+r*math.sin(t)))
    return o
def cush(p,cx,cy,hx,hy,z0,z1,mat,r=.07,tilt=0,puff=.03):  # soft cushion: rounded rows, slightly crowned
    h=z1-z0; rows=[]
    for t,ins,dz in((0,.05,0),(.12,.0,0),(.75,.0,0),(.93,.035,0),(1,.11,0)):
        rows.append([(cx+x*(1-ins/hx),cy+y*(1-ins/hy)+tilt*t,z0+h*t) for x,y in rr(hx,hy,min(r,hx*.9,hy*.9))])
    p.loft(rows,mat)
def tube_(p,pts,r,mat,n=6,closed=False):
    p.sweep([(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n)) for i in range(n)],pts,mat,smooth=True,closed=closed)
def turn(p,cx,cy,prof,mat,n=16,smooth=True): p.loft([[(cx+r*math.cos(2*math.pi*i/n),cy+r*math.sin(2*math.pi*i/n),z) for i in range(n)] for r,z in prof],mat,smooth=smooth)
def scr(p,k,cx,z0,w,h,y,flip=False):                     # picture k from the 4x4 sheet on a front face
    u0,v1=(k%4)/4,1-(k//4)/4; e=.002; u1,v0=u0+.25,v1-.25
    vs=[(cx+w/2,y,z0),(cx-w/2,y,z0),(cx-w/2,y,z0+h),(cx+w/2,y,z0+h)]
    p.adduv(vs,[(0,1,2,3)],[(u0+e,v0+e),(u1-e,v0+e),(u1-e,v1-e),(u0+e,v1-e)],'screens',False)
def monitor(p,cx,cy,z,w,k,face=-1):                       # screen facing the user at -y
    h=w*.5625; o=[(-w/2-.012,z+.10),(w/2+.012,z+.10),(w/2+.012,z+.13+h),(-w/2-.012,z+.13+h)]
    p.ext([[(cx+a,b) for a,b in o]],cy-.012,cy+.022,'dark',FR((1,0,0),(0,0,1),(0,1,0)),bevel=.008)
    u0,v1=(k%4)/4,1-(k//4)/4; u1,v0=u0+.25,v1-.25; p.adduv([(cx-w/2,cy-.014,z+.115),(cx+w/2,cy-.014,z+.115),(cx+w/2,cy-.014,z+.115+h),(cx-w/2,cy-.014,z+.115+h)],[(0,1,2,3)],[(u0+.002,v0+.002),(u1-.002,v0+.002),(u1-.002,v1-.002),(u0+.002,v1-.002)],'screens',False)
    p.ext([[(-.03+cx,z),(.03+cx,z),(.02+cx,z+.25),(-.02+cx,z+.25)]],cy+.022,cy+.045,'steel',FR((1,0,0),(0,0,1),(0,1,0))); p.ext(oc(cx,cy+.02,.13,.09,.04),z,z+.012,'steel')
def taskchair(p,cx,cy,face=1,col='leather'):
    s=face
    for i in range(5):
        a=2*math.pi*i/5+.3; u=np.array((math.cos(a),math.sin(a))); v=np.array((-u[1],u[0])); q=[u*.03+v*.03,u*.30+v*.016,u*.30-v*.016,u*.03-v*.03]; p.ext([[(cx+t[0],cy+t[1]) for t in q]],.05,.085,'steel')
    turn(p,cx,cy,[(.035,.08),(.035,.24),(.022,.25),(.022,.42)],'steel',8); cush(p,cx,cy,.25,.25,.42,.52,col,.09)
    b=[]
    for z,w,y in((.56,.17,-.23),(.66,.23,-.25),(.86,.24,-.265),(1.05,.21,-.29),(1.14,.13,-.305)): b.append([(cx+w*x,cy+s*(y+d*.035),z) for x,d in((-1,.6),(-.7,1.6),(0,.8),(.7,1.6),(1,.6),(1,-.6),(0,-1),(-1,-.6))])
    p.loft(b if s<0 else [r[::-1] for r in b],col)
    for m in(-1,1): p.ext([[(-.18,.60),(.16,.60),(.18,.625),(.16,.65),(-.18,.65)]],m*.27-.025,m*.27+.025,'dark',FR((0,s,0),(0,0,1),(1,0,0),(cx,cy,0)),bevel=.008); p.ext([[(-.02,.45),(.03,.45),(.05,.60),(-.0,.60)]],m*.265-.012,m*.265+.012,'steel',FR((0,s,0),(0,0,1),(1,0,0),(cx,cy,0)))
def book(p,x,y,z,w,h,m): p.ext(rect(x-w/2,y-.11,x+w/2,y+.09),z,z+h,m)
K={}
def piece(f): K[f.__name__]=f; return f
@piece
def sofa(p,k):
    p.ext(oc(0,-.02,1.08,.40,.05),.06,.13,'gold'); p.ext(oc(0,-.02,1.10,.42,.06),.13,.24,'walnut',bevel=.01)
    for i in(-1,0,1): cush(p,i*.62,.06,.305,.36,.24,.45,'leather',.06); cush(p,i*.62,-.30,.30,.13,.42,.80,'leather',.07,tilt=-.08)
    for m in(-1,1): cush(p,m*1.03,0,.105,.43,.13,.62,'leather',.06)
    cush(p,0,-.42,1.12,.07,.13,.72,'leather',.05)
@piece
def armchair(p,k):
    p.ext(oc(0,0,.36,.36,.06),.05,.10,'gold'); cush(p,0,.05,.27,.33,.10,.44,'leather',.07); cush(p,0,-.30,.38,.12,.10,.84,'leather',.09,tilt=-.07)
    for m in(-1,1): cush(p,m*.345,.03,.085,.36,.10,.60,'leather',.06)
@piece
def ctable(p,k):
    p.ext(oc(0,0,.75,.40,.10),.34,.385,'marble_black',bevel=.01,both=True); p.ext(oc(0,0,.70,.35,.09),.31,.34,'gold')
    for m in(-1,1): p.ext([[(-.30,.0),(-.22,.0),(-.10,.31),(-.18,.31)],] ,m*.52-.02,m*.52+.02,'gold',YZ()); p.ext([[(.30,.0),(.22,.0),(.10,.31),(.18,.31)][::-1]],m*.52-.02,m*.52+.02,'gold',YZ())
    p.ext(oc(-.25,.02,.16,.11,.02),.385,.41,'walnut'); p.ext(oc(-.24,.03,.13,.09,.01),.41,.43,'white'); turn(p,.28,0,[(.09,.385),(.12,.41),(.13,.45),(.11,.455),(.09,.42)],'gold',12)
@piece
def planter(p,k):
    p.loft([[(x,y,z) for x,y in rr(h,h,.08)] for h,z in((.27,0),(.30,.02),(.40,.62),(.42,.64),(.42,.70),(.36,.70))],'marble_black',smooth=False); p.loft([[(x,y,z) for x,y in rr(h,h,.08)] for h,z in((.405,.55),(.415,.55),(.418,.585),(.408,.585))],'gold',smooth=False,caps=False)
    p.ext([rr(.36,.36,.08)],.64,.66,'dark'); R=np.random.default_rng(5)
    for i in range(3): a=i*2.1; tube_(p,[(.05*math.cos(a),.05*math.sin(a),.6),(.10*math.cos(a),.09*math.sin(a),1.2),(.16*math.cos(a),.16*math.sin(a),1.75)],.022,'walnut',5)
    for i in range(46):                                    # long folded leaves, each its own curve
        a=i*2.39996; t=i/46; L=.42+.42*math.sin(math.pi*(t*.8+.15)); z=.95+t*1.05; b=np.array((math.cos(a),math.sin(a))); n=np.array((-b[1],b[0])); up=.55+.6*t; vs=[]
        for s in np.linspace(0,1,6):
            r=.08+L*s; h=z+up*L*s-.95*L*s*s; w=.075*math.sin(math.pi*min(1,s*.92+.06))**.8
            for m,d in((-1,.0),(0,-.022),(1,.0)): q=b*r+n*w*m; vs.append((q[0],q[1],h-d*m*m+(.018 if m else 0)))
        p.add(vs,[(j*3+c,j*3+c+1,j*3+c+4,j*3+c+3) for j in range(5) for c in(0,1)],'plant',True)
@piece
def reception(p,k):
    N=15; A=np.linspace(-.62,.62,N); arc_=lambda r,off=0:[(r*math.sin(a),r*math.cos(a)-3.55+off) for a in A]
    band=lambda r0,r1:[arc_(r1)+arc_(r0)[::-1]]
    p.ext(band(3.62,4.18),0,.08,'gold'); p.ext(band(3.60,4.22),.08,1.02,'marble_black',bevel=.015); p.ext(band(3.90,4.30),1.02,1.10,'marble_wall',bevel=.012,both=True); p.ext(band(4.215,4.235),.30,.32,'led_warm'); p.ext(band(4.215,4.24),.90,.92,'gold')
    p.ext(band(3.25,3.70),.70,.75,'walnut',bevel=.01,both=True)
    h=.34; f=FR((-1,0,0),(0,0,1),(0,1,0),(0,4.215-3.55,0)); build2.logo(p,0,.45,h,f,0,.05,mirror=False)
    for x,m in((-1.1,7),(1.1,15)): monitor(p,x,.02-.14,.75,.52,m)
    taskchair(p,-1.0,-.62,1); taskchair(p,1.0,-.62,1)
@piece
def console(p,k):
    p.ext([[(-.35,0),(.30,0),(.34,.70),(.10,.80),(-.40,.74),(-.40,.68)]],-1.95,1.95,'walnut',YZ(),bevel=.01); p.ext([[(.10,.81),(.34,.71),(.40,.78),(.36,1.02),(.16,1.06)]],-1.95,1.95,'dark',YZ(),bevel=.01)
    for i in range(4): monitor(p,-1.4+i*.93,.22,1.0,.80,(7,6,12,15)[i])
    for i in range(24): p.ext(rect(-1.7+i*.145,-.18,-1.63+i*.145,-.12),.775,.79,('led_warm','led_blue','gold')[i%3])
    taskchair(p,-.9,-.85,1); taskchair(p,.9,-.85,1)
def _screen(p,k,w=5.0):
    h=w*.5625; z=.62; p.ext([[(-w/2-.09,z-.09),(w/2+.09,z-.09),(w/2+.09,z+h+.09),(-w/2-.09,z+h+.09)]],-.02,.05,'dark',XZ(),bevel=.015); p.ext(frame(-w/2-.10,z-.10,w/2+.10,z+h+.10,.02),.03,.065,'gold',XZ()); scr(p,k,0,z,w,h,.054)
for n_ in range(16): K['screen%d'%n_]=(lambda n:(lambda p,k:_screen(p,n)))(n_)
@piece
def shelf(p,k):
    for x in(-1.17,-.39,.39,1.17): p.ext([[(-.23,0),(.22,0),(.22,2.3),(-.23,2.3)]],x-.02,x+.02,'walnut',YZ())
    R=np.random.default_rng(3); C=('dark','leather','white','gold','walnut','marble_black','fabric')
    p.ext(rect(-1.19,-.24,1.19,-.22),0,2.3,'walnut')
    for i,z in enumerate((.06,.50,.94,1.38,1.82,2.26)):
        p.ext(rect(-1.19,-.22,1.19,.22),z,z+.035,'walnut'); 
        if i: p.ext(rect(-1.15,.195,1.15,.205),z-.008,z,'led_soft')
        if i<5:
            for c in(-1,0,1):
                x=c*.78-.33; m=R.random()
                if m<.62:
                    while x<c*.78+.22: w=R.uniform(.025,.06); book(p,x+w/2,.02,z+.035,w*.94,R.uniform(.22,.34),C[R.integers(0,7)]); x+=w
                elif m<.85: p.ext(oc(c*.78,0,.24,.15,.02),z+.035,z+.27,C[R.integers(3,6)],bevel=.01)
                else: turn(p,c*.78,0,[(.05,z+.035),(.09,z+.12),(.07,z+.22),(.035,z+.27),(.05,z+.31)],'gold',12)
@piece
def bar(p,k):
    p.ext(oc(0,.62,2.6,.32,.06),0,.10,'gold'); p.ext(oc(0,.62,2.56,.29,.05),.10,1.0,'walnut'); p.ext(oc(0,.64,2.68,.38,.08),1.0,1.06,'marble_black',bevel=.012,both=True)
    for i in range(9): p.ext(frame(-2.45+i*.545,.2,-1.95+i*.545,.9,.016),.905,.915,'gold',XZ()) if 0 else p.ext(frame(-2.45+i*.545,.2,-1.96+i*.545,.9,.016),.91,.922,'gold',XZ())
    p.ext(rect(-2.6,-.42,2.6,-.10),0,.9,'walnut'); p.ext(rect(-2.6,-.44,2.6,-.08),.9,.94,'marble_black')
    for z in(1.35,1.70,2.05): p.ext(rect(-2.4,-.42,2.4,-.20),z,z+.03,'walnut'); p.ext(rect(-2.4,-.21,2.4,-.20),z-.01,z,'led_warm')
    R=np.random.default_rng(8)
    for z in(1.38,1.73):
        for i in range(17): x=-2.25+i*.28; h=R.uniform(.20,.27); turn(p,x,-.31,[(.035,z),(.036,z+h*.6),(.013,z+h*.78),(.013,z+h)],('glass_black','gold','plant','leather','white')[R.integers(0,5)],7)
    p.ext([[(-.18,.94),(.16,.94),(.16,1.02),(.02,1.04),(.02,1.24),(.16,1.26),(.16,1.36),(-.18,1.36)]],-1.6,-1.0,'steel',FR((0,1,0),(0,0,1),(1,0,0),(0,-.25,0)),bevel=.01)
    for x in(-1.9,-.95,0,.95,1.9): turn(p,x,1.28,[(.19,0),(.19,.015),(.03,.03),(.025,.68)],'gold',10); cush(p,x,1.28,.18,.18,.68,.77,'leather',.17)
@piece
def cafetable(p,k):
    turn(p,0,0,[(.24,0),(.24,.02),(.04,.05),(.035,.70),(.09,.72)],'gold',12); p.ext([ng(0,0,.42,20)],.72,.755,'marble_wall',bevel=.01,both=True)
    for m in(-1,1):
        p2=[(x,m*.62+y) for x,y in rr(.2,.2,.08)]; cush(p,0,m*.62,.21,.21,.42,.49,'fabric',.09)
        for a in(-1,1):
            for b in(-1,1): tube_(p,[(a*.15,m*.62+b*.15,.43),(a*.20,m*.62+b*.20,0)],.012,'gold',5)
        b_=[[(w*x,m*(.62+.19+d*.018),z) for x,d in((-1,0),(-.6,1.2),(.6,1.2),(1,0),(.6,-.4),(-.6,-.4))] for z,w in((.52,.17),(.66,.20),(.82,.17))]; p.loft(b_ if m<0 else [r[::-1] for r in b_],'fabric')
    turn(p,.12,.05,[(.035,.755),(.042,.84)],'white',10)
@piece
def island(p,k):
    p.ext(oc(0,0,1.18,.40,.05),0,.09,'gold'); p.ext(oc(0,0,1.15,.38,.04),.09,.86,'walnut'); p.ext(oc(0,0,1.3,.5,.06),.86,.92,'marble_wall',bevel=.012,both=True)
    for i in range(4):
        for s in(-1,1): f=FR((-s,0,0),(0,0,1),(0,s,0),(0,0,0)); p.ext(frame(-1.09+i*.55,.17,-.57+i*.55,.80,.014),.38,.39,'gold',f)
    turn(p,.6,0,[(.10,.92),(.15,.96),(.17,1.02),(.15,1.02)],'gold',12); p.ext(oc(-.4,0,.24,.17,.03),.92,.945,'walnut')
@piece
def sinks(p,k):
    p.ext(rect(-1.5,-.30,1.5,.24),.62,.80,'walnut'); p.ext(rect(-1.5,-.31,1.5,.28),.80,.86,'marble_black',bevel=.01); p.ext(rect(-1.5,-.31,1.5,-.28),.86,1.0,'marble_black'); p.ext([[(-1.45,1.12),(1.45,1.12),(1.45,2.05),(-1.45,2.05)]],-.31,-.29,'mirror',XZ()); p.ext(frame(-1.48,1.09,1.48,2.08,.03),-.31,-.275,'gold',XZ()); p.ext(rect(-1.4,-.285,1.4,-.275),2.09,2.11,'led_warm')
    for x in(-.95,0,.95): turn(p,x,.0,[(.10,.86),(.19,.93),(.215,.99),(.20,.99),(.17,.94),(.02,.90)],'white',18); tube_(p,[(x,-.24,.86),(x,-.24,1.10),(x,-.20,1.15),(x,-.08,1.15),(x,-.06,1.10)],.014,'gold',6)
@piece
def stall(p,k):
    for m in(-1,1): p.ext([[(-.86,.12),(.86,.12),(.86,2.15),(-.86,2.15)]],m*.575-.018,m*.575+.018,'walnut',YZ())
    p.ext(rect(-.59,.84,-.36,.88),.0,2.2,'marble_black'); p.ext(rect(.36,.84,.59,.88),.0,2.2,'marble_black'); p.ext([[(-.34,.12),(.34,.12),(.34,2.08),(-.34,2.08)]],.845,.875,'walnut',XZ()); p.ext(frame(-.30,.2,.30,2.0,.014),.875,.882,'gold',XZ()); p.ext(oc(-.26,.90,.015,.02,.005),.95,1.10,'gold'); p.ext(rect(-.59,.835,.59,.885),2.2,2.24,'gold')
    turn(p,0,-.32,[(.11,0),(.12,.05),(.10,.18),(.17,.33),(.20,.40),(.19,.42),(.12,.42)],'white',16); p.ext(oc(0,-.70,.21,.09,.04),.36,.80,'white',bevel=.02,both=True)
@piece
def kitchen(p,k):
    p.ext(rect(-3.2,-.32,3.2,.26),0,.09,'dark'); p.ext(rect(-3.2,-.34,3.2,.30),.09,.87,'walnut'); p.ext(rect(-3.2,-.35,3.2,.36),.87,.92,'marble_wall',bevel=.01)
    for i in range(10): p.ext(frame(-3.16+i*.635,.14,-2.57+i*.635,.82,.012),.30,.31,'gold',XZ()); p.ext(rect(-2.9+i*.635,.31,-2.83+i*.635,.335),.74,.76,'gold')
    p.ext(oc(1.5,0,.42,.24,.03),.92,.93,'glass_black'); 
    for a in(-1,1):
        for b in(-1,1): p.ext([ng(1.5+a*.2,b*.11,.085,16),ng(1.5+a*.2,b*.11,.075,16)],.93,.933,'led_warm')
    p.ext([[(-.34,1.70),(.18,1.70),(.18,1.80),(-.04,2.05),(-.04,2.75),(-.34,2.75)]],1.05,1.95,'steel',YZ(),bevel=.01)
    p.ext(oc(-1.2,0,.36,.20,.04),.915,.923,'steel'); tube_(p,[(-1.2,-.24,.92),(-1.2,-.24,1.24),(-1.2,-.16,1.32),(-1.2,-.05,1.28)],.016,'gold',6)
    for x0,x1 in((-3.2,.9),(2.1,3.2)): p.ext(rect(x0,-.34,x1,-.02),1.55,2.35,'walnut'); p.ext(rect(x0+.05,-.05,x1-.05,-.03),1.535,1.55,'led_warm')
@piece
def fridge(p,k):
    p.ext(oc(0,0,.52,.36,.02),.05,2.1,'steel',bevel=.015,both=True)
    for m in(-1,1): p.ext(rect(min(m*.012,m*.50),.10,max(m*.012,m*.50),2.05) ,.36,.385,'steel',XZ(),bevel=.008); p.ext(rect(min(m*.03,m*.055),.7,max(m*.03,m*.055),1.5),.40,.43,'gold',XZ(),bevel=.006)
@piece
def crate(p,k):
    p.ext(rect(-.54,-.54,.54,.54),.0,.10,'walnut')
    for z0,z1,h in((.10,.62,.50),(.64,1.08,.42)):
        p.ext(oc(0,0,h,h,.02),z0,z1,'cardboard',bevel=.01,both=True); p.ext(rect(-h-.002,-.05,h+.002,.05),z0+.01,z1+.002,'fabric')
@piece
def bench(p,k):
    p.ext(oc(0,0,.95,.20,.05),.10,.34,'marble_black',bevel=.012,both=True); p.ext(oc(0,0,.90,.17,.05),.0,.10,'gold'); cush(p,0,0,.96,.22,.34,.44,'leather',.06)
@piece
def stand(p,k):
    p.ext(oc(0,0,.52,.52,.14),0,.08,'marble_black',bevel=.012); p.ext(oc(0,0,.48,.48,.13),.08,.10,'led_warm'); p.ext(oc(0,0,.42,.42,.12),.08,.92,'marble_wall'); p.ext(oc(0,0,.46,.46,.13),.92,.95,'gold'); p.ext(oc(0,0,.48,.48,.13),.95,1.02,'marble_wall',bevel=.015); p.ext([ng(0,0,.30,6),ng(0,0,.27,6)],1.015,1.028,'gold')
@piece
def theater(p,k):
    cush(p,0,.04,.24,.27,.24,.46,'velvet',.07); cush(p,0,-.26,.27,.09,.24,1.05,'velvet',.08,tilt=-.10)
    for m in(-1,1): p.ext([[(-.30,0),(.24,0),(.28,.60),(.24,.66),(-.30,.66)]],m*.325-.035,m*.325+.035,'dark',YZ(),bevel=.012,both=True)
def _arcade(p,k):
    side=[(-.44,0),(.36,0),(.38,.80),(.46,.92),(.44,.99),(.14,1.10),(.02,1.62),(.30,1.70),(.32,1.96),(.20,2.02),(-.44,2.02)]
    for m in(-1,1): p.ext([side],m*.36-.018,m*.36+.018,'dark',YZ(),bevel=.006,both=True); p.sweep([(-.008,-.022),(.008,-.022),(.008,.022),(-.008,.022)],[(m*.36,y,z) for y,z in side[1:]],'led_blue' if k%2 else 'led_warm',up=(1,0,0)) 
    p.ext([[(-.42,0),(.34,0),(.36,.80),(.42,.90),(.41,.96),(.12,1.07),(0,1.60),(.27,1.69),(.29,1.94),(.18,1.99),(-.42,1.99)]],-.345,.345,'marble_black',YZ())
    u0,v1=(k%4)/4,1-(k//4)/4; u1,v0=u0+.25,v1-.25; e=.003; p.adduv([(.31,.115,1.115),(-.31,.115,1.115),(-.31,.012,1.57),(.31,.012,1.57)],[(0,1,2,3)],[(u0+e,v0+e),(u1-e,v0+e),(u1-e,v1-e),(u0+e,v1-e)],'screens',False); p.adduv([(.33,.276,1.715),(-.33,.276,1.715),(-.33,.295,1.925),(.33,.295,1.925)],[(0,1,2,3)],[(u0+e,v0+.07),(u1-e,v0+.07),(u1-e,v0+.15),(u0+e,v0+.15)],'screens',False)
    turn(p,.18,.28,[(.012,1.0),(.012,1.09),(.028,1.10),(.03,1.13),(.012,1.155)],'velvet',8)
    for i in range(6): turn(p,.02-(i%3)*.08,.30-(i//3)*.08,[(.026,.985+(i//3)*.03),(.026,1.018+(i//3)*.03),(.018,1.025+(i//3)*.03)],('led_warm','led_blue','gold')[i%3],8)
for n_ in range(16): K['arcade%d'%n_]=(lambda n:(lambda p,k:_arcade(p,n)))(n_)
@piece
def backdrop(p,k):
    pr=[(1.25,0),(-.35,0),(-.55,.05),(-.67,.18),(-.70,.4),(-.70,2.7)]; vs=[(x,y,z+.006) for x in(-2.4,2.4) for y,z in pr]; n=len(pr); p.add(vs,[(i,i+1,n+i+1,n+i) for i in range(n-1)],'white',True)
    for m in(-1,1): tube_(p,[(m*2.5,-.72,0),(m*2.5,-.72,2.8)],.02,'dark',6)
    tube_(p,[(-2.55,-.72,2.72),(2.55,-.72,2.72)],.03,'dark',6)
def legs3(p,h,r=.42):
    for i in range(3): a=i*2.0944+.5; tube_(p,[(0,0,h),(r*math.cos(a),r*math.sin(a),0)],.012,'dark',5)
@piece
def softbox(p,k):
    legs3(p,.9); tube_(p,[(0,0,.6),(0,0,1.9)],.014,'dark',6); p.loft([[(s*x,y0,1.95+s*z*.75-(y0)*.25) for x,z in((-1,-1),(1,-1),(1,1),(-1,1))] for s,y0 in((.10,-.05),(.42,.25))],'dark',smooth=False); p.add([(-.41,.255,1.58),(.41,.255,1.58),(.41,.245,2.20),(-.41,.245,2.20)],[(3,2,1,0)],'led_warm'); 
@piece
def tripod(p,k):
    legs3(p,1.25,.36); p.ext(rect(-.08,-.14,.08,.12),1.28,1.46,'dark',bevel=.012,both=True); p.loft([[(r*math.cos(t),y,1.37+r*math.sin(t)) for t in np.linspace(0,2*math.pi,12,endpoint=False)] for r,y in((.05,.12),(.06,.14),(.06,.24),(.045,.24))],'steel'); p.ext(rect(-.06,-.22,.06,-.14),1.36,1.44,'steel')
@piece
def till(p,k):
    p.ext(oc(0,0,1.3,.40,.06),0,.08,'gold'); p.ext(oc(0,0,1.27,.37,.05),.08,.98,'walnut'); p.ext(oc(0,0,1.34,.43,.07),.98,1.04,'marble_black',bevel=.012,both=True); monitor(p,-.6,.05,1.04,.42,15); f=XZ(.37); build2.logo(p,0,.40,.30,f,0,.03)
def _work(p,k):
    p.ext([[(-.80,-.38),(.80,-.38),(.80,.34),(.74,.40),(-.74,.40),(-.80,.34)]],.70,.745,'walnut',bevel=.008,both=True); p.ext(rect(-.78,.36,.78,.375),.68,.70,'led_soft')
    for m in(-1,1): p.ext([[(-.34,0),(-.28,0),(-.24,.66),(.24,.66),(.28,0),(.34,0),(.30,.70),(-.30,.70)]],m*.70-.02,m*.70+.02,'gold',YZ())
    monitor(p,-.33,.18,.745,.60,k); monitor(p,.33,.18,.745,.60,(k+4)%16 if k<3 else 15); p.ext(oc(0,-.12,.22,.07,.01),.745,.762,'dark'); p.ext(oc(.32,-.12,.03,.05,.012),.745,.77,'dark'); turn(p,-.62,-.12,[(.035,.745),(.042,.83)],'white',10); p.ext(rect(.48,-.33,.76,-.05),.10,.62,'walnut') if 0 else None
    taskchair(p,0,-.78,1)
for n_ in range(3): K['work%d'%n_]=(lambda n:(lambda p,k:_work(p,n)))(n_)
@piece
def execdesk(p,k):
    p.ext(oc(0,0,1.18,.46,.12),.72,.80,'marble_black',bevel=.014,both=True); p.ext(oc(0,0,1.12,.42,.11),.69,.72,'gold')
    for m in(-1,1): p.ext(oc(m*.80,0,.28,.38,.05),.03,.69,'walnut'); p.ext(oc(m*.80,0,.25,.35,.05),0,.03,'gold'); p.ext(frame(m*.80-.22,.12,m*.80+.22,.62,.014),.38,.39,'gold',XZ())
    p.ext(rect(-.55,.28,.55,.32),.12,.69,'walnut'); monitor(p,-.35,.12,.80,.62,15); p.ext(oc(.55,-.05,.17,.12,.01),.80,.82,'leather'); turn(p,.9,.2,[(.07,.80),(.07,.82),(.015,.83),(.015,1.05),(.11,1.06),(.07,1.22)],'gold',12); taskchair(p,0,-.86,1)
@piece
def conf(p,k):
    p.ext([[(-.55,-2.05),(.55,-2.05),(.72,-1.2),(.76,0),(.72,1.2),(.55,2.05),(-.55,2.05),(-.72,1.2),(-.76,0),(-.72,-1.2)]],.70,.76,'marble_black',bevel=.014,both=True); p.ext([[(-.50,-1.98),(.50,-1.98),(.66,-1.2),(.70,0),(.66,1.2),(.50,1.98),(-.50,1.98),(-.66,1.2),(-.70,0),(-.66,-1.2)]],.67,.70,'gold')
    for y in(-1.1,1.1): p.ext(oc(0,y,.34,.24,.10),0,.05,'gold'); p.ext(oc(0,y,.28,.18,.08),.05,.67,'walnut')
    p.ext(oc(0,0,.10,1.7,.04),.758,.766,'walnut')
    for m in(-1,1):
        for y in(-1.45,-.48,.48,1.45):
            q=Part('t'); taskchair(q,0,0,1); a=math.radians(90*m); ca,sa=math.cos(a),math.sin(a); _merge(p,q,lambda v:(m*1.12+v[0]*ca-v[1]*sa,y+v[0]*sa+v[1]*ca,v[2]))
        q=Part('t'); taskchair(q,0,0,1); s=-m; _merge(p,q,lambda v:(v[0]*s,m*2.42+v[1]*s,v[2]))
def _merge(p,q,f):
    b=len(p.v); p.v.extend(f(v) for v in q.v)
    for fc,m,s in zip(q.f,q.m,q.smooth): p.f.append(tuple(i+b for i in fc)); p.m.append(p.mi(q.mats[m])); p.smooth.append(s)
    for i,t in q.uv.items(): p.uv[i+b]=t
@piece
def mixer(p,k):
    p.ext([[(-.42,.62),(.40,.62),(.46,.70),(.44,.98),(.20,1.0),(-.40,.76)]],-1.35,1.35,'walnut',YZ(),bevel=.012,both=True); p.add([(-1.30,-.385,.775),(1.30,-.385,.775),(1.30,.185,1.005),(-1.30,.185,1.005)],[(0,1,2,3)],'dark')
    for m in(-1,1): p.ext([[(-.30,0),(.28,0),(.36,.62),(-.36,.62)]],m*1.1-.05,m*1.1+.05,'walnut',YZ())
    for i in range(30):
        x=-1.22+i*.084
        for j,(t,mm) in enumerate(((.18+.35*abs(math.sin(i*1.7)),'white'),(.62,'gold'),(.74,'led_blue'),(.86,'led_warm'))): y=-.385+.57*t; z=.775+.23*t; p.ext(rect(x-.018,y-.022,x+.018,y+.022),z,z+(.026 if j<2 else .012),mm)
    for x in(-.85,.85): monitor(p,x,.32,1.0,.62,14)
    taskchair(p,0,-.85,1)
@piece
def speaker(p,k):
    p.ext(oc(0,0,.10,.10,.02),.02,.62,'dark'); p.ext(oc(0,0,.24,.20,.03),0,.03,'gold'); p.ext(oc(0,0,.23,.21,.04),.62,1.42,'walnut',bevel=.015,both=True)
    for z,r in((.86,.16),(1.20,.08)): p.loft([[(q*math.cos(t),y,z+q*math.sin(t)) for t in np.linspace(0,2*math.pi,18,endpoint=False)] for q,y in((r,.215),(r*.92,.232),(r*.80,.215),(r*.35,.185),(r*.12,.20))][::1],'dark'); p.loft([[(q*math.cos(t),y,z+q*math.sin(t)) for t in np.linspace(0,2*math.pi,18,endpoint=False)] for q,y in((r*1.10,.212),(r*1.10,.225),(r,.228))],'gold')
@piece
def rack(p,k):
    p.ext(oc(0,0,.40,.47,.02),0,2.15,'dark'); p.ext(frame(-.39,.04,.39,2.12,.025),.47,.49,'steel',XZ()); R=np.random.default_rng(2)
    for i in range(19):
        z=.10+i*.105; p.ext(rect(-.35,z,.35,z+.085),.47,.482,'steel' if i%4 else 'marble_black',XZ())
        for j in range(6): 
            if R.random()<.8: x=-.30+j*.035; p.ext(rect(x,z+.03,x+.014,z+.046),.482,.487,'led_blue' if R.random()<.75 else 'led_warm',XZ())
@piece
def easel(p,k):
    for x in(-.32,.32): tube_(p,[(x,.12,0),(x*.35,-.10,1.85)],.018,'walnut',5)
    tube_(p,[(0,-.42,0),(0,-.10,1.75)],.018,'walnut',5); p.ext(rect(-.42,.07,.42,.15),.72,.75,'walnut'); u0,v1=(5%4)/4,1-(5//4)/4
    p.ext([[(-.45,.76),(.45,.76),(.45,1.40),(-.45,1.40)]],.02,.05,'white',FR((-1,0,0),(0,-.11,.994),(0,.994,.11),(0,.12,0))); k=1; u0,v1=.25,1; p.adduv([(.42,.095,.79),(-.42,.095,.79),(-.42,.022,1.36),(.42,.022,1.36)],[(0,1,2,3)],[(.25,.75),(.5,.75),(.5,1),(.25,1)],'screens',False)
@piece
def truss(p,k):
    S=2.9
    for a in(-1,1):
        for b in(-1,1):
            for i,j in((-1,-1),(1,-1),(1,1),(-1,1)): tube_(p,[(a*S+i*.11,b*S+j*.11,0),(a*S+i*.11,b*S+j*.11,3.2)],.02,'steel',5)
            for q in range(9): z=.1+q*.35; tube_(p,[(a*S-.11,b*S-.11,z),(a*S+.11,b*S-.11,z+.35)],.009,'steel',4); tube_(p,[(a*S+.11,b*S+.11,z),(a*S-.11,b*S+.11,z+.35)],.009,'steel',4)
            p.ext(oc(a*S,b*S,.2,.2,.05),0,.03,'dark')
    for z in(3.0,3.2):
        for o in(-.11,.11):
            for a in(-1,1): tube_(p,[(a*S+o,-S,z),(a*S+o,S,z)],.02,'steel',5); tube_(p,[(-S,a*S+o,z),(S,a*S+o,z)],.02,'steel',5)
    for a in(-1,0,1):
        for b in(-1,1): p.ext(rect(a*2.2-.07,b*(S-.16)-.09,a*2.2+.07,b*(S-.16)+.09),2.80,2.94,'dark',bevel=.012); p.ext([ng(a*2.2,b*(S-.18),.05,12)],2.785,2.80,'led_blue'); p.ext(rect(b*(S-.16)-.09,a*2.2-.07,b*(S-.16)+.09,a*2.2+.07),2.80,2.94,'dark',bevel=.012)
    p.ext(oc(0,0,2.5,2.5,.2),.0,.012,'fabric')
    for i in(-2,-1,0,1,2): p.ext(rect(i*.95-.01,-2.4,i*.95+.01,2.4),.012,.014,'gold'); p.ext(rect(-2.4,i*.95-.01,2.4,i*.95+.01),.012,.014,'gold')
@piece
def goldrack(p,k):
    for x in(-1.0,1.0): p.ext([[(-.30,0),(.28,0),(.28,2.2),(-.30,2.2)]],x-.03,x+.03,'dark',YZ())
    for z in(.12,.62,1.12,1.62,2.12): p.ext(rect(-1.0,-.30,1.0,.28),z,z+.04,'steel'); p.ext(rect(-.97,.275,.97,.285),z-.006,z+.03,'led_warm') if z>.2 else None
    for z in(.16,.66,1.16,1.66):
        for i in range(6):
            for j in range(2):
                for q in range(3 if (i+j)%3 else 2):
                    x=-.80+i*.32+(q%2)*.02; y=-.14+j*.26; h=.075; z0=z+q*h; p.loft([[(x+a*.125,y+b*.055,z0) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(x+a*.105,y+b*.040,z0+h-.004) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]],'gold',smooth=False)
@piece
def case(p,k):
    p.ext(oc(0,0,.72,.36,.05),0,.08,'gold'); p.ext(oc(0,0,.69,.34,.05),.08,.86,'walnut'); p.ext(oc(0,0,.74,.38,.05),.86,.90,'marble_black',bevel=.008); p.ext(oc(0,0,.70,.34,.04),.90,1.52,'clear',cap0=False); p.ext(oc(0,0,.72,.36,.05),1.52,1.55,'gold')
    turn(p,-.32,0,[(.10,.90),(.10,.94),(.03,.97),(.03,1.05),(.13,1.18),(.15,1.32),(.135,1.32),(.05,1.14)],'gold',16); p.loft([[(.0+r*math.cos(t),r*math.sin(t),z) for t in np.arange(6)*math.pi/3] for r,z in((.10,.90),(.10,.95),(.02,.98),(.11,1.20),(.0+.01,1.40))],'gold',smooth=False); turn(p,.34,0,[(.09,.90),(.09,.94),(.02,.96),(.02,1.10),(.10,1.16),(.12,1.24),(.09,1.34),(.02,1.38)],'steel',14)
    for m in(-1,1): tube_(p,[(-.32+m*.14,0,1.30),(-.32+m*.21,0,1.26),(-.32+m*.19,0,1.16),(-.32+m*.10,0,1.12)],.012,'gold',5)
@piece
def barcab(p,k):
    p.ext(rect(-1.18,-.28,1.18,.26),0,.07,'gold'); p.ext(rect(-1.2,-.30,1.2,.28),.07,.86,'walnut'); p.ext(rect(-1.23,-.30,1.23,.32),.86,.91,'marble_black',bevel=.01)
    for i in range(4): p.ext(frame(-1.16+i*.585,.13,-.60+i*.585,.80,.014),.28,.29,'gold',XZ()); p.ext(rect(-.64+i*.585-.03,.29,-.62+i*.585,.32),.40,.55,'gold')
    turn(p,-.7,0,[(.06,.91),(.09,.97),(.08,1.08),(.025,1.15),(.03,1.20)],'gold',14); turn(p,.75,.02,[(.10,.91),(.10,.925),(.012,.94),(.012,1.22),(.15,1.24),(.09,1.42)],'gold',14); p.ext(oc(.15,0,.22,.14,.02),.91,.93,'walnut')
    for i in range(4): turn(p,.04+i*.075,.02,[(.028,.93),(.034,1.02)],'clear',8)
# doors, lift doors, lift cabin
@piece
def door_wood(p,k):
    p.ext(rect(-.485,.01,.485,2.08),-.03,.03,'walnut',XZ(),bevel=.005,both=True)
    for s in(-1,1):
        f=FR((-s,0,0),(0,0,1),(0,s,0)); p.ext(frame(-.40,.12,.40,1.98,.02),.03,.038,'gold',f); p.ext(oc(.36,1.05,.016,.22,.008),.06,.085,'gold',f); p.ext(rect(.35,.90,.37,.93),.03,.06,'gold',f); p.ext(rect(.35,1.17,.37,1.20),.03,.06,'gold',f)
@piece
def door_glass(p,k):
    p.ext(rect(-.485,.01,.485,2.08),-.025,.025,'glass_black',XZ(),bevel=.004,both=True)
    for s in(-1,1): f=FR((-s,0,0),(0,0,1),(0,s,0)); p.ext(frame(-.40,.12,.40,1.98,.02),.025,.032,'gold',f); p.ext(oc(.36,1.05,.016,.22,.008),.055,.08,'gold',f); p.ext(rect(.35,.90,.37,.93),.025,.055,'gold',f); p.ext(rect(.35,1.17,.37,1.20),.025,.055,'gold',f)
@piece
def door_main(p,k):                                       # one leaf, 2 m, meets its mirror twin at x=0 edge
    p.ext(rect(.006,.01,1.97,2.77),-.04,.04,'walnut',XZ(),bevel=.006,both=True) if 0 else p.ext(rect(-1.97,.01,-.006,2.77),-.04,.04,'walnut',XZ(),bevel=.006,both=True)
    for s in(-1,1):
        f=FR((-1,0,0),(0,0,1),(0,1,0)) if s>0 else FR((-1,0,0),(0,0,1),(0,-1,0)); p.ext(frame(-1.90,.10,-.08,2.68,.022),.04,.052,'gold',f); p.ext(frame(-1.77,.30,-.21,1.10,.014),.04,.05,'gold',f); p.ext(frame(-1.77,1.25,-.21,2.50,.014),.04,.05,'gold',f); p.ext(oc(-.13,1.40,.018,.45,.01),.075,.11,'gold',f)
        for z in(1.0,1.78): p.ext(rect(-.142,z,-.118,z+.04),.04,.08,'gold',f)
@piece
def door_lift(p,k):                                       # one leaf, 0.6 m
    p.ext(rect(-.598,.0,-.003,2.09),-.02,.02,'gold',XZ(),bevel=.004,both=True)
    for s in(-1,1):
        f=FR((-1,0,0),(0,0,1),(0,s,0))
        for i in range(4): p.ext(rect(-.52+i*.13,.12,-.50+i*.13,1.97),.02,.026,'dark',f)

# ---------- club floor, after the owner's photos ----------
def pic(p,mat,cx,z0,w,h,y,cut=0):                        # a picture on a front face, corners cut like the golf screen
    P=[(w/2,0),(w/2,h-cut),(w/2-cut,h),(-w/2+cut,h),(-w/2,h-cut),(-w/2,0)] if cut else [(w/2,0),(w/2,h),(-w/2,h),(-w/2,0)]
    p.adduv([(cx+a,y,z0+b) for a,b in P],[tuple(range(len(P)))],[(.5-a/w,b/h) for a,b in P],mat,False)
@piece
def lounger(p,k):
    prof=[(-.95,.34),(.10,.34),(.62,.60),(1.0,.86),(1.03,.80),(.66,.52),(.14,.27),(-.95,.27)]; fr=YZ(0); fr=FR((0,-1,0),(0,0,1),(1,0,0))
    p.ext([prof],-.33,.33,'cedar',fr,bevel=.01,both=True); p.ext([[(-.93,.34),(.10,.34),(.62,.60),(.98,.85),(.94,.92),(.58,.68),(.06,.42),(-.93,.42)]],-.30,.30,'white',fr,bevel=.02,both=True)
    for x in(-.28,.28):
        for y in(-.45,.80): p.ext([[(x-.03,y-.03),(x+.03,y-.03),(x+.03,y+.03),(x-.03,y+.03)]],0,.28,'gold')
    cush(p,0,-.82,.24,.10,.90,1.00,'fabric',.05); p.loft([[(.0+.27*x,.70+.16*y,z) for x,y in rr(1,1,.3)] for z in(.42,.50,.52)],'fabric')
@piece
def jacuzzi(p,k):                                         # raised slate deck, cedar front, eight-sided tub with seats
    T=[ng(0,0,2.15,8,math.pi/8)]; W=oc(0,0,4.0,3.3,.5)[0]
    p.ext([W,T[0][::-1]],0,.62,'cedar',cap1=False); p.ext([oc(0,0,4.06,3.36,.5)[0],T[0][::-1]],.62,.68,'slate',bevel=.012)
    for a,b,z in((4.35,3.65,.22),(4.2,3.5,.44)): p.ext([oc(0,0,a+.25,b+.25,.6)[0],oc(0,0,4.0,3.3,.5)[0][::-1]],z-.22 if z<.3 else .22,z,'slate') if z<.3 else None
    R=[(2.15,.66),(2.13,.60),(2.10,.18),(1.55,.16),(1.50,-.02),(1.0,-.02)]
    p.loft([[(r*math.cos(math.pi/8+math.pi/4*i),r*math.sin(math.pi/8+math.pi/4*i),max(z,.02)) for i in range(8)][::-1] for r,z in R],'mosaic',caps=False,smooth=False); p.ext([ng(0,0,1.02,8,math.pi/8)],.0,.02,'mosaic')
    p.ext([ng(0,0,2.14,8,math.pi/8)],.565,.57,'water',cap0=False); p.ext([ng(0,0,2.13,8,math.pi/8),ng(0,0,2.06,8,math.pi/8)],.50,.52,'glow'); p.ext([ng(0,0,2.26,8,math.pi/8),ng(0,0,2.15,8,math.pi/8)],.68,.70,'gold',bevel=.008)
    for m in(-1,1): tube_(p,[(m*.45,-2.5,.68),(m*.45,-2.5,1.45),(m*.45,-2.2,1.55),(m*.45,-1.9,1.2),(m*.45,-1.8,.45)],.022,'gold',8)
    for i,(x,y) in enumerate(((3.3,2.5),(-3.3,2.5),(3.3,-2.5),(-3.3,-2.5))): cush(p,x,y,.22,.15,.68,.84,'white',.05); cush(p,x,y,.20,.14,.84,.96,'fabric',.05)
@piece
def sauna(p,k):
    for z0,z1,y0,y1 in((.0,.45,-.1,.5),(.45,.92,-.65,-.1)): 
        for i in range(4): p.ext(rect(-1.6,y0+.02+i*(y1-y0)/4,1.6,y0+(i+1)*(y1-y0)/4-.01),z1-.05,z1,'cedar',bevel=.006)
        for x in(-1.5,0,1.5): p.ext(rect(x-.04,y0+.05,x+.04,y1-.05),z0,z1-.05,'cedar')
    p.ext(rect(-1.6,-.72,1.6,-.69),.92,1.9,'cedar'); cush(p,-1.1,-.38,.24,.18,.92,1.02,'white',.05)
@piece
def cinema(p,k):                                          # the big screen, red panels and speakers from the photo
    pic(p,'video',0,1.5,10.4,5.0,.20); p.ext([[(-5.45,1.25),(5.45,1.25),(5.45,6.75),(-5.45,6.75)],[(-5.2,1.5),(-5.2,6.5),(5.2,6.5),(5.2,1.5)]],.02,.26,'dark',XZ(),bevel=.03); p.ext([rect(-5.56,1.14,5.56,6.86)[0],rect(-5.50,1.20,5.50,6.80)[0][::-1]],.02,.06,'led_blue',XZ())
    p.ext(oc(0,.75,6.4,.75,.4),0,.34,'dark',bevel=.02); p.ext([oc(0,.75,6.42,.77,.4)[0],oc(0,.75,6.36,.71,.4)[0][::-1]],.30,.32,'led_warm')
    for m in(-1,1):
        p.ext(oc(m*6.5,3.6,.72,2.6,.12),.02,.12,'velvet',XZ(),bevel=.03); p.ext(oc(m*6.5,3.6,.80,2.68,.15),.01,.05,'gold',XZ())
        for q in(1.6,3.2,4.8): p.ext(oc(m*q,.78,.56,.26,.06),.03,.07,'velvet',XZ(),bevel=.015)
        p.ext(oc(m*5.95,.78,.26,.24,.05),.34,1.9,'dark',bevel=.02); turn(p,m*5.95,.78,[(.2,1.9),(.1,1.96)],'dark',16)
@piece
def recliner(p,k):                                        # wide black home-theater chair, pairs make a row
    cush(p,0,.10,.30,.34,.20,.50,'leather',.08); cush(p,0,.56,.28,.16,.16,.42,'leather',.07); cush(p,0,-.32,.33,.13,.24,1.14,'leather',.10,tilt=-.16); cush(p,0,-.47,.24,.08,1.0,1.24,'leather',.07)
    for m in(-1,1): cush(p,m*.43,.06,.11,.48,.06,.66,'leather',.06); turn(p,m*.43,.36,[(.055,.655),(.055,.675),(.042,.675),(.040,.60)],'silver',12)
    p.ext(oc(0,.02,.5,.46,.06),0,.08,'dark'); p.ext(rect(-.30,.50,.30,.52),.05,.065,'led_blue')
@piece
def golfscreen(p,k):
    pic(p,'golfpic',0,.10,8.4,5.0,.55,.55); p.ext([[(-5.4,0),(5.4,0),(5.4,6.6),(-5.4,6.6)],[(-4.2,.10),(-4.2,4.55),(-3.65,5.10),(3.65,5.10),(4.2,4.55),(4.2,.10)]],.02,.60,'dark',XZ())
    for m in(-1,1):
        for i in range(9): y=.6+i*.36; p.loft([[(m*(5.25+.07*math.cos(a*math.pi/4)),y+.18*math.sin(a*math.pi/4)+.0,z) for a in range(8)] for z in(.02,6.5)],'dark')
@piece
def teemat(p,k):
    p.ext(rect(-2.8,-1.0,2.8,1.0),0,.035,'turf',bevel=.01); p.ext([rect(-2.9,-1.1,2.9,1.1)[0],rect(-2.8,-1.0,2.8,1.0)[0][::-1]],0,.045,'gold')
    for x,y in((0,.3),(.9,-.5),(1.05,-.42),(.95,-.62),(1.12,-.6)): turn(p,x,y,[(.004,.036),(.017,.044),(.0215,.0575),(.017,.071),(.004,.079)],'white',8)
    turn(p,-.05,.3,[(.006,.035),(.014,.06)],'velvet',6)
def club(p,x,y,z,L,kind,s=1):                             # shaft, grip and a shaped head
    tube_(p,[(x,y,z),(x,y-.05,z+L)],.007,'silver',5); tube_(p,[(x,y,z-.01),(x,y-.012,z+.26)],.013,'dark',6)
    t=z+L
    if kind: p.loft([[(x+s*(.01+.055*a*k_),y-.05+.045*b*k_,t+dz) for a,b in((-.3,-1),(1,-.9),(1.5,0),(1,.9),(-.3,1),(-.6,0))] for k_,dz in((.7,-.01),(1,.015),(.85,.04),(.4,.052))],'dark' if kind>1 else 'silver')
    else: p.loft([[(x+s*a,y-.05+b,t+c) for a,b,c in((-.01,-.006,-.01),(.075,-.008,-.012),(.085,-.006,.045),(.0,-.004,.02))],[(x+s*a,y-.05+b,t+c) for a,b,c in((-.01,.010,-.01),(.075,.014,-.012),(.085,.004,.045),(.0,.004,.02))]],'silver',smooth=False)
@piece
def clubwall(p,k):                                        # slat wall with two full rows of clubs
    p.ext(rect(-2.6,.25,2.6,2.75),.0,.05,'walnut',XZ()); p.ext([rect(-2.66,.19,2.66,2.81)[0],rect(-2.6,.25,2.6,2.75)[0][::-1]],0,.07,'gold',XZ())
    for i in range(12): p.ext(rect(-2.58,.30+i*.2,2.58,.44+i*.2),.05,.062,'cedar',XZ())
    for z0,y,L in((.35,.55,.92),(1.45,.28,.90)):
        p.ext([[(-2.55,y-.16),(2.55,y-.16),(2.55,y+.02),(-2.55,y+.02)]],z0+L-.10,z0+L-.07,'dark',bevel=.006)
        for i in range(30): club(p,-2.45+i*.169,y,z0,L,(0,0,0,1,0,2)[(i+int(z0*3))%6],1)
    p.ext(rect(-2.6,2.72,2.6,2.75),.06,.12,'led_warm',XZ())
@piece
def golfbag(p,k):
    p.loft([[(r*x,r*.85*y,z) for x,y in rr(1,1,.6)] for r,z in((.15,0),(.17,.05),(.155,.45),(.165,.80),(.185,.88))],'leather',caps=True); p.loft([[(.19*x,.16*y,z) for x,y in rr(1,1,.6)] for z in(.84,.90)],'velvet'); cush(p,0,.16,.11,.05,.18,.55,'velvet',.03)
    for i,(x,y,q) in enumerate(((-.08,-.05,2),(0,-.08,1),(.08,-.04,2),(-.05,.05,0),(.05,.06,0),(.0,.0,1))): club(p,x,y,.55,.62+.05*(i%3),q,1 if i%2 else -1)
@piece
def putting(p,k):                                         # a little putting green to play on
    q=[(2.3*math.cos(t)*(1+.18*math.cos(2*t+.6)),1.25*math.sin(t)*(1+.16*math.cos(3*t))) for t in np.linspace(0,2*math.pi,40,endpoint=False)]; s=lambda k_:[(x*k_,y*k_) for x,y in q]
    p.ext([s(1.12)],0,.06,'turf',bevel=.02); p.ext([s(1.0)],.06,.085,'turf',bevel=.01); p.ext([ng(1.1,.1,.075,14),ng(1.1,.1,.058,14)],.085,.090,'white'); p.ext([ng(1.1,.1,.058,14)],.084,.087,'dark'); tube_(p,[(1.1,.1,.08),(1.1,.1,1.55)],.010,'white',6); p.ext([[(1.1,1.2),(1.1,1.53),(1.52,1.37)]],.095,.105,'velvet',FR((1,0,0),(0,0,1),(0,1,0)))
    for x,y in((-1.2,-.1),(-1.0,.2),(-1.4,.25)): turn(p,x,y,[(.004,.086),(.0215,.1075),(.004,.129)],'white',8)
@piece
def chefrange(p,k):                                       # the long steel range with red knobs and its hood
    p.ext(rect(-2.6,-.42,2.6,.36),.0,.10,'dark'); p.ext([[(-.42,.10),(.38,.10),(.38,.66),(.46,.74),(.46,.90),(-.42,.90)]],-2.6,2.6,'silver',YZ(),bevel=.008,both=True); p.ext(rect(-3.0,.90,3.0,3.3),-.44,-.42,'silver',FR((-1,0,0),(0,0,1),(0,1,0)))
    for i in range(4): p.ext(oc(-1.95+i*1.3,.36,.56,.22,.03),.38,.395,'glass_black',XZ(),bevel=.005); tube_(p,[(-2.4+i*1.3,.47,.60),(-1.5+i*1.3,.47,.60)],.014,'silver',6)
    for i in range(16): x=-2.42+i*.322; p.loft([[(x+r*math.cos(a*math.pi/5),y,.82+r*math.sin(a*math.pi/5)) for a in range(10)] for r,y in((.034,.455),(.030,.49),(.018,.497))],'ruby')
    for i in range(7):
        for y in(-.18,.16):
            x=-2.25+i*.75; p.ext([ng(x,y,.10,12),ng(x,y,.06,12)],.90,.925,'dark')
            for a in(0,math.pi/2): u=np.array((math.cos(a),math.sin(a))); v=np.array((-u[1],u[0])); p.ext([[tuple(np.array((x,y))+u*s*.17+v*t*.010) for s,t in((-1,-1),(1,-1),(1,1),(-1,1))]],.925,.945,'dark')
    p.ext([[(-.44,2.55),(.62,2.55),(.62,2.75),(.10,3.45),(-.44,3.45)]],-2.9,2.9,'silver',YZ(),bevel=.015,both=True); p.ext(rect(-.35,-.3,.35,.5) if 0 else rect(-2.7,-.30,2.7,.50),2.535,2.55,'led_warm'); p.ext(rect(-.55,-.44,.55,.0),3.45,7.6,'silver',bevel=.01)
    for x,y,r,h in((1.5,0,.24,.34),(-.75,.1,.17,.22)): turn(p,x,y,[(r,.945),(r,.945+h),(r*1.05,.95+h),(r*.98,.96+h),(r*.3,.985+h),(.03,.99+h),(.035,1.03+h),(.01,1.04+h)],'silver',20); [tube_(p,[(x+m*r,y-.05,.90+h),(x+m*(r+.06),y,.91+h),(x+m*r,y+.05,.90+h)],.010,'silver',5) for m in(-1,1)]
    tube_(p,[(0,-.40,1.5),(0,-.20,1.5),(.35,-.10,1.5),(.35,-.10,1.42)],.018,'dark',6)
@piece
def chefisland(p,k):
    p.ext(rect(-2.5,-.62,2.5,.62),0,.10,'dark'); p.ext(rect(-2.55,-.66,2.55,.66),.10,.88,'walnut'); p.ext(oc(0,0,2.72,.84,.04),.88,.94,'marble_wall',bevel=.012,both=True)
    for s in(-1,1):
        f=FR((-s,0,0),(0,0,1),(0,s,0))
        for i in range(7): x=-2.5+i*.715; p.ext(frame(x+.02,.14,x+.695,.84,.03),.66,.668,'dark',f); p.ext(rect(x+.60,.55,x+.62,.78),.668,.69,'gold',f)
    p.ext(oc(-.6,.1,.40,.24,.04),.935,.944,'silver'); tube_(p,[(-.6,-.24,.94),(-.6,-.24,1.34),(-.6,-.12,1.42),(-.6,.02,1.30)],.018,'gold',8)
    for i,x in enumerate((.5,1.1,1.7)): turn(p,x,-.05,[(.05,.94),(.19,.985),(.20,1.0),(.05,.96)],'gold',18); [turn(p,x+.07*math.cos(a),-.05+.07*math.sin(a),[(.008,.965),(.045,1.0),(.045,1.03),(.01,1.07)],('ruby','emer','gold')[i],8) for a in(0,2.1,4.2)]
    for x in(-1.8,-.6,.6,1.8):                            # glass teardrop lamps
        tube_(p,[(x,0,3.3),(x,0,7.65)],.008,'dark',5); turn(p,x,0,[(.035,3.32),(.05,3.2),(.06,2.95),(.19,2.55),(.20,2.42),(.13,2.30)],'clear',16); turn(p,x,0,[(.012,2.95),(.035,2.72),(.035,2.55),(.01,2.48)],'led_warm',8); turn(p,x,0,[(.06,7.62),(.06,7.69)],'dark',12)
    for x in(-1.9,-.95,0,.95,1.9): turn(p,x,1.22,[(.20,0),(.20,.02),(.03,.05),(.03,.62)],'gold',14); cush(p,x,1.22,.20,.19,.62,.70,'leather',.08); p.loft([[(x+a*.19,1.22+.17+b*.02+(z-.7)*.1,z) for a,b in((-1,-1),(0,0),(1,-1),(1,1),(0,2),(-1,1))] for z in(.72,.98)],'leather')
@piece
def coldroom(p,k):                                        # walk-in cooler and freezer fronts
    p.ext(rect(-1.75,0,1.75,2.75),.0,.06,'silver',XZ())
    for m in(-1,1): p.ext(rect(m*.86-.72,.06,m*.86+.72,2.35),.06,.14,'white',XZ(),bevel=.015); p.ext(rect(m*.86-.66,1.0,m*.86-.50,1.06) if m<0 else rect(m*.86+.50,1.0,m*.86+.66,1.06),.14,.22,'silver',XZ(),bevel=.01); [p.ext(rect(m*.86+(.70 if m<0 else -.74),z,m*.86+(.74 if m<0 else -.70),z+.16),.14,.17,'silver',XZ()) for z in(.4,1.9)]; p.ext(rect(m*.86-.14,2.47,m*.86+.14,2.58),.06,.08,'led_blue',XZ())
@piece
def larder(p,k):                                          # pantry shelves, full
    for x in(-1.2,1.2): p.ext(rect(x-.02,-.26,x+.02,.24),0,2.5,'walnut')
    c=['fabric','velvet','cardboard','white','gold','emer','ruby','walnut']
    for j,z in enumerate((.10,.58,1.06,1.54,2.02,2.46)):
        p.ext(rect(-1.2,-.26,1.2,.25),z,z+.03,'walnut'); p.ext(rect(-1.18,.235,1.18,.245),z-.006,z+.0,'led_warm')
        if z>2.4: continue
        for i in range(8):
            x=-1.03+i*.295; m=c[(i*3+j*5)%8]; q=(i+j)%3
            if q==0: turn(p,x,0,[(.085,z+.03),(.09,z+.05),(.09,z+.25),(.06,z+.28),(.06,z+.31),(.01,z+.315)],m,12)
            elif q==1: p.ext(oc(x,0,.115,.13,.012),z+.03,z+.03+.20+.04*(i%3),m,bevel=.008)
            else: [turn(p,x-.05+.1*a,.05-.1*b,[(.04,z+.03),(.042,z+.18),(.018,z+.24),(.018,z+.30)],m,8) for a in(0,1) for b in(0,1)]
# ---------- the treasure museum ----------
def plinth(p,w=.5,h=.95,d=None):
    d=d or w; p.ext(oc(0,0,w+.06,d+.06,.1),0,.08,'gold'); p.ext(oc(0,0,w,d,.08),.08,h-.06,'marble_black'); p.ext(oc(0,0,w+.05,d+.05,.1),h-.06,h,'marble_wall',bevel=.015); p.ext([oc(0,0,w-.02,d-.02,.07)[0],oc(0,0,w-.06,d-.06,.06)[0][::-1]],h,h+.012,'led_warm'); p.ext(rect(-.16,.45,.16,.60),d,d+.012,'gold',XZ())
def glass(p,w,d,z0,z1): p.ext(oc(0,0,w-.03,d-.03,.05),z0,z1,'clear',cap0=False); p.ext([oc(0,0,w-.02,d-.02,.05)[0],oc(0,0,w-.06,d-.06,.04)[0][::-1]],z1,z1+.03,'gold')
def blade(p,z0,L,w,t,mat,cx=0,cy=0,curve=0,up=1):         # diamond-section blade, tapering to the point
    rows=[]
    for s in(0,.06,.5,.84,.95,1.0): q=w*(1 if s<.1 else 1-.18*s if s<.9 else (1.0-s)*6+.02 if s<1 else .01); x=cx+curve*s*s; z=z0+up*L*s; rows.append([(x-q,cy,z),(x-q*.25,cy+t*(1-s*.5),z),(x+q*.25,cy+t*(1-s*.5),z),(x+q,cy,z),(x+q*.25,cy-t*(1-s*.5),z),(x-q*.25,cy-t*(1-s*.5),z)])
    p.loft(rows,mat,smooth=False)
def hilt(p,z,s,gem,cx=0,cy=0,up=1):                       # guard with curled ends, wrapped grip, pommel stone
    Z=lambda a:z+up*a*s
    p.loft([[(cx+x*s,cy+y*s,Z(h)) for x,y in((-.03,-.03),(.03,-.03),(.045,0),(.03,.03),(-.03,.03),(-.045,0))] for h in(-.05,.0)],'gold',smooth=False)
    for m in(-1,1): tube_(p,[(cx,cy,Z(-.03)),(cx+m*.10*s,cy,Z(-.03)),(cx+m*.19*s,cy,Z(.0)),(cx+m*.235*s,cy,Z(.055)),(cx+m*.215*s,cy,Z(.09))],.020*s,'gold',8)
    for i in range(7): turn(p,cx,cy,[(.017*s,Z(-.05-i*.032)),(.024*s,Z(-.062-i*.032)),(.017*s,Z(-.082-i*.032))][::up*-1 if up>0 else 1],'leather' if i%2 else 'gold',8)
    p.loft([[(cx+r*s*math.cos(a*math.pi/4),cy+r*s*math.sin(a*math.pi/4),Z(h)) for a in range(8)] for r,h in((.02,-.275),(.05,-.30),(.05,-.33),(.02,-.36))],gem,smooth=False)
def exhibit(p,n):
    if n in(0,1,2):                                       # golden swords standing point down
        plinth(p); glass(p,.5,.5,.96,2.45); p.ext(ng(0,0,.16,8) and [ng(0,0,.16,8)],.96,1.06,'gold',bevel=.02); blade(p,2.02,1.02,(.045,.07,.055)[n],.014,('gold','silver','gold')[n],curve=(0,0,.16)[n],up=-1); hilt(p,2.02,1.0,('ruby','sapph','emer')[n],up=-1)
        for i in range(5): p.ext([ng(0,.012,.012,6)],1.25+i*.14,1.255+i*.14,'ruby') if n==0 else None
    elif n==3:                                            # crown on a cushion
        plinth(p); glass(p,.5,.5,.96,1.75); cush(p,0,0,.27,.27,.97,1.12,'velvet',.1,puff=.05); q=[]
        for i in range(32): a=2*math.pi*i/32; h=.17+.10*(abs((i%8)-4)/4)**1.5; q.append((a,h))
        for r0,r1 in((.17,.158),):
            p.loft([[(r0*math.cos(a),r0*.95*math.sin(a),1.12) for a,_ in q],[((r0+.012)*math.cos(a),(r0+.012)*.95*math.sin(a),1.12+h) for a,h in q],[(r1*math.cos(a),r1*.95*math.sin(a),1.12+h) for a,h in q],[(r1*math.cos(a),r1*.95*math.sin(a),1.12) for a,_ in q]],'gold',caps=False,smooth=False)
        for i in range(8): a=math.pi/4*i; x,y=.182*math.cos(a),.173*math.sin(a); turn(p,x,y,[(.004,1.385),(.018,1.40),(.018,1.415),(.004,1.43)],('ruby','sapph','emer')[i%3],6); turn(p,.176*math.cos(a+.39),.167*math.sin(a+.39),[(.004,1.16),(.02,1.18),(.004,1.20)],('sapph','emer','ruby')[i%3],6)
    elif n==4:                                            # winged helmet
        plinth(p); glass(p,.5,.5,.96,1.95); turn(p,0,0,[(.10,.96),(.10,.99),(.03,1.02),(.03,1.10),(.10,1.16),(.145,1.22),(.17,1.36),(.16,1.50),(.10,1.60),(.02,1.64)],'gold',20); p.ext([[(-.02,1.18),(.02,1.18),(.03,1.42),(-.03,1.42)]],.14,.19,'silver',XZ()); [p.ext(oc(m*.075,1.385,.04,.016,.01),.14,.178,'dark',XZ()) for m in(-1,1)]; p.ext([[(-.20,1.50),(-.05,1.60),(.12,1.62),(.20,1.50),(.16,1.74),(-.06,1.80),(-.24,1.70)]],-.014,.014,'ruby',YZ(),bevel=.004,both=True)
        for m in(-1,1): p.ext([[(0,1.36),(.10,1.50),(.13,1.80),(.06,1.66),(.05,1.74),(.0,1.60),(-.02,1.66),(-.05,1.46)]],m*.165,m*.165+m*.02 if m>0 else m*.165+.02,'gold',YZ())
    elif n==5:                                            # chalice
        plinth(p); glass(p,.5,.5,.96,1.7); turn(p,0,0,[(.12,.96),(.125,.98),(.05,1.01),(.025,1.06),(.05,1.11),(.025,1.16),(.03,1.22),(.11,1.29),(.135,1.42),(.14,1.50),(.13,1.50),(.10,1.32),(.02,1.28)],'gold',28); [turn(p,.118*math.cos(a),.118*math.sin(a),[(.004,1.345),(.02,1.365),(.004,1.385)],('ruby','sapph','emer')[i%3],6) for i,a in enumerate(np.arange(6)*math.pi/3)]
    elif n==6:                                            # painted vase, lion-foot stand
        plinth(p,.5,.7); turn(p,0,0,[(.14,.70),(.15,.74),(.10,.80),(.20,1.02),(.30,1.28),(.29,1.46),(.17,1.62),(.11,1.70),(.12,1.78),(.17,1.84),(.15,1.84),(.10,1.74)],'sapph',32); [turn(p,0,0,[(r+.004,z),(r+.008,z+.015),(r+.004,z+.03)],'gold',32) for r,z in((.155,.90),(.292,1.235),(.245,1.53),(.12,1.69))]; [tube_(p,[(m*.14,0,1.72),(m*.30,0,1.74),(m*.36,0,1.60),(m*.29,0,1.46)],.02,'gold',8) for m in(-1,1)]
    elif n==7:                                            # giant cut gem, floating over a ring
        plinth(p); glass(p,.5,.5,.96,1.95); turn(p,0,0,[(.20,.96),(.21,.99),(.14,1.02),(.13,1.06)],'gold',24); p.loft([[(r*math.cos(a*math.pi/4+o),r*math.sin(a*math.pi/4+o),z) for a in range(8)] for r,z,o in((.01,1.14,0),(.21,1.42,0),(.215,1.46,.39),(.13,1.55,.39))],'sapph',smooth=False)
    elif n==8:                                            # round shield on a stand
        plinth(p); glass(p,.5,.5,.96,2.05); c=(0,0,1.50); f=lambda r,y,m,n_=40:p.loft([[(q*math.cos(a),y0,1.50+q*math.sin(a)) for a in np.linspace(0,2*math.pi,n_,endpoint=False)] for q,y0 in zip(r,y)],m)
        f((.43,.44,.41,.38),(.0,.03,.05,.045),'gold'); f((.38,.25,.14),(.045,.075,.085),'emer'); f((.14,.13,.06,.01),(.085,.11,.14,.15),'gold'); [p.ext([[(a_*.14+u*math.cos(t)*.0+math.cos(t+s*.10)*r,1.50+math.sin(t+s*.10)*r) for r,s in((.15,-1.2),(.37,0),(.15,1.2))] if 0 else [(math.cos(t+s)*r,1.50+math.sin(t+s)*r) for r,s in((.15,-.22),(.37,0),(.15,.22))]],.06,.085,'gold',FR((-1,0,0),(0,0,1),(0,1,0))) for a_,u in((0,0),) for t in np.arange(8)*math.pi/4]; p.ext([[(-.12,-.20),(.12,-.20),(.06,.0),(-.06,.0)]],.96,1.10,'gold')
    elif n==9:                                            # old sun mask in gold
        plinth(p); glass(p,.5,.5,.96,2.0); m_=[(-.17,1.20),(0,1.12),(.17,1.20),(.20,1.45),(.14,1.66),(0,1.72),(-.14,1.66),(-.20,1.45)]; s_=lambda k_:[(x*k_,1.44+(z-1.44)*k_) for x,z in m_]
        p.loft([[(x,y,z) for x,z in s_(k_)][::-1] for k_,y in((1,.0),(1,.04),(.85,.11),(.5,.15))],'gold'); [p.ext([[(math.cos(t+s)*r,1.44+math.sin(t+s)*r*1.1) for r,s in((.20,-.12),(.37,0),(.20,.12))]],.0,.025,'gold',XZ()) for t in np.arange(16)*math.pi/8]; [p.ext(oc(m*.075,1.48,.042,.014,.01),.10,.135,'dark',XZ()) for m in(-1,1)]; p.ext([[(-.02,1.34),(.02,1.34),(.012,1.50),(-.012,1.50)]],.12,.185,'gold',XZ()); p.ext(oc(0,1.27,.055,.012,.008),.10,.135,'ruby',XZ()); turn(p,0,0,[(.10,.96),(.03,1.0),(.03,1.14)],'gold',12); p.ext([ng(0,1.60,.03,6)],.10,.15,'sapph',XZ())
for n_ in range(10): K['exh%d'%n_]=(lambda n:(lambda p,k:exhibit(p,n)))(n_)
@piece
def chest(p,k):                                           # open treasure chest, spilling over
    B=lambda y0,y1,x:rect(-x,y0,x,y1); p.ext([rect(-.62,-.38,.62,.38)[0],rect(-.57,-.33,.57,.33)[0][::-1]],.04,.52,'walnut'); p.ext(rect(-.6,-.36,.6,.36),.04,.08,'walnut'); a=[(-.40+.0,.52)]
    lid=[(-.40-.36*math.sin(t)-.02,.54+.36*(1-math.cos(t))+.36*0+.0) for t in np.linspace(.0,math.pi,9)]; lid=[(-.38-.30*math.sin(t),.52+.36-.36*math.cos(t)) for t in np.linspace(0,math.pi,10)]; lid2=[(-.38-.25*math.sin(t),.52+.36-.31*math.cos(t)) for t in np.linspace(math.pi,0,10)]; p.ext([lid+lid2],-.62,.62,'walnut',YZ())
    for x in(-.60,-.2,.2,.60): p.ext([[(-.395,.03),(.395,.03),(.395,.53),(.375,.53),(.375,.05),(-.375,.05),(-.375,.53),(-.395,.53)]],x-.035,x+.035,'gold',YZ()); p.ext([[(y*1.0-(.012 if i<10 else -.0),z) for i,(y,z) in enumerate(lid+lid2)]],x-.035,x+.035,'gold',YZ())
    p.ext([rect(-.64,-.40,.64,.40)[0],rect(-.57,-.33,.57,.33)[0][::-1]],.50,.53,'gold',bevel=.006); p.ext(oc(0,.42,.07,.08,.02),.38,.43,'gold',XZ(),bevel=.008); pile(p,0,0,.56,.32,.50,.20,70,7)
    for i in range(16): t=i*2.4; coin(p,.35*math.cos(t)*(1+i*.05),.58+.10*math.sin(t*1.7),.006+.004*(i%2),i*1.1,0)
def coin(p,x,y,z,a,tilt,r=.042): 
    c,s=math.cos(a),math.sin(a); R=lambda u,v,w:(x+c*u-s*(v*math.cos(tilt)-w*math.sin(tilt)),y+s*u+c*(v*math.cos(tilt)-w*math.sin(tilt)),z+v*math.sin(tilt)+w*math.cos(tilt)); p.loft([[R(q*math.cos(t),q*math.sin(t),w) for t in np.arange(8)*math.pi/4] for q,w in((r,0),(r,.008),(r*.8,.010))],'gold',smooth=False)
def pile(p,cx,cy,rx,ry,z,h,n,seed):
    r=np.random.default_rng(seed); k=24; f=lambda q:h*(1-q*q)
    p.loft([[(cx+rx*q*math.cos(t)*(1+.05*math.sin(5*t+q*9)),cy+ry*q*math.sin(t)*(1+.05*math.cos(4*t)),z+f(q)) for t in np.linspace(0,2*math.pi,k,endpoint=False)] for q in(1,.85,.65,.4,.15)],'gold',smooth=False)
    for i in range(n): q=r.random()**.5*.95; t=r.random()*6.28; coin(p,cx+rx*q*math.cos(t),cy+ry*q*math.sin(t),z+f(q)+.004,r.random()*6.28,r.uniform(-.7,.7))
    for i in range(max(3,n//14)): q=r.random()**.5*.8; t=r.random()*6.28; x,y,zz=cx+rx*q*math.cos(t),cy+ry*q*math.sin(t),z+f(q)+.02; s=r.uniform(.03,.055); p.loft([[(x+w*s*math.cos(a),y+w*s*math.sin(a),zz+v*s) for a in np.arange(6)*math.pi/3] for w,v in((.1,-1),(1,.1),(.6,.5))],('ruby','sapph','emer')[i%3],smooth=False)
@piece
def goldpile(p,k):
    p.ext(oc(0,0,1.7,1.2,.3),0,.10,'marble_black',bevel=.02); p.ext([oc(0,0,1.72,1.22,.3)[0],oc(0,0,1.66,1.16,.3)[0][::-1]],.06,.08,'led_warm'); pile(p,0,0,1.5,1.02,.10,.85,190,3)
    blade(p,.75,.9,.05,.014,'gold',cx=.25,cy=.1,curve=.10,up=1) if 0 else None; turn(p,-.7,.35,[(.09,.55),(.03,.60),(.03,.68),(.11,.78),(.13,.90),(.12,.90),(.03,.76)],'gold',16); turn(p,.8,-.2,[(.10,.50),(.16,.66),(.14,.80),(.07,.88),(.09,.94)],'sapph',20)
@piece
def armor(p,k):                                           # full suit on a stand, both hands on a great sword
    p.ext(oc(0,0,.46,.46,.12),0,.16,'marble_black',bevel=.02); p.ext([oc(0,0,.48,.48,.12)[0],oc(0,0,.42,.42,.12)[0][::-1]],.16,.175,'gold')
    for m in(-1,1):
        p.loft([[(m*.11+x*a,y*b+dy,z) for x,y in rr(1,1,.5)] for a,b,dy,z in((.055,.13,.05,.17),(.055,.12,.04,.23),(.045,.055,-.01,.30),(.058,.07,-.01,.48),(.045,.05,0,.62),(.066,.07,.02,.67),(.055,.06,0,.72),(.08,.09,0,.92),(.085,.095,0,1.02))],'silver'); p.loft([[(m*.11+x*a,y*b+.02,z) for x,y in rr(1,1,.5)] for a,b,z in((.05,.06,.63),(.072,.085,.67),(.05,.06,.71))],'gold')
        cush(p,m*.27,0,.12,.13,1.42,1.60,'gold',.08); p.loft([[(m*(.28-t*.15)+x*a,y*a+t*.22,1.46-t*.38) for x,y in rr(1,1,.5)] for t,a in((0,.058),(.5,.062),(1,.045))],'silver'); cush(p,m*.05,.27,.05,.05,1.04,1.13,'gold',.03)
    p.loft([[(x*a,y*b,z) for x,y in rr(1,1,.5)] for a,b,z in((.21,.15,.96),(.17,.125,1.06),(.155,.12,1.12),(.21,.16,1.30),(.22,.16,1.46),(.11,.10,1.58),(.07,.07,1.62))],'silver'); p.loft([[(x*a,y*b,z) for x,y in rr(1,1,.5)] for a,b,z in((.215,.155,.98),(.18,.135,1.05),(.18,.135,1.08))],'gold')
    turn(p,0,0,[(.085,1.60),(.12,1.66),(.125,1.80),(.11,1.90),(.05,1.96),(.01,1.97)],'silver',18); p.ext(oc(0,1.79,.075,.010,.006),.10,.128,'dark',XZ()); p.ext([[(-.14,1.86),(.0,1.96),(.12,1.90),(.06,2.08),(-.12,2.14),(-.26,2.02)]],-.012,.012,'velvet',YZ()); blade(p,1.10,.92,.05,.014,'silver',cy=.33,up=-1); hilt(p,1.10,.95,'ruby',cy=.33,up=-1)
@piece
def shieldwall(p,k):                                      # crossed swords behind a shield, for a wall
    p.ext(oc(0,2.2,1.05,1.05,.3),.0,.05,'velvet',XZ(),bevel=.015); p.ext([oc(0,2.2,1.12,1.12,.32)[0],oc(0,2.2,1.05,1.05,.3)[0][::-1]],0,.08,'gold',XZ(),bevel=.015)
    for m in(-1,1):
        q=Part('q'); blade(q,0,1.25,.05,.012,'gold'); hilt(q,0,1.1,'ruby' if m>0 else 'sapph'); a=m*.72; c,s=math.cos(a),math.sin(a); q.v=[(x*c+z*s-m*.50,y+.10+(.03 if m>0 else 0),2.2-x*s+z*c-.50) for x,y,z in q.v]; _merge(p,q,lambda v:v) if 0 else None; b=len(p.v); p.v+=q.v
        for f,mi,sm in zip(q.f,q.m,q.smooth): p.f.append(tuple(b+i for i in f)); p.m.append(p.mi(q.mats[mi])); p.smooth.append(sm)
    S=[(0,1.62),(.22,1.80),(.36,2.05),(.38,2.42),(.18,2.48),(0,2.56),(-.18,2.48),(-.38,2.42),(-.36,2.05),(-.22,1.80)]; t=lambda k_:[(x*k_,2.16+(z-2.16)*k_) for x,z in S]; p.loft([[(x,y,z) for x,z in t(k_)] for k_,y in((1,.13),(1.0,.17),(.9,.20))],'gold',smooth=False); p.loft([[(x,y,z) for x,z in t(k_)] for k_,y in((.9,.20),(.5,.235),(.1,.25))],'sapph',smooth=False); p.ext([ng(0,2.18,.13,6)],.22,.27,'gold',XZ(),bevel=.015)
@piece
def greatsword(p,k):                                      # the centrepiece: a golden sword twice your height, standing in rock
    r=np.random.default_rng(5); rows=[]; n=14
    for q,z in((1.75,.16),(1.6,.42),(1.15,.78),(.75,1.05),(.30,1.22)): rows.append([(q*math.cos(t)*(1+r.uniform(-.16,.16)),q*.9*math.sin(t)*(1+r.uniform(-.16,.16)),z+r.uniform(-.08,.08)) for t in np.linspace(0,2*math.pi,n,endpoint=False)])
    p.ext(oc(0,0,2.3,2.3,.6),0,.10,'marble_black',bevel=.02); p.ext([oc(0,0,2.34,2.34,.6)[0],oc(0,0,2.24,2.24,.6)[0][::-1]],.03,.05,'led_warm'); p.ext(oc(0,0,2.05,2.05,.55),.10,.20,'marble_wall',bevel=.02); p.ext([oc(0,0,2.06,2.06,.55)[0],oc(0,0,1.98,1.98,.55)[0][::-1]],.20,.215,'gold'); p.loft(rows,'slate',smooth=False)
    blade(p,5.0,4.1,.27,.065,'gold',up=-1); hilt(p,5.0,4.6,'ruby',up=-1); p.ext(oc(0,3.1,.035,1.3,.03),-.075,.075,'glow',XZ())
    for i in range(5): s=.10; p.ext([[(0,4.55-i*.62+s*1.4),(s,4.55-i*.62),(0,4.55-i*.62-s*1.4),(-s,4.55-i*.62)]],-.085,.085,'gold',XZ(),bevel=.02,both=True)
@piece
def rope(p,k):
    for x in(-.9,.9): turn(p,x,0,[(.15,0),(.15,.02),(.04,.05),(.022,.10),(.022,.88),(.045,.92),(.035,.98),(.005,1.0)],'gold',14)
    tube_(p,[(-.9+1.8*t,0,.86-.28*(1-(2*t-1)**2)) for t in np.linspace(0,1,11)],.022,'velvet',8)
