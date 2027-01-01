# per-room light level (for furniture) + slim floor data for the walk-through
import json,struct,numpy as np,os,re
T=json.load(open('data/tower.json')); import subprocess
def load(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; ct={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']]; c={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
        x=np.frombuffer(B,ct,a['count']*c,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c); return x
    return j,acc
j,acc=load('out/kit.glb'); up=[]
for nd in j['nodes']:
    if nd['name'] in('K_island','K_ctable','K_bench','K_stand','K_conf'):
        for p in j['meshes'][nd['mesh']]['primitives']:
            if 'led' in j['materials'][p['material']]['name']: continue
            a=p['attributes']; nn=acc(a['NORMAL']); c=acc(a['COLOR_0'])[:,:3].astype(float); c/=65535 if c.max()>255 else 255 if c.max()>1.01 else 1; up.append((c[nn[:,1]>.95]**2*1.6))
R0=float(np.percentile(np.concatenate(up),70)); print('kit reference',R0)
O={}
for k in('lobby','club','museum','show','game','vault','boss'):
    if not os.path.exists(f'out/t_{k}.npy'): print('missing',k); continue
    LM=np.load(f'out/t_{k}.npy'); N=LM.shape[0]; j,acc=load(f'out/t_{k}.glb'); rm=T[k]['rooms']; s=np.zeros((len(rm),4))
    for nd in j['nodes']:
        if nd['name']!='T_room': continue
        for p in j['meshes'][nd['mesh']]['primitives']:
            a=p['attributes']; v=acc(a['POSITION'])[acc(p['indices'])[:,0]].reshape(-1,3,3); u=acc(a['TEXCOORD_1'])[acc(p['indices'])[:,0]].reshape(-1,3,2)
            ar=np.linalg.norm(np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]),axis=1)/2; f=(np.abs(v[:,:,1]).max(1)<.01)&(ar>1e-4)
            for V,U,A in zip(v[f],u[f],ar[f]):
                c=V.mean(0); x,y=c[0],-c[2]; i=next((i for i,r in enumerate(rm) if r['box'][0]<x<r['box'][2] and r['box'][1]<y<r['box'][3]),None)
                if i is None: continue
                m=max(1,min(40,int(A*4))); r1,r2=np.random.rand(2,m); q=r1**.5; w=U[0]*(1-q)[:,None]+U[1]*(q*(1-r2))[:,None]+U[2]*(q*r2)[:,None]
                px=np.clip((w*N).astype(int),0,N-1); L=LM[N-1-px[:,1],px[:,0]]; s[i]+=[*(L.mean(0)*A),A]
    K=s[:,:3]/np.maximum(s[:,3:],1e-6); K[s[:,3]<.05]=K[s[:,3]>=.05].mean(0); print(k,[(r['n'],K[i].mean().round(2)) for i,r in enumerate(rm)])
    O[k]=dict(top=T[k]['top'],h=T[k]['h'],rooms=[[r['n'],*r['box'],*[round(float(x)/R0,3) for x in K[i]]] for i,r in enumerate(rm)],fur=[[q[0]+(str(int(q[4])) if q[0] in('screen','arcade','work') else ''),*q[1:4]] for q in T[k]['fur']],doors=[d for d in T[k]['doors'] if d[4]!='open'],walk=T[k]['walk'],wall=T[k]['wall'],pillars=T[k]['pillars'])
json.dump(O,open('out/tdata.json','w')); print(os.path.getsize('out/tdata.json')//1024,'kb')
