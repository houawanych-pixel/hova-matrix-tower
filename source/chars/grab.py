import glob,re,base64,hashlib,json,struct
P={}
for f in glob.glob('/tmp/claude-tool-results/*/mcp-remote-devices-Claude_Browser__browser_batch-*.txt'):
    for t,i,b in re.findall(r'PART([AB])(\d+):([A-Za-z0-9+/=]+):END',open(f).read()): P[t,int(i)]=base64.b64decode(b)
SHA=dict(A='b0a1304c2eb73c8bc4e033950a407877b0a2f95c3959cc1c7b30e46b5e7b0e51',B='b858ba1f2f096f0dcba7f304af6663a71f0fa012c859cd6f07e066d1e446598f')
for t in 'AB':
    k=sorted(i for a,i in P if a==t); o=b''.join(P[t,i] for i in k); print(t,len(k),len(o),hashlib.sha256(o).hexdigest()==SHA[t]); open(t+'.pak','wb').write(o)
