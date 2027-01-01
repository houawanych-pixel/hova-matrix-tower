import sys; from tkit import *; import mats,rend as R
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
M=mats.tower_mats(); col=bpy.data.collections.new('K'); R.S.collection.children.link(col); names=[n for n in K if not(n[-1].isdigit() and n.rstrip('0123456789') in('screen','arcade','work') and not n.endswith(('n0','e1','k0')))]
x=y=0; rowh=0; t=0; big={'truss','reception','bar','kitchen','conf','console','backdrop','screen0','mixer'}
names.sort(key=lambda n:n in big); cx=0; cy=0
for n in names:
    p=Part(n); K[n](p,0); o=p.build(col,M,mats.SCALE); o.data.calc_loop_triangles(); k=len(o.data.loop_triangles); t+=k; w=o.dimensions.x+.7; print(n,k,[round(v,2) for v in o.dimensions])
    if cx+w>19: cx=0; cy-=4.0 if n in big or cy<-7 else 3.0
    o.location=(-(cx+w/2),cy,0) if 0 else (cx+w/2,cy,0); o.rotation_euler=(0,0,math.pi+.35); cx+=w
print('TOTAL',t)
f=Part('f'); f.ext(rect(-3,-26,23,6),-.05,0,'marble_white'); f.build(col,M,mats.SCALE)
R.area('a',(9,-14,14),12,12,5200,(1,.9,.78),(-.0,0,0)); R.world((.4,.45,.6),.5); R.setup(1700,1500,24,0); R.cam((9.5,-31,20),(9.5,-9.2,0),43); R.shot('out/kit.png')
