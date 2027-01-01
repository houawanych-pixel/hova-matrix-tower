import sys; from tkit import *; import mats,rend as R
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
M=mats.tower_mats(); col=bpy.data.collections.new('K'); R.S.collection.children.link(col)
G=[['exh%d'%i for i in range(10)]+['chest'],['armor','shieldwall','goldpile','rope','lounger','sauna','recliner','golfbag','larder','coldroom'],['greatsword','jacuzzi','chefisland','teemat','putting'],['chefrange','clubwall','golfscreen'],['cinema']]
y=0;t=0
for row in G:
    x=0
    for n in row:
        p=Part(n); K[n](p,0); o=p.build(col,M,mats.SCALE); o.data.calc_loop_triangles(); k=len(o.data.loop_triangles); t+=k; w=o.dimensions.x+.5; print(n,k,[round(v,2) for v in o.dimensions],flush=True); o.location=(x+w/2,y-o.dimensions.y/2,0); o.rotation_euler=(0,0,math.pi); x+=w
    y+=dict(zip(map(id,G),(3.2,4.5,8.5,5,5)))[id(row)]
print('TOTAL',t); f=Part('f'); f.ext(rect(-4,-5,30,30),-.05,0,'parquet'); f.build(col,M,mats.SCALE)
R.area('a',(8,-10,14),12,12,4200,(1,.9,.78),(.7,0,0)); R.area('b',(10,10,13),14,14,3000,(1,.9,.78)); R.world((.4,.45,.6),.6); R.setup(1800,1300,24)
R.cam((8.5,-9,8.5),(8.5,5.5,1.2),62); R.shot('out/k2a.png'); R.setup(1800,700,24); R.cam((5.5,-4.5,2.3),(5.5,1,1.3),80); R.shot('out/k2b.png')
