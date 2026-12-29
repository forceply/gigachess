"""Recompute paired ratios from actual hosted artifacts (no merged timing arms)."""
import argparse, json, math, statistics, pathlib, hashlib
p=argparse.ArgumentParser()
p.add_argument('root',type=pathlib.Path)
p.add_argument('--output',type=pathlib.Path,required=True)
a=p.parse_args()
rows=[]
def stat(logs):
 n=len(logs); t={9:2.306,12:2.201,20:2.093}[n]
 mu=statistics.mean(logs); h=t*statistics.stdev(logs)/math.sqrt(n)
 return dict(n=n,ratio=math.exp(mu),low=math.exp(mu-h),high=math.exp(mu+h))
def compare(raw,metric,left,right):
 if any(v[metric]<=0 for k in left+right for v in raw[k]):
  return dict(invalid='nonpositive timing')
 vals={k:[math.log(v[metric]) for v in raw[k]] for k in left+right}
 assert len({len(v) for v in vals.values()})==1
 n=len(vals[left[0]])
 return stat([statistics.mean(vals[k][i] for k in left)-statistics.mean(vals[k][i] for k in right) for i in range(n)])
def add(run,platform,lane,raw,metrics=('ms',)):
 ds={v['digest'] for l in raw.values() for v in l}
 assert len(ds)==1,(run,platform,lane,ds)
 for metric in metrics:
  if not all(metric in v for l in raw.values() for v in l):continue
  pairs=[('candidate_vs_baseline',['A','A2'],['B','B2']),('baseline_null',['A'],['A2']),('candidate_null',['B'],['B2'])]
  if 'C' in raw:pairs += [('transfer_vs_baseline',['A','A2'],['C','C2']),('transfer_vs_signed',['B','B2'],['C','C2']),('transfer_null',['C'],['C2'])]
  if 'native' in raw:pairs=[('native_vs_reference',['reference'],['native']),('native_vs_adapter',['adapter'],['native']),('adapter_vs_reference',['reference'],['adapter'])]
  for name,left,right in pairs:
   rows.append(dict(run=run,platform=platform,lane=lane,metric=metric,comparison=name,digest=next(iter(ds)),**compare(raw,metric,left,right),median={k:statistics.median(v[metric] for v in l) for k,l in raw.items()}))
for root in sorted(a.root.glob('giga-final-audit-*')):
 run=root.name.rsplit('-',1)[1]
 if run=='52416402278':continue
 for f in sorted(root.rglob('*.json')):
  platform=f.parent.name
  if f.name not in {'batch-native.json','trusted-endpoint.json','browser.json','replay-stages.json','warm.json','cold.json','chessjs.json','chessops.json'}:continue
  j=json.loads(f.read_text())
  if f.name=='cold.json':
   for name,r in j['results'].items():
    raw={k:r['rows'][v] for k,v in zip(['A','A2','B','B2'],['baseline','baseline2','candidate','candidate2'])}
    assert len({v['readyDigest'] for l in raw.values() for v in l})==1
    add(run,platform,name,raw,('importMs','totalMs','readyTotalMs','rssMiB'))
  elif f.name=='warm.json':
   for name,r in j['lanes'].items():add(run,platform,name,r['rows'])
  else:
   for r in j.get('result',j.get('results',[])):add(run,platform,r['name'],r['raw'],('ms','cpuMs'))
a.output.write_text(json.dumps(rows,indent=2)+'\n')
print(len(rows),'paired metric comparisons, output parity across all rows')
