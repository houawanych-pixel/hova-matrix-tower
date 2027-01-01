import bpy,os
HERE=os.path.dirname(os.path.abspath(__file__))
SCALE=dict(marble_white=4.8,marble_wall=3.2,wall=3.2,marble_black=2.6,walnut=2.0,parquet=2.4,carpet=2.0,cedar=1.5,slate=2.4,mosaic=1.28,turf=1.2)
def mk(name,col=(1,1,1),r=.5,metal=0,tex=None,emit=None,es=0,alpha=1,normal=None,spec=.5,coat=0):
    m=bpy.data.materials.get('HM_'+name) or bpy.data.materials.new('HM_'+name); m.use_nodes=True; t=m.node_tree; t.nodes.clear()
    o=t.nodes.new('ShaderNodeOutputMaterial'); b=t.nodes.new('ShaderNodeBsdfPrincipled'); t.links.new(b.outputs[0],o.inputs[0]); b.location=(-300,0)
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=metal; b.inputs['Alpha'].default_value=alpha; b.inputs['Specular IOR Level'].default_value=spec; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.05
    def img(f,nc=False):
        i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(os.path.join(HERE,'tex',f),check_existing=True); i.location=(-800,0)
        if nc: i.image.colorspace_settings.name='Non-Color'
        return i
    if tex: t.links.new(img(tex).outputs[0],b.inputs['Base Color'])
    if normal: n=t.nodes.new('ShaderNodeNormalMap'); n.inputs[0].default_value=1.0; t.links.new(img(normal,True).outputs[0],n.inputs[1]); t.links.new(n.outputs[0],b.inputs['Normal'])
    if emit is not None:
        b.inputs['Emission Strength'].default_value=es
        if isinstance(emit,str): t.links.new(img(emit).outputs[0],b.inputs['Emission Color'])
        else: b.inputs['Emission Color'].default_value=(*emit,1)
    m.diffuse_color=(*col,alpha); return m
def all_mats():
    W=(1,.72,.40); M=dict(marble_white=mk('marble_floor',tex='marble_floor.jpg',r=.10,coat=.4),marble_wall=mk('marble_wall',tex='marble_wall.jpg',r=.22),marble_black=mk('marble_black',tex='marble_black.jpg',r=.10,coat=.4),
     walnut=mk('walnut',tex='walnut.jpg',r=.30,coat=.25),gold=mk('gold',(.86,.56,.22),.24,1),bronze=mk('bronze',(.035,.030,.028),.35,.7),steel=mk('steel',(.16,.17,.20),.35,.9),
     glass_black=mk('glass_black',(.006,.007,.010),.04,0,coat=1),plaster=mk('plaster',(.62,.59,.55),.7),concrete=mk('concrete',(.05,.055,.075),.6),
     led_warm=mk('led_warm',(1,.8,.5),.5,emit=W,es=11),led_soft=mk('led_soft',(1,.8,.5),.5,emit=W,es=3.2),led_ring=mk('led_ring',(1,.85,.6),.5,emit=(1,.78,.48),es=14),led_blue=mk('led_blue',(.2,.6,1),.5,emit=(.10,.45,1),es=9),
     leather=mk('leather',(.018,.017,.019),.38,0,coat=.15),statue=mk('statue',(.20,.165,.13),.33,.85),banner=mk('banner',tex='banner.jpg',r=.85),
     screen=mk('screen',(0,0,0),.08,emit='screen.jpg',es=1.6),stone=mk('stone',tex='tablet.jpg',r=.75,normal='tablet_n.jpg',emit='tablet_e.jpg',es=2.5),stone_side=mk('stone_side',(.36,.28,.17),.85))
    M['wall']=M['marble_wall']; g=mk('window',(1,1,1),.0,alpha=.06); M['window']=g; return M
def world_city(coll):
    from hovakit import Part; import math,numpy as np
    def emis(n,f,s,alpha):
        m=bpy.data.materials.new('HM_'+n); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); e=t.nodes.new('ShaderNodeEmission'); i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(os.path.join(HERE,'tex',f),check_existing=True); i.extension='EXTEND'
        t.links.new(i.outputs[0],e.inputs[0]); e.inputs[1].default_value=s
        if alpha: x=t.nodes.new('ShaderNodeBsdfTransparent'); mx=t.nodes.new('ShaderNodeMixShader'); t.links.new(i.outputs[1],mx.inputs[0]); t.links.new(x.outputs[0],mx.inputs[1]); t.links.new(e.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],o.inputs[0])
        else: t.links.new(e.outputs[0],o.inputs[0])
        return m
    out=[]
    # arcs centred on the window circle: far, mid, near + sky.  horizon a little under eye level (you are 28 m up)
    for n,f,R,h0,h1,s,a in(('sky','sky.jpg',420,-160,330,1.5,0),('city_far','city_far.webp',300,-75,150,3.4,1),('city_mid','city_mid.webp',190,-58,72,3.2,1),('city_near','city_near.webp',110,-40,27,2.4,1)):
        p=Part(n); k=40; A=1.75 if n=='sky' else 1.35; vs=[];uv=[]
        for z,v in((h0,0),(h1,1)):
            for i in range(k+1): t=-A+2*A*i/k; vs.append((20+R*math.sin(t),8-R*math.cos(t),z)); uv.append((1-i/k,v))
        p.adduv(vs,[(i+1,i,i+k+1,i+k+2) for i in range(k)],uv,n); ob=p.build(coll,{n:emis(n,f,s,a)},{}); out.append(ob)
    return out
def tower_mats():
    M=all_mats()
    M.update(parquet=mk('parquet',tex='parquet.jpg',r=.28,coat=.3),carpet=mk('carpet',tex='carpet.jpg',r=.95),dark=mk('dark',(.022,.023,.027),.42),fabric=mk('fabric',(.16,.145,.13),.9),velvet=mk('velvet',(.20,.012,.03),.75),
     plant=mk('plant',(.030,.095,.028),.5),white=mk('white',(.72,.70,.67),.35),mirror=mk('mirror',(.75,.76,.78),.04,1),clear=mk('clear',(.8,.9,.95),.03,alpha=.14),cardboard=mk('cardboard',(.36,.24,.13),.85),
     screens=mk('screens',(0,0,0),.15,emit='screens.jpg',es=1.7),
     cedar=mk('cedar',tex='cedar.jpg',r=.5),slate=mk('slate',tex='slate.jpg',r=.3),mosaic=mk('mosaic',tex='mosaic.jpg',r=.2),turf=mk('turf',tex='turf.jpg',r=.95),golfpic=mk('golfpic',(0,0,0),.6,emit='golfpic.jpg',es=1.6),
     video=mk('video',(0,0,0),.6,emit=(.35,.5,.9),es=1.2),water=mk('water',(.25,.75,.85),.03,alpha=.35),ruby=mk('ruby',(.55,.01,.03),.08),sapph=mk('sapph',(.02,.08,.6),.08),emer=mk('emer',(.01,.38,.12),.08),silver=mk('silver',(.62,.64,.68),.28,metal=1),glow=mk('glow',(.3,.9,1),.5,emit=(.12,.75,1),es=5))
    return M
