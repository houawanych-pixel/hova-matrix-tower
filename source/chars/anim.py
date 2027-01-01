from rig import *; import base64
T={5126:('<f4',4),5123:('<u2',2),5120:('i1',1),5122:('<i2',2)}
def acc(i): a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; c={'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']]; return np.frombuffer(BB,T[a['componentType']][0],a['count']*c,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c).astype(float)
want=dict(idle='Idle_Loop',walk='Walk_Loop',jog='Jog_Fwd_Loop',run='Sprint_Loop',jump='Jump_Start',air='Jump_Loop',land='Jump_Land',talk='Idle_Talking_Loop',use='Interact',dance='Dance_Loop'); JN={i:b for b in BN for i,q in enumerate(N) if q['name']==nm(b)}; out={}
for k,nme in want.items():
    a=next(a for a in j['animations'] if a['name']==nme); D=max(acc(s['input']).max() for s in a['samplers']); F=max(2,int(round(D*24))+1); ts=np.linspace(0,D,F); Q=np.zeros((F,len(BN),4)); H=np.zeros((F,3)); 
    for i,b in enumerate(BN): Q[:,i]=N[JI[nm(b)]].get('rotation',[0,0,0,1])
    for c in a['channels']:
        b=JN.get(c['target']['node']); 
        if b is None: continue
        s=a['samplers'][c['sampler']]; t=acc(s['input']).ravel(); y=acc(s['output'])
        if c['target']['path']=='rotation':
            for f in range(1,len(y)): y[f]*=1 if y[f]@y[f-1]>=0 else -1
            z=np.array([np.interp(ts,t,y[:,q]) for q in range(4)]).T; Q[:,ID[b]]=z/np.linalg.norm(z,axis=1)[:,None]
        if c['target']['path']=='translation' and b=='hips': H=np.array([np.interp(ts,t,y[:,q]) for q in range(3)]).T-N[c['target']['node']]['translation']
        if c['target']['path']=='translation' and b=='root' and np.ptp(y,0).max()>.01: print('root motion',k,np.ptp(y,0))
    hp=[i for i,q in enumerate(N) if q['name']=='DEF-hips' and any(c['target']['node']==i for c in a['channels'])][0]; H*=W(JI['DEF-hips'])[1,3]/W(hp)[1,3]
    print(k,F,round(D,2),'hip travel',np.ptp(H,0).round(3)); out[k]=dict(d=round(float(D),4),f=F,q=base64.b64encode((Q*32767).round().astype('<i2').tobytes()).decode(),h=base64.b64encode((H*8000).round().astype('<i2').tobytes()).decode())
json.dump(dict(bones=[nm(b).replace('.','_') for b in BN],clips=out),open('anims.json','w')); import os; print(os.path.getsize('anims.json')//1024,'kb')
