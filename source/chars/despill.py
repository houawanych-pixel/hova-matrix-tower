# green-screen spill on the owner's Tripo textures: bright green edges are filled from their neighbours, faint green is neutralised
import numpy as np,cv2
for t in 'AB':
    im=cv2.imread(t+'0src.webp').astype(np.float32)/255; b,g,r=im[...,0],im[...,1],im[...,2]; m=np.maximum(r,b); ex=g-m; M=(ex>.045)|((t=='B')&(g>=b*.90)&(g>r*1.18)&(g>.12))
    M=cv2.morphologyEx(M.astype('u1'),cv2.MORPH_OPEN,np.ones((2,2),'u1')); M=cv2.dilate(M,np.ones((7,7),'u1')); print(t,im.shape,'spill',M.mean().round(4))
    s=(im*255).astype('u1'); o=cv2.inpaint(s,M,5,cv2.INPAINT_TELEA).astype(np.float32)/255; m=np.maximum(o[...,0],o[...,2]); o[...,1]=np.minimum(o[...,1],np.minimum(m,(o[...,0]+o[...,2])/2*1.12+.01)); cv2.imwrite(t+'.webp',(np.clip(o,0,1)*255+.5).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,95]); cv2.imwrite(f'/tmp/m{t}.png',M*255)
