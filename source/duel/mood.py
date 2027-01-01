# mood samples: the engine copies how the sample sounds, so a shouted sample gives a shout and a breathy one a whisper
import subprocess,numpy as np; from scipy.io import wavfile; from scipy.signal import stft,istft
sh=lambda *a:subprocess.run(a,check=True)
sh('ffmpeg','-v','error','-y','-i','v/soren.mp3','-ac','1','-ar','24000','v/soren.wav')
# Soren's shout: his own voice pushed up with the throat size kept, brighter, squeezed hard
sh('ffmpeg','-v','error','-y','-i','v/soren.wav','-af','rubberband=pitch=1.22:tempo=1.10:formant=preserved,highpass=f=110,equalizer=f=1800:t=q:w=1.0:g=6,equalizer=f=3200:t=q:w=1.2:g=7,equalizer=f=220:t=q:w=1:g=-4,acompressor=threshold=-26dB:ratio=6:attack=3:release=60:makeup=8,asoftclip=type=tanh:threshold=0.8','-ar','24000','v/soren-shout.wav')
sh('ffmpeg','-v','error','-y','-i','v/soren.wav','-af','rubberband=pitch=1.07:tempo=1.04:formant=preserved,equalizer=f=2600:t=q:w=1.0:g=4,acompressor=threshold=-24dB:ratio=3:makeup=3','-ar','24000','v/soren-hard.wav')
def whisper(src,dst,breath=.9):
    sh('ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar','24000','/tmp/w.wav'); r,x=wavfile.read('/tmp/w.wav'); x=x/32768; f,t,Z=stft(x,r,nperseg=512,noverlap=384); M=np.abs(Z); L=np.log(M+1e-7); c=np.fft.irfft(L,axis=0); n=c.shape[0]; q=26; c[q:n-q]=0; E=np.exp(np.fft.rfft(c,axis=0).real); g=np.random.default_rng(3); N=(g.standard_normal(E.shape)+1j*g.standard_normal(E.shape))/1.41; tilt=np.clip((f/900)**.55,.12,2.2)[:,None]; _,y=istft(E*N*tilt,r,nperseg=512,noverlap=384); _,o=istft(Z,r,nperseg=512,noverlap=384); y=y/np.abs(y).max(); o=o/np.abs(o).max(); y=breath*y+(1-breath)*o; y=y/np.abs(y).max()*.6; wavfile.write(dst,r,(y*32767).astype('<i2'))
whisper('v/nova.wav','v/nova-whisper.wav',.88); whisper('v/soren.wav','v/soren-whisper.wav',.8); whisper('v/hova.mp3','v/hova-whisper.wav',.8)
