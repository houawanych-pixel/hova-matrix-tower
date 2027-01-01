import bpy,numpy as np,rend as R
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
d=np.load('data/statue.npz'); 
m=bpy.data.materials.new('m'); m.use_nodes=True; b=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0]; b.inputs['Base Color'].default_value=(.25,.23,.22,1); b.inputs['Metallic'].default_value=.6; b.inputs['Roughness'].default_value=.38
for i,a in enumerate((0,.7,3.14)):
    me=bpy.data.meshes.new('s'); me.from_pydata(d['v'].tolist(),[],d['f'].tolist()); me.shade_smooth(); me.set_sharp_from_angle(angle=.7); me.materials.append(m)
    o=bpy.data.objects.new('s',me); o.location=(-i*1.35,0,0); o.rotation_euler=(0,0,a); R.S.collection.objects.link(o)
R.setup(1300,960,32); R.world((.3,.35,.5),.5); R.area('a',(1,4,4),2,2,300,(1,.85,.6),(-.9,0,0)); R.area('b',(-5,2,3),2,2,200,(.6,.7,1),(-.9,0,-1.2))
R.cam((-1.35,6.4,1.6),(-1.35,0,1.3),38); R.shot('out/statue.png')
