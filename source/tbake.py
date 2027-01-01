# one tower floor: build, unwrap, bake its light, clean it, export it. All in one run so light and model always match.
import sys,time; from tbuild import *; from stage1 import make; import mats,rend as R; from tlight import LW
from dn import denoise; from scipy.ndimage import distance_transform_edt as edt; from PIL import Image
k=sys.argv[1]; RES=int(sys.argv[2]); SPP=int(sys.argv[3]); S=R.S
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
M=mats.tower_mats(); O=make([lambda P:level(P,k)],M,mats.SCALE); col=bpy.data.collections['HOVA_OFFICE']; T=TJ[k]; PM={}
for n,x,y,a in place(k):
    if n.startswith('door'): continue
    if n not in PM: p=Part('k_'+n); K[n](p,0); q=p.build(col,M,mats.SCALE); PM[n]=q.data; bpy.data.objects.remove(q)
    o=bpy.data.objects.new(n,PM[n]); o.location=(x,y,0); o.rotation_euler=(0,0,a); col.objects.link(o)
for r in T['rooms']:
    x0,y0,x1,y1=r['box']; W,D=x1-x0,y1-y0; s=4 if T['top']<5 else 5; nx,ny=max(1,round(W/s)),max(1,round(D/s))
    for i in range(nx):
        for j in range(ny):
            x,y=x0+W*(i+.5)/nx,y0+D*(j+.5)/ny
            if T['void'] in('both','ceil') and 16<x<24 and 4<y<12: continue
            R.area('l',(x,y,T['top']-.16),1.2,1.2,W*D/(nx*ny)*LW(T,k,r),(1,.82,.60))
if T['void']: R.area('void',(20,8,T['top']+.2),6,6,260 if k=='lobby' else 120,(1,.85,.68))
if k=='vault': R.area('hv',(20,11.5,3.2),4,2,70,(.3,.6,1)); 
if k=='club':
    for x in(6.5,10.5,14.5,18.5): R.area('pw',(x,8,-.2),1.5,5,38,(.35,.75,1))
if k=='museum':
    for x,y in((20,8),(36,8),(4,8)): R.area('sp',(x,y,7.3),1.4,1.4,150,(1,.80,.5))
if 'water' in O: O['water'].hide_render=True
R.world((.10,.18,.42),.30)
LM={'HM_marble_floor','HM_marble_wall','HM_marble_black','HM_walnut','HM_parquet','HM_carpet','HM_plaster','HM_concrete','HM_cedar','HM_slate','HM_mosaic'}
import bmesh
def split(o,pred,name):
    me2=o.data.copy(); o2=bpy.data.objects.new(name,me2); col.objects.link(o2)
    for me,f_ in((o.data,lambda m:pred(m)),(me2,lambda m:not pred(m))):
        bm=bmesh.new(); bm.from_mesh(me); mm=[m.name for m in me.materials]; bmesh.ops.delete(bm,geom=[f for f in bm.faces if f_(mm[f.material_index])],context='FACES'); bm.to_mesh(me); bm.free()
    return o2
def join(obs,name):
    obs=[o for o in obs if len(o.data.polygons)]; bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.join(); obs[0].name=name; return obs[0]
cap=O.pop('cap',None); wat=O.pop('water',None); lit=[];dark=[]
DEN={'pool':.8,'shell':.35,'ceil':.55,'clad':.9,'floors':1.15,'stair':.8,'pillars':.8}
for n,o in O.items():
    d=split(o,lambda m:m not in LM,n+'_x'); lit.append(o); dark.append(d)
    if not len(o.data.polygons): continue
    uv=o.data.uv_layers.new(name='LM'); o.data.uv_layers.active=uv; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=0,scale_to_bounds=False,correct_aspect=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    me=o.data; me.calc_loop_triangles(); u=np.empty(len(me.loops)*2); uv=me.uv_layers['LM']; uv.data.foreach_get('uv',u); u=u.reshape(-1,2); v=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3)
    t_=np.array([t.vertices[:] for t in me.loop_triangles]); L=np.array([t.loops[:] for t in me.loop_triangles]); A3=np.linalg.norm(np.cross(v[t_[:,1]]-v[t_[:,0]],v[t_[:,2]]-v[t_[:,0]]),axis=1).sum(); e1,e2=u[L[:,1]]-u[L[:,0]],u[L[:,2]]-u[L[:,0]]; A2=np.abs(e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0]).sum()
    u*=math.sqrt(A3/max(A2,1e-9))*DEN.get(n,1); uv.data.foreach_set('uv',u.ravel())
A=join(lit,'ROOM'); X=join(dark,'TRIM'); bpy.ops.object.select_all(action='DESELECT'); A.select_set(True); bpy.context.view_layer.objects.active=A; A.data.uv_layers.active=A.data.uv_layers['LM']
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True,scale=True,margin_method='FRACTION',margin=1.5/RES,shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
im=bpy.data.images.new('lm',RES,RES,float_buffer=True,alpha=False); im.colorspace_settings.name='Non-Color'; 
for s in A.material_slots:
    t=s.material.node_tree; n=t.nodes.new('ShaderNodeTexImage'); n.image=im; t.nodes.active=n
    if s.material.name=='HM_marble_black':
        b=next(q for q in t.nodes if q.type=='BSDF_PRINCIPLED')
        for l in list(t.links):
            if l.to_socket==b.inputs['Base Color']: t.links.remove(l)
        b.inputs['Base Color'].default_value=(.05,.045,.04,1); b.inputs['Coat Weight'].default_value=0
R.setup(100,100,SPP); S.render.use_persistent_data=False; S.cycles.use_adaptive_sampling=False; S.cycles.max_bounces=6; S.cycles.diffuse_bounces=4
t0=time.time(); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=4,margin_type='EXTEND',use_clear=True); print(k,'baked in',round(time.time()-t0),flush=True)
a=np.empty(RES*RES*4,'f4'); im.pixels.foreach_get(a); a=a.reshape(RES,RES,4)[...,:3]; m=a.max(2)>1e-4; ix=edt(~m,return_distances=False,return_indices=True); b=denoise(np.minimum(a[ix[0],ix[1]],20)); np.save(f'out/t_{k}.npy',b)
x=np.clip(b[::-1]/5,0,1); s=np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055); Image.fromarray((np.clip(s+(np.random.default_rng(0).random(s.shape)-.5)/255,0,1)*255+.5).astype('uint8')).save(f'dist/assets/lm_{k}.webp',quality=88,method=6)
print('covered',m.mean(),'median',np.median(b[m]))
P2=[]
for o in [A,X]+([cap] if cap else [])+([wat] if wat else []):
    ms=[q.name for q in o.data.materials]; nm=o.name; q=o.copy(); q.data=o.data.copy(); col.objects.link(q); mi=[p.material_index for p in o.data.polygons]; q.data.materials.clear()
    for n in ms: q.data.materials.append(bpy.data.materials.get('E_'+n) or bpy.data.materials.new('E_'+n))
    q.data.polygons.foreach_set('material_index',mi); q.name='T_'+{'ROOM':'room','TRIM':'trim','water':'water'}.get(nm,'cap'); P2.append(q)
bpy.ops.object.select_all(action='DESELECT')
for q in P2: q.select_set(True)
bpy.ops.export_scene.gltf(filepath=f'out/t_{k}.glb',use_selection=True,export_apply=True,export_yup=True,export_animations=False); print(k,'done',flush=True)
