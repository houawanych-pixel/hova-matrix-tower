# furniture + doors: soft shading baked into the pieces themselves, so hundreds of copies stay light
import sys; from tkit import *; import mats,rend as R; S=R.S
import tbuild
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
M=mats.tower_mats(); col=bpy.data.collections.new('K'); S.collection.children.link(col)
need=sorted({n for k in('lobby','club','museum','show','game','vault','boss') for n,*_ in tbuild.place(k)}); print(len(need),need)
TL=R.area('t',(0,-1,6),7,7,900,(1,.95,.9)); R.area('s',(5,4,3),3,3,120,(1,.95,.9),(-.9,.0,2.4)); R.world((.6,.62,.7),.55)
f=Part('f'); f.ext(rect(-6,-6,6,6),-.05,0,'marble_wall'); f.build(col,M,mats.SCALE)
S.render.engine='CYCLES'; S.cycles.samples=96; S.cycles.max_bounces=4; S.render.bake.target='VERTEX_COLORS'
for m in bpy.data.materials:
    if m.node_tree:
        for b in m.node_tree.nodes:
            if b.type=='BSDF_PRINCIPLED' and m.name in('HM_marble_black','HM_dark','HM_leather','HM_steel','HM_silver','HM_mirror'):
                for l in list(m.node_tree.links):
                    if l.to_socket==b.inputs['Base Color']: m.node_tree.links.remove(l)
                b.inputs['Base Color'].default_value=(.06,.06,.06,1); b.inputs['Metallic'].default_value=0
obs=[]
for n in need:
    p=Part(n); K[n](p,0); o=p.build(col,M,mats.SCALE); c=o.data.color_attributes.new('LIT','FLOAT_COLOR','CORNER'); o.data.color_attributes.active_color=c
    for q in obs: q.hide_render=True
    big=o.dimensions.z>4; TL.location=(0,4,13) if big else (0,-1,6); TL.rotation_euler=(-.3,0,0) if big else (0,0,0); TL.data.energy=4200 if big else 900
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'})
    a=np.empty(len(o.data.loops)*4,'f4'); c.data.foreach_get('color',a); a=a.reshape(-1,4)[:,:3]; obs.append(o); o['mx']=float(np.percentile(a,95)); 
    a=np.clip(a/1.6,0,1)**.5; c.data.foreach_set('color',np.c_[a,np.ones(len(a))].astype('f4').ravel())
print('light levels',{o.name:round(o['mx'],2) for o in obs[:8]})
E_={}
for o in obs:
    ms=[q.name for q in o.data.materials]; mi=[p.material_index for p in o.data.polygons]; o.data.materials.clear()
    for n in ms: o.data.materials.append(bpy.data.materials.get('E_'+n) or bpy.data.materials.new('E_'+n))
    o.data.polygons.foreach_set('material_index',mi); o.name='K_'+o.name; o.hide_render=False
bpy.ops.object.select_all(action='DESELECT')
for o in obs: o.select_set(True)
bpy.ops.export_scene.gltf(filepath='out/kit.glb',use_selection=True,export_apply=True,export_yup=True,export_animations=False,export_vertex_color='ACTIVE'); print('kit done')
