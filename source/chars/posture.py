# The library's mannequin stands bent: bring its clips to these characters' own upright stance. Motion stays the mocap's; only the resting angles move.
import base64,sys; from rig import *; from pose import rb,glob,frames
Rx=lambda a:(lambda c,s:np.array([[1,0,0],[0,c,-s],[0,s,c]]))(np.cos(np.radians(a)),np.sin(np.radians(a)))   # +a tips forward things down
Rz=lambda a:(lambda c,s:np.array([[c,-s,0],[s,c,0],[0,0,1]]))(np.cos(np.radians(a)),np.sin(np.radians(a)))
up=lambda d:Rx(-d)
RAISE=True; SM=np.diag([-1.,1,1]); oth=lambda b:b[:-2]+('.R' if b.endswith('.L') else '.L') if b[-2:] in('.L','.R') else b
def mirror(c): # the same move done with the other side of the body, mirrored in the room, not bone by bone
    q=frames(c); F=len(q); out=np.zeros((F,len(BN),4))
    for f in range(F):
        G=glob(q[f]); M_=[SM@(G[ID[oth(b)]]@rb[ID[oth(b)]].T)@SM@rb[i] for i,b in enumerate(BN)]
        for i in range(len(BN)): out[f,i]=m2q(M_[PA[i]].T@M_[i] if PA[i]>=0 else M_[i])
        if f: sg=np.sign((out[f]*out[f-1]).sum(1)); sg[sg==0]=1; out[f]*=sg[:,None]
    return {**c,'q':base64.b64encode((out*32767).round().astype('<i2').tobytes()).decode()}
pa=lambda v:np.degrees(np.arctan2(v[2],-v[1]))
T0={'hips':-3,'spine.001':-4,'spine.002':0,'spine.003':13,'neck':5,'head':11}
TR={'trot':{'hips':1,'spine.001':0,'spine.002':8,'spine.003':29,'neck':20,'head':19},'jog':{'hips':1,'spine.001':0,'spine.002':7,'spine.003':25,'neck':16,'head':17},'run':{'hips':8,'spine.001':8,'spine.002':13,'spine.003':26,'neck':24,'head':17},'air':{'hips':-8,'spine.001':-8,'spine.002':0,'spine.003':22,'neck':17,'head':30},'jump':{'spine.003':18,'neck':12,'head':22},'land':{'spine.003':24,'neck':18,'head':28},'sit':{'hips':0,'spine.001':0,'spine.002':2,'spine.003':16,'neck':8,'head':10},'drive':{'hips':0,'spine.001':0}}
STAND={'idle','talk','use','torch','shield','cast','throw','pick','nod','hit','block','sword','bash','chest','castR','pickR','shieldR','swing','raise'}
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
        if base in STAND and base not in('swing','sword','throw','block','cast'): # feet under the hips, not a straddle; in the duel one foot leads
            for sd,sg in(('.L',1),('.R',-1)):
                t,n=ID['thigh'+sd],ID['shin'+sd]; z=-sg*(5.5 if base!='shield' else 2.5); m=Rz(z)@Rx(-5)
                if base=='shield': m=m@Rx(-(10 if sg>0 else -8))
                g[t]=m@g[t]; g[n]=m@g[n]
                if base=='shield': g[n]=Rx(5 if sg>0 else 9)@g[n]
        if base in STAND and base not in('swing','sword','throw','block'): # soles flat on the floor, turned out a little, never tipped
            for sd in('.L','.R'):
                for b_ in('foot','toe'):
                    i_=ID[b_+sd]; d=g[ID['foot'+sd]]@rb[ID['foot'+sd]].T@np.array([0,0,1.]) if b_=='foot' else d
                    a_=np.arctan2(d[0],d[2]); a_=np.clip(a_,-.5,.5); Y=np.array([[np.cos(a_),0,np.sin(a_)],[0,1,0],[-np.sin(a_),0,np.cos(a_)]]); g[i_]=Y@rb[i_]
        if base in('shield','cast','raise','nod','out','pick','torch','talk','idle','use'): # stand tall: each spine bone back over the one below
            want={'spine.001':0,'spine.002':0,'spine.003':1,'neck':2,'head':0}
            for b_,w_ in want.items():
                i_=ID[b_]; y_=g[i_][:,1]; r_=rb[i_][:,1]; lean=np.degrees(np.arctan2(y_[2],y_[1])-np.arctan2(r_[2],r_[1])); ex=lean-w_
                if ex>0: g[i_]=Rx(-ex*.8)@g[i_]
        if base in STAND and base not in('swing','sword','throw','block','cast','pick'): # both shoes level: the longer leg bends a little more
            hh={}
            for sd in('.L','.R'): hh[sd]=.43*-g[ID['thigh'+sd]][1,1]+.41*-g[ID['shin'+sd]][1,1]
            lo=min(hh.values())
            for sd in('.L','.R'):
                n=ID['shin'+sd]
                for _ in range(40):
                    if .43*-g[ID['thigh'+sd]][1,1]+.41*-g[n][1,1]-lo<.001: break
                    g[n]=Rx(.8)@g[n]
        if RAISE and k=='raiseR':
            u,o,h=(ID[q+'.R'] for q in('upper_arm','forearm','hand')); g[u]=Rx(-78)@g[u]; m=Rx(-62); g[o]=m@g[o]; g[h]=m@g[h]
        for i in range(len(BN)): out[f,i]=m2q(g[PA[i]].T@g[i] if PA[i]>=0 else g[i])
        if f:
            sg=np.sign((out[f]*out[f-1]).sum(1)); sg[sg==0]=1; out[f]*=sg[:,None]
    return {**c,'q':base64.b64encode((out*32767).round().astype('<i2').tobytes()).decode()}
for src,dst in(('anims_old.json','anims.json'),('../duel/acts_old.json','../duel/acts.json')):
    d=json.load(open(src)); 
    if 'jog' in d['clips']: d['clips']['trot']=dict(d['clips']['jog'])
    if 'castR' in d['clips']:
        o=d['clips']; o['outR']=o['castR']; o['castR']=mirror(o['cast']); o['pickR']=mirror(o['pick']); o['bashR']=mirror(o['bash']); o['raiseR']=mirror(o['torch']); o['jabR']=mirror(o['jab'])
        for z in('combo','slashC','dash','water','push'): o.pop(z,None)
    d['clips']={k:fix(k,c) for k,c in d['clips'].items()}; json.dump(d,open(dst,'w')); print(dst,list(d['clips']))
