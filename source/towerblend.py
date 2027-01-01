import bpy
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
from tbuild import *; from stage1 import make; import mats
from build2 import *; import build; build.LEAVES=False
import tbuild
M=mats.tower_mats(); PM={}
for k,z in(('lobby',-28),('show',-20),('game',-16),('vault',-4),('boss',0)):
    before=set(bpy.data.objects); make([lambda P:tbuild.level(P,k)],M,mats.SCALE); src=bpy.data.collections['HOVA_OFFICE']; c=bpy.data.collections.new('TOWER_'+k); bpy.context.scene.collection.children.link(c)
    for o in set(bpy.data.objects)-before:
        for q in list(o.users_collection): q.objects.unlink(o)
        c.objects.link(o); o.name=k+'_'+o.name; o.location.z=z
    for n,x,y,a in tbuild.place(k):
        if n not in PM: p=Part('k_'+n); K[n](p,0); q=p.build(c,M,mats.SCALE); PM[n]=q.data; bpy.data.objects.remove(q)
        o=bpy.data.objects.new(k+'_'+n,PM[n]); o.location=(x,y,z); o.rotation_euler=(0,0,a); c.objects.link(o)
    src.name='x_'+k
bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath='/tmp/hova-tower-v3.blend',compress=True); print(len(bpy.data.objects))
