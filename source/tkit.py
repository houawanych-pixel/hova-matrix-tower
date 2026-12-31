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
