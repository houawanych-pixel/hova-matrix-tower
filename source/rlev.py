import sys; from tbuild import *; from stage1 import make; import mats,rend as R
k=sys.argv[1]
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
M=mats.tower_mats(); O=make([lambda P:level(P,k)],M,mats.SCALE); col=bpy.data.collections['HOVA_OFFICE']; tr=0
for n,o in O.items(): o.data.calc_loop_triangles(); tr+=len(o.data.loop_triangles); print(n,len(o.data.loop_triangles))
print('TRIS',tr); PM={}
for n,x,y,a in place(k):
    if n not in PM: p=Part('k_'+n); K[n](p,0); q=p.build(col,M,mats.SCALE); PM[n]=q.data; bpy.data.objects.remove(q)
    o=bpy.data.objects.new(n,PM[n]); o.location=(x,y,0); o.rotation_euler=(0,0,a); col.objects.link(o)
T=TJ[k]; from tlight import LW
for r in T['rooms']:
    x0,y0,x1,y1=r['box']; W,D=x1-x0,y1-y0; s=4 if T['top']<5 else 5; nx,ny=max(1,round(W/s)),max(1,round(D/s))
    for i in range(nx):
        for j in range(ny):
            x,y=x0+W*(i+.5)/nx,y0+D*(j+.5)/ny
            if T['void'] in('both','ceil') and 16<x<24 and 4<y<12: continue
            R.area('l',(x,y,T['top']-.16),1.2,1.2,W*D/(nx*ny)*LW(T,k,r),(1,.82,.60))
if k=='club':
    for x in(6.5,10.5,14.5,18.5): R.area('pw',(x,8,-.2),1.5,5,38,(.35,.75,1))
if k=='museum':
    for x,y in((20,8),(36,8),(4,8)): R.area('sp',(x,y,7.3),1.4,1.4,150,(1,.80,.5))
R.world((.10,.18,.42),.5)
V={'club':[((1.2,15.2,1.7),(20,5,.3),84),((39,14,1.7),(31,5,.8),84),((14.6,32.8,1.75),(4,39,2.3),88),((25.2,32.8,1.7),(35,39,1.5),92),((33,20.8,1.7),(37.5,27.5,1.5),88),((22,32.8,1.7),(22,40,1.3),80)],'museum':[((9.5,14.8,1.7),(22,5,2.6),84),((7.2,15,1.7),(2,4,1.6),80),((33,15.2,1.7),(37,4,1),82),((1,33,1.7),(5,39,1.1),88),((15,33,1.7),(10,39,1.1),85)],'lobby':[((20,2,1.7),(20,20,2.6),80),((37,3,1.7),(20,14,2.4),80),((16.8,24.6,1.7),(22,26.3,2.2),88)],'show':[((25.5,13.6,1.7),(12,5,1.2),82),((10,18,1.7),(24,18,1.5),80),((1.2,33.2,1.7),(7,38,1.0),85)],'game':[((10.2,13.7,1.8),(24,3,1.0),82),((7,8.9,1.7),(3,14,.9),88),((1,33,1.7),(5,39,1.1),85)],'vault':[((20,18.6,1.7),(20,8,1.6),82)],'boss':[((6.6,33,1.7),(3,38,1.2),85),((13,21,1.7),(24,24,2.4),82),((33,20.8,1.7),(37,27,1.2),88)]}
if k=='game' : R.area('a',(20,8,3.5),4,4,300)
R.setup(1000,562,20)
for i,(a,b,f) in enumerate(V[k][:int(sys.argv[2]) if len(sys.argv)>2 else 9]): R.cam(a,b,f); R.shot(f'out/L_{k}{i}.png')
