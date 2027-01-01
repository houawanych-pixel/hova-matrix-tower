# choose the best of three takes of each line, trim, level, echo on the soul, small MP3s + meta.json
import json,glob,re,os,subprocess,numpy as np
L=json.load(open('lines.json')); HE=json.load(open('hear.json')) if os.path.exists('hear.json') else {}; O='../dist/assets/duel/v/'; os.makedirs(O,exist_ok=True); meta={}; R=24000
def tight(y,mx=.62): # long silent gaps inside a line are shortened
    f=480; n=len(y)//f; e=np.sqrt((y[:n*f].reshape(n,f)**2).mean(1)); q=e<.05*np.percentile(e,95); out=[]; i=0
    while i<n:
        j=i
        while j<n and q[j]: j+=1
        k=int(mx*R/f)
        if j-i>k: h=k//2; out+=[y[i*f:(i+h)*f],y[(j-h)*f:j*f]]; i=j
        elif j>i: out.append(y[i*f:j*f]); i=j
        else: out.append(y[i*f:(i+1)*f]); i+=1
    return np.concatenate(out+[y[n*f:]])
def stats(x):
    f=960; n=len(x)//f; 
    fr=x[:n*f].reshape(n,f); e=np.sqrt((fr**2).mean(1)); a=e>.08*np.percentile(e,95); i=np.where(a)[0]; 
    if len(i)<3: return None
    s=max(0,i[0]*f-1400); t=min(len(x),(i[-1]+1)*f+2600); y=x[s:t]; gap=0; run=0
    for k in a[i[0]:i[-1]+1]: run=0 if k else run+1; gap=max(gap,run)
    v=[]; 
    for q in fr[a]:
        q=q-q.mean(); c=np.correlate(q,q,'full')[f-1:]; v.append(c[60:340].max()/(c[0]+1e-9))
    S=np.abs(np.fft.rfft(fr[a]*np.hanning(f),axis=1)).mean(0); F=np.fft.rfftfreq(f,1/R); hi=S[(F>1500)&(F<4500)].sum()/S[(F>80)&(F<1000)].sum()
    return dict(y=y,d=len(y)/R,gap=gap*.04,voice=float(np.median(v)),hi=float(hi))
for l in L:
    T=[]; 
    for p in sorted(glob.glob(f"raw/{l['id']}.*.pcm")):
        s=stats(np.fromfile(p,'<i2')/32768.)
        if s: s['ear']=HE.get(os.path.basename(p)[:-4],[.8])[0]; T.append(s)
    syl=sum(max(1,sum(1 for i,c in enumerate(w) if c in 'aeiouy' and (i==0 or w[i-1] not in 'aeiouy'))) for w in l['say'].lower().split()); want=syl*.2+.25*sum(l['say'].count(c) for c in '.,?!')
    if not T: meta[l['id']]=dict(d=round(max(1,want),2),who=l['who'],s=l['sub'],m='none'); continue
    def score(s):
        r=s['d']/want; c=abs(np.log(r))*2+max(0,s['gap']-.9)*1.5
        if l['mood'] in('shout','angry','surprised'): c-=min(1.2,s['hi'])*.5
        if l['mood']=='whisper': c+=s['voice']
        return c-4*s['ear']
    b=min(T,key=score); y=tight(b['y']); b['d']=len(y)/R; (y*32767).astype('<i2').tofile('/tmp/y.pcm'); who,m=l['who'],l['mood']
    af='loudnorm=I=%d:TP=-1.5:LRA=9'%(-17 if m!='whisper' else -19); tail=0
    if who=='nova': af='volume=2,apad=pad_dur=1.6,aecho=0.8:0.75:110|230|390:0.5|0.34|0.2,'+af; tail=1.0
    elif m=='shout' or m=='angry': af+=',apad=pad_dur=0.5,aecho=0.9:0.5:70|150:0.16|0.09'; tail=.15
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','24000','-ac','1','-i','/tmp/y.pcm','-af',af,'-ar','44100','-b:a','80k',O+l['id']+'.mp3'],check=True,timeout=60)
    meta[l['id']]=dict(d=round(b['d']+tail,2),who=who,s=l['sub']); print(l['id'],m,'%.1fs want %.1f gap %.2f voice %.2f hi %.2f'%(b['d'],want,b['gap'],b['voice'],b['hi']),len(T))
json.dump(meta,open('meta.json','w'))
