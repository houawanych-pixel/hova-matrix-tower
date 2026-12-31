import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Polygon as MP, Circle, PathPatch
from matplotlib.path import Path
from shapely.geometry import LineString, box, Point
from shapely.ops import unary_union
from shapely.prepared import prep
from collections import deque
import numpy as np
T=.3; W="white"; DIM="#9fd8ff"
COL=dict(dark="#12384a",road="#2f7fd0",core="#2fae62",work="#c9a24a",room="#8a5a34",svc="#6b7280",boss="#a8402f",lobby="#b9b3a4")
plt.rcParams.update({"font.family":"DejaVu Sans","text.color":W})
# room: key,name,x0,y0,x1,y1,kind   door: x,y,'h'(in horizontal wall)/'v',width,type
CORE=[("L","LIFT LOBBY",12,20,28,24,"core"),("A","LIFT A",12,24,16,28,"core"),("S","STAIRS",16,24,24,28,"core"),("B","LIFT B",24,24,28,28,"core")]
CD=[(14,24,'h',1.2,"lift"),(26,24,'h',1.2,"lift"),(20,24,'h',1.0,"door"),(20,20,'h',16-T,"open")]
def back(l,r,*q):
    return [("7",l,0,20,8,28,"room"),("10",r,32,20,40,28,"room"),("K","LINK",8,20,12,28,"road"),("K","LINK",28,20,32,28,"road"),("R","REAR HALLWAY",0,28,40,32,"road"),
     ("11",q[0],0,32,8,40,"room"),("12",q[1],8,32,16,40,"room"),("8","WC",16,32,20,40,"svc"),("9","STORE",20,32,24,40,"svc"),("13",q[2],24,32,32,40,"room"),("14",q[3],32,32,40,40,"room")]
BD=[(4,20,'h',1.0,"door"),(36,20,'h',1.0,"door")]+[(x,y,'h',4-T,"open") for x in(10,30) for y in(20,28)]+[(x,32,'h',1.0,"door") for x in(4,12,18,22,28,36)]
HALL=[("H","HALLWAY",0,16,40,20,"road")]
VOID=(16,4,24,12)
F={}
F["LOBBY"]=dict(h=8,rooms=[("1","GRAND LOBBY",0,0,40,20,"lobby")]+CORE+back("SECURITY","CAFE","MAIL ROOM","STAFF\nLOUNGE","KITCHEN","DELIVERIES"),
  doors=[(20,0,'h',4.0,"main")]+CD+BD,pillars=[(x,y) for x in(8,16,24,32) for y in(4,12)],void=None)
F["SHOWCASE"]=dict(h=4,rooms=[("1","SHOWCASE HALL",8,0,32,16,"work"),("2","BAY 1",0,8,8,16,"room"),("3","BAY 2",0,0,8,8,"room"),("4","BAY 3",32,8,40,16,"room"),("5","BAY 4",32,0,40,8,"room")]+HALL+CORE+back("SCREENING","LOUNGE","ARCADE","PHOTO\nSTUDIO","SHOP","SNACK BAR"),
  doors=[(20,16,'h',4.0,"open")]+[(x,y,'v',4.0,"open") for x in(8,32) for y in(4,12)]+CD+BD,pillars=[],void=VOID)
F["GAME FLOOR"]=dict(h=4,rooms=[("1","WORK FLOOR",8,0,32,16,"work"),("2","MEETING",0,8,8,16,"room"),("3","REVIEW",0,0,8,8,"room"),("4","MEETING",32,8,40,16,"room"),("5","SOUND",32,0,40,8,"room")]+HALL+CORE+back("SERVERS","LOUNGE","ART\nSTUDIO","TEST LAB","MOCAP","KITCHEN"),
  doors=[(20,16,'h',4.0,"open"),(4,16,'h',1.0,"door"),(36,16,'h',1.0,"door"),(8,4,'v',1.0,"door"),(32,4,'v',1.0,"door")]+CD+BD,pillars=[],void=VOID)
F["BOSS FLOOR"]=dict(h=8,rooms=[("1","HOVA'S OFFICE",4,0,36,20,"boss")]+[("G","GLASS\nROOM",x,y,x+4,y+4,"dark") for x in(0,36) for y in range(0,20,4)]+CORE+back("ASSISTANT","PRIVATE\nLOUNGE","TROPHY\nROOM","MEETING","DINING","VAULT"),
  doors=[(20,20,'h',4.0,"main"),(10,20,'h',1.0,"door"),(30,20,'h',1.0,"door"),(12,22,'v',1.0,"door"),(28,22,'v',1.0,"door")]+[(8,24,"v",1.0,"door"),(32,24,"v",1.0,"door")]+[(x,y+2,"v",1.0,"door") for x in(4,36) for y in range(0,20,4)]+CD[:3]+[d for d in BD if d[1]!=20],pillars=[],void=VOID,glass=True,desk=(17.5,1.9,22.5,3.1))
STACK=[("LOBBY","LOBBY",0,8),("SHOWCASE","SHOWCASE",8,4),("GAME FLOOR","ECHO VISION",12,4),("GAME FLOOR","CHRONICLE CLASH",16,4),("GAME FLOOR","HOMELANCER",20,4),("BOSS FLOOR","BOSS FLOOR",24,8)]
def cut(d,m=.3):
    x,y,o,w,_=d
    return box(x-w/2,y-m,x+w/2,y+m) if o=='h' else box(x-m,y-w/2,x+m,y+w/2)
def walls(rooms,doors,pillars=()):
    s=[]
    for r in rooms:
        a,b,c,d=r[2:6]; s.append(box(a-T/2,b-T/2,c+T/2,d+T/2).difference(box(a+T/2,b+T/2,c-T/2,d-T/2)))
    g=unary_union(s)
    if doors: g=g.difference(unary_union([cut(d) for d in doors]))
    if pillars: g=unary_union([g]+[Point(p).buffer(.6) for p in pillars])
    return g
def parts(g): return list(g.geoms) if hasattr(g,"geoms") else [g]
def geom(ax,g,**k):
    for p in parts(g):
        v=[];c=[]
        for r in [p.exterior,*p.interiors]:
            q=list(r.coords); v+=q; c+=[Path.MOVETO]+[Path.LINETO]*(len(q)-2)+[Path.CLOSEPOLY]
        ax.add_patch(PathPatch(Path(v,c),**k))
def dim(ax,x0,y0,x1,y1,off,fs=9):
    h=y0==y1
    if h: a,b=(x0,y0+off),(x1,y1+off); L=x1-x0
    else: a,b=(x0+off,y0),(x1+off,y1); L=y1-y0
    for p,q in(((x0,y0),a),((x1,y1),b)): ax.plot([p[0],q[0]],[p[1],q[1]],color=DIM,lw=.5,alpha=.6)
    ax.annotate("",a,b,arrowprops=dict(arrowstyle="<->",color=DIM,lw=.9,shrinkA=0,shrinkB=0))
    ax.text((a[0]+b[0])/2,(a[1]+b[1])/2,f"{L:.1f} m",color=DIM,fontsize=fs,ha="center",va="center",rotation=0 if h else 90,bbox=dict(fc="black",ec="none",pad=1.2))
def man(ax,x,y,s=1.8,c=W):
    ax.add_patch(Circle((x,y+s*.92),s*.08,fc=c,ec="none",zorder=9)); ax.add_patch(MP([(x-.2,y+s*.82),(x+.2,y+s*.82),(x+.13,y+s*.45),(x+.13,y),(x-.13,y),(x-.13,y+s*.45)],fc=c,ec="none",zorder=9))
def plan(ax,rooms,doors,pillars=(),void=None,glass=False,desk=None,fs=10,ext=None):
    for r in rooms:
        k,n,a,b,c,d,kd=r
        ax.add_patch(Rectangle((a,b),c-a,d-b,fc=COL[kd],alpha=.5,ec="none"))
    if void:
        a,b,c,d=void
        ax.add_patch(Rectangle((a,b),c-a,d-b,fc="#7fd4ff" if glass else "black",alpha=.35 if glass else 1,ec=W,lw=1.4,ls="--",zorder=3))
        ax.plot([a,c],[b,d],color=W,lw=.6,alpha=.6,zorder=3); ax.plot([a,c],[d,b],color=W,lw=.6,alpha=.6,zorder=3)
        ax.text((a+c)/2,(b+d)/2,("GLASS FLOOR" if glass else "ATRIUM\nopen below")+f"\n{c-a} x {d-b} m",ha="center",va="center",fontsize=fs-1,zorder=5,bbox=dict(fc="black",ec="none",alpha=.75,pad=2))
    geom(ax,walls(rooms,doors,pillars),fc="black",ec=W,lw=1.5,zorder=4)
    if ext: # glass facade
        X,Y=ext
        for q in([(0,0),(X,0)],[(0,0),(0,Y)],[(X,0),(X,Y)],[(0,Y),(X,Y)]):
            l=LineString(q)
            if desk and q[0][0]==q[1][0]: l=LineString([(q[0][0],20),(q[0][0],Y)])
            if doors: l=l.difference(unary_union([cut(d) for d in doors]))
            for z in parts(l): ax.plot(*z.xy,color="#59c8ff",lw=2,zorder=5)
    for q in rooms:
        if q[6]!="dark": continue
        a,b,c,d=q[2:6]; x=c if a==0 else a
        for l in(LineString([(x,b),(x,d)]),LineString([(a,d),(c,d)]) if d<20 else None):
            if l is None: continue
            l=l.difference(unary_union([cut(e) for e in doors]))
            for z in parts(l): ax.plot(*z.xy,color="#1f8fb0",lw=4,zorder=5)
    for x,y,o,w,t in doors:
        if t=="open": continue
        c={"door":"#59c8ff","lift":"#48e07f","main":"#ffc14d"}[t]
        ax.plot([x-w/2,x+w/2] if o=='h' else [x,x],[y,y] if o=='h' else [y-w/2,y+w/2],color=c,lw=4,zorder=6,solid_capstyle="butt")
    for r in rooms:
        k,n,a,b,c,d,kd=r
        if n=="STAIRS":
            for i in range(12): ax.plot([a+2.3+i*.28]*2,[b+.25,d-.25],color=W,lw=.6,zorder=3)
            ax.plot([a+2.3,a+5.4],[(b+d)/2]*2,color=W,lw=1,zorder=3)
        if n in("LIFT A","LIFT B"):
            ax.plot([a+.4,c-.4],[b+.4,d-.4],color=W,lw=.6); ax.plot([a+.4,c-.4],[d-.4,b+.4],color=W,lw=.6)
        cx,cy=(a+c)/2,(b+d)/2; w,h=c-a,d-b
        if void and a<=void[0] and c>=void[2] and b<=void[1]: cy=(void[3]+d)/2
        if n=='GRAND LOBBY': cy=8
        if n=='HALLWAY' and fs==12: cy=22.5
        ax.text(cx,cy,f"{n}\n{w} x {h} m",ha="center",va="center",fontsize=fs-(2.5 if w<=4 else 0),zorder=7,weight="bold",bbox=dict(fc="black",ec="none",alpha=.55,pad=1.5))
    if desk:
        ax.add_patch(Rectangle((16,.15),8,3.85,fc="#d9d2c0",alpha=.45,ec="#ffc14d",lw=1.4,zorder=5))
        for i in range(6):
            for x in(14.2+.3*i,25.5-.3*i): ax.add_patch(Rectangle((x,.15),.3,3.85,fc="#d9d2c0",alpha=.1+.04*i,ec="#ffc14d",lw=.8,zorder=5))
        a,b,c,d=desk; ax.add_patch(Rectangle((a,b),c-a,d-b,fc="#3b2412",ec="#ffc14d",lw=1.8,zorder=6)); ax.add_patch(Circle(((a+c)/2,b-.75),.45,fc="#3b2412",ec="#ffc14d",lw=1.8,zorder=6))
        ax.text(26.2,2.1,"DESK\nraised" if fs==12 else "YOUR DESK\nraised 0.9 m, 6 steps\neach side, city\nwindow behind",fontsize=fs-1.5,color="#ffc14d",va="center",ha="left",zorder=7)
def fin(ax): ax.set_aspect("equal"); ax.axis("off")
def check():
    ok=True
    for n,f in F.items():
        R=f["rooms"]
        for i,r in enumerate(R):
            assert all(v%4==0 for v in r[2:6]),r
            for q in R[i+1:]: assert box(*r[2:6]).intersection(box(*q[2:6])).area==0,(r,q)
        A=sum(box(*r[2:6]).area for r in R); assert A==40*40,(n,A)
        g=walls(R,f["doors"],f["pillars"]); s=.1
        block=g.buffer(.25)  # 0.5 m wide person
        if f["void"] and not f.get("glass"): block=block.union(box(*f["void"]))
        P=prep(block); nx,ny=400,400
        free=np.array([[not P.contains(Point((i+.5)*s,(j+.5)*s)) for j in range(ny)] for i in range(nx)])
        seen=np.zeros_like(free); q=deque([(200,220)]); seen[200,220]=1
        while q:
            i,j=q.popleft()
            for a,b in((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
                if 0<=a<nx and 0<=b<ny and free[a,b] and not seen[a,b]: seen[a,b]=1;q.append((a,b))
        bad=[r[1] for r in R if not seen[int((r[2]+1)*10):int((r[4]-1)*10),int((r[3]+1)*10):int((r[5]-1)*10)].any()]
        print(n,"unreachable:",bad); ok&=not bad
    z=0
    for _,_,b,h in STACK: assert b==z; z+=h
    print("height",z,"OK",ok,"core identical:",all([r for r in f["rooms"] if r[6]=="core"]==CORE for f in F.values()))
check()
KEY="Blue = room door 1.0 x 2.1 m   |   Green = lift door 1.2 m   |   Gold = main doors   |   Light-blue edge = glass wall   |   4 m grid, sizes to wall centres"
def floorsheet(n,num,sub):
    f=F[n]; fig,ax=plt.subplots(figsize=(16,17),facecolor="black")
    plan(ax,f["rooms"],f["doors"],f["pillars"],f["void"],f.get("glass"),f.get("desk"),fs=13,ext=(40,40))
    xs=sorted({v for r in f["rooms"] if r[3]<20 and r[6]!="road" for v in(r[2],r[4])})
    if len(xs)>2:
        for a,b in zip(xs,xs[1:]): dim(ax,a,0,b,0,-2,13)
    for a,b in zip([0,8,16,20,24,32],[8,16,20,24,32,40]): dim(ax,a,40,b,40,2,13)
    dim(ax,0,0,40,0,-4.2,14)
    ys=sorted({v for r in f["rooms"] if r[2]==0 for v in(r[3],r[5])})
    for a,b in zip(ys,ys[1:]): dim(ax,0,a,0,b,-2,13)
    dim(ax,40,0,40,40,2,14)
    if f["pillars"]: dim(ax,16,4,24,4,-1.6,12); ax.text(8,13.2,"marble pillars, 1.2 m",fontsize=12,ha="center")
    ax.text(20,-6.2,"FRONT (city side)",ha="center",fontsize=14,color="#59c8ff")
    ax.text(0,45.2,f"HOVA MATRIX TOWER  /  {num}  {n}",fontsize=24,weight="bold"); ax.text(0,43.6,sub,fontsize=14,color=DIM)
    ax.text(20,-8,KEY,ha="center",fontsize=11,color="#ccc")
    ax.set_xlim(-5,45); ax.set_ylim(-9,47); fin(ax); fig.savefig(f"tower-{num}-{n.lower().replace(' ','-')}-v4.png",dpi=110,facecolor="black",bbox_inches="tight"); plt.close(fig)
floorsheet("LOBBY","02","Ceiling 8 m. Main entrance 4 m wide. Pillars line up with the atrium corners above.")
floorsheet("SHOWCASE","03","Floor to floor 4 m. Four open bays to show off the games.")
floorsheet("GAME FLOOR","04","Floor to floor 4 m. One of these per game, all the same layout.")
floorsheet("BOSS FLOOR","05","Ceiling 8 m. Black glass side rooms, no seeing in, one door each. City window behind the desk.")
# ---------- cards ----------
fl=F["GAME FLOOR"]; bf=F["BOSS FLOOR"]; sh=F["SHOWCASE"]; lb=F["LOBBY"]
def pick(f,*names): return [r for r in f["rooms"] if r[1] in names]
def on(f,rs):
    u=unary_union([box(*r[2:6]) for r in rs]).buffer(.05); return [d for d in f["doors"] if u.contains(Point(d[0],d[1]))]
C=[("1  GRAND LOBBY",lb,pick(lb,"GRAND LOBBY"),{"pillars":lb["pillars"]}),
("2  LIFT + STAIR CORE",lb,CORE,{}),("3  HALLWAY",fl,HALL,{}),("9  LINK HALLWAY",fl,pick(fl,"LINK")[:1],{}),
("4  WORK FLOOR",fl,pick(fl,"WORK FLOOR"),{"void":VOID}),("5  HOVA'S OFFICE",bf,pick(bf,"HOVA'S OFFICE"),{"void":VOID,"glass":True,"desk":bf["desk"]}),
("10  DARK GLASS ROOM",bf,pick(bf,"GLASS\nROOM")[:1],{}),("6  MEETING ROOM",fl,pick(fl,"MEETING")[:1],{}),
("7  SHOWCASE BAY",sh,pick(sh,"BAY 1"),{}),("8  SERVICE ROOM",fl,pick(fl,"WC"),{})]
C.sort(key=lambda c:int(c[0].split()[0]))
fig,axs=plt.subplots(5,2,figsize=(13,27),facecolor="black")
for ax,(t,f,rs,k) in zip(axs.flat,C):
    plan(ax,rs,on(f,rs),fs=12,**k)
    a,b=min(r[2] for r in rs),min(r[3] for r in rs); c,d=max(r[4] for r in rs),max(r[5] for r in rs)
    s=max(c-a,d-b)*.1; dim(ax,a,b,c,b,-s,13); dim(ax,c,b,c,d,s,13)
    m=max(c-a,d-b)*.7; ax.set_xlim((a+c)/2-m,(a+c)/2+m); ax.set_ylim((b+d)/2-m*.9,(b+d)/2+m*.9)
    fin(ax); ax.set_title(t,color=W,fontsize=19,weight="bold")
fig.suptitle("HOVA MATRIX TOWER  /  01  ROOM CARDS",fontsize=28,weight="bold",color=W,y=.945)
fig.text(.5,.915,"10 cards build every floor. Cards are not to the same scale: read the numbers.",ha="center",fontsize=15,color=DIM)
fig.text(.5,.09,KEY.replace("   |   Light","\nLight"),ha="center",fontsize=13,color="#ccc")
fig.savefig("tower-01-room-cards-v4.png",dpi=100,facecolor="black",bbox_inches="tight"); plt.close(fig)
# ---------- side view ----------
fig,ax=plt.subplots(figsize=(16,13),facecolor="black")
for k,n,b,h in STACK:
    c={"LOBBY":"lobby","SHOWCASE":"work","GAME FLOOR":"work","BOSS FLOOR":"boss"}[k]
    ax.add_patch(Rectangle((0,b),20 if k in("LOBBY","BOSS FLOOR") else 16,h,fc=COL[c],alpha=.45))
    if k not in("LOBBY","BOSS FLOOR"): ax.add_patch(Rectangle((16,b),4,h,fc=COL["road"],alpha=.45))
    ax.add_patch(Rectangle((20,b),4,h,fc=COL["core"],alpha=.35)); ax.add_patch(Rectangle((24,b),4,h,fc=COL["core"],alpha=.6)); ax.add_patch(Rectangle((28,b),4,h,fc=COL["road"],alpha=.45)); ax.add_patch(Rectangle((32,b),8,h,fc=COL["svc"],alpha=.45)); ax.plot([28,28],[b,b+h],color=W,lw=1.5); ax.plot([32,32],[b+2.1,b+h],color=W,lw=1.5)
    for a,e in([(0,40)] if k=="LOBBY" else [(0,4),(12,24),(28,40)]): ax.add_patch(Rectangle((a,b-.3),e-a,.3,fc="black",ec=W,lw=1.3,zorder=4))
    if k=="BOSS FLOOR": ax.add_patch(Rectangle((4,b-.3),8,.3,fc="#59c8ff",ec=W,alpha=.8,zorder=4)); ax.text(8,b+.35,"glass floor",ha="center",fontsize=12,color="#59c8ff")
    if k!="BOSS FLOOR":
        for z in range(b,b+h,4):
            ax.plot([25.2,26.9],[z,z+2],color=W,lw=1.4); ax.plot([26.9,25.2],[z+2,z+4],color=W,lw=1.4)
    ax.plot([24,24],[b+2.1,b+h],color=W,lw=1.5)
    if k!="LOBBY": ax.plot([20 if k=="BOSS FLOOR" else 16]*2,[b+2.8,b+h],color=W,lw=1.5)
    man(ax,14,b); dim(ax,40,b,40,b+h,2.2,13)
    ax.text(-1,b+h/2,n,ha="right",va="center",fontsize=16,weight="bold"); ax.text(-1,b+h/2-1.1,f"floor at {b} m",ha="right",va="center",fontsize=12,color=DIM)
for y in(4,12): ax.add_patch(Rectangle((y-.6,0),1.2,7.7,fc="black",ec=W,lw=1.4,zorder=3))
ax.plot([4,4],[8,24],color=W,lw=1,ls="--"); ax.plot([12,12],[8,24],color=W,lw=1,ls="--")
ax.text(8,17.8,"ATRIUM\nopen down\nto the lobby",ha="center",va="center",fontsize=13,weight="bold")
ax.add_patch(Rectangle((0,0),40,32,fc="none",ec=W,lw=2)); ax.plot([0,0],[0,32],color="#59c8ff",lw=4); ax.plot([40,40],[0,32],color="#59c8ff",lw=4); ax.add_patch(Rectangle((0,24),4,.9,fc="#d9d2c0",ec=W,zorder=7)); ax.add_patch(Rectangle((1.9,24.9),1.2,.8,fc="#ffc14d",ec="none",zorder=8)); ax.text(3.6,27,"your desk, raised,\nwindow behind",fontsize=11,color="#ffc14d",ha="center")
for x,t in((18,"hall"),(22,"lift lobby"),(26,"stairs"),(30,"rear hall"),(36,"store")): ax.text(x,32.5,t,ha="center",fontsize=12)
dim(ax,0,0,40,0,-1.8,13); dim(ax,40,0,40,32,5,15)
ax.text(-11,36,"HOVA MATRIX TOWER  /  06  SIDE VIEW",fontsize=22,weight="bold"); ax.text(-11,34.6,"Cut through the middle, front on the left. White figure = 1.8 m person.",fontsize=13,color=DIM)
ax.text(-11,-4,"Add more game floors in the middle: each one adds 4 m.",fontsize=13,color="#ccc")
ax.set_xlim(-12,47); ax.set_ylim(-5,37.5); fin(ax); fig.savefig("tower-06-side-view-v4.png",dpi=110,facecolor="black",bbox_inches="tight"); plt.close(fig)
# ---------- iso ----------
c30=np.cos(np.pi/6)
P=lambda x,y,z:((x-y)*c30,(x+y)*.45+z)
fig,ax=plt.subplots(figsize=(13,20),facecolor="black"); off=0
for k,n,b,h in STACK:
    f=F[k]; z=off; quads=[]
    Q=lambda a,b,c,d:[P(a,b,z),P(c,b,z),P(c,d,z),P(a,d,z)]
    ax.add_patch(MP(Q(0,0,40,40),fc="black",ec=W,lw=1.2))
    for r in f["rooms"]: ax.add_patch(MP(Q(*r[2:6]),fc=COL[r[6]],alpha=.55,ec="none"))
    if f["void"]: ax.add_patch(MP(Q(*VOID),fc="#59c8ff" if f.get("glass") else "black",alpha=.6 if f.get("glass") else 1,ec=W,lw=1.2))
    L=set()
    for r in f["rooms"]:
        a,bb,c,d=r[2:6]
        for x in range(a,c,4): L|={(x,bb,x+4,bb),(x,d,x+4,d)}
        for y in range(bb,d,4): L|={(a,y,a,y+4),(c,y,c,y+4)}
    D=unary_union([cut(d) for d in f["doors"]])
    for l in L:
        for q in parts(LineString([l[:2],l[2:]]).difference(D)):
            if q.is_empty or q.length<.2: continue
            (x0,y0),(x1,y1)=q.coords[0],q.coords[-1]
            out=(y0==y1 and y0 in(0,40)) or (x0==x1 and x0 in(0,40) and not(f.get('desk') and max(y0,y1)<=20)); quads.append((-(x0+x1+y0+y1),x0,y0,x1,y1,out))
    H=h*.75
    for _,x0,y0,x1,y1,o in sorted(quads):
        ax.add_patch(MP([P(x0,y0,z),P(x1,y1,z),P(x1,y1,z+H),P(x0,y0,z+H)],fc="#59c8ff" if o else "#dddddd",alpha=.10 if o else .28,ec="#59c8ff" if o else W,lw=.8))
    for x,y in f["pillars"]:
        X,Y=P(x,y,z); ax.add_patch(Rectangle((X-.6,Y),1.2,H,fc="#eee",alpha=.8,ec=W,lw=.8))
    X,Y=P(40,0,z); ax.text(X+3,Y+1,n,fontsize=17,weight="bold",va="center")
    off+=H+27
ax.text(-34,off+16,"HOVA MATRIX TOWER  /  07  FLOORS PULLED APART",fontsize=21,weight="bold"); ax.text(-34,off+12.5,"Lifts, stairs and atrium sit in the same spot on every floor.",fontsize=14,color=DIM)
ax.set_xlim(-36,62); ax.set_ylim(-2,off+20); fin(ax); fig.savefig("tower-07-floors-apart-v4.png",dpi=95,facecolor="black",bbox_inches="tight")
