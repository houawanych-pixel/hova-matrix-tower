import bpy,numpy as np,sys
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=6; S.render.film_transparent=False; S.view_settings.view_transform='Standard'
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.16,.17,.2,1)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); S.collection.objects.link(co); S.camera=co; cam.type='ORTHO'
for t in 'AB':
    d=np.load(t+'.npz'); p,u,i,l=d['p'],d['u'],d['i'],d['l']
    img=bpy.data.images.load(f'/home/claude/office/chars/{t}.webp'); m=bpy.data.materials.new(t); m.use_nodes=True; n=m.node_tree.nodes; n.clear(); e=n.new('ShaderNodeEmission'); o=n.new('ShaderNodeOutputMaterial'); x=n.new('ShaderNodeTexImage'); x.image=img; m.node_tree.links.new(x.outputs[0],e.inputs[0]); m.node_tree.links.new(e.outputs[0],o.inputs[0])
    C=[]
    for b in range(l.max()+1):
        q=p[l==b]; C.append((0 if q[:,1].mean()>0 else 1,-(q[:,2].min()+q[:,2].max())/2,b))
    C.sort(); order=[b for *_,b in C]; np.save(t+'_order.npy',order); xo=0
    for k,b in enumerate(order):
        f=i[l[i[:,0]]==b]; a,inv=np.unique(f,return_inverse=True); q=p[a]; f=inv.reshape(-1,3); q=q-[(q[:,0].min()+q[:,0].max())/2,q[:,1].min(),(q[:,2].min()+q[:,2].max())/2]; H=q[:,1].max(); q=q*1.8/H
        V=np.c_[-q[:,2],-q[:,0],q[:,1]]                       # blender: x right of picture, front to -y, z up
        me=bpy.data.meshes.new(f'{t}{k}'); me.from_pydata(V.tolist(),[],f.tolist()); L=me.uv_layers.new(); uv=u[a][f.ravel()]; L.data.foreach_set('uv',np.c_[uv[:,0],1-uv[:,1]].ravel().astype('f4')); me.materials.append(m); ob=bpy.data.objects.new(me.name,me); S.collection.objects.link(ob); ob.location=(k*1.5,0,0 if t=='A' else -2.1)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/office/chars/raw.blend')
S.render.resolution_x=2400; S.render.resolution_y=1020*1; 
for z,name in((.95,'A'),(-1.15,'B')):
    for h in(0,1): cam.ortho_scale=7.6; S.render.resolution_x=2000; S.render.resolution_y=560; co.location=(3+h*7.5,-10,z); co.rotation_euler=(1.5708,0,0); S.render.filepath=f'/home/claude/office/chars/v_{name}{h}.png'; bpy.ops.render.render(write_still=True)
