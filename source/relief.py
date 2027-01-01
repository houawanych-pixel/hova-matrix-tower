import numpy as np
from scipy.ndimage import zoom,gaussian_filter as G
H=np.load('data/relief_full.npy'); n=(156,104); h,w=H.shape
yi=np.linspace(0,h-1,n[0]).round().astype(int); xi=np.linspace(0,w-1,n[1]).round().astype(int)
np.savez_compressed('data/relief.npz',h=G(H,3)[np.ix_(yi,xi)].astype('f4'))
