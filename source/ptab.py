import bpy,numpy as np,base64
from dn import denoise; from PIL import Image; from scipy.ndimage import distance_transform_edt as edt
a=np.load('out/lm_tablet.npy'); m=a.max(2)>1e-4; i=edt(~m,return_distances=False,return_indices=True); b=denoise(np.minimum(a[i[0],i[1]],20))[::-1]
LT=float(np.percentile(b,99.8)); x=np.clip(b/LT,0,1); s=np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055); Image.fromarray((np.clip(s,0,1)*255+.5).astype('uint8')).save('dist/assets/lm_tablet.webp',quality=90,method=6)
open('out/LT','w').write(f'{LT:.4f}\n'); print('LT',LT,'covered',m.mean())
d=base64.b64encode(open('out/office-final.glb','rb').read()).decode(); open('dist/assets/model.js','w').write('// the office model (binary glTF, base64). Source file: source/office.glb\nexport default "'+d+'";\n')
