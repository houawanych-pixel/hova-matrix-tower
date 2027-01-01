import numpy as np,json
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
for t in 'AB':
    h=json.load(open(t+'.json')); v=np.fromfile(t+'.v','<u2').reshape(-1,6).astype(float)/65535; i=np.fromfile(t+'.i','<u4').reshape(-1,3); p=v[:,:3]*(np.array(h['mx'])-h['mn'])+h['mn']; u=v[:,4:]*(np.array(h['umx'])-h['umn'])+h['umn']
    k,w=np.unique(np.round(p,5),axis=0,return_inverse=True); w=w.ravel(); f=w[i]; n,l=cc(coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(k),len(k))),directed=False)
    c=np.bincount(l[f[:,0]],minlength=n); big=np.argsort(-c)[:16]; print(t,n,'parts'); 
    for b in big: q=k[l==b]; print(c[b],q.min(0).round(3),q.max(0).round(3))
    np.savez(t+'.npz',p=p,u=u,i=i,l=l[w])
