# HOVA MATRIX TOWER / BOSS FLOOR / HOVA'S OFFICE - traced from blueprint v5.1
import sys,os,json,math
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import bpy,numpy as np
import importlib,hovakit; importlib.reload(hovakit); from hovakit import *
J=json.load(open(os.path.join(HERE,'data','plan.json')))
def shell(P):
    # walls: one closed outline, three layers so the door openings get real lintels (2.1 m room doors, 2.8 m main doors)
    w=P('walls')
    w.exts(J['w1'],0,2.1,'wall'); w.exts(J['w2'],2.1,2.8,'wall'); w.exts(J['w3'],2.8,8,'wall')
    f=P('floor'); f.exts(J['slab'],-.3,-.04,'concrete')
    f.exts(J['marble'],-.04,0,'marble_white',cap0=False); f.exts(J['goldlines'],-.04,0,'gold',cap0=False)
    f.exts(J['hexborder'],-.04,0,'gold',cap0=False); f.exts(J['hexblack'],-.04,0,'marble_black',cap0=False)
    f.exts(J['landing'],-.04,0,'marble_black',cap0=False); f.exts(J['landline'],-.04,0,'gold',cap0=False)
    c=P('ceiling'); c.exts(J['ceil'],8,8.3,'plaster'); c.ext([circ2(20,8,5.9,48)],8.5,8.8,'plaster')
    c.ext([circ2(20,8,5.9,48),circ2(20,8,5.6,48)],8.3,8.5,'plaster')
    p=P('platform'); p.exts(J['platform'],0,.9,'marble_black',bevel=.012)
    for i in range(4): p.exts(J['steps'][i],0,.72-.18*i,'marble_black',bevel=.012)
    v=P('vault'); v.exts(J['vaultfloor'],-4.3,-4,'concrete'); v.exts(J['vaultwall'],-4,-.3,'concrete')
def circ2(x,y,r,n): return [p[:2] for p in circ(x,y,r,n)]
def window(P):
    A0=math.asin(10/14.5); ang=np.linspace(-A0,A0,8); g=P('window_glass'); m=P('window_frame')
    for a,b in zip(ang,ang[1:]):
        t=.15/14.5; o=arc(20,14.5,14.53,a+t,b-t,7); i=arc(20,14.5,14.47,a+t,b-t,7)
        g.ext([[p[:2] for p in o]+[p[:2] for p in i[::-1]]],.02 if 0 else 0.0,8,'window')
    for a in ang:   # 8 posts on the plan positions, own fluted profile inside the 0.2 m radius
        cx,cy=20+14.5*math.sin(a),14.5-14.5*math.cos(a); n=np.array([math.sin(a),-math.cos(a)]); t=np.array([math.cos(a),math.sin(a)])
        pr=[(-.07,-.2),(.07,-.2),(.10,-.15),(.10,-.05),(.06,-.03),(.06,.03),(.10,.05),(.10,.15),(.07,.2),(-.07,.2),(-.10,.15),(-.10,.05),(-.06,.03),(-.06,-.03),(-.10,-.05),(-.10,-.15)]
        m.ext([[tuple(np.array([cx,cy])+t*u+n*v) for u,v in pr]],0,8,'bronze')
    path=arc(20,14.5,14.5,-A0,A0,43)
    for z,h in((.9,.16),(7.78,.22)):
        m.sweep([(-.13,z),(.13,z),(.13,z+h*.6),(.07,z+h),(-.07,z+h),(-.13,z+h*.6)],path,'bronze')
LEAVES=True
def doors(P):
    d=P('doors')
    for x,y,o,w,t in J['doors']:
        H=2.8 if t=='main' else 2.1
        fr=FR((1,0,0),(0,0,1),(0,-1,0),(x,y,0)) if o=='h' else FR((0,1,0),(0,0,1),((1 if x<20 else -1),0,0),(x,y,0))
        n=2 if t=='main' else 1
        for i in range(n if LEAVES else 0):
            a=-w/2+i*w/n+.03; b=-w/2+(i+1)*w/n-.03
            if n==2: a,b=(a,-.006) if i==0 else (.006,b)
            wood='walnut' if o=='h' else 'glass_black'
            d.ext(rect(a,.01,b,H-.03),-.04,.04,wood,fr,bevel=.006,both=True)
            d.ext(frame(a+.07,.1,b-.07,H-.12,.022),.04,.052,'gold',fr,bevel=.004)
            if n==2:
                d.ext(frame(a+.2,.3,b-.2,1.1,.014),.04,.05,'gold',fr); d.ext(frame(a+.2,1.25,b-.2,H-.3,.014),.04,.05,'gold',fr)
            hx=(b-.13 if i==0 else a+.13)
            d.ext(cham(hx-.018,.85,hx+.018,.95+(.55 if n==1 else .9),.012),.075,.11,'gold',fr,bevel=.008)
            for hz in(.95,1.3 if n==1 else 1.7): d.ext(cham(hx-.012,hz,hx+.012,hz+.05,.005),.04,.08,'gold',fr)
        # rebate behind the leaf so nothing shows through round the edges
        d.ext([[(-w/2-.01,0),(-w/2-.01,H+.01),(w/2+.01,H+.01),(w/2+.01,0),(w/2-.07,0),(w/2-.07,H-.07),(-w/2+.07,H-.07),(-w/2+.07,0)]],-.12,-.041,'bronze',fr); d.ext(rect(-w/2,-.0,w/2,.014),-.15,.15,'bronze',fr)
        d.ext([[(-w/2-.1,0),(-w/2-.1,H+.1),(w/2+.1,H+.1),(w/2+.1,0),(w/2,0),(w/2,H),(-w/2,H),(-w/2,0)]],.15,.19,'gold',fr,bevel=.012)
def hatch(P):
    for k in 'LR':
        l=P('hatch_'+k); q=J['leaf'+k]; X=-1 if k=='L' else 1
        l.exts(q['blk'],-.05,0,'marble_black',cap0=False); l.exts(q['let'],-.05,0.0,'gold',cap0=False); l.exts(q['rim'],-.05,0,'gold',cap0=False)
        a,b=(17.5,20) if k=='L' else (20,22.5); e=.012
        l.ext(rect(a+e,10.25+e,b-e,12.75-e),-.12,-.05,'steel')
        for y in(10.6,11.4,12.2): l.ext(cham(a+.15,y-.06,b-.15,y+.06,.03),-.2,-.12,'steel',bevel=.02) if 0 else l.ext(cham(a+.15,y-.06,b-.15,y+.06,.03),-.2,-.12,'steel')
