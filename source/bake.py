# joins the room into web-light groups, bakes all lighting into lightmaps, exports GLB
import sys; from build2 import *; from stage1 import make; import mats,rend as R,time,bmesh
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
# --- visibility: keep only faces that can be seen from somewhere you can stand (or in the floor reflection)
from mathutils.bvhtree import BVHTree
import random; random.seed(3)
bm=bmesh.new()
for n,o in O.items():
    if n not in('hatch_L','hatch_R','tablet','lift','window_glass','desk_screen'): bm.from_mesh(o.data)
bvh=BVHTree.FromBMesh(bm); bm.free(); VP=[]
while len(VP)<90:
    x,y=random.uniform(5,35),random.uniform(.8,19)
    if math.hypot(x-20,y-14.5)>13.8 and y<5 or (y<5 and not 10.5<x<29.5): continue
    d=max(10-x,x-30,y-6.4); h=.9 if d<=0 else max(0,.9-.18*math.ceil(d/.36)); z=h+random.choice((1.68,1.68,1.3,.12)); VP.append(Vector((x,y,z)))
VP+=[Vector((x,y,z)) for x,y,z in((17.2,9.9,1.7),(22.8,13,1.7),(20,9.8,1.7),(20,13.2,1.7),(17,11.5,1.7),(23,11.5,1.7),(20,3.2,2.2))]
def seen(f):
    v=[q.co for q in f.verts]; c=f.calc_center_median(); n=f.normal; k=len(v); a=f.calc_area(); pts=[c]+[c.lerp(q,.92) for q in v[:12]]
    if a>.3:
        for _ in range(min(40,int(a*6)+8)):
            i=random.randrange(k); t=random.random()**.5; pts.append(c.lerp(v[i].lerp(v[(i+1)%k],random.random()),t*.98))
    for p in pts:
        p=p+n*.003
        for e in random.sample(VP,len(VP)):
            d=e-p; L=d.length
            if d.dot(n)<=1e-4: continue
            if bvh.ray_cast(p,d/L,L)[0] is None: return True
    return False
tot=[0,0]; import json; DF='out/dead.json'; DEAD=json.load(open(DF)) if not SPP else {}
for n,o in O.items():
    if n in('hatch_L','hatch_R','tablet','lift','window_glass','desk_screen','statue_L','statue_R','banner_L','banner_R','chair'): continue
    b=bmesh.new(); b.from_mesh(o.data); b.faces.ensure_lookup_table(); a=len(b.faces); mm=[m.name for m in o.data.materials]
    if SPP: DEAD[n]=[f.index for f in b.faces if mm[f.material_index] in LMAT and not seen(f)]
    dead=[b.faces[i] for i in DEAD[n]]; tot[0]+=a; tot[1]+=len(dead); bmesh.ops.delete(b,geom=dead,context='FACES'); b.to_mesh(o.data); b.free()
if SPP: json.dump(DEAD,open(DF,'w'))
print('visibility: removed',tot[1],'of',tot[0],flush=True)
MOV=('hatch_L','hatch_R','tablet','lift')
def split(o,pred,name):
    # move faces matching pred to a new object
    me2=o.data.copy(); o2=bpy.data.objects.new(name,me2); col.objects.link(o2)
    for me,f_ in((o.data,lambda f:pred(f,o)),(me2,lambda f:not pred(f,o))):
        bm=bmesh.new(); bm.from_mesh(me); mm=[m.name for m in me.materials]
        bmesh.ops.delete(bm,geom=[f for f in bm.faces if f_(type('F',(),dict(m=mm[f.material_index],n=f.normal.copy(),c=f.calc_center_median())))],context='FACES'); bm.to_mesh(me); bm.free()
    return o2
def join(obs,name):
    obs=[o for o in obs if len(o.data.polygons)]; bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.join(); obs[0].name=name; return obs[0]
st=[n for n in O if n not in MOV and n not in('window_glass','desk_screen','walls')]+['walls']
lit=[];dark=[]
for n in st:
    o=O[n]; o['dens']=1.0
    d=split(o,lambda f,_:f.m not in LMAT,n+'_x'); lit.append(o); dark.append(d)
dens={'statue_L':2.2,'statue_R':2.2,'chair':3.0,'desk':1.6,'vault':.35,'ceiling':.7,'ceiling_slats':.35}
from math import radians
for o in lit:
    uv=o.data.uv_layers.new(name='LM'); o.data.uv_layers.active=uv
    if not len(o.data.polygons): continue
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=radians(66),island_margin=0,scale_to_bounds=False,correct_aspect=False)
    bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    # set real density: uv units = metres * dens
    me=o.data; me.calc_loop_triangles(); u=np.empty(len(me.loops)*2); uv=me.uv_layers['LM']; uv.data.foreach_get('uv',u); u=u.reshape(-1,2)
    v=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',v); v=v.reshape(-1,3); T=np.array([t.vertices[:] for t in me.loop_triangles]); L=np.array([t.loops[:] for t in me.loop_triangles])
    A3=np.linalg.norm(np.cross(v[T[:,1]]-v[T[:,0]],v[T[:,2]]-v[T[:,0]]),axis=1).sum(); e1,e2=u[L[:,1]]-u[L[:,0]],u[L[:,2]]-u[L[:,0]]; A2=np.abs(e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0]).sum()
    u*=math.sqrt(A3/max(A2,1e-9))*dens.get(o.name,1); uv.data.foreach_set('uv',u.ravel())
FLOORO=O['floor']; A=join(lit,'ROOM'); X_=join(dark,'TRIM')
bpy.ops.object.select_all(action='DESELECT'); A.select_set(True); bpy.context.view_layer.objects.active=A; A.data.uv_layers.active=A.data.uv_layers['LM']
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True,scale=True,margin_method='FRACTION',margin=1.5/RES,shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
U_=A.data.uv_layers['LM']; k=len(A.data.loops)*2; b_=np.empty(k)
if SPP: U_.data.foreach_get('uv',b_); np.save('out/uv.npy',b_)
else: b_=np.load('out/uv.npy'); assert len(b_)==k; U_.data.foreach_set('uv',b_)
# tablet lightmap: front | back side by side, edge strip on top
T=O['tablet']; me=T.data; uv0=me.uv_layers[0]; lm=me.uv_layers.new(name='LM'); nrm=[p.normal.y for p in me.polygons]; sidem=[me.materials[p.material_index].name=='HM_stone_side' for p in me.polygons]
for p in me.polygons:
    for l in p.loop_indices:
        c=me.vertices[me.loops[l].vertex_index].co; q=uv0.data[l].uv
        if sidem[p.index]: lm.data[l].uv=((c.x-18.4)/3.2*.45+.02 if abs(p.normal.z)>.7 else (c.z-.2)/3.3*.45+(.02 if p.normal.x<0 else .51),.915+(c.y-11.1)/.8*.035+(.04 if abs(p.normal.z)>.7 else 0))
        else: lm.data[l].uv=(.01+.48*q[0]+(0 if c.y>11.5 else .5),.01+.88*q[1])
me.uv_layers.active=lm
import hashlib; _v=np.array([A.data.vertices[l.vertex_index].co[:] for l in A.data.loops]).round(4); print('loops',len(_v),hashlib.md5(_v.tobytes()).hexdigest()[:8],{n:(len(O[n].data.polygons) if n in MOV else 0) for n in ('tablet',)})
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
if SPP:
    ONLY=len(sys.argv)>3
    if not ONLY: lift(-3.95); bake(A,RES,SPP,'lm_room')
    lift(0); 
    for n in('tabl','tabl2'): bpy.data.objects[n].hide_render=False
    bpy.context.view_layer.update(); S.render.use_persistent_data=False
    bake(T,1024,SPP,'lm_tablet')
    if ONLY: sys.exit()
    lift(-3.95)
    for n in('tabl','tabl2'): bpy.data.objects[n].hide_render=True
    c=bpy.data.objects.new('P',bpy.data.cameras.new('P')); S.collection.objects.link(c); c.data.type='PANO'
    try: c.data.panorama_type='EQUIRECTANGULAR'
    except Exception: c.data.cycles.panorama_type='EQUIRECTANGULAR'
    c.location=(20,11.5,2.6); c.rotation_euler=(math.pi/2,0,0); S.camera=c; R.setup(1024,512,64); S.view_settings.view_transform='Standard'; S.view_settings.look='None'; S.render.image_settings.file_format='OPEN_EXR'; S.render.filepath='out/env.exr'; bpy.ops.render.render(write_still=True)

if SPP: sys.exit()
# ---- EXPORT (run with samples 0, after denoise): thin faces borrow their big neighbour's light; statue + leather get smooth per-vertex light
LMI=np.load('out/lm_room_dn.npy')
me=A.data; uvl=me.uv_layers['LM']; nL=len(me.loops); u=np.empty(nL*2); uvl.data.foreach_get('uv',u); u=u.reshape(-1,2)
def samp(p): 
    x=np.clip((p*RES).astype(int),0,RES-1); return LMI[x[...,1],x[...,0]]
mn=[m.name for m in me.materials]; P=list(me.polygons); L_v=np.empty(nL,int); me.loops.foreach_get('vertex_index',L_v)
ar=np.zeros(len(P)); wd=np.zeros(len(P))
for p in P:
    q=u[list(p.loop_indices)]; x,y=q[:,0],q[:,1]; ar[p.index]=abs((x*np.roll(y,-1)-np.roll(x,-1)*y).sum())/2; wd[p.index]=ar[p.index]/max(np.linalg.norm(q-np.roll(q,-1,0),axis=1).max(),1e-9)*RES
v2p={}
for p in P:
    for v in p.vertices: v2p.setdefault(v,[]).append(p.index)
new=u.copy(); cnt=0
smooth_m={'HM_statue','HM_leather'}
for p in P:
    if wd[p.index]>=2.6 or mn[p.material_index] in smooth_m: continue
    c={}; sh={}
    for v in p.vertices:
        for k in v2p[v]: sh[k]=sh.get(k,0)+1
    if any(n>1 and k!=p.index and P[k].normal.dot(p.normal)>.98 for k,n in sh.items()): continue
    for v in p.vertices:
        for k in v2p[v]:
            if k!=p.index and wd[k]>=2.6 and abs(P[k].normal.dot(p.normal))<.92: c[k]=c.get(k,0)+1
    if not c: continue
    k=max(c,key=lambda k:(c[k],ar[k])); K=P[k]; kl=list(K.loop_indices); ku=u[kl]; kc=ku.mean(0); kv=[me.vertices[L_v[l]].co for l in kl]
    for l in p.loop_indices:
        co=me.vertices[L_v[l]].co; j=min(range(len(kl)),key=lambda j:(kv[j]-co).length_squared); d=kc-ku[j]; n=np.linalg.norm(d); new[l]=ku[j]+d/max(n,1e-9)*min(n,1.8/RES)
    cnt+=1
print('thin faces relit',cnt)
# per-vertex light
acc=np.zeros((len(me.vertices),3)); w=np.zeros(len(me.vertices))
for p in P:
    if mn[p.material_index] not in smooth_m: continue
    ls=list(p.loop_indices); c=u[ls].mean(0)
    for l in ls:
        for t in(.25,.5,.75): 
            s_=samp(u[l]*(1-t)+c*t); acc[L_v[l]]+=np.minimum(s_,5)*p.area; w[L_v[l]]+=p.area
acc/=np.maximum(w,1e-12)[:,None]
E_=np.array([e.vertices[:] for e in me.edges]); dg=np.zeros(len(acc)); np.add.at(dg,E_[:,0],1); np.add.at(dg,E_[:,1],1)
for _ in range(1): s2=np.zeros_like(acc); np.add.at(s2,E_[:,0],acc[E_[:,1]]); np.add.at(s2,E_[:,1],acc[E_[:,0]]); acc=np.where((w>0)[:,None],.45*acc+.55*s2/np.maximum(dg,1)[:,None],acc)
uvl.data.foreach_set('uv',new.ravel())
at=me.color_attributes.new('LIT','FLOAT_COLOR','POINT'); at.data.foreach_set('color',np.c_[np.clip(acc/5,0,1)**.5,np.ones(len(acc))].ravel()); me.color_attributes.active_color=at
ST=split(A,lambda f,_:f.m in smooth_m,'SMOOTH')
A.data.color_attributes.remove(A.data.color_attributes['LIT'])
while len(ST.data.uv_layers)>1: ST.data.uv_layers.remove(ST.data.uv_layers['LM'])
# export first (geometry only)
lift(0) ; O['hatch_L'].location=O['hatch_R'].location=(0,0,0)
exp=[A,ST,X_,O['window_glass'],O['desk_screen'],*[O[n] for n in MOV]]
P2=[]
for o in exp:
    q=o.copy(); q.data=o.data.copy(); P2.append(q); col.objects.link(q); q.data.materials.clear()
    for s in o.data.materials: m=bpy.data.materials.get('E_'+s.name) or bpy.data.materials.new('E_'+s.name); q.data.materials.append(m)
    q.data.polygons.foreach_set('material_index',[p.material_index for p in o.data.polygons]); nm=o.name; q.name='W_'+nm
bpy.ops.object.select_all(action='DESELECT')
for q in P2: q.select_set(True)
bpy.ops.export_scene.gltf(filepath='out/office_raw.glb',use_selection=True,export_apply=True,export_yup=True,export_animations=False,export_materials='EXPORT',export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_active_vertex_color_when_no_material=True)
for q in P2: bpy.data.objects.remove(q)
