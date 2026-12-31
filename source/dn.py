# OIDN denoise through Blender's compositor
import bpy,numpy as np,sys
def denoise(a):
    h,w=a.shape[:2]; S=bpy.context.scene; im=bpy.data.images.new('n',w,h,float_buffer=True,alpha=False); im.colorspace_settings.name='Linear Rec.709'
    im.pixels.foreach_set(np.dstack([a,np.ones((h,w,1),'f4')]).astype('f4').ravel()); im.update(); im.filepath_raw='/tmp/n.exr'; im.file_format='OPEN_EXR'; im.save()
    im=bpy.data.images.load('/tmp/n.exr',check_existing=False)
    g=bpy.data.node_groups.new('c','CompositorNodeTree'); g.interface.new_socket('Image',in_out='OUTPUT',socket_type='NodeSocketColor')
    i=g.nodes.new('CompositorNodeImage'); i.image=im; d=g.nodes.new('CompositorNodeDenoise'); o=g.nodes.new('NodeGroupOutput'); g.links.new(i.outputs[0],d.inputs[0]); g.links.new(d.outputs[0],o.inputs[0])
    for s in d.inputs: 
        if s.name=='HDR': s.default_value=True
    S.compositing_node_group=g; S.render.use_compositing=True; S.render.resolution_x=w; S.render.resolution_y=h; S.render.resolution_percentage=100
    if not S.camera: c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(c); S.camera=c
    S.render.engine='CYCLES'; S.cycles.samples=1; S.render.image_settings.file_format='OPEN_EXR'; S.view_settings.view_transform='Raw'; S.render.filepath='/tmp/o.exr'; bpy.ops.render.render(write_still=True)
    r=bpy.data.images.load('/tmp/o.exr',check_existing=False); r.colorspace_settings.name='Non-Color'; q=np.empty(w*h*4,'f4'); r.pixels.foreach_get(q); return q.reshape(h,w,4)[...,:3]
if __name__=='__main__':
    a=np.load(sys.argv[1]); b=denoise(a); print(a.mean(),b.mean(),a[900:1000,1400:1500].std(),b[900:1000,1400:1500].std()); np.save(sys.argv[1].replace('.npy','_dn.npy'),b)
