# the owner's Evertail clips (fingers dropped) in the tower's bone order; masks let arms and legs come from different clips
import json,numpy as np,base64
H=json.load(open('clips.json')); d=np.fromfile('clips.bin','<i2'); nb=len(H['bones']); st=nb*4+1
A=json.load(open('../chars/anims.json')); BN=A['bones']; ix={b.replace('.','_'):i for i,b in enumerate(H['bones'])}
want=dict(sit='Sitting_Idle_Loop',torch='Idle_Torch_Loop',shield='ShieldIdle',cast='Spell_Simple_Shoot',slashA='SlashA',slashB='SlashB',throw='Throw',pick='PickUp_Table',nod='Nod',hit='Hit_Chest',knock='Knockback',block='Block',sword='Sword_Idle',swing='Sword_Attack',heavy='Heavy',bash='ShieldBash',chest='ChestOpen',drive='Driving_Loop')
out={}
for k,n in want.items():
    c=H['clips'][n]; F=c['n']; M=d[c['o']:c['o']+F*st].reshape(F,st); Q=np.zeros((F,len(BN),4),'<i2')
    for i,b in enumerate(BN): Q[:,i]=M[:,ix[b]*4:ix[b]*4+4] if b in ix else np.array([-.7071068,0,0,.7071068])*32767
    y=M[:,-1]/10000; h=np.zeros((F,3)); h[:,2]=(y-.9167) if abs(y.mean())>.3 else y; out[k]=dict(d=c['len'],f=F,q=base64.b64encode(Q.tobytes()).decode(),h=base64.b64encode((h*8000).round().astype('<i2').tobytes()).decode()); print(k,F,round(c['len'],2),'hip y',y.min(),y.max())
json.dump(dict(bones=BN,clips=out),open('acts.json','w'))
