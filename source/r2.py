import sys; from build2 import *; from stage1 import make; import mats,rend as R,time
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
M=mats.all_mats(); O=make(ALL,M,mats.SCALE); col=bpy.data.collections['HOVA_OFFICE']; C=mats.world_city(col)
t=0
for n,o in O.items(): o.data.calc_loop_triangles(); k=len(o.data.loop_triangles); t+=k; print(n,k)
print('TOTAL',t)
for n in('tablet','lift'): O[n].location.z=-3.95
def lights():
    warm=(1,.80,.56)
    for x in(8,14,26,32):
        for y in(7,12.5,17.3): R.area('dn',(x,y,7.85),1.2,1.2,85,warm)
    R.area('ringd',(20,8,6.2),4.4,4.4,420,warm); R.area('door',(20,17,7.8),4,2,220,warm)
    R.area('city',(20,-1.5,4.5),18,7,260,(.35,.55,1),(-math.pi/2,0,0)) if 0 else None
    for x in(6.6,33.4): R.area('st',(x,10.6,6.6),.8,.8,190,(1,.86,.66),(-.75,0,0))
    R.area('vault',(20,11.5,-.9),4,2,55,(.2,.5,1))
lights(); R.world((.10,.18,.42),.35)
V=dict(doors=((20,19.2,1.70),(20,4,2.7),82),chair=((20,3.45,2.55),(20,14.5,1.0),88),side=((33.5,17.6,1.75),(12,5.5,2.6),78),desk=((23.6,9.9,1.7),(19.4,3.4,2.0),60),back=((13.5,9,1.7),(22,19.5,3.0),80),statue=((9.6,10.6,1.7),(6.4,6.4,2.4),58),throne=((21.6,5.95,2.35),(20,3.2,1.85),42))
def go(names,w,h,spp,pre='s2_',exp=.0):
    R.setup(w,h,spp,exp)
    for n in names: R.cam(*V[n]); R.shot(f'out/{pre}{n}.png')
def up(z=0):
    for n in('tablet','lift'): O[n].location.z=z
    O['hatch_L'].location=(-2.55,0,-.34); O['hatch_R'].location=(2.55,0,-.34)
if 'up' in sys.argv: R.area('tabl',(20,15.4,6.9),1.6,1,420,(1,.88,.68),(-.65,0,0))
V['rise']=((23.6,17.6,1.7),(19.7,10.6,1.75),62); V['riseclose']=((20,16.8,1.9),(20,11.5,1.75),50)
if 'up' in sys.argv: up()
if __name__=='__main__': go(sys.argv[1].split(','),int(sys.argv[2]),int(sys.argv[2])*9//16,int(sys.argv[3]))
