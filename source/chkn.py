# open (unclosed) surfaces: does the front side face somewhere you can stand?
from build2 import *; from stage1 import make; import mats,random
from mathutils import Vector
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
O=make(ALL,mats.all_mats(),mats.SCALE); T=O['tablet'].data
for n in('stone','stone_side'):
    k=[i for i,m in enumerate(T.materials) if m.name=='HM_'+n][0]; P=[p for p in T.polygons if p.material_index==k]; print(n,'outward',sum((p.center-Vector((20,11.5,1.85))).dot(p.normal)>0 for p in P)/len(P))
