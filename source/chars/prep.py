import numpy as np,os,subprocess
os.makedirs('w',exist_ok=True)
for t in 'AB':
    d=np.load(t+'.npz'); p,u,i,l=d['p'],d['u'],d['i'],d['l']
    for k,b in enumerate(np.load(t+'_order.npy')):
        f=i[l[i[:,0]]==b]; a,inv=np.unique(f,return_inverse=True); q=p[a]; f=inv.reshape(-1,3); q=q-[(q[:,0].min()+q[:,0].max())/2,q[:,1].min(),(q[:,2].min()+q[:,2].max())/2]; q=q*1.8/q[:,1].max(); V=np.c_[-q[:,2],-q[:,0],q[:,1]]
        np.savez(f'w/{t}{k}_hi.npz',v=V,f=f,uv=np.c_[u[a][:,0],1-u[a][:,1]]); z,w=np.unique(np.round(V,5),axis=0,return_inverse=True); g=w.ravel()[f]; g=g[(g[:,0]!=g[:,1])&(g[:,1]!=g[:,2])&(g[:,0]!=g[:,2])]
        z.astype('<f4').tofile(f'w/{t}{k}.p'); g.astype('<u4').tofile(f'w/{t}{k}.i')
subprocess.run(['node','simp.mjs'])
