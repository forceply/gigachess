import json,pathlib,math,statistics as s,collections
D=pathlib.Path('/tmp/giga-v3-qualified-52418029334')
R=[]
def ci(a,b):
 assert len(a)==len(b)
 x=[math.log(v/w) for v,w in zip(a,b)];m=s.mean(x);h={9:2.306,12:2.201,20:2.093}[len(x)]*s.stdev(x)/len(x)**.5
 return dict(ratio=math.exp(m),low=math.exp(m-h),high=math.exp(m+h))
def v(a,k,m='ms'):return [x[m] for x in a[k]]
def g(a,b):return [math.sqrt(x*y) for x,y in zip(a,b)]
def add(cfg,fn,lane,a,arms,m='ms',dig='lastDigest'):
 assert len({(x[dig],x['sink']) for y in a.values() for x in y})==1
 A,A2,B,B2=arms
 z=ci(g(v(a,A,m),v(a,A2,m)),g(v(a,B,m),v(a,B2,m)))
 r=dict(config=cfg,file=fn,lane=lane,metric=m,**z,AA=ci(v(a,A,m),v(a,A2,m)),BB=ci(v(a,B,m),v(a,B2,m)),A1B1=ci(v(a,A,m),v(a,B,m)),A2B2=ci(v(a,A2,m),v(a,B2,m)))
 if "reference" in a and min(v(a,"reference",m))>0:r["peer"]=ci(v(a,"reference",m),g(v(a,B,m),v(a,B2,m)))
 R.append(r);return r
for p in sorted(D.iterdir()):
 if p.name in ('chromium','webkit'):
  j=json.load(open(p/'reverse-browser-v2.json'));a=j['raw'];print(p.name,'reverse arms',list(a)); r=add(p.name,'reverse-browser-v2','reverse',a,('v2','duplicate-v2','candidate','duplicate-candidate')) if 'v2' in a else add(p.name,'reverse-browser-v2','reverse',a,('A','A2','B','B2'))
  continue
 for f in ['native-owned-v1','native-owned-v2','v2-residual-0151','v2-residual-0152','v2-reverse-0152','default-dest-raw-predecessor','default-dest-normalized','hot-e2-raw-lone','hot-e2-normalized-mixed','hot-e2-normalized-lone','warm-v2']:
  q=p/(f+'.json')
  if not q.exists():continue
  j=json.load(open(q))
  if f=='warm-v2':
   for k,r in j['lanes'].items():add(p.name,f,k,r['rows'],('A','A2','B','B2'),dig='digest')
   continue
  for r in j['result']:
   a=r['raw'];arms=('A','A2','B','B2') if f.startswith('native-owned') else ('f55','duplicate-f55','candidate','duplicate-candidate')
   for m in ['ms','cpuMs']:
    if min(x[m] for k in arms for x in a[k])<=0:continue
    z=add(p.name,f,r['name'],a,arms,m)
    if m=='ms' and f.startswith('native-owned'):
     assert all(abs(z[k]-r['ratios']['B_vs_A'][k])<1e-8 for k in ['ratio','low','high'])
for f in sorted({r['file'] for r in R}):
 a=[r for r in R if r['file']==f and r['metric']=='ms'];print(f,len(a),'confirmed gain',sum(r['low']>1 for r in a),'material adverse',sum(r['ratio']<.95 and r['high']<1 for r in a))
 for r in a:
  if r['ratio']<.95 and r['high']<1:
   def fmt(z):return f"{z['ratio']:.3f}[{z['low']:.3f},{z['high']:.3f}]"
   print(r['config'],r['lane'],fmt(r),'AA',fmt(r['AA']),'BB',fmt(r['BB']),'cross',fmt(r['A1B1']),fmt(r['A2B2']))
pathlib.Path('/tmp/giga-v3-report/extra-guards.json').write_text(json.dumps(R,indent=2)+'\n')
