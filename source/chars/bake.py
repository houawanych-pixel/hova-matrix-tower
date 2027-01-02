import bpy,numpy as np,sys
from PIL import Image
S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=1; S.render.bake.use_selected_to_active=True; S.render.bake.cage_extrusion=.012; S.render.bake.max_ray_distance=.03; S.render.bake.margin=6
HAIR=dict(B0=(.20,.175,.235),B5=(.19,.165,.235),B4=(.42,.30,.22),A5=(.17,.15,.20),A0=(.15,.14,.16))
def hairfix(n,lo,q): # the unseen back of the head came out of Tripo olive: paint it the colour of the front hair, keep its strands
    if n not in HAIR: return q
    from PIL import ImageDraw
    from scipy.ndimage import gaussian_filter
    me=lo.data; P=np.array([v.co[:] for v in me.vertices]); hp=P[P[:,2]>1.6]; y0=(np.percentile(hp[:,1],2)+np.percentile(hp[:,1],98))/2; U=me.uv_layers[0].data; M=Image.new('L',(1024,1024)); D=ImageDraw.Draw(M); M2=Image.new('L',(1024,1024)); D2=ImageDraw.Draw(M2)
    for f in me.polygons:
        c=P[list(f.vertices)].mean(0)
        if (c[2]>1.53 and c[1]>y0-.005) or (n=='A5' and c[1]>.10 and c[2]>1.05): D.polygon([(U[l].uv[0]*1024,(1-U[l].uv[1])*1024) for l in f.loop_indices],fill=255,outline=255)
        if n=='A5' and c[1]>y0+.07 and c[2]>1.0: D2.polygon([(U[l].uv[0]*1024,(1-U[l].uv[1])*1024) for l in f.loop_indices],fill=255,outline=255)
        if n in('B0','B5','B4') and c[1]>y0-.035 and c[2]>1.655: D2.polygon([(U[l].uv[0]*1024,(1-U[l].uv[1])*1024) for l in f.loop_indices],fill=255,outline=255)
    r,g,b=q[...,0],q[...,1],q[...,2]; L=q@np.array([.3,.59,.11]); skin=(r>g*1.17)&(r>b*1.25)&(r>.40)|(L>.62); olive=(g>=b*1.06)&(g>r*.88)
    m=(np.asarray(M)>0)&~skin&(olive|(n in('A5','A0')))|(np.asarray(M2)>0)&(((r>g*1.08)&(r>b*1.15)&(r>.14))|olive); m&=~((np.asarray(M2)==0)&skin); k=gaussian_filter(m.astype(float),1.2)*(np.asarray(M)>0); l0=np.median(L[m]); L=np.where((np.asarray(M2)>0)&(L>l0*1.9),l0*1.3,L); t=np.array(HAIR[n]); new=t*np.clip(L/max(l0,.05),.45,1.9)[...,None]**.8; return q*(1-k[...,None])+new*k[...,None]
for n in sys.argv[1:]:
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    d=np.load(f'w/{n}_hi.npz'); t=n[0]; img=bpy.data.images.get(t+'.webp') or bpy.data.images.load(f'/home/claude/office/chars/{t}.webp')
    def mesh(v,f,name): me=bpy.data.meshes.new(name); me.from_pydata(v.tolist(),[],f.tolist()); me.polygons.foreach_set('use_smooth',[True]*len(f)); o=bpy.data.objects.new(name,me); S.collection.objects.link(o); return o
    hi=mesh(d['v'],d['f'],'hi'); L=hi.data.uv_layers.new(); L.data.foreach_set('uv',d['uv'][d['f'].ravel()].ravel().astype('f4'))
    m=bpy.data.materials.new('h'); m.use_nodes=True; N=m.node_tree.nodes; N.clear(); e=N.new('ShaderNodeEmission'); o=N.new('ShaderNodeOutputMaterial'); x=N.new('ShaderNodeTexImage'); x.image=img; m.node_tree.links.new(x.outputs[0],e.inputs[0]); m.node_tree.links.new(e.outputs[0],o.inputs[0]); hi.data.materials.append(m)
    p=np.fromfile(f'w/{n}.p','<f4').reshape(-1,3); s=np.fromfile(f'w/{n}.s','<u4').reshape(-1,3); a,inv=np.unique(s,return_inverse=True); lo=mesh(p[a],inv.reshape(-1,3),'lo')
    bpy.ops.object.select_all(action='DESELECT'); lo.select_set(True); bpy.context.view_layer.objects.active=lo; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.25,island_margin=.003,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    fc=p[a][inv.reshape(-1,3)].mean(1); hd=(fc[:,2]>1.5)&(np.abs(fc[:,0])<.16); U=lo.data.uv_layers[0].data; z=np.empty(len(U)*2,'f4'); U.foreach_get('uv',z); z=z.reshape(-1,3,2); z[hd]*=1.75; z[hd]+=3; U.foreach_set('uv',z.ravel())
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True,scale=True,margin_method='FRACTION',margin=.0015); bpy.ops.object.mode_set(mode='OBJECT')
    im=bpy.data.images.new('b',1024,1024,alpha=False); ml=bpy.data.materials.new('l'); ml.use_nodes=True; tn=ml.node_tree.nodes.new('ShaderNodeTexImage'); tn.image=im; ml.node_tree.nodes.active=tn; lo.data.materials.append(ml)
    hi.select_set(True); bpy.context.view_layer.objects.active=lo; bpy.ops.object.bake(type='EMIT')
    q=np.empty(1024*1024*4,'f4'); im.pixels.foreach_get(q); q=q.reshape(1024,1024,4)[::-1,:,:3]; q=np.clip(q,0,1); g=np.minimum(q[...,1],np.maximum(q[...,0],q[...,2])*1.03); q=np.dstack([q[...,0],g,q[...,2]])
    q=hairfix(n,lo,q)
    Image.fromarray((q*255+.5).astype('u1')).save(f'w/{n}.webp',quality=86,method=6)
    me=lo.data; uv=np.empty(len(me.loops)*2,'f4'); me.uv_layers[0].data.foreach_get('uv',uv); li=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',li); nr=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('normal',nr); np.savez(f'w/{n}_lo.npz',v=p[a],f=li.reshape(-1,3),uv=uv.reshape(-1,3,2),n=nr.reshape(-1,3)); print('BAKED',n,(q.max(2)<.004).mean().round(3),flush=True)
