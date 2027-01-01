# HOVA'S OFFICE - pulls the exact plan out of the owner's blueprint script (office_v5_1.py) -> plan.json
import os,json
os.chdir('data')
exec(open('office_v5_1.py').read().split('def office(ax')[0])
from shapely import affinity as af
from shapely.geometry import Polygon
def rings(g):
    out=[]
    for p in parts(g):
        if p.area<1e-5: continue
        p=p.simplify(2e-4); out.append([[list(c) for c in p.exterior.coords[:-1]]]+[[list(c) for c in r.coords[:-1]] for r in p.interiors])
    return out
U=unary_union
WT=20.15; clip=box(-1,-1,41,WT)
hd=[d for d in DO if d[1]<=20]
W1=WALL.intersection(clip)
def gap(d):
    x,y,o,w,_=d; return box(x-w/2,y-.15,x+w/2,y+.15) if o=='h' else box(x-.15,y-w/2,x+.15,y+w/2)
small=U([gap(d) for d in hd if d[3]<2]); big=U([gap(d) for d in hd if d[3]>2])
W2=U([W1,small]).buffer(1e-4).buffer(-1e-4); W3=U([W2,big]).buffer(1e-4).buffer(-1e-4)
diskin=Point(CX,CY).buffer(R-.12,96)
roomfloor=U([box(4.15,4.15,35.85,19.85),disk.intersection(box(10,-1,30,4.2))])
foot=U([floorpoly,box(-.15,3.85,40.15,WT),box(0,0,10,4),box(30,0,40,4)]).buffer(1e-4).buffer(-1e-4)
PLAT=U([box(10,4.1,30,PF),diskin.intersection(box(10,-1,30,4.2))]).buffer(1e-4).buffer(-1e-4)
# steps: exactly the nested outlines on the plan; outermost line is the flush landing (height 0)
STEP=[]; prev=PLAT
for i in range(NS):
    k=(i+1)*TR; o=box(10-k,4.15,30+k,PF+k); STEP.append(rings(o.difference(prev).difference(box(10,-5,30,4.2)))); prev=U([prev,o])
outerstep=box(10-NS*TR,4.15,30+NS*TR,PF+NS*TR)
steps4=box(10-4*TR,4.15,30+4*TR,PF+4*TR)
# letters (own drawing, classical serif)
def H():
    a=U([box(.08,0,.30,1),box(.70,0,.92,1),box(.2,.47,.8,.56)]+[box(x,y,x+.40,y+.05) for x in(-.01,.61) for y in(0,.95)])
    return a.buffer(.05,8).buffer(-.05,8)
def Mm():
    a=U([Polygon([(.10,0),(.19,0),(.25,1),(.13,1)]),Polygon([(.13,1),(.36,1),(.68,.17),(.60,.0)]),Polygon([(.60,0),(.655,.0),(1.0,1),(.93,1)]),
         Polygon([(.93,1),(1.13,1),(1.21,0),(.98,0)]),box(-.0,0,.30,.05),box(.88,0,1.31,.05),box(.0,.95,.3,1),box(.95,.95,1.26,1)])
    return a.buffer(.03,8).buffer(-.03,8)
h,m=H(),Mm()
def put(g,x0,x1,y0,y1):
    a,b,c,d=g.bounds; g=af.translate(g,-a,-b); return af.translate(af.scale(g,(x1-x0)/(c-a),(y1-y0)/(d-b),origin=(0,0)),x0,y0)
LH=put(h,17.85,19.78,10.6,12.4); LM=put(m,20.18,22.30,10.6,12.4)
hexa=Polygon(EM); hexin=hexa.buffer(-.13,join_style=2); hat=HAT
gl=U([box(x+d-.22-.03,PF+NS*TR,x+d-.22+.03,19.85) for x in(10.6,29.4) for d in(0,.45)])
landing=outerstep.difference(steps4).difference(PLAT); landline=outerstep.difference(box(10-NS*TR+.05,4.15,30+NS*TR-.05,PF+NS*TR-.05))
base=roomfloor.difference(PLAT.buffer(.001)).difference(steps4)
marb=base.difference(U([hexa,gl,outerstep]))
hatL=box(17.5,10.25,20,12.75); hatR=box(20,10.25,22.5,12.75)
rim=lambda b:b.difference(b.buffer(-.035,join_style=2))
def leaf(b,l):
    r=rim(b); return dict(rim=rings(r),let=rings(l),blk=rings(b.difference(U([r,l]))),all=rings(b))
ringrooms=box(.15,4.15,3.85,19.85)
nrm=lambda g:rings(put(g,0,g.bounds[2]-g.bounds[0],0,1))
J=dict(w1=rings(W1),w2=rings(W2),w3=rings(W3),foot=rings(foot),slab=rings(foot.difference(hat)),platform=rings(PLAT),steps=STEP,
 marble=rings(marb),goldlines=rings(gl),hexborder=rings(hexa.difference(hexin)),hexblack=rings(hexin.difference(hat)),
 landing=rings(landing.difference(landline).difference(steps4)),landline=rings(landline.difference(PLAT)),
 leafL=leaf(hatL,LH),leafR=leaf(hatR,LM),roomfloor=rings(roomfloor),
 vaultwall=rings(floorpoly.buffer(.3,join_style=2).difference(floorpoly)),vaultfloor=rings(floorpoly.buffer(.3,join_style=2)),
 H=nrm(h),M=nrm(m),doors=[list(d) for d in hd],hexa=rings(hexa))
ceil=foot.difference(Point(20,8).buffer(5.6,48)); J['ceil']=rings(ceil)
json.dump(J,open('plan.json','w'))
print('area check marble+..:',round(sum(g.area for g in(marb,gl,hexa,landing)),4),'vs',round(base.area,4))
print({k:len(v) for k,v in J.items()}, 'walls touch:',W3.geom_type)
fig,ax=plt.subplots(figsize=(8,3)); geom(ax,LH,fc=GOLD); geom(ax,LM,fc=GOLD); geom(ax,hat,fc='none',ec='c'); ax.set_xlim(17,23);ax.set_ylim(10,13);fin(ax);fig.savefig('hm.png',facecolor='black')
