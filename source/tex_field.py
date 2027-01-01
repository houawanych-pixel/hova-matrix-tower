import numpy as np, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter as G, map_coordinates
rng=np.random.default_rng(7)
def field(n,beta,lo=1,hi=1e9,sx=1,sy=1,seed=0):
    r=np.random.default_rng(seed); f=np.fft.rfft2(r.standard_normal((n,n)))
    ky=np.fft.fftfreq(n)*n; kx=np.fft.rfftfreq(n)*n; k=np.hypot(kx[None]*sx,ky[:,None]*sy); k[0,0]=1
    f*=k**(-beta)*(k>=lo)*(k<=hi); a=np.fft.irfft2(f,s=(n,n)); return (a-a.mean())/a.std()
