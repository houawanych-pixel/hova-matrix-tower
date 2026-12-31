import sys,os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from build import *
def clean():
    for c in list(bpy.data.collections):
        if c.name.startswith('HOVA'): 
            for o in list(c.objects): bpy.data.objects.remove(o)
            bpy.data.collections.remove(c)
def make(fns,matmap,scale={}):
    clean(); col=bpy.data.collections.new('HOVA_OFFICE'); bpy.context.scene.collection.children.link(col); D={}
    P=lambda n:D.setdefault(n,Part(n))
    for f in fns: f(P)
    return {n:p.build(col,matmap,scale) for n,p in D.items()}
def flat(name,c,r=.6,metal=0,emit=0,alpha=1):
    m=bpy.data.materials.get('S1_'+name) or bpy.data.materials.new('S1_'+name); m.use_nodes=True; b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=metal; b.inputs['Alpha'].default_value=alpha
    m.diffuse_color=(*c,alpha); return m
S1=dict(wall=flat('wall',(.55,.53,.5)),concrete=flat('conc',(.12,.15,.25)),marble_white=flat('fl',(.5,.36,.32)),gold=flat('gold',(.8,.5,.12),.35,.6),
 marble_black=flat('blk',(.07,.075,.12),.4),plaster=flat('pl',(.6,.6,.6)),window=flat('win',(.25,.6,1),.1,0,0,.25),bronze=flat('br',(.03,.05,.08),.4),
 walnut=flat('wd',(.6,.36,.1),.5),glass_black=flat('gb',(.02,.09,.12),.15),steel=flat('st',(.3,.32,.36),.4))
def stage1(): return make([shell,window,doors,hatch],S1)
if __name__=='__main__': stage1()
