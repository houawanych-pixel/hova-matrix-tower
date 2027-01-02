# The library's mannequin stands bent: bring its clips to these characters' own upright stance. Motion stays the mocap's; only the resting angles move.
import base64,sys; from rig import *; from pose import rb,glob,frames
Rx=lambda a:(lambda c,s:np.array([[1,0,0],[0,c,-s],[0,s,c]]))(np.cos(np.radians(a)),np.sin(np.radians(a)))   # +a tips forward things down
up=lambda d:Rx(-d)
pa=lambda v:np.degrees(np.arctan2(v[2],-v[1]))
T0={'hips':-3,'spine.001':-4,'spine.002':0,'spine.003':13,'neck':5,'head':11}
TR={'trot':{'hips':1,'spine.001':0,'spine.002':8,'spine.003':29,'neck':20,'head':19},'jog':{'hips':1,'spine.001':0,'spine.002':7,'spine.003':25,'neck':16,'head':17},'run':{'hips':8,'spine.001':8,'spine.002':13,'spine.003':26,'neck':24,'head':17},'air':{'hips':-8,'spine.001':-8,'spine.002':0,'spine.003':22,'neck':17,'head':30},'jump':{'spine.003':18,'neck':12,'head':22},'land':{'spine.003':24,'neck':18,'head':28},'sit':{'hips':0,'spine.001':0,'spine.002':2,'spine.003':16,'neck':8,'head':10},'drive':{'hips':0,'spine.001':0}}
STAND={'idle','talk','use','torch','shield','cast','throw','pick','nod','hit','block','sword','bash','chest','castR','pickR','shieldR','swing'}
def fix(k,c):
    base=k[:-1] if k.endswith('R') else k; tr={**T0,**TR.get(base,{})}; q=frames(c); G=[glob(f) for f in q]; F=len(G); out=np.zeros((F,len(BN),4))
    for f in range(F):
        g=[m.copy() for m in G[f]]
        for b,d in tr.items(): g[ID[b]]=up(d)@g[ID[b]]
        for s in('.L','.R'):
            g[ID['shoulder'+s]]=up(tr['spine.003']*.6)@g[ID['shoulder'+s]]
            u,o,h=ID['upper_arm'+s],ID['forearm'+s],ID['hand'+s]
            if base in('walk','idle','use','shield','torch','talk','nod'):
                e=pa(G[f][o][:,1])-pa(G[f][u][:,1]); a=pa(G[f][u][:,1])
                if e<60 and -45<a<30: # a hanging arm: less bend at the elbow, closer to the thigh
                    du=6 if base!='walk' else -3; de=-min(13,max(0,e-10)); g[u]=Rx(-du)@g[u]; m=Rx(-(du+de) if 0 else -de)@np.eye(3); g[o]=m@g[o]; g[h]=m@g[h]
            t,n,ft,to=ID['thigh'+s],ID['shin'+s],ID['foot'+s],ID['toe'+s]
            if base=='walk': # a walk, not a march: the thigh swings about the upright
                a,b=pa(G[f][t][:,1]),pa(G[f][n][:,1]); a2=5+.80*(a-15); b2=min(b*.92+7,a2-3); g[t]=Rx(-(a2-a))@g[t]; g[n]=Rx(-(b2-b))@g[n]; 
            elif base=='trot': # the jog with a shorter step, for a half-pushed stick
                a,b=pa(G[f][t][:,1]),pa(G[f][n][:,1]); a2=11+.48*(a-21); b2=min(-22+.58*(b+38),a2-4); g[t]=Rx(-(a2-a))@g[t]; g[n]=Rx(-(b2-b))@g[n]
            elif base in STAND:
                a,b=pa(G[f][t][:,1]),pa(G[f][n][:,1])
                if abs(a)<45: a2=a-15 if a>18 else a*.3 if a>0 else a*.8; b2=min(b-3 if b>-20 else b*.8,a2-2); g[t]=Rx(-(a2-a))@g[t]; g[n]=Rx(-(b2-b))@g[n]
        for i in range(len(BN)): out[f,i]=m2q(g[PA[i]].T@g[i] if PA[i]>=0 else g[i])
        if f:
            sg=np.sign((out[f]*out[f-1]).sum(1)); sg[sg==0]=1; out[f]*=sg[:,None]
    return {**c,'q':base64.b64encode((out*32767).round().astype('<i2').tobytes()).decode()}
for src,dst in(('anims_old.json','anims.json'),('../duel/acts_old.json','../duel/acts.json')):
    d=json.load(open(src)); 
    if 'jog' in d['clips']: d['clips']['trot']=dict(d['clips']['jog'])
    d['clips']={k:fix(k,c) for k,c in d['clips'].items()}; json.dump(d,open(dst,'w')); print(dst,list(d['clips']))
