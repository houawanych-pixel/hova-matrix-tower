# builds the whole office, lights it, adds the desk-tap animation (24 fps, frames 1-216) and named cameras
import bpy,math,importlib,sys,os
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import hovakit,build,stage1,mats,build2
for m in(hovakit,build,stage1,mats,build2): importlib.reload(m)
def run():
    S=bpy.context.scene; O=stage1.make(build2.ALL,mats.all_mats(),mats.SCALE); col=bpy.data.collections['HOVA_OFFICE']; mats.world_city(col)
    def area(n,l,x,y,e,c,r=(0,0,0)):
        d=bpy.data.lights.new(n,'AREA'); d.shape='RECTANGLE'; d.size=x; d.size_y=y; d.energy=e; d.color=c; o=bpy.data.objects.new(n,d); o.location=l; o.rotation_euler=r; col.objects.link(o)
    w=(1,.8,.56)
    for x in(8,14,26,32):
        for y in(7,12.5,17.3): area('down',(x,y,7.85),1.2,1.2,85,w)
    area('ring_fill',(20,8,6.2),4.4,4.4,420,w); area('door_fill',(20,17,7.8),4,2,220,w); area('vault_blue',(20,11.5,-.9),4,2,55,(.2,.5,1)); area('tablet_spot',(20,15.4,6.9),1.6,1,420,(1,.88,.68),(-.65,0,0))
    for x in(6.6,33.4): area('statue_spot',(x,10.6,6.6),.8,.8,190,(1,.86,.66),(-.75,0,0))
    ss=lambda a,b,v:(lambda t:t*t*(3-2*t))(min(1,max(0,(v-a)/(b-a))))
    S.render.fps=24; S.frame_start=1; S.frame_end=217
    for f in range(1,218,4):
        t=(f-1)/24; d,s,r=ss(1,1.7,t),ss(1.6,3.6,t),ss(3,8.3,t)
        for n,k in(('hatch_L',-1),('hatch_R',1)): O[n].location=(k*2.55*s,0,-.34*d); O[n].keyframe_insert('location',frame=f)
        for n in('tablet','lift'): O[n].location=(0,0,-3.95*(1-r)); O[n].keyframe_insert('location',frame=f)
    from mathutils import Vector
    for n,a,b,fov in(('CAM doors',(20,19.2,1.7),(20,4,2.7),82),('CAM chair',(20,3.45,2.55),(20,14.5,1),88),('CAM tablet',(23.6,17.6,1.7),(19.7,10.6,1.75),62)):
        c=bpy.data.cameras.new(n); c.angle=math.radians(fov); o=bpy.data.objects.new(n,c); o.location=a; o.rotation_euler=(Vector(b)-Vector(a)).to_track_quat('-Z','Y').to_euler(); col.objects.link(o)
    S.camera=bpy.data.objects['CAM doors']; S.frame_set(1); return O
