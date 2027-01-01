# tower floors: walls, panelling, glass skin, floors, ceilings, atrium, stairs, lifts
from tkit import *
from build2 import oct_
import build2
TJ=json.load(open(os.path.join(HERE if 'HERE' in globals() else os.path.dirname(os.path.abspath(__file__)),'data','tower.json'))) if 0 else __import__('json').load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'data','tower.json')))
WALL={'lobby':'marble_wall','road':'marble_wall','core':'marble_black','work':'walnut','room':'walnut','svc':'marble_black','dark':'glass_black','vault':'concrete','boss':'walnut'}
FLOOR={'POOL':'slate','SPA':'slate','CHEF KITCHEN':'marble_black','THEATER':'carpet','PANTRY':'marble_white','GOLF':'carpet','MUSEUM HALL':'marble_white','TREASURE ROOM':'marble_black','GEM ROOM':'carpet','WORKSHOP':'concrete','ARCHIVE':'marble_black','GRAND LOBBY':'marble_white','LIFT LOBBY':'marble_white','LIFT A':'marble_black','LIFT B':'marble_black','STAIRS':'marble_black','HALLWAY':'marble_white','REAR HALLWAY':'marble_white','LINK':'marble_white','WORK FLOOR':'marble_white','SHOWCASE HALL':'marble_black','MEETING':'marble_black','TROPHY ROOM':'marble_black','WC':'marble_white','KITCHEN':'marble_white','CAFE':'marble_white','SNACK BAR':'marble_white','SCREENING':'carpet','ARCADE':'carpet','SOUND':'carpet','PRIVATE ROOM':'carpet','SERVERS':'concrete','DELIVERIES':'concrete','STORE':'concrete','MOCAP':'concrete','PHOTO STUDIO':'concrete','HIDDEN VAULT':'marble_black','VAULT':'marble_black','BAY 1':'marble_black','BAY 2':'marble_black','BAY 3':'marble_black','BAY 4':'marble_black','SHOP':'marble_white'}
def clad(p,r,top):
    fr=FR((r['u'][0],r['u'][1],0),(0,0,1),(r['n'][0],r['n'][1],0),(r['o'][0],r['o'][1],0)); L=r['L']; k=r['kind']; m=WALL.get(k,'walnut')
    if r['room']=='STORE' or r['room'] in('DELIVERIES','PHOTO STUDIO','MOCAP'): m='plaster'
    if r['room']=='STAIRS': m='marble_wall'
    if r['room'] in('LIFT A','LIFT B'): m='walnut'
    if r['room']=='SERVERS': m='marble_black'
    if r['room'] in('SHOWCASE HALL',): m='marble_black'
    m={'SPA':'cedar','POOL':'marble_wall','THEATER':'glass_black','GOLF':'glass_black','PANTRY':'plaster','CHEF KITCHEN':'marble_wall','MUSEUM HALL':'marble_wall','TREASURE ROOM':'marble_black','GEM ROOM':'marble_black','ARCHIVE':'marble_black','WORKSHOP':'plaster'}.get(r['room'],m)
    o=[(0,0)]
    for a,b,h,t in r['ops']:
        a=max(a,0);b=min(b,L); o+=[(a,0),(a,h),(b,h),(b,0)]
    o+=[(L,0),(L,top),(0,top)]; q=[]
    for a in o:
        if not q or math.dist(a,q[-1])>1e-4: q.append(a)
    p.ext([q],0,.014,m,fr,cap0=False)
    # free stretches between doors get plinth + raised panels; above doors one short panel
    ed=[0]; 
    for a,b,h,t in r['ops']: ed+=[a-.11,b+.11]
    ed.append(L); rows=[(.20,2.92),(3.0,5.4),(5.48,top-.2)] if top>5 else [(.20,2.72),(2.80,top-.16)]
    for a,b in zip(ed[::2],ed[1::2]):
        if b-a<.12: continue
        p.ext(rect(a,0,b,.14),.014,.032,'marble_black',fr,cap0=False); p.ext(rect(a,.14,b,.152),.014,.036,'gold',fr,cap0=False)
        if b-a<.35: continue
        n=max(1,round((b-a)/(1.95 if m in('marble_wall','marble_black','plaster','concrete') else 1.35))); w=(b-a)/n
        for i in range(n):
            for z0,z1 in rows:
                if m=='glass_black': p.ext(frame(a+i*w+.05,z0,a+(i+1)*w-.05,z1,.014),.014,.022,'gold',fr,cap0=False); continue
                p.ext(rect(a+i*w+.022,z0,a+(i+1)*w-.022,z1),.014,.036,'bronze',fr,cap0=False,mat1=m)
                if m=='walnut' and w>.7: p.ext(frame(a+i*w+.13,z0+.11,a+(i+1)*w-.13,z1-.11,.012),.036,.042,'gold',fr,cap0=False)
            if i and m!='walnut': p.ext(rect(a+i*w-.006,.2,a+i*w+.006,top-.2),.014,.028,'gold',fr,cap0=False)
    for a,b,h,t in r['ops']:
        x0,x1=max(a-.09,0),min(b+.09,L); p.ext([[(x0,0),(x0,h+.09),(x1,h+.09),(x1,0),(b,0),(b,h),(a,h),(a,0)]],.0,.058,'gold',fr,bevel=.01,cap0=False)
        if t in('door','main','lift') and top-h>.5 and b<L+.01 and a>-.01:
            for z0,z1 in ([(h+.2,min(top-.16,2.72 if top<5 else 5.4))] if top>5 else [(h+.2,top-.16)]):
                if z1-z0>.2 and m!='glass_black': p.ext(rect(a-.06,z0,b+.06,z1),.014,.036,'bronze',fr,cap0=False,mat1=m)
    if t_light(r): p.ext(rect(.05,top-.13,L-.05,top-.115),.014,.05,'led_soft',fr,cap0=False)
def t_light(r): return r['kind'] in('road','core','lobby','work')
def facade(p,k,top):
    S=[((0,0),(40,0),(0,1)),((40,0),(40,40),(-1,0)),((40,40),(0,40),(0,-1)),((0,40),(0,0),(1,0))]
    for a,b,n in S:
        a,b=np.array(a,float),np.array(b,float); u=(b-a)/40; lo,hi=0,40
        if k=='boss':
            if n==(0,1): continue
            if n==(-1,0): lo=4
            if n==(1,0): hi=36
        fr=FR((*u,0),(0,0,1),(*n,0),(*a,0)); door=(18,22) if k=='lobby' and n==(0,1) else None
        z=np.arange(lo,hi+.01,2.0)
        for x0,x1 in zip(z,z[1:]):
            if door and x0>=door[0] and x1<=door[1]: p.ext(rect(x0+.03,2.95,x1-.03,top),.03,.05,'window',fr); continue
            p.ext(rect(x0+.03,.0,x1-.03,top),.03,.05,'window',fr)
        for x in z:
            if door and door[0]<x<door[1]: q0=2.9
            else: q0=0
            p.ext([[(x-.035,0),(x-.02,.13),(x+.02,.13),(x+.035,0)]] if 0 else rect(x-.03,q0,x+.03,top),.0,.13,'bronze',fr)
        for z0,z1,w in((0,.10,.12),(top-.12,top,.12),(2.85,2.91,.10)):
            if door and z0<2.8: p.ext(rect(lo,z0,door[0],z1),.0,w,'bronze',fr); p.ext(rect(door[1],z0,hi,z1),0,w,'bronze',fr)
            else: p.ext(rect(lo,z0,hi,z1),.0,w,'bronze',fr)
        if door:
            for s in(-1,1): f2=FR((s,0,0),(0,0,1),(0,1,0),(20,.06,0)); p.ext(rect(.01,.02,1.97,2.84),0,.03,'window',f2); p.ext(frame(.01,.02,1.97,2.84,.07),-.01,.045,'gold',f2,bevel=.008,both=True); p.ext(oc(.17,1.35,.022,.55,.01),.08,.12,'gold',f2)
def rail(p,a,b,z0=0,z1=None,h=1.05):                      # glass balustrade with a gold handrail; z may slope from z0 to z1
    z1=z0 if z1 is None else z1; a,b=np.array(a,float),np.array(b,float); L=np.linalg.norm(b-a); u=(b-a)/L; fr=FR((*u,0),(0,0,1),(u[1],-u[0],0),(*a,0)); n=max(1,round(L/1.35))
    for i in range(n): x0,x1=L*i/n+.02,L*(i+1)/n-.02; za,zb=z0+(z1-z0)*x0/L,z0+(z1-z0)*x1/L; p.ext([[(x0,za+.05),(x1,zb+.05),(x1,zb+h-.03),(x0,za+h-.03)]],-.008,.008,'clear',fr)
    pr=[(-.03,-.02),(-.02,-.03),(.02,-.03),(.03,-.02),(.03,.015),(.018,.025),(-.018,.025),(-.03,.015)]
    p.sweep(pr,[(*a,z0+h),(*b,z1+h)],'gold'); p.sweep([(x*1.0,y+.03) for x,y in pr],[(*a,z0),(*b,z1)],'bronze')
def stairs(p,h):
    r=2/12; 
    for f in range(int(h/4)):
        b=4*f; q=[(18.3,b)]+[c for i in range(11) for c in((18.3+i*.28,b+(i+1)*r),(18.3+(i+1)*.28,b+(i+1)*r))]+[(21.38,b+2),(21.38,b+1.66),(18.62,b-.0)]
        q2=[(21.38,b+2)]+[c for i in range(11) for c in((21.38-i*.28,b+2+(i+1)*r),(21.38-(i+1)*.28,b+2+(i+1)*r))]+[(18.3,b+4),(18.3,b+3.66),(21.10,b+1.84),(21.38,b+1.84)]
        dd=lambda Q:[c for i,c in enumerate(Q) if i==0 or math.dist(c,Q[i-1])>1e-5]
        fx=lambda y:FR((1,0,0),(0,0,1),(0,1,0),(0,y,0)); p.ext([dd(q)],0,1.25,'marble_wall',fx(25.25)); p.ext([dd(q2)],0,1.25,'marble_black',fx(26.55)) if 0 else p.ext([dd(q2)],0,1.28,'marble_wall',fx(26.57))
        for i in range(12):
            for x,y0,s,z in((18.3+i*.28,25.25,1,b),(21.38-i*.28,26.57,-1,b+2)): zz=z+(i+1)*r; p.ext(rect(min(x-s*.012,x+s*.03),y0,max(x-s*.012,x+s*.03),y0+1.25),zz-.02,zz+.004,'gold'); p.ext(rect(min(x-s*.008,x),y0+.02,max(x-s*.008,x),y0+1.23),zz-.034,zz-.024,'led_soft')
        p.ext(rect(21.38,25.2,23.85,27.85),b+1.84,b+2,'marble_wall'); 
        if b+4<h: p.ext(rect(16.15,25.2,18.3,27.85),b+3.84,b+4,'marble_black'); rail(p,(16.15,25.2),(18.3,25.2),b+4)
        rail(p,(18.3,25.22),(21.38,25.22),b,b+2); rail(p,(21.38,25.22),(23.85,25.22),b+2)
    p.ext(rect(18.3,26.505,21.38,26.555),0,h-.3 if h<5 else h-.3,'glass_black')
def column(p,x,y,top):
    p.ext(oc(x,y,.78,.78,.24),0,.12,'marble_black',bevel=.015); turn(p,x,y,[(.74,.12),(.74,.20),(.66,.26),(.64,.30)],'gold',24)
    n=48; rows=[]
    for z,s in((.30,.985),(.42,1),(top-.75,1),(top-.62,.985)): rows.append([(x+(.60*s-(.028 if i%2 else 0))*math.cos(2*math.pi*i/n),y+(.60*s-(.028 if i%2 else 0))*math.sin(2*math.pi*i/n),z) for i in range(n)])
    p.loft(rows,'marble_wall',caps=False,smooth=False)
    turn(p,x,y,[(.62,top-.62),(.66,top-.56),(.66,top-.50),(.60,top-.46)],'gold',24); turn(p,x,y,[(.58,top-.46),(.58,top-.42)],'led_warm',24); turn(p,x,y,[(.62,top-.42),(.80,top-.18),(.84,top-.12),(.84,top)],'marble_black',24)
def level(P,k):
    T=TJ[k]; top=T['top']; h=T['h']; s=P('shell'); t=P('skin'); vd=(16,4,24,12)
    for a,b,g in T['core']: s.exts(g,a,b,'marble_black',cap0=a>0,cap1=False)
    c=P('clad')
    for r in T['runs']: clad(c,r,top)
    if k!='vault': facade(t,k,top)
    f=P('floors'); cl=P('ceil')
    for r in T['rooms']:
        m=FLOOR.get(r['n'],'parquet'); big=(r['box'][2]-r['box'][0])*(r['box'][3]-r['box'][1])>30
        if k=='show' and m=='marble_white' and 'HALL' in r['n']: m='marble_black'
        if r['n']=='GRAND LOBBY':
            import shapely.geometry as sg
        if big and m not in('concrete',):
            f.exts(r['band'],-.04,0,'marble_black' if m!='marble_black' else 'marble_wall',cap0=False); f.exts(r['line'],-.04,0,'gold',cap0=False)
            if r['n']!='GRAND LOBBY': f.exts(r['inn'],-.04,0,m,cap0=False)
            else:
                f.exts(TJ['lob_field'],-.04,0,m,cap0=False); f.exts(TJ['lob_path'],-.04,0,'marble_black',cap0=False); f.exts(TJ['lob_line'],-.04,0,'gold',cap0=False); f.exts(TJ['star'],-.04,0,'gold',cap0=False)
        else: f.exts(r['floor'],-.04,0,m,cap0=False)
        cl.exts(r['ceil'],top,top+.02,'plaster',cap1=False)
        if big or r['n'].startswith('LI') : cl.exts(r['drop'],top-.12,top,'plaster',cap1=False); cl.exts(r['cove'],top-.035,top-.01,'led_warm',cap1=False)
        x0,y0,x1,y1=r['box']; W,D=x1-x0,y1-y0; sp=2.6 if top<5 else 3.9; nx,ny=max(1,round((W-1.6)/sp)),max(1,round((D-1.6)/sp))
        for i in range(nx):
            for j in range(ny):
                x,y=x0+W*(i+.5)/nx,y0+D*(j+.5)/ny
                if T['void'] in('both','ceil') and 15.6<x<24.4 and 3.6<y<12.4: continue
                if r['n']=='STAIRS' and x>17.5: continue
                if k=='vault' and 17<x<23 and 9.8<y<13.2 or k=='vault' and y<4: continue
                cl.ext([ng(x,y,.10,14),ng(x,y,.07,14)],top-.018,top,'gold',cap1=False); cl.ext([ng(x,y,.07,14)],top-.008,top,'led_warm',cap1=False)
        if r['n'] in('HALLWAY','REAR HALLWAY','WORK FLOOR') : 
            for y in([ (y0+y1)/2-1.15,(y0+y1)/2+1.15] if 'HALL' in r['n'] else [1.4,14.6]): cl.ext(rect(x0+1.4,y-.035,x1-1.4,y+.035),top-.02,top,'led_warm',cap1=False)
    f.exts(T['thr'],-.04,0,'marble_black',cap0=False)
    if T['void']:                                          # atrium: finished edge between floors, glass balustrade
        a=P('atrium'); z0=top-.12; ring=lambda e:[(16-e,4-e),(24+e,4-e),(24+e,12+e),(16-e,12+e)]
        a.ext([ring(.02),ring(-.03)[::-1]],z0,h-.02,'marble_black'); a.ext([ring(.0),ring(-.05)[::-1]],h-.10,h-.06,'gold'); a.ext([ring(.0),ring(-.045)[::-1]],z0+.05,z0+.07,'led_warm')
        if T['void']=='both':
            q=[(15.92,3.92),(24.08,3.92),(24.08,12.08),(15.92,12.08)]
            for u,v in zip(q,q[1:]+q[:1]): rail(a,u,v)
    for x,y in T['pillars']: column(P('pillars'),x,y,top)
    st=P('stair')
    if T['up']: stairs(st,h)
    if T['down']:
        rail(st,(18.3,25.17),(23.85,25.17)); 
        if not T['up']: rail(st,(18.3,25.2),(18.3,26.5))
        st.ext([[(18.3,25.2),(23.85,25.2),(23.85,27.85),(18.3,27.85)],[(18.34,25.24),(18.34,27.81),(23.81,27.81),(23.81,25.24)]],-.34,-.04,'marble_black')
    if k=='club':                                          # the big pool: slate edge, mosaic basin, steps, light line, water
        g=P('pool'); g.exts(TJ['cope'],0,.02,'marble_wall',bevel=.006,cap0=False); R_=TJ['pool'][0][0]; import shapely.geometry as sg; pg=sg.Polygon(R_); ins=lambda e:list(pg.buffer(-e).exterior.coords)[:-1]
        g.ext([pg.buffer(.05).exterior.coords[:-1],R_[::-1]],-1.5,-.04,'mosaic',cap0=False,cap1=False); g.ext([R_],-1.55,-1.5,'mosaic',cap0=False); g.ext([pg.buffer(.03).exterior.coords[:-1],ins(.0)[::-1]],-.16,-.10,'led_blue',cap0=False,cap1=False) if 0 else g.ext([R_,ins(.03)[::-1]],-.17,-.13,'led_blue')
        for i in range(5): st_=pg.intersection(sg.box(19.0+i*.45,4,23,12)); q=list(st_.exterior.coords)[:-1]; g.ext([q],-1.5,-1.25+i*.24,'mosaic',cap0=False); e=19.0+i*.45; g.ext(rect(e,5.2,e+.05,10.8),-1.25+i*.24,-1.245+i*.24,'gold',cap0=False)
        for y in(6.6,9.4): tube_(g,[(22.35,y,0),(22.35,y,.85),(22.0,y,.95),(20.9,y,.45),(20.3,y,-.7)],.024,'gold',8)
        for x in(6,11.0,15.5): g.ext([ng(x,0,.14,12)],-1.0+.0,-.99,'led_blue') if 0 else None
        w=P('water'); w.ext([R_],-.03,-.02,'water',cap0=False)
    if k=='vault':
        g=P('ring'); g.ext([oct_(20,11.5,2.62,1.42,.2)[0],oct_(20,11.5,2.42,1.22,.17)[0][::-1]],-.0,.04,'led_blue',cap0=False); g.ext([oct_(20,11.5,3.0,1.8,.3)[0],oct_(20,11.5,2.62,1.42,.2)[0][::-1]],-.0,.07,'gold',bevel=.012,cap0=False)
        for a in(-1,1):
            for b in(-1,1):
                x,y=20+a*2.46,11.5+b*1.06; g.ext([[(x,y-.08),(x+a*.14,y-.08),(x+a*.14,y+.08),(x,y+.08),(x,y+.03),(x+a*.05,y+.03),(x+a*.05,y-.03),(x,y-.03)]],0,3.38,'steel'); g.ext([[(x+a*.05,y-.025),(x+a*.06,y-.025),(x+a*.06,y+.025),(x+a*.05,y+.025)]],.1,3.3,'led_blue')
        for z in(.02,): g.ext([ [(4.3,4.3),(35.7,4.3),(35.7,19.7),(4.3,19.7)],[(4.34,4.34),(4.34,19.66),(35.66,19.66),(35.66,4.34)]],0,.006,'led_blue',cap0=False)
    if k=='game':                                          # lid over the atrium, only shown on the top game floor
        g=P('cap'); g.ext([ring_(0)],top,top+.05,'bronze'); g.ext([ring_(0),ring_(-.5)[::-1]],top-.12,top,'bronze'); g.ext([ng(20,8,2.9,6),ng(20,8,2.72,6)],top-.05,top,'led_warm'); g.ext([ng(20,8,2.4,6),ng(20,8,2.3,6)],top-.05,top,'gold'); f=FR((-1,0,0),(0,-1,0),(0,0,-1),(20,8,top)); build2.logo(g,0,-.75,1.5,f,0,.05)
def ring_(e): return [(16-e,4-e),(24+e,4-e),(24+e,12+e),(16-e,12+e)]
def place(k):
    o=[]
    for q in TJ[k]['fur']:
        n=q[0]+(str(int(q[4])) if q[0] in('screen','arcade','work') else ''); o.append((n,q[1],q[2],math.radians(q[3])))
    for x,y,d,w,t in TJ[k]['doors']:
        a=0 if d=='h' else math.pi/2
        if t=='main' and k=='lobby': continue
        if t=='door': o.append(('door_glass' if k=='boss' and x in(4,36) and y<20 else 'door_wood',x,y,a))
        elif t in('main','lift'):
            for s in(0,math.pi): o.append(('door_main' if t=='main' else 'door_lift',x,y,a+s))
    return o
