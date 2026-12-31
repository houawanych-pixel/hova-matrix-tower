# Hova kit: every part starts from a drawn outline (extrude / sweep / loft). Needs only bpy + numpy.
import bpy, math, numpy as np
from mathutils import Vector
from mathutils.geometry import tessellate_polygon
FR=lambda u,v,w,o=(0,0,0):(np.array(o,float),np.array(u,float),np.array(v,float),np.array(w,float))
XY=FR((1,0,0),(0,1,0),(0,0,1))
class Part:
    def __init__(s,name): s.name=name; s.v=[]; s.f=[]; s.m=[]; s.mats=[]; s.smooth=[]; s.uv={}
    def mi(s,m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def add(s,verts,faces,mat,smooth=False):
        b=len(s.v); s.v.extend(map(tuple,verts)); k=s.mi(mat)
        for f in faces: s.f.append(tuple(b+i for i in f)); s.m.append(k); s.smooth.append(smooth)
    def adduv(s,verts,faces,uvs,mat,smooth=True):
        b=len(s.v); s.add(verts,faces,mat,smooth)
        for i,t in enumerate(uvs): s.uv[b+i]=t
    # extrude polygon-with-holes from w0 to w1, optional bevel at the w1 end (and w0 when both)
    def ext(s,rings,w0,w1,mat,fr=XY,bevel=0,both=False,cap0=True,cap1=True,mat1=None):
        o,U,V,W=fr
        R=[]
        for i,r in enumerate(rings):
            r=np.array(r,float); x,y=r[:,0],r[:,1]; A=(x*np.roll(y,-1)-np.roll(x,-1)*y).sum()
            if (A>0)!=(i==0): r=r[::-1]
            R.append(r)
        def inset(r,b):
            a=r-np.roll(r,1,0); c=np.roll(r,-1,0)-r
            a/=np.linalg.norm(a,axis=1)[:,None]+1e-12; c/=np.linalg.norm(c,axis=1)[:,None]+1e-12
            n1=np.c_[-a[:,1],a[:,0]]; n2=np.c_[-c[:,1],c[:,0]]; d=n1+n2; q=np.maximum((d*n1).sum(1),.3)
            return r+d/q[:,None]*b
        L=[]
        if both and bevel: L+= [(w0,bevel),(w0+bevel,0)]
        else: L+=[(w0,0)]
        if bevel: L+=[(w1-bevel,0),(w1,bevel)]
        else: L+=[(w1,0)]
        vs=[];off=[];n=0
        for w,b in L:
            row=[]
            for r in R:
                q=inset(r,b) if b else r; row.append((n,len(q))); n+=len(q)
                vs+=[o+U*p[0]+V*p[1]+W*w for p in q]
            off.append(row)
        flip=np.dot(np.cross(U,V),W)<0
        F=[]
        for a,b in zip(off,off[1:]):
            for (i,k),(j,_) in zip(a,b):
                for t in range(k): F.append((i+t,i+(t+1)%k,j+(t+1)%k,j+t))
        s.add(vs,[f[::-1] for f in F] if flip else F,mat)
        def cap(row,w,b,top,mm):
            P=[[Vector((p[0],p[1],0)) for p in (inset(r,b) if b else r)] for r in R]
            flat=[p for q in P for p in q]; T=[]
            for t in tessellate_polygon(P):
                a,c,d=[flat[i] for i in t]; ar=(c-a).cross(d-a).z
                if abs(ar)<1e-10: continue
                T.append(t if (ar>0)==top else t[::-1])
            if flip: T=[t[::-1] for t in T]
            base=vs[row[0][0]:row[-1][0]+row[-1][1]]
            s.add(base,T,mm)
        if cap0: cap(off[0],L[0][0],L[0][1],False,mat)
        if cap1: cap(off[-1],L[-1][0],L[-1][1],True,mat1 or mat)
    def exts(s,polys,*a,**k):
        for p in polys: s.ext(p,*a,**k)
    # sweep closed profile [(out,up)] along a path in 3D, up = z, mitred
    def sweep(s,prof,path,mat,closed=False,smooth=False,mats=None,up=(0,0,1)):
        P=np.array(path,float); n=len(P); up=np.array(up,float); prof=np.array(prof,float)
        A=(prof[:,0]*np.roll(prof[:,1],-1)-np.roll(prof[:,0],-1)*prof[:,1]).sum()
        vs=[]
        for i in range(n):
            a=P[i]-P[i-1] if (closed or i>0) else P[1]-P[0]; b=P[(i+1)%n]-P[i] if (closed or i<n-1) else a
            a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); n1=np.cross(a,up); n2=np.cross(b,up); d=n1+n2; d=d/max((d*n1).sum(),.3)
            vs+=[P[i]+d*p[0]+up*p[1] for p in prof]
        k=len(prof); F=[];M=[]
        for i in range(n if closed else n-1):
            j=(i+1)%n
            for t in range(k):
                q=(i*k+t,i*k+(t+1)%k,j*k+(t+1)%k,j*k+t); F.append(q if A<0 else q[::-1]); M.append(t)
        if mats:
            for mm in set(mats): s.add(vs,[f for f,t in zip(F,M) if mats[t]==mm],mm,smooth)
        else: s.add(vs,F,mat,smooth)
        if not closed:
            c=[tuple(range(k)),tuple(range((n-1)*k,n*k))]; c=[c[0],c[1][::-1]] if A<0 else [c[0][::-1],c[1]]
            s.add(vs,[c[0][::-1],c[1][::-1]] if False else c,mat)
    def loft(s,rows,mat,closed=True,caps=True,smooth=True):
        k=len(rows[0]); vs=[p for r in rows for p in r]; F=[]
        for i in range(len(rows)-1):
            for t in range(k if closed else k-1): F.append((i*k+t,i*k+(t+1)%k,(i+1)*k+(t+1)%k,(i+1)*k+t))
        s.add(vs,F,mat,smooth)
        if caps: s.add(vs,[tuple(range(k))[::-1],tuple(range((len(rows)-1)*k,len(rows)*k))],mat)
    def build(s,coll,matmap,scale,weld=True):
        me=bpy.data.meshes.new(s.name); me.from_pydata(s.v,[],s.f)
        for m in s.mats: me.materials.append(matmap[m])
        me.polygons.foreach_set('material_index',s.m); me.polygons.foreach_set('use_smooth',s.smooth)
        import bmesh
        bm=bmesh.new(); bm.from_mesh(me)
        if s.uv:
            weld=False
        if weld: bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=2e-4)
        # any closed solid that came out inside-out gets turned the right way round
        seen=set(); s.flipped=0
        for f0 in bm.faces:
            if f0 in seen: continue
            st=[f0]; comp=[]; seen.add(f0); closed=True
            while st:
                f=st.pop(); comp.append(f)
                for e in f.edges:
                    if len(e.link_faces)==1: closed=False
                    for g in e.link_faces:
                        if g not in seen: seen.add(g); st.append(g)
            if closed and weld:
                vol=0
                for f in comp:
                    v=[l.vert.co for l in f.loops]
                    for i in range(1,len(v)-1): vol+=v[0].dot(v[i].cross(v[i+1]))
                if vol<0: bmesh.ops.reverse_faces(bm,faces=comp); s.flipped+=1
        if s.flipped: print('turned',s.name,s.flipped)
        uv=bm.loops.layers.uv.new('UVMap')
        for f in bm.faces:
            n=f.normal; a=max(range(3),key=lambda i:abs(n[i])); sc=1/scale.get(s.mats[f.material_index],2.0)
            for l in f.loops:
                c=l.vert.co
                if l.vert.index in s.uv: l[uv].uv=s.uv[l.vert.index]; continue
                l[uv].uv=((c.x*sc,c.y*sc) if a==2 else (c.x*sc,c.z*sc) if a==1 else (c.y*sc,c.z*sc))
        bm.to_mesh(me); bm.free(); me.update()
        ob=bpy.data.objects.new(s.name,me); coll.objects.link(ob); return ob
def rect(a,b,c,d): return [[(a,b),(c,b),(c,d),(a,d)]]
def cham(a,b,c,d,k): return [[(a+k,b),(c-k,b),(c,b+k),(c,d-k),(c-k,d),(a+k,d),(a,d-k),(a,b+k)]]
def frame(a,b,c,d,t): return [[(a,b),(c,b),(c,d),(a,d)],[(a+t,b+t),(c-t,b+t),(c-t,d-t),(a+t,d-t)]]
def arc(cx,cy,r,a0,a1,n,z=0): return [(cx+r*math.sin(a),cy-r*math.cos(a),z) for a in np.linspace(a0,a1,n)]
def circ(cx,cy,r,n,z=0): return [(cx+r*math.cos(a),cy+r*math.sin(a),z) for a in np.linspace(0,2*math.pi,n,endpoint=False)]
