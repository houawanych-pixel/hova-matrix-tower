import numpy as np,json,struct,sys
from PIL import Image
from joints import *
def load(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+n]),b[28+n:]
j,BB=load('ref/ual.glb'); N=j['nodes']; par={c:i for i,n in enumerate(N) for c in n.get('children',[])}
def q2m(q): x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def m2q(m):
    t=np.trace(m)
    if t>0: s=(t+1)**.5*2; q=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,s/4]
    else:
        i=int(np.argmax(np.diag(m))); k,l=(i+1)%3,(i+2)%3; s=(1+m[i,i]-m[k,k]-m[l,l])**.5*2; q=[0]*4; q[i]=s/4; q[3]=(m[l,k]-m[k,l])/s; q[k]=(m[k,i]+m[i,k])/s; q[l]=(m[l,i]+m[i,l])/s
    return np.array(q)/np.linalg.norm(q)
def M(n): m=np.eye(4); m[:3,:3]=q2m(n.get('rotation',[0,0,0,1]))*n.get('scale',[1,1,1]); m[:3,3]=n.get('translation',[0,0,0]); return m
def W(i): return (W(par[i]) if i in par else np.eye(4))@M(N[i])
JI={N[i]['name']:i for i in j['skins'][0]['joints']} if 'skins' in j else {}
BN=['root','hips','spine.001','spine.002','spine.003','neck','head']+[b+s for s in('.L','.R') for b in('shoulder','upper_arm','forearm','hand','thigh','shin','foot','toe')]; ID={b:i for i,b in enumerate(BN)}
nm=lambda b:b if b=='root' else 'DEF-'+b; PA=[-1 if b=='root' else ID[N[par[JI[nm(b)]]]['name'].replace('DEF-','')] for b in BN]; REST=[W(JI[nm(b)]) for b in BN]
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def rot(a,b): a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); v=np.cross(a,b); c=a@b; K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def seg(p,a,b): d=b-a; t=np.clip((p-a)@d/(d@d),0,1); return np.linalg.norm(p-a-t[:,None]*d,axis=1),(p-a)@d/np.linalg.norm(d)
def rig(n):
    d=np.load(f'w/{n}_lo.npz'); v=d['v']; v=np.c_[v[:,0],v[:,2],-v[:,1]].astype(float); nr=d['n']; nr=np.c_[nr[:,0],nr[:,2],-nr[:,1]]; f=d['f']; c,sx,sy,wx,wy,tx,ty,ax,k=[q/10 for q in J[n]]; k*=10
    lk=LEG.get(n,1.1); hz=HEEL.get(n,.95)/10
    P={b:REST[i][:3,3].copy() for b,i in ID.items()}
    z0=np.median(v[(np.abs(v[:,0]-c)<.10)&(v[:,1]>1.05)&(v[:,1]<1.3)][:,2]); body=v[(np.abs(v[:,0]-c)<.08)&(v[:,1]>1.0)&(v[:,1]<1.25)]; zb=(np.percentile(body[:,2],4)+np.percentile(body[:,2],96))/2 if n not in SKIRT else np.percentile(v[(np.abs(v[:,0]-c)<.05)&(v[:,1]>1.55)&(v[:,1]<1.7)][:,2],96)-.115
    for b in('root','hips','spine.001','spine.002','spine.003','neck','head'): P[b]=P[b]+[c if b!='root' else 0,0,zb if b!='root' else 0]
    P['root']=np.zeros(3); dy=sy-1.441; P['spine.003'][1]+=dy*.5; P['neck'][1]+=dy*.6; P['head'][1]=max(1.545,P['neck'][1]+.07)
    def dep(x,y,lo=-9,r=.05): q=v[(np.hypot(v[:,0]-x,v[:,1]-y)<r)&(v[:,2]>lo)]; return zb if len(q)<4 else (np.percentile(q[:,2],8)+np.percentile(q[:,2],92))/2
    TIP={}
    for s,g in(('.L',1),('.R',-1)):
        X=lambda o:c+g*o
        S=np.array([X(sx),sy,zb-.01]); Wp=np.array([X(wx),wy,dep(X(wx),wy,zb-.16)]); T=np.array([X(tx),ty,dep(X(tx-.01),ty+.02,zb-.2)]); E=(S*.49+Wp*.51); E[2]=dep(E[0],E[1],zb-.13) if n not in('A8','B2','B8','A9') else E[2]-.02; E[2]=np.clip(E[2],min(S[2],Wp[2])-.05,max(S[2],Wp[2])+.02)
        P['shoulder'+s]=np.array([X(.025),sy+.01,zb+.05]); P['upper_arm'+s]=S; P['forearm'+s]=E; P['hand'+s]=Wp; TIP[s]=T
        ft=v[(v[:,1]<.07)&(g*(v[:,0]-c)>.02)]; ft=ft[np.abs(ft[:,0]-np.median(ft[:,0]))<.16]; zt=np.percentile(ft[:,2],98); za=max(np.percentile(ft[:,2],3)+.07,zt-.245); tipx=np.median(ft[ft[:,2]>zt-.05][:,0])
        H=np.array([X(.088),.935,zb]); A=np.array([X(ax-.012),hz+.01,za]); Kn=H*.49+A*.51; Kn[2]=max(Kn[2],(H[2]+A[2])/2)+.015
        P['thigh'+s]=H; P['shin'+s]=Kn; P['foot'+s]=A; P['toe'+s]=np.array([A[0]+(tipx-A[0])*.58,.03 if hz<.11 else .05,za+(zt-za)*.58]); TIP['f'+s]=np.array([tipx,.03,zt])
    P['hips'][1]=.917
    # bind pose: library bone directions turned to this character's A-pose
    BW=[]
    for i,b in enumerate(BN):
        R=REST[i][:3,:3]/np.linalg.norm(REST[i][:3,:3],axis=0); nx={'upper_arm':'forearm','forearm':'hand','thigh':'shin','shin':'foot'}.get(b[:-2]); s=b[-2:]
        if nx: R=rot(R[:,1],P[nx+s]-P[b])@R
        elif b[:-2]=='hand': R=rot(R[:,1],TIP[s]-P[b])@R
        m=np.eye(4); m[:3,:3]=R; m[:3,3]=P[b]; BW.append(m)
    lift=max(np.linalg.norm(P['shin'+q]-P['thigh'+q])+np.linalg.norm(P['foot'+q]-P['shin'+q])+P['foot'+q][1]-P['thigh'+q][1] for q in('.L','.R'))-.006
    # weights
    w=np.zeros((len(v),len(BN))); x,y,z=v[:,0]-c,v[:,1],v[:,2]-zb; cls=np.zeros(len(v),int) # 0 body 1 arm 2 leg 3 cloth 4 hair
    lo=np.load(f'w/{n}_lo.npz'); im=np.asarray(Image.open(f'w/{n}.webp').convert('RGB')).astype(float)/255; uvc=np.zeros((len(v),2)); uvc[f.ravel()]=d['uv'].reshape(-1,2); col=im[np.clip(((1-uvc[:,1])*1024).astype(int),0,1023),np.clip((uvc[:,0]*1024).astype(int),0,1023)]
    hair=np.zeros(len(v),bool)
    if n=='B8': hair=(col.max(1)-col.min(1)<.16)&(col.max(1)>.45)&(y>.97)&(np.abs(x)>.13)&(y>1.06)|((col.max(1)-col.min(1)<.16)&(col.max(1)>.45)&(z<-.1))
    if n=='A9': hair=(col[:,0]>.62)&(col[:,1]/np.maximum(col[:,0],.01)>.33)&(col[:,2]>col[:,1]*1.1)&(y>1.03)&(np.abs(x)>.1)
    if n=='B2': hair=(z<-.11)&(y>1.0)|(np.abs(x)>.24)&(y>1.28)|(np.abs(x)>.42)&(y>1.12)
    if n in('A1','A5','B9','B1'): hair=(z<-.13)&(y>1.15)
    if n=='B3': hair=(z<-.11)&(y>1.0)|(np.abs(x)>.26)&(y>1.2)&(np.abs(x)>sx+.16)
    if n in('A9','B8') : # settle the colour guess with the neighbours
        from scipy.sparse import coo_matrix as CM
        e_=np.r_[f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]; e_=np.r_[e_,e_[:,::-1]]; A0=CM((np.ones(len(e_)),(e_[:,0],e_[:,1])),shape=(len(v),)*2).tocsr(); dg0=np.maximum(np.asarray(A0.sum(1)).ravel(),1); h_=hair.astype(float)
        for _ in range(14): h_=.3*h_+.7*(A0@h_)/dg0
        hair=h_>.55
    # trunk
    sp=[(1.02,'hips'),(1.12,'spine.001'),(1.25,'spine.002'),(1.42,'spine.003')]
    def trunk(yy):
        o=np.zeros((len(yy),len(BN))); ys=[.96,1.10,1.24,1.39]; bn=['hips','spine.001','spine.002','spine.003']
        for a in range(4):
            l=1 if a==0 else ss(ys[a-1],ys[a],yy); r=0 if a==3 else ss(ys[a],ys[a+1],yy); o[:,ID[bn[a]]]=l*(1-r)
        ny=P['neck'][1]; hy=P['head'][1]; q=ss(ny-.03,ny+.03,yy); h=ss(hy-.03,hy+.035,yy); o*=(1-q)[:,None]; o[:,ID['neck']]+=q*(1-h); o[:,ID['head']]+=q*h; return o
    w=trunk(y); hb=(y>1.5)|hair; 
    hq=ss(1.2,1.5,y); far=hair&(y<=1.56); w[far]=0; w[far,ID['head']]=hq[far]*.8+.0; w[far,ID['spine.003']]=(1-hq[far])*ss(1.0,1.25,y[far])+hq[far]*.2; w[far,ID['spine.002']]=1-w[far].sum(1); cls[hair]=4
    cl=(y<.97)&~hair; t=np.clip((.94-y)/.55,0,1)*(.62 if n not in SKIRT else .5); sd=ss(-.13,.13,x); cw=np.zeros_like(w); cw[:,ID['thigh.L']]=t*sd; cw[:,ID['thigh.R']]=t*(1-sd); cw[:,ID['hips']]=1-t; w[cl]=cw[cl]; cls[cl]=3
    armd=np.full(len(v),9.); 
    for s,g in(('.L',1),('.R',-1)):
        # legs
        H,Kn,A,T=P['thigh'+s],P['shin'+s],P['foot'+s],TIP['f'+s]; d1,_=seg(v,H,Kn); d2,p2=seg(v,Kn,A); r1,r2=.118*lk,.10*lk; side=g*x>-.004
        leg=(np.minimum(d1/r1,d2/r2)<1)&(y<.97)&side&~hair; ap=np.clip((v[:,2]-A[2])/max(T[2]-A[2],.05),-.3,1.1); fx=A[0]+(T[0]-A[0])*ap; near=np.abs(v[:,0]-fx)<.13; foot=(y<hz+.05)&near&side&(v[:,2]>A[2]-.13); shoe=near&side&(v[:,2]>A[2]+.035)&(y<hz+.045-.25*np.maximum(v[:,2]-A[2]-.10,0)); foot|=shoe
        if n not in COAT and n not in SKIRT: leg|=(y<SHORT.get(n,.86))&side&~hair&(v[:,1]>0)
        if n in SKIRT: leg&=(d2<.085*lk)&(y<.62)|(n=='B3')&(g>0)&(z>-.02)&(d1<.10)
        leg|=foot; lw=np.zeros_like(w); kb=ss(-.07,.07,p2); fb=ss(hz+.045,hz-.035,y)*1. if 0 else 1-ss(hz-.03,hz+.05,y); fb=np.where(shoe,1,fb); fb=np.where(foot,fb,0); tb=ss(P['toe'+s][2]-.03,P['toe'+s][2]+.03,v[:,2])*fb; up=ss(.80,.97,y)*(1 if n not in SKIRT else 0)
        lw[:,ID['toe'+s]]=tb; lw[:,ID['foot'+s]]=fb-tb; lw[:,ID['shin'+s]]=(1-fb)*kb; lw[:,ID['thigh'+s]]=(1-fb)*(1-kb)*(1-up); lw[:,ID['hips']]+=(1-fb)*(1-kb)*up; mid=ss(-.002,.05,g*x)*.5+.5; oth='.R' if s=='.L' else '.L'; m_=(1-mid)*(y>.7); lw[:,ID['thigh'+oth]]+=lw[:,ID['thigh'+s]]*m_; lw[:,ID['thigh'+s]]*=1-m_
        w[leg]=lw[leg]; cls[leg]=2
        # arms
        S,E,Wp,T=P['upper_arm'+s],P['forearm'+s],P['hand'+s],TIP[s]; D=(Wp-S)/np.linalg.norm(Wp-S); da,pa=seg(v,S,E); db,pb=seg(v,E,Wp); dc,pc=seg(v,Wp,T+(T-Wp)*.2); ratio=np.minimum(np.minimum(da/(.105*k),db/(.095*k)),dc/.095); pr=(v-S)@D; out=g*x-sx
        arm=(ratio<1)&(pr>-.05)&~hair&(y<sy+.16)&~((pa<.18)&(g*x<sx-.045)); 
        if n not in('A1','A7','A9','B1','B3','B7'): # fingertips by their skin colour, so none is left behind on a holster or coat
            sk=(col[:,0]>.5)&(col[:,0]>col[:,1]*1.14)&(col[:,1]>col[:,2]*1.08)&(col[:,2]>.2); arm|=sk&(dc<(.19 if n not in COAT else .15))&(pc>-.01)&(g*x>.12)
        aw=np.zeros_like(w); sb=ss(-.05,.07,np.minimum(pr,out+.02+np.maximum(0,sy-y)*.15)+.0); eb=ss(-.045,.045,pb); wb=ss(-.03,.03,pc)
        aw[:,ID['hand'+s]]=wb; aw[:,ID['forearm'+s]]=(1-wb)*eb; aw[:,ID['upper_arm'+s]]=(1-wb)*(1-eb); tr=trunk(np.minimum(y,1.44)); tr2=tr*.6; tr2[:,ID['shoulder'+s]]+=.4; aw=aw*sb[:,None]+tr2*(1-sb)[:,None]
        w[arm]=aw[arm]; cls[arm]=np.where(sb[arm]*(1-eb[arm]*0)>.5,1,0); cls[arm&(eb>.5)]=5
    # drop faces that weld a hand or sleeve to coat, skirt, leg or hair
    fc=cls[f]; bad=((fc==5).any(1)&((fc==3)|(fc==2)|(fc==4)).any(1))|((fc==1).any(1)&((fc==4)|(fc==3)).any(1)); f2=f[~bad]; uv=d['uv'][~bad]
    from scipy.sparse import coo_matrix,diags
    from scipy.sparse.csgraph import connected_components
    nc,lb=connected_components(coo_matrix((np.ones(len(f2)*2),(np.r_[f2[:,0],f2[:,1]],np.r_[f2[:,1],f2[:,2]])),shape=(len(v),)*2),directed=False); sz=np.bincount(lb[f2[:,0]],minlength=nc); drop=np.zeros(nc,bool); moved=0
    for q in np.where((sz>0)&(sz<sz.max()*.25))[0]: # loose bits: fingertips go with the hand, crumbs go
        m_=lb==q; ce=v[m_].mean(0); s=min(('.L','.R'),key=lambda s:np.linalg.norm(ce-TIP[s]))
        if np.linalg.norm(ce-TIP[s])<.15 or seg(ce[None],P['hand'+s],TIP[s])[0][0]<.10: w[m_]=0; w[m_,ID['hand'+s]]=1; moved+=1
        elif sz[q]<14: drop[q]=True
    k_=~drop[lb[f2[:,0]]]; f2=f2[k_]; uv=uv[k_]
    e=np.r_[f2[:,[0,1]],f2[:,[1,2]],f2[:,[2,0]]]; e=np.r_[e,e[:,::-1]]; A_=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(v),)*2).tocsr(); A_.data[:]=1; dg=np.asarray(A_.sum(1)).ravel(); Dn=diags(1/np.maximum(dg,1))
    for _ in range(7): w=.45*w+.55*(Dn@(A_@w)) if True else w; w[dg==0]=w[dg==0]
    w[:,0]=0; w/=np.maximum(w.sum(1,keepdims=True),1e-9)
    off=np.array([c,0,zb]); v=v-off
    for m in BW[1:]: m[:3,3]-=off
    # glb
    key=np.c_[f2.ravel(),np.round(uv.reshape(-1,2)*8192)].astype(np.int64); uq,fi,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); vi=f2.ravel()[fi]; UV=uv.reshape(-1,2)[fi]; UV=np.c_[UV[:,0],1-UV[:,1]]; ix=inv.ravel().astype('<u2')
    top=np.argsort(-w,1)[:,:4]; tw=np.take_along_axis(w,top,1); tw/=tw.sum(1,keepdims=True); top[tw<1e-3]=0
    nodes=[]; 
    for i,b in enumerate(BN):
        loc=(np.linalg.inv(BW[PA[i]]) if PA[i]>=0 else np.eye(4))@BW[i]; nodes.append(dict(name=nm(b).replace('.','_'),translation=[float(q) for q in loc[:3,3]],rotation=[float(q) for q in m2q(loc[:3,:3])],children=[k_ for k_,p_ in enumerate(PA) if p_==i]))
    SL=[]
    for s in('.L','.R'):
        A,T,B=P['foot'+s]-off,TIP['f'+s]-off,P['toe'+s]-off; iF=np.linalg.inv(BW[ID['foot'+s]]); iT=np.linalg.inv(BW[ID['toe'+s]]); lp=lambda m,q:[round(float(z),4) for z in (m@np.r_[q,1])[:3]]
        SL.append([lp(iF,[A[0],0,A[2]-.055]),lp(iF,[B[0],0,B[2]]),lp(iT,[T[0],.004,T[2]-.02])])
    nodes[1]['extras']=dict(lift=round(float(lift),4),sole=SL)
    for q in nodes: q['children'] or q.pop('children')
    nodes.append(dict(name='body',mesh=0,skin=0)); ibm=np.array([np.linalg.inv(m).T for m in BW],'<f4')
    bufs=[(v[vi].astype('<f4'),'VEC3',5126),(nr[vi].astype('<f4'),'VEC3',5126),(UV.astype('<f4'),'VEC2',5126),(top[vi].astype('u1'),'VEC4',5121),(tw[vi].astype('<f4'),'VEC4',5126),(ix,'SCALAR',5123),(ibm.reshape(-1,16),'MAT4',5126)]; o=b''; bv=[]; ac=[]
    for a,t,ct in bufs: 
        while len(o)%4:o+=b'\0'
        bv.append(dict(buffer=0,byteOffset=len(o),byteLength=a.nbytes)); ac.append(dict(bufferView=len(bv)-1,componentType=ct,count=len(a),type=t,**(dict(min=a.min(0).tolist(),max=a.max(0).tolist()) if len(ac)==0 else {}))); o+=a.tobytes()
    while len(o)%4:o+=b'\0'
    wb=open(f'w/{n}.webp','rb').read(); bv.append(dict(buffer=0,byteOffset=len(o),byteLength=len(wb))); o+=wb
    while len(o)%4:o+=b'\0'
    G=dict(asset=dict(version='2.0'),extensionsUsed=['EXT_texture_webp'],extensionsRequired=['EXT_texture_webp'],scene=0,scenes=[dict(nodes=[0,len(BN)])],nodes=nodes,meshes=[dict(primitives=[dict(attributes=dict(POSITION=0,NORMAL=1,TEXCOORD_0=2,JOINTS_0=3,WEIGHTS_0=4),indices=5,material=0)])],skins=[dict(joints=list(range(len(BN))),inverseBindMatrices=6,skeleton=0)],materials=[dict(name='skin',pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicFactor=0,roughnessFactor=.8))],textures=[dict(extensions=dict(EXT_texture_webp=dict(source=0)))],images=[dict(bufferView=7,mimeType='image/webp')],accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(o))])
    h=json.dumps(G).encode(); h+=b' '*(-len(h)%4); open(f'w/{n}.glb','wb').write(struct.pack('<III',0x46546C67,2,28+len(h)+len(o))+struct.pack('<II',len(h),0x4E4F534A)+h+struct.pack('<II',len(o),0x004E4942)+o); print(n,'verts',len(vi),'faces',len(f2),'cut',int(bad.sum()),'bits',moved,int(drop.sum()),'zb',round(zb,3),'lift',round(lift,3),'cls',np.bincount(cls,minlength=6))
if __name__=='__main__':
    for n in sys.argv[1:] or sorted(J): rig(n)
