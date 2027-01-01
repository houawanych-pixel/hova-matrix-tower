from stage1 import *
import bmesh
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
O=stage1(); tot=0
for n,o in O.items():
    o.data.calc_loop_triangles(); bm=bmesh.new(); bm.from_mesh(o.data)
    nm=sum(1 for e in bm.edges if len(e.link_faces)==1); c=[v.co for v in bm.verts]
    vol=bm.calc_volume(signed=True); tot+=len(o.data.loop_triangles)
    print(f"{n:14s} tris {len(o.data.loop_triangles):6d} open-edges {nm:4d} vol {vol:8.2f} x {min(p.x for p in c):.2f}..{max(p.x for p in c):.2f} y {min(p.y for p in c):.2f}..{max(p.y for p in c):.2f} z {min(p.z for p in c):.2f}..{max(p.z for p in c):.2f}")
print('total',tot)
from mathutils import Vector
dg=bpy.context.evaluated_depsgraph_get(); dg.update(); S=bpy.context.scene
def ray(o,d): 
    h=S.ray_cast(dg,Vector(o),Vector(d)); return (h[4].name,tuple(round(v,3) for v in h[1])) if h[0] else None
print('width at y12',ray((20,12.9,5),(1,0,0)),ray((20,12.9,5),(-1,0,0))); print('back/ceil',ray((14,10,5),(0,1,0)),ray((15,17,5),(0,0,1)))
print('window',ray((20.5,5,5),(0,-1,0)),'step tops',[ray((20,y,3),(0,0,-1))[1][2] for y in(6.2,6.6,6.9,7.3,7.7,8.0,9)])
for n in('hatch_L','hatch_R'): O[n].hide_viewport=True
bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
print('through open hatch',ray((20,11.5,3),(0,0,-1)))
