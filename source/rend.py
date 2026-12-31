import bpy,math
from mathutils import Vector
S=bpy.context.scene
def setup(w=1280,h=720,spp=48,exp=0,look='AgX - Medium High Contrast'):
    S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.use_adaptive_sampling=True
    S.cycles.max_bounces=8; S.cycles.sample_clamp_indirect=6; S.cycles.caustics_reflective=False; S.cycles.caustics_refractive=False
    S.render.resolution_x=w; S.render.resolution_y=h; S.view_settings.view_transform='AgX'; S.view_settings.exposure=exp
    try: S.view_settings.look=look
    except Exception as e: print(e)
    S.render.image_settings.file_format='PNG'; S.render.use_persistent_data=True
def cam(loc,tgt,fov=75,ortho=None):
    c=bpy.data.objects.get('CAM') or bpy.data.objects.new('CAM',bpy.data.cameras.new('CAM'))
    if c.name not in S.collection.objects: S.collection.objects.link(c)
    c.location=loc; d=Vector(tgt)-Vector(loc); c.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); c.data.clip_end=2000;c.data.clip_start=.02
    if ortho: c.data.type='ORTHO'; c.data.ortho_scale=ortho; c.rotation_euler=(0,0,0)
    else: c.data.type='PERSP'; c.data.angle=math.radians(fov)
    S.camera=c
def shot(p): S.render.filepath=p; bpy.ops.render.render(write_still=True)
def area(name,loc,sx,sy,e,col=(1,1,1),rot=(0,0,0)):
    l=bpy.data.lights.new(name,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=col
    o=bpy.data.objects.new(name,l); o.location=loc; o.rotation_euler=rot; S.collection.objects.link(o); return o
def world(col,s):
    w=S.world or bpy.data.worlds.new('W'); S.world=w; w.use_nodes=True; b=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=s
