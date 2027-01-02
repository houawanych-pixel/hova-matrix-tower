import base64; from rig import *
rb=[REST[i][:3,:3]/np.linalg.norm(REST[i][:3,:3],axis=0) for i in range(len(BN))]
def glob(Q):
    G=[None]*len(BN)
    for i in range(len(BN)): G[i]=q2m(Q[i]) if PA[i]<0 else G[PA[i]]@q2m(Q[i])
    return G
def frames(c): q=np.frombuffer(base64.b64decode(c['q']),'<i2').reshape(c['f'],len(BN),4)/32767.; return q/np.linalg.norm(q,axis=2)[:,:,None]
if __name__=='__main__':
    A=json.load(open('anims_old.json'))['clips']; D=json.load(open('../duel/acts_old.json'))['clips']
    print('root q',frames(A['walk'])[0][0], 'rest', m2q(rb[0]))
    for k,c in {**A,**{x:D[x] for x in('sit','shield','torch')}}.items():
        q=frames(c); o=[]
        for b in('hips','spine.001','spine.002','spine.003','neck','head','upper_arm.L','upper_arm.R','forearm.L','forearm.R','thigh.L','shin.L'):
            L=[]; i=ID[b]
            for f in range(c['f']):
                G=glob(q[f]); d=G[i]@rb[i].T
                if b[:5] in('upper','forea','thigh','shin.'): v=G[i][:,1]; L.append(np.degrees(np.arctan2(v[2],-v[1])))
                else: v=d@np.array([0,0,1.]); L.append(np.degrees(np.arctan2(v[1],np.hypot(v[0],v[2]))))
            o.append(f'{b} {np.mean(L):.0f}[{np.min(L):.0f},{np.max(L):.0f}]')
        print(k,' | '.join(o))
