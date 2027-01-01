# joins the room into web-light groups, bakes all lighting into lightmaps, exports GLB
import sys; sys.argv=['x','2048',sys.argv[1]]; from build2 import *; from stage1 import make; import mats,rend as R,time,bmesh
from mathutils import Vector
RES=int(sys.argv[1]); SPP=int(sys.argv[2])
S=bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
M=mats.all_mats(); O=make(ALL,M,mats.SCALE); col=bpy.data.collections['HOVA_OFFICE']; C=mats.world_city(col)
def lights():
    warm=(1,.80,.56)
    for x in(8,14,26,32):
        for y in(7,12.5,17.3): R.area('dn',(x,y,7.85),1.2,1.2,85,warm)
    R.area('ringd',(20,8,6.2),4.4,4.4,420,warm); R.area('door',(20,17,7.8),4,2,220,warm)
    for x in(6.6,33.4): R.area('st',(x,10.6,6.6),.8,.8,190,(1,.86,.66),(-.75,0,0))
    R.area('vault',(20,11.5,-.9),4,2,55,(.2,.5,1)); R.area('tabl',(20,15.4,6.9),1.6,1,420,(1,.88,.68),(-.65,0,0)); R.area('tabl2',(20,7.8,6.0),1.6,1,240,(1,.88,.68),(.75,0,0))
lights(); R.world((.10,.18,.42),.35)
for n in('tabl','tabl2'): bpy.data.objects[n].hide_render=True
# --- drop what nobody can ever see
def cull(n,keep):
    me=O[n].data; bm=bmesh.new(); bm.from_mesh(me); a=len(bm.faces); bmesh.ops.delete(bm,geom=[f for f in bm.faces if not keep(f.calc_center_median(),f.normal)],context='FACES'); print('cull',n,a,'->',len(bm.faces)); bm.to_mesh(me); bm.free()
inroom=lambda c:3.8<c.x<36.2 and c.y<20.16
cull('walls',lambda c,n:(inroom(c) and c.y>4.1 and n.z<.5) or (9.9<c.x<10.1 or 29.9<c.x<30.1) and c.y<4.2)
cull('floor',lambda c,n:(n.z>.5 and c.z>-.01) or (17.4<c.x<22.6 and 10.2<c.y<12.8 and abs(n.z)<.5))
cull('ceiling',lambda c,n:n.z<-.5 or (abs(n.z)<.5 and (c.x-20)**2+(c.y-8)**2<5.75**2)); cull('platform',lambda c,n:n.z>-.5 and c.z>.0)
cull('vault',lambda c,n:n.z>.5 and c.z<-3.9 or (abs(n.z)<.5 and c.x>4.0 and c.x<36 and c.y<20.02))
cull('hatch_L',lambda c,n:True)

LMAT={'HM_marble_floor','HM_marble_wall','HM_marble_black','HM_walnut','HM_plaster','HM_concrete','HM_leather','HM_statue','HM_banner'}
# tablet lightmap: front | back side by side, edge strip on top
T=O['tablet']; me=T.data; uv0=me.uv_layers[0]; lm=me.uv_layers.new(name='LM'); nrm=[p.normal.y for p in me.polygons]; sidem=[me.materials[p.material_index].name=='HM_stone_side' for p in me.polygons]
for p in me.polygons:
    for l in p.loop_indices:
        c=me.vertices[me.loops[l].vertex_index].co; q=uv0.data[l].uv
        if sidem[p.index]: lm.data[l].uv=((c.x-18.4)/3.2*.45+.02 if abs(p.normal.z)>.7 else (c.z-.2)/3.3*.45+(.02 if p.normal.x<0 else .51),.915+(c.y-11.1)/.8*.035+(.04 if abs(p.normal.z)>.7 else 0))
        else: lm.data[l].uv=(.01+.48*q[0]+(0 if c.y>11.5 else .5),.01+.88*q[1])
me.uv_layers.active=lm
# --- bake
def target(o,res,name):
    im=bpy.data.images.new(name,res,res,float_buffer=True,alpha=False); im.colorspace_settings.name='Non-Color'; 
    for s in o.material_slots:
        t=s.material.node_tree; n=t.nodes.get('BAKE') or t.nodes.new('ShaderNodeTexImage'); n.name='BAKE'; n.image=im; t.nodes.active=n
        b=next((x for x in t.nodes if x.type=='BSDF_PRINCIPLED'),None)
        if s.material.name=='HM_marble_black':
            for l in list(t.links):
                if l.to_socket==b.inputs['Base Color']: t.links.remove(l)
            b.inputs['Base Color'].default_value=(.05,.045,.04,1); b.inputs['Coat Weight'].default_value=0
        if s.material.name=='HM_statue': b.inputs['Metallic'].default_value=0
    return im
def denoise(im,path):
    a=np.empty(im.size[0]*im.size[1]*4,'f4'); im.pixels.foreach_get(a); a=a.reshape(im.size[1],im.size[0],4)[...,:3]; np.save(path,a); print(path,a.mean(),np.percentile(a,[50,99,99.9]),flush=True)
def bake(o,res,spp,name):
    R.setup(100,100,spp); S.render.use_persistent_data=False; S.cycles.use_adaptive_sampling=False; S.cycles.max_bounces=6; S.cycles.diffuse_bounces=4; im=target(o,res,name); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    t=time.time(); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=4,margin_type='EXTEND',use_clear=True); print(name,round(time.time()-t),'s',flush=True); denoise(im,f'out/{name}.npy')
def lift(z):
    for n in('tablet','lift'): O[n].location.z=z
    q=2.55 if z==0 else 0; O['hatch_L'].location=(-q,0,-.34 if q else 0); O['hatch_R'].location=(q,0,-.34 if q else 0)

for n in('tabl','tabl2'): bpy.data.objects[n].hide_render=False
lift(0); bpy.context.view_layer.update()
bake(T,1536,SPP,'lm_tablet')
q=T.copy(); q.data=T.data.copy(); col.objects.link(q); q.data.materials.clear()
for m0 in T.data.materials: q.data.materials.append(bpy.data.materials.new('E_'+m0.name))
q.data.polygons.foreach_set('material_index',[p.material_index for p in T.data.polygons]); q.name='W_tablet'; q.location=(0,0,0)
bpy.ops.object.select_all(action='DESELECT'); q.select_set(True)
bpy.ops.export_scene.gltf(filepath='out/tablet_raw.glb',use_selection=True,export_yup=True,export_animations=False)
print('tablet size',[round(v,2) for v in q.dimensions],'top',max(v.co.z for v in q.data.vertices),'faces',len(q.data.polygons))
