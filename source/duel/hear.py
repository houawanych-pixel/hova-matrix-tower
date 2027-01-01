# a rough listening test: how much of each line can a speech reader make out, take by take
import json,glob,re,subprocess,sys; from pocketsphinx import Decoder,Config
L={l['id']:l for l in json.load(open('lines.json'))}; words=set()
T=lambda s:[w for w in re.findall(r"[a-z']+",s.lower())]
import numpy as np,difflib; out={}
d=Decoder(Config(samprate=16000,loglevel='FATAL'))
for p in sorted(glob.glob('raw/*.pcm')):
    i=p.split('/')[1].split('.')[0]; b=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar','24000','-ac','1','-i',p,'-ar','16000','-f','s16le','-'],capture_output=True).stdout
    d.start_utt(); d.process_raw(b,full_utt=True); d.end_utt(); h=d.hyp(); g=''.join(T(h.hypstr)) if h else ''; w=''.join(T(L[i]['say'])); out[p[4:-4]]=(round(difflib.SequenceMatcher(None,w,g,autojunk=False).ratio(),2),h.hypstr if h else '')
json.dump(out,open('hear.json','w'))
for k,v in out.items(): print(k,*v)
