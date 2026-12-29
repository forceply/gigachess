import json,pathlib,math,statistics as s,argparse
p=argparse.ArgumentParser();p.add_argument('artifacts',type=pathlib.Path);p.add_argument('output',type=pathlib.Path);a=p.parse_args()
rows=[]
def ci(x):
 n=len(x);mu=s.mean(x);h={12:2.201}[n]*s.stdev(x)/n**.5
 return dict(ratio=math.exp(mu),low=math.exp(mu-h),high=math.exp(mu+h))
for f in sorted(a.artifacts.rglob('*.json')):
 if f.name not in ['raw-v2-repeat.json','raw-v2-seed2.json','lone-v2.json','normalized-v2.json','native-v2-seed2.json','native-v2-seed3.json','browser.json']:continue
 j=json.loads(f.read_text())
 for r in j.get('result',j.get('results',[])):
  raw=r['raw'];assert len({(x['lastDigest'],x['sink']) for y in raw.values() for x in y})==1
  A,A2,B,B2=('f55','duplicate-f55','candidate','duplicate-candidate') if 'f55' in raw else ('A','A2','B','B2')
  for metric in ['ms','cpuMs']:
   if not all(metric in v and v[metric]>0 for k in (A,A2,B,B2) for v in raw[k]):continue
   t={k:[math.log(x[metric]) for x in y] for k,y in raw.items() if all(metric in v and v[metric]>0 for v in y)}
   def pair(a,b):return ci([x-y for x,y in zip(t[a],t[b])])
   def geo(a,a2,b,b2):return ci([(x+y-z-w)/2 for x,y,z,w in zip(t[a],t[a2],t[b],t[b2])])
   row=dict(platform=f.parent.name,file=f.name,lane=r['name'],metric=metric,**geo(A,A2,B,B2),AA=pair(A,A2),BB=pair(B,B2),A1B1=pair(A,B),A2B2=pair(A2,B2),digest=raw[A][0]['lastDigest'])
   if 'P' in t:row['published']=geo('P','P2',B,B2);row['PP']=pair('P','P2')
   rows.append(row)
a.output.write_text(json.dumps(rows,indent=2)+'\n');print(len(rows),'paired metrics, all timed digests exact')
