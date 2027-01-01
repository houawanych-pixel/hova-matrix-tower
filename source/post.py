import bpy,numpy as np,re,shutil,subprocess,sys
from dn import denoise; from PIL import Image; from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as G
A='dist/assets/'
def enc(a,mx,p,q=90):
    x=np.clip(a/mx,0,1); s=np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055); s=s+(np.random.default_rng(0).random(s.shape)-.5)/255; Image.fromarray((np.clip(s,0,1)*255+.5).astype('uint8')).save(p,quality=q,method=6)
def fill(a,m): i=edt(~m,return_distances=False,return_indices=True); return a[i[0],i[1]]
def lm(n):
    a=np.load(f'out/{n}.npy'); m=a.max(2)>1e-4; b=denoise(np.minimum(fill(a,m),20)); np.save(f'out/{n}_dn.npy',b); print(n,'covered',m.mean(),'p99.5',np.percentile(b[m],99.5)); return b[::-1]
LM=5.0;LT=2.0;EN=8.0
if "web" not in sys.argv:
  b=lm('lm_room'); enc(b,LM,A+'lm_room.webp'); t=lm('lm_tablet'); LT=float(np.percentile(t,99.8)); enc(t,LT,A+'lm_tablet.webp')
subprocess.run('python3 bake.py 2048 0 2>&1 | grep -E "thin|Trace|Error|visib"',shell=True)
if "web" not in sys.argv: pass
im=bpy.data.images.load('/home/claude/office/out/env.exr'); im.colorspace_settings.name='Non-Color'; q=np.empty(1024*512*4,'f4'); im.pixels.foreach_get(q); e=q.reshape(512,1024,4)[::-1,:,:3]; e=np.roll(e,-256,1); enc(e,EN,A+'env.webp',92); print('env',e.mean(),np.percentile(e,99))
for n in('marble_floor','marble_wall','marble_black','walnut','banner','screen','tablet','tablet_e','sky'):
    i=Image.open(f'tex/{n}.png').convert('RGB')
    if n=='marble_wall': i=i.resize((1536,1536),Image.LANCZOS)
    i.save(A+n+'.webp',quality=84,method=6)
for n in('far','mid','near'): Image.open(f'tex/city_{n}.png').save(A+f'city_{n}.webp',quality=82,method=6)
s=open('web/src/main.js').read().replace('__LM_MAX__',str(LM)).replace('__LT_MAX__',f'{LT:.4f}').replace('__ENV_MAX__',str(EN)); open('web/src/.main.gen.js','w').write(s); shutil.copy('web/src/index.html','dist/index.html')
subprocess.run('cd web && node opt.mjs >/dev/null && npx esbuild src/.main.gen.js --bundle --minify --format=esm --outfile=../dist/office.js',shell=True,check=True); subprocess.run('du -ch dist/* dist/assets/* | sort -h | tail -30',shell=True)
