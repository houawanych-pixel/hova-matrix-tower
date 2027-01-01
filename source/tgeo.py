# every tower floor, pulled from the owner's blueprint script -> tower.json (outlines, doors, rooms, furniture, walk maps)
import os,json,math,base64
os.chdir('/home/claude/office/data')
exec(open('tower_v4.py').read().split("# ---------- cards ----------")[0].replace('floorsheet("','0 and floorsheet("'))
from shapely.geometry import Polygon
from shapely import affinity as af
import shapely
U=unary_union
def rings(g):
    o=[]
    for p in parts(g):
        if p.area<1e-4: continue
        p=p.simplify(2e-4); o.append([[list(c) for c in p.exterior.coords[:-1]]]+[[list(c) for c in r.coords[:-1]] for r in p.interiors])
    return o
OFFROOM=("o","HOVA'S OFFICE",4,4,36,20,"boss")
glassr=[("G","PRIVATE ROOM",x,y,x+4,y+4,"dark") for x in(0,36) for y in range(4,20,4)]
bossR=CORE+[r for r in F["BOSS FLOOR"]["rooms"] if r[6] not in("boss","dark","core")]+glassr
bossD=[(20,20,'h',4.0,"main"),(10,20,'h',1.0,"door"),(30,20,'h',1.0,"door"),(12,22,'v',1.0,"door"),(28,22,'v',1.0,"door"),(8,24,"v",1.0,"door"),(32,24,"v",1.0,"door")]+[(x,y+2,"v",1.0,"door") for x in(4,36) for y in range(4,20,4)]+CD[:3]+[d for d in BD if d[1]!=20]
LV={}
def L(k,name,z,h,rooms,doors,pillars=(),void=False,up=True,down=True,n=1): LV[k]=dict(name=name,z=z,h=h,R=rooms,D=doors,P=pillars,void=void,up=up,down=down)
L('lobby','Lobby',-28,8,F["LOBBY"]["rooms"],F["LOBBY"]["doors"],F["LOBBY"]["pillars"],void=False,down=False)
cb=[r for r in back("LOUNGE","CHEF KITCHEN","THEATER","x","GOLF","y") if r[1] not in("THEATER","x","STORE","GOLF","y")]+[("11","THEATER",0,32,16,40,"room"),("9","PANTRY",20,32,24,40,"room"),("13","GOLF",24,32,40,40,"room")]
L('club','Club',-36,8,[("1","POOL",0,0,26,16,"work"),("2","SPA",26,0,40,16,"room")]+HALL+CORE+cb,[(13,16,'h',4.0,"open"),(33,16,'h',1.0,"door"),(26,8,'v',1.0,"door")]+CD+BD)
L('museum','Treasure museum',-28,8,[("1","MUSEUM HALL",8,0,32,16,"work"),("2","GOLDEN ARMS",0,0,8,16,"room"),("3","TREASURE ROOM",32,0,40,16,"room")]+HALL+CORE+back("CURATOR","LOUNGE","GEM ROOM","ANCIENT WORLD","WORKSHOP","ARCHIVE"),[(20,16,'h',4.0,"open"),(8,8,'v',4.0,"open"),(32,8,'v',4.0,"open")]+CD+BD,void='ceil')
LINER=dict(club=[box(0,39.6,16,40),box(0,32,.4,40),box(24,39.6,40,40),box(39.6,32,40,40),box(20,39.6,24,40)],museum=[box(0,0,.4,16),box(0,0,8,.4),box(39.6,0,40,16),box(32,0,40,.4)])
POOLS=box(5.6,5.4,20.4,10.6).buffer(1.5,quad_segs=10)
L('show','Showcase',-20,4,F["SHOWCASE"]["rooms"],F["SHOWCASE"]["doors"],void='both')
L('game','Game floor',-16,4,F["GAME FLOOR"]["rooms"],F["GAME FLOOR"]["doors"],void='both')
L('vault','Hidden vault',-4,4,CORE+[("V","HIDDEN VAULT",4,4,36,20,"vault")],[d for d in CD[:3]]+[(20,20,'h',4.0,"main")])
L('boss','Boss floor',0,8,bossR,bossD,up=False)
disk=Point(20,14.5).buffer(14.5,96)
vaultpoly=U([box(4,4,36,20),disk.intersection(box(10,-1,30,4.1))])
# ---- furniture: (piece, x, y, turn in degrees, screen picture)
loun=lambda x,y:[('sofa',x,y+2.4,180),('ctable',x,y+.6,0),('armchair',x-2.3,y+.6,270),('armchair',x+2.3,y+.6,90),('planter',x-3.1,y+3.1,0),('planter',x+3.1,y+3.1,0),('barcab',x,y-3.0,0)]
wc=[('sinks',16.48,34.7,270),('stall',16.80,38.9,180),('stall',18,38.9,180),('stall',19.20,38.9,180)]
store=[('shelf',20.42,35,270),('shelf',20.42,37.6,270),('shelf',23.58,35,90),('shelf',23.58,37.6,90)]
kit=lambda x:[('kitchen',x,39.35,180),('island',x,36.3,0),('fridge',x+3.35,34.6,90)]
cafe=lambda y0,y1,y2:[('bar',36,y0,180),('cafetable',33.9,y1,0),('cafetable',38.1,y1,0),('cafetable',33.9,y2,0),('cafetable',38.1,y2,0)]
meet=lambda x,y,s,t:[('conf',x,y,0),('screen',*s,t)]
FUR=dict(
 lobby=[('reception',29.4,16.4,180),('sofa',5.2,8,270),('sofa',11.0,8,90),('ctable',8.1,8,90),('sofa',29.0,8,270),('sofa',34.8,8,90),('ctable',31.9,8,90)]+[('planter',x,y,0) for x in(1.3,38.7) for y in(1.3,18.7)]+[('planter',16.6,1.2,0),('planter',23.4,1.2,0)]
  +[('console',4,25.6,0),('screen',4,27.8,180,7),('shelf',7.58,22.6,90),('shelf',7.58,25.2,90)]+cafe(26.9,22.2,24.6)
  +[('island',4,36.2,90),('shelf',7.58,34.4,90),('shelf',7.58,37,90),('shelf',.45,34.4,270),('shelf',.45,37,270)]+[(a,b+12-0,c+36-0,*d) for a,b,c,*d in [('sofa',0,2.5,180),('ctable',0,.7,0),('armchair',-2.3,.7,270),('armchair',2.3,.7,90),('planter',-3.2,3.2,0),('planter',3.2,3.2,0)]]+wc+store+kit(28)
  +[('crate',34,37.6,8),('crate',35.5,38.7,0),('crate',37.8,38.2,90),('crate',38.4,36.2,90),('shelf',32.42,35.4,270),('shelf',39.5,34.2,90)],
 club=[('lounger',x,13.9,0) for x in(2.6,4.2,6.6,8.2,17.8,19.4,21.8,23.4)]+[('planter',x,y,0) for x,y in((1.1,1.1),(24.9,1.1),(5.4,13.9),(20.6,13.9),(1.0,15.0),(25.0,15.0))]
  +[('jacuzzi',33,6.3,180),('sauna',29,15.05,180),('sauna',37.2,15.05,180),('planter',27.1,1.1,0),('planter',38.9,1.1,0),('planter',27.1,12.6,0),('planter',38.9,12.6,0)]
  +[('sofa',4,26.4,180),('ctable',4,24.6,0),('armchair',1.7,24.6,270),('armchair',6.3,24.6,90),('planter',.9,27.1,0),('planter',7.1,27.1,0),('barcab',1.7,20.6,0),('screen',7.8,23.4,90,15) if 0 else ('planter',7.1,21,0)]
  +[('chefrange',36,27.36,180),('chefisland',36,24.0,180),('fridge',32.65,21.3,270),('planter',39.2,20.9,0)]
  +[('cinema',8,39.5,180)]+[('recliner',5.7+i*1.15,y,0) for i in range(5) for y in(33.75,35.7)]+wc+[('larder',20.45,y,270) for y in(34.2,36.9)]+[('larder',23.55,y,90) for y in(34.2,36.9)]+[('coldroom',22,39.54,180)]
  +[('golfscreen',30.2,39.54,180),('teemat',30.2,34.1,0),('clubwall',39.54,36,90),('putting',37.6,36,90),('bench',32,32.6,0)]+[('golfbag',x,y,r) for x,y,r in((24.6,33.0,300),(24.6,33.8,270),(24.6,34.6,250))],
 museum=[('greatsword',20,8,0)]+[('exh%d'%i,x,y,r) for i,x,y,r in((0,12,3.2,0),(3,16,1.6,0),(5,24,1.6,0),(4,28,3.2,0),(6,10.4,8,270) if 0 else (6,12,12.8,180),(8,28,12.8,180),(9,16,14.2,180) if 0 else (9,24.8,14.4,180),(7,15.2,14.4,180))]+[('rope',12.5,8,90),('rope',27.5,8,90)]+[('planter',x,y,0) for x in(9,31) for y in(1.1,14.9)]
  +[('armor',1.3,y,270) for y in(2.4,5.2,10.8,13.6)]+[('shieldwall',4,15.84,180),('shieldwall',.41,8,270),('shieldwall',4,.41,0)]+[('exh0',4,4.2,0),('exh1',4,8,0),('exh2',4,11.8,0),('bench',6.9,3,90) if 0 else ('armor',7.1,13.6,90),('armor',7.1,2.4,90)]
  +[('goldpile',36,8,90),('chest',36,13.6,180),('chest',38.5,11,90),('chest',38.5,5,90),('chest',36,2.3,0),('exh3',33.6,2.2,0),('exh5',38.3,2.2,0),('exh9',38.3,13.8,180),('exh7',33.6,13.8,180)]
  +[('execdesk',3.6,24,270),('shelf',4,27.58,180),('shelf',1.4,27.58,180),('armchair',5.9,22.6,60),('armchair',5.9,25.4,120),('planter',1,21,0)]+loun(36,24)
  +[('exh7',4,36.4,0),('exh3',1.9,38.3,180),('exh5',6.1,38.3,180),('case',1.5,35.2,90),('case',6.5,35.2,90)]
  +[('exh6',10,35,0),('exh9',12,37.6,180),('exh6',14,35,0),('exh4',9.8,38.4,180),('exh8',14.2,38.4,180)]+wc+store
  +[('work',25.6,36,270,2),('island',28.6,36.6,90),('easel',30.8,38.4,200),('shelf',28,39.55,180),('exh2',30.6,34.6,90),('crate',25.1,38.9,10)]
  +[('goldrack',32.7,y,270) for y in(34.4,36.6,38.8)]+[('goldrack',39.3,y,90) for y in(34.4,36.6,38.8)]+[('chest',36,37,180)],
 show=[('planter',x,y,0) for x in(9,31) for y in(1.1,14.9)]+[('bench',12,1.6,0),('bench',28,1.6,0)]
  +[('screen',4,15.8,180,0),('stand',4,12,0),('screen',4,7.8,180,1),('stand',4,4,0),('screen',36,15.8,180,2),('stand',36,12,0),('screen',36,7.8,180,3),('stand',36,4,0)]
  +[('screen',4,27.8,180,4)]+[('theater',x,y,0) for y in(22.7,24.1,25.5) for x in(1.0,1.75,2.5,5.5,6.25,7.0)]+loun(36,24)
  +[('arcade',7.35,y,90,k) for y,k in((33.5,11),(34.6,9),(35.7,8),(36.8,13),(37.9,10),(39,5))]+[('arcade',2.5,y,90,k) for y,k in((35.4,3),(36.5,2),(37.6,0))]+[('arcade',3.4,y,270,k) for y,k in((35.4,9),(36.5,11),(37.6,8))]
  +[('backdrop',12,38.9,180),('softbox',9.5,36.6,330),('softbox',14.5,36.6,30),('tripod',12,35,0)]+wc+store
  +[('till',30.9,34.6,90),('stand',26.2,35.2,0),('stand',26.2,37.8,0),('stand',28.9,37.8,0),('shelf',24.42,34.4,270),('shelf',24.42,37,270),('shelf',31.58,37.6,90)]+cafe(39.0-.2,34.2,36.4),
 game=[('work',x,y,r,k) for i,y in enumerate((2.5,4.3,6.1,8.7,10.5,12.3)) for x,r,k in((11.2,270,i%3),(12.0,90,(i+1)%3),(28.0,270,(i+2)%3),(28.8,90,i%3))]+[('planter',x,y,0) for x in(9,31) for y in(.9,15.1)]
  +meet(4,11.9,(4,8.2,0),0)+meet(36,11.9,(36,8.2,0),1)+[('screen',4,7.8,180,2),('sofa',4,3.4,0),('armchair',1.9,4.4,315),('armchair',6.1,4.4,45),('ctable',4,5.0,0),('planter',1,1,0)]
  +[('mixer',36,5.4,0),('screen',36,7.8,180,14),('speaker',33.6,7.0,180),('speaker',38.4,7.0,180),('sofa',36,1.3,0),('planter',39,1,0)]
  +[('rack',1.0,y,270) for y in(22.4,23.3,24.2,25.1,26.0,26.9)]+[('rack',7.0,y,90) for y in(22.4,23.3,24.2,25.1,26.0,26.9)]+[('rack',3.45,y,90) for y in(24.2,25.1,26.0)]+[('rack',4.55,y,270) for y in(24.2,25.1,26.0)]+loun(36,24)
  +[('easel',1.4,38.4,150),('easel',3.2,38.9,175),('easel',5,38.7,200),('work',6.6,35.6,90,2),('work',6.6,37.6,90,0),('island',2.6,35.6,90)]
  +[('work',9.6,38.7,0,1),('work',11.6,38.7,0,0),('work',13.6,38.7,0,2),('screen',15.8,35.6,90,6),('sofa',12.6,35.6,270)]+wc+store+[('truss',28,36.2,0),('work',25.4,34.2,270,0),('tripod',30.9,33.4,200)]
  +[('kitchen',36,39.35,180),('island',36,36.3,0),('fridge',39.35,34.6,90),('cafetable',33.6,34.3,0)],
 vault=[('goldrack',x,y,r) for x,r in((5.0,270),(35.0,90)) for y in(6,8.4,10.8,13.2,15.6,18)]+[('stand',11,11.5,0),('stand',29,11.5,0),('stand',11,16,0),('stand',29,16,0)],
 boss=[('execdesk',3.6,24,270),('shelf',.45,25.6,270) if 0 else ('shelf',4,27.58,180),('shelf',1.4,27.58,180),('armchair',5.9,22.6,60),('armchair',5.9,25.4,120),('planter',1,21,0)]
  +[('sofa',36,26.9,180),('ctable',36,25.1,0),('armchair',34,24.0,315),('armchair',38,24.0,45),('barcab',36,20.6,0),('planter',39,27.1,0),('planter',33,27.1,0)]
  +[('case',2.4,34.6,0),('case',2.4,36.6,0),('case',5.0,34.6,0) if 0 else ('case',5.2,34.9,0),('case',5.2,36.6,0),('shelf',7.58,34.6,90),('shelf',7.58,37.2,90),('armchair',2.8,38.8,0),('armchair',5.0,38.8,0)]
  +meet(12,36.3,(15.8,36.3,90),4)+[('planter',9,39,0),('planter',15,39,0)]+wc+store+[('conf',28,36.4,0),('planter',25,39,0),('planter',31,39,0),('barcab',31.4,34.6,90)]
  +[('goldrack',32.7,y,270) for y in(34.4,36.6,38.8)]+[('goldrack',39.3,y,90) for y in(34.4,36.6,38.8)]+[('stand',36,36.4,0)]
  +[p for y in(6,10,14,18) for p in(('stand',1.3,y,0),('bench',2.0,y+1.35,0),('stand',38.7,y,0),('bench',38.0,y+1.35,0))])
FOOT=dict(sofa=(2.3,.95),armchair=(.9,.9),ctable=(1.5,.8),planter=(.9,.9),reception=(5.2,1.5),console=(4,1.5),screen=(5.2,.15),shelf=(2.4,.5),bar=(5.4,1.5),cafetable=(1.5,1.5),island=(2.6,1.0),sinks=(3.0,.65),stall=(1.18,1.8),kitchen=(6.4,.75),fridge=(1.1,.8),crate=(1.1,1.1),bench=(2.0,.5),stand=(1.1,1.1),theater=(.72,.85),arcade=(.8,.95),backdrop=(5.4,1.6),softbox=(.9,.9),tripod=(.8,.8),till=(2.6,.8),work=(1.66,1.7),conf=(2.9,5.4),mixer=(2.8,1.5),speaker=(.6,.6),rack=(.85,1.0),easel=(.9,.8),truss=(.01,.01),goldrack=(2.1,.7),execdesk=(2.4,1.9),case=(1.5,.8),barcab=(2.4,.6),lounger=(.66,1.95),jacuzzi=(8.2,6.8),sauna=(3.2,1.25),cinema=(14.6,1.55),recliner=(1.08,1.3),golfscreen=(10.8,.65),teemat=(.01,.01),clubwall=(5.2,.6),golfbag=(.4,.4),putting=(.01,.01),chefrange=(6.0,1.0),chefisland=(5.45,2.2),coldroom=(3.5,.24),larder=(2.44,.52),chest=(1.3,1.35),goldpile=(3.44,2.44),armor=(.96,.96),shieldwall=(2.2,.28),greatsword=(4.7,4.7),rope=(2.1,.3))
FOOT.update({'exh%d'%i:(1.12,1.12) for i in range(10)})
OFFS=dict(cinema=(0,.77),jacuzzi=(0,0),golfscreen=(0,.32),sauna=(0,-.11),chefisland=(0,.35),chest=(0,-.2),work=(0,-.40),execdesk=(0,-.45),mixer=(0,-.35),console=(0,-.35),bar=(0,.25))
def foot(p):
    n,x,y,r=p[:4]; w,d=FOOT[n]; ox,oy=OFFS.get(n,(0,0)); b=box(ox-w/2,oy-d/2,ox+w/2,oy+d/2); return af.translate(af.rotate(b,r,origin=(0,0)),x,y)
void=box(*VOID); stwell=box(18.3,25.2,23.85,27.85); stroom=box(16.15,24.15,23.85,27.85)
dh={'door':2.1,'lift':2.1,'main':2.8}
OUT={}
import sys; bad=0
for k,l in LV.items():
    R,D=l['R'],l['D']; W=walls(R+([OFFROOM] if k=='boss' else []),D)
    if k=='boss': W=W.difference(box(10,3.5,30,4.5)); W=U([W,box(0,0,10,4),box(30,0,40,4)])
    if k=='vault': W=U([walls(CORE,D), vaultpoly.buffer(.15,join_style=2).difference(vaultpoly.buffer(-.15,join_style=2)).difference(box(18,19.7,22,20.3))])
    if k in LINER: W=U([W]+LINER[k])
    gaps={}
    for d in D: 
        x,y,o,w,t=d; g=box(x-w/2,y-.15,x+w/2,y+.15) if o=='h' else box(x-.15,y-w/2,x+.15,y+w/2)
        gaps[d]=g
    full=[d for d in D if d[3]>10]                      # lift lobby front is fully open
    inner=box(.15,.15,39.85,39.85)
    lay=[(0,2.1,W)]; W2=U([W]+[g for d,g in gaps.items() if d[4] in('door','lift')]); W3=U([W2]+[g for d,g in gaps.items() if d not in full]); cl=lambda g:g.buffer(1e-4,join_style=2).buffer(-1e-4,join_style=2)
    top=l['h'] if k in('lobby','boss') else l['h']-.3; top=8 if k=='boss' else l['h']-.3
    # solid walls: everything except the glass outer skin
    keep=(lambda g:g.intersection(inner)) if k!='vault' else (lambda g:g)
    core=[(0,2.1,cl(keep(W))),(2.1,2.8,cl(keep(W2))),(2.8,top,cl(keep(W3)))]
    if k=='boss': core=[(a,b,g.difference(box(-1,-1,41,20.151))) for a,b,g in core]
    # wall faces for panelling: every straight run of the finished wall, with the openings cut out of it
    runs=[]
    G3=core[2][2]
    for p in parts(cl(keep(W3)) if k!='boss' else cl(keep(W3))):
        for ri,ring in enumerate([p.exterior,*p.interiors]):
            c=list(ring.simplify(2e-4).coords); ccw=shapely.is_ccw(ring)
            if (ri==0 and not ccw) or (ri>0 and ccw): c=c[::-1]
            for a,b in zip(c,c[1:]):
                Ln=math.dist(a,b)
                if Ln<.5: continue
                ux,uy=(b[0]-a[0])/Ln,(b[1]-a[1])/Ln; nx,ny=uy,-ux; mx,my=(a[0]+b[0])/2+nx*.3,(a[1]+b[1])/2+ny*.3
                # split runs where the room changes
                cuts=[0]; last=None; rl=[]
                N=max(1,int(Ln/.1))
                for i in range(N):
                    t=(i+.5)*Ln/N; q=(a[0]+ux*t+nx*.3,a[1]+uy*t+ny*.3); rm=next((r for r in R if r[2]<q[0]<r[4] and r[3]<q[1]<r[5]),None); key=None if rm is None else (rm[1],rm[2],rm[3])
                    if key!=last:
                        if last is not None: rl.append((s0,i*Ln/N,lastr))
                        s0=i*Ln/N; last=key; lastr=rm
                if last is not None: rl.append((s0,Ln,lastr))
                for s0_,s1_,rm in rl:
                    if s1_-s0_<.4 or rm[6]=='vault' and k!='vault': continue
                    ops=[]
                    for d,g in gaps.items():
                        if d in full: continue
                        pr=[((px-a[0])*ux+(py-a[1])*uy,(px-a[0])*nx+(py-a[1])*ny) for px,py in g.exterior.coords]
                        if min(abs(v) for _,v in pr)<.02: 
                            u0,u1=min(u for u,_ in pr),max(u for u,_ in pr)
                            horiz=abs(uy)<.5
                            if (d[2]=='h')==horiz and u1>s0_+.01 and u0<s1_-.01: ops.append([round(u0-s0_,3),round(u1-s0_,3),dh.get(d[4],2.8),d[4]])
                    o=(a[0]+ux*s0_,a[1]+uy*s0_)
                    if k=='boss' and rm[1]=="HOVA'S OFFICE": continue
                    runs.append(dict(o=[round(v,4) for v in o],u=[round(ux,5),round(uy,5)],n=[round(nx,5),round(ny,5)],L=round(s1_-s0_,4),ops=sorted(ops),room=rm[1].replace('\n',' '),kind=rm[6]))
    rooms=[]
    for r in R:
        g=box(r[2]+.15,r[3]+.15,r[4]-.15,r[5]-.15)
        if k=='vault' and r[1]=='HIDDEN VAULT': g=vaultpoly.buffer(-.15,join_style=2)
        if l['void']=='both' and void.intersects(g): g=g.difference(void)
        if r[1]=='POOL': g=g.difference(POOLS)
        fg=g.difference(stwell) if r[1]=='STAIRS' and l['down'] else g
        cg=box(r[2]+.15,r[3]+.15,r[4]-.15,r[5]-.15) if r[1]!='HIDDEN VAULT' else g
        if l['void'] in('both','ceil') : cg=cg.difference(void)
        if r[1]=='STAIRS' and l['up']: cg=cg.difference(stwell)
        if k=='vault' and r[1]=='HIDDEN VAULT': cg=cg.difference(box(17.5,10.25,22.5,12.75))
        rooms.append(dict(n=r[1].replace('\n',' '),kind=r[6],box=list(r[2:6]),floor=rings(fg),ceil=rings(cg),
            band=rings(fg.difference(fg.buffer(-.34,join_style=2))),line=rings(fg.buffer(-.34,join_style=2).difference(fg.buffer(-.37,join_style=2))),inn=rings(fg.buffer(-.37,join_style=2)),
            drop=rings(cg.difference(cg.buffer(-.62,join_style=2))),cove=rings(cg.buffer(-.62,join_style=2).difference(cg.buffer(-.66,join_style=2)))))
    thr=[g for d,g in gaps.items()]; openfl=U([g for g in thr]+[]).intersection(inner) if thr else None
    if k=='boss': openfl=U([g for d,g in gaps.items() if d[1]>20.1])
    # walk map, 0.1 m cells, for a 0.5 m wide person
    fur=[p for p in FUR[k]]
    walk=U([box(r[2],r[3],r[4],r[5]) for r in R]+([box(4,4,36,20)] if k=='boss' else [])) if k!='vault' else U([box(*r[2:6]) for r in CORE]+[vaultpoly])
    solid=[W.buffer(.24)]+[foot(p).buffer(.20) for p in fur if p[0]!='truss']+[Point(q).buffer(.85) for q in l['P']]
    if any(p[0]=='truss' for p in fur): solid+=[Point(28+a*2.9,36.2+b*2.9).buffer(.4) for a in(-1,1) for b in(-1,1)]
    if l['void']=='both': solid.append(void.buffer(.32,join_style=2))
    if k=='boss': solid+=[box(4,y-.8,4.75,y+.8) for y in(4.65,8,12,16,19.35)]+[box(35.25,y-.8,36,y+.8) for y in(4.65,8,12,16,19.35)]
    if k=='club': solid+=[box(a,36.0,a+.5,39.6).buffer(.15) for a in(24.75,35.2)]; solid.append(POOLS.buffer(.28))
    if k=='vault': solid.append(box(17.4,10.0,22.6,13.0))
    solid.append(stroom)                                 # the stairwell has its own rules
    solid.append(box(17,-1,23,.55)) 
    S_=prep(U(solid)); WK=prep(walk.buffer(1e-6)); free=np.zeros((400,400),bool)
    for i in range(400):
        for j in range(400):
            p=Point(i*.1+.05,j*.1+.05); free[i,j]=WK.contains(p) and not S_.intersects(p)
    # doorway into the stairs / between doors must be reachable
    q=deque([(200,220)]); seen=np.zeros_like(free); assert free[200,220],k; seen[200,220]=1
    while q:
        i,j=q.popleft()
        for a,b in((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
            if 0<=a<400 and 0<=b<400 and free[a,b] and not seen[a,b]: seen[a,b]=1;q.append((a,b))
    un=[r[1] for r in R if r[1]!='STAIRS' and seen[int(r[2]*10)+2:int(r[4]*10)-2,int(r[3]*10)+2:int(r[5]*10)-2].sum()<40]
    hid=[f"{p[0]}@{p[1]},{p[2]}" for p in fur if not U([box(*r[2:6]).buffer(-.05) for r in R]).buffer(.0).contains(foot(p)) and p[0] not in('screen',)]
    ov=[(a[0],b[0],a[1:3]) for i,a in enumerate(fur) for b in fur[i+1:] if foot(a).intersection(foot(b)).area>.03 and 'truss' not in(a[0],b[0])]
    wl=[(p[0],p[1:3]) for p in fur if foot(p).intersection(W).area>.06]
    print(k,'rooms',len(R),'wall runs',len(runs),'cannot reach:',un,'| sticking out:',hid,'| overlapping:',ov[:6],'| in walls:',wl[:6]); bad+=len(un)
    if k=='boss':
        for i in range(400):
            for j in range(400):
                p=(i*.1+.05,j*.1+.05)
                if 4.96<p[0]<35.04 and p[1]<19.04: seen[i,j]=0
    TALL={'shelf','larder','rack','goldrack','coldroom','cinema','golfscreen','chefrange','clubwall','fridge','stall','screen','truss','backdrop','sauna'}; B_=prep(U([W]+[Point(q).buffer(.7) for q in l['P']]+[foot(p) for p in fur if p[0] in TALL and p[0]!='truss'])); wall=np.zeros((400,400),bool)
    for i in range(400):
        for j in range(400): x_,y_=i*.1+.05,j*.1+.05; wall[i,j]=x_<.3 or x_>39.7 or y_<.3 or y_>39.7 or B_.contains(Point(x_,y_))
    if k=='vault': wall|=~seen&False
    wbits=np.packbits(wall.T.astype(np.uint8).ravel(),bitorder='little').tobytes()
    bits=np.packbits(seen.T.astype(np.uint8).ravel(),bitorder='little').tobytes()
    OUT[k]=dict(name=l['name'],z=l['z'],h=l['h'],top=top,core=[[a,b,rings(g)] for a,b,g in core],runs=runs,rooms=rooms,doors=[list(d) for d in D if d not in full],thr=rings(openfl) if openfl is not None else [],pillars=[list(p) for p in l['P']],void=l['void'],up=l['up'],down=l['down'],fur=[list(p) for p in fur],walk=base64.b64encode(bits).decode(),wall=base64.b64encode(wbits).decode())
SB=box(9,1.2,31,14.8); star=Polygon([(8*0+20+(3.4 if i%2==0 else 1.15)*math.cos(math.pi/8*i*1+0),8+(3.4 if i%2==0 else 1.15)*math.sin(math.pi/8*i)) for i in range(16)]); OUT['star']=rings(star)
LB=box(.15,.15,39.85,19.85).buffer(-.37,join_style=2); star=U([star]); path=U([box(18,.5,22,19.6),box(12.6,17.0,27.4,19.6)]).intersection(LB); ringp=U([Point(20,8).buffer(4.3,48)]); path=U([path,ringp]).difference(star); pl=path.buffer(.05,join_style=2).intersection(LB).difference(U([path,star])); OUT['lob_path']=rings(path); OUT['lob_line']=rings(pl); OUT['lob_field']=rings(LB.difference(U([path,pl,star])))
OUT['pool']=rings(POOLS); OUT['cope']=rings(POOLS.buffer(.45).difference(POOLS)); json.dump(OUT,open('tower.json','w')); print('kb',os.path.getsize('tower.json')//1024,'bad',bad)
