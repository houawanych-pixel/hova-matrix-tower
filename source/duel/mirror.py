# the same animator's gestures, done with the other hand: turns are mirrored about each bone's rest pose
import json,numpy as np,base64,struct
b=open('../chars/ref/ual.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; G=json.loads(b[20:20+n]); rest={}
for x in G['nodes']:
    if x.get('name','').startswith('DEF-'): rest.setdefault(x['name'].replace('.','_'),np.array(x.get('rotation',[0,0,0,1]),float))
def mul(a,b): x,y,z,w=np.moveaxis(a,-1,0); X,Y,Z,W=np.moveaxis(b,-1,0); return np.stack([w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W,w*W-x*X-y*Y-z*Z],-1)
inv=lambda q:q*np.array([-1,-1,-1,1])
A=json.load(open('acts.json')); BN=A['bones']; print([b for b in BN if b not in rest])
def other(n): return n[:-2]+('_R' if n.endswith('_L') else '_L') if n[-2:] in('_L','_R') else n
for k in ['cast','pick','bash']:
    c=A['clips'][k]; Q=np.frombuffer(base64.b64decode(c['q']),'<i2').reshape(c['f'],len(BN),4)/32767.; P=Q.copy()
    for i,bn in enumerate(BN):
        o=other(bn)
        if bn not in rest or o not in rest: continue
        p=mul(inv(rest[o])[None],Q[:,BN.index(o)]); p=p*np.array([1,-1,-1,1]); P[:,i]=mul(rest[bn][None],p)
    A['clips'][k+'R']=dict(c,q=base64.b64encode((np.clip(P,-1,1)*32767).round().astype('<i2').tobytes()).decode())
json.dump(A,open('acts.json','w'))
