def LW(T,k,r):   # watts per square metre of floor
    w=4.2 if T['top']<5 else 7.0
    if r['kind']=='vault': return .9
    if r['n'] in('ARCADE','SCREENING','SERVERS','PRIVATE ROOM'): w*=.55
    if r['n'] in('STAIRS',): w*=2.2
    return w
