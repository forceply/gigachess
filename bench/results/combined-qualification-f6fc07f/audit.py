import pathlib,json,math,statistics as st,collections,hashlib
D=pathlib.Path('/tmp/gigachess-combined-52400294392')
out=pathlib.Path('/tmp/gigachess-combined-52400294392-report')
rows=[]
def ci(a,b):
 assert len(a)==len(b) and len(a) in [9,12,20]
 x=[math.log(v/w) for v,w in zip(a,b)];m=st.mean(x);h={9:2.306,12:2.201,20:2.093}[len(x)]*st.stdev(x)/math.sqrt(len(x));return {'ratio':math.exp(m),'low':math.exp(m-h),'high':math.exp(m+h)}
def cmp(a,b):
 assert all(abs(a[k]-b.get(k,b.get('speedup')))<1e-7 for k in ['ratio','low','high']),(a,b)
def add(f,p,name,base,a,b,**extra): 
 z=ci(a,b);rows.append(dict(family=f,config=p,workload=name,baseline=base,**z,**extra));return z
def vals(a,k,m='ms'):return [x[m] for x in a[k]]
def geo(a,b):return [math.sqrt(x*y) for x,y in zip(a,b)]
def parity(a,key='lastDigest'):
 assert len({(r[key],r['sink']) for arm in a.values() for r in arm})==1
packages=[]
for p in sorted(D.glob('identical-workflows-*')):
 cfg=p.name.removeprefix('identical-workflows-')
 pack=json.load(open(p/'candidate-pack.json'))[0];ident=json.load(open(p/'candidate-package-identity.json'))
 assert pack['integrity']==ident['archiveSRI'] and len(ident['archiveSha256'])==64 and ident['runtimeDependencies']==0
 assert len(ident['installedFiles'])>40
 packages.append(dict(config=cfg,sri=ident['archiveSRI'],sha256=ident['archiveSha256'],files=len(ident['installedFiles'])))
 assert '24/24 gates passed' in (p/'bench-real.txt').read_text()
 j=json.load(open(p/'native-guard.json'));assert len(j['result'])==20 and j['realGames']==256 and j['realPlies']==16113
 for r in j['result']:
  assert r['status']=='matched';a=r['raw'];parity(a)
  for base,k in [('parent','candidate_vs_parent'),('native','candidate_vs_published'),('chessjs','candidate_vs_chessjs'),('chessops','candidate_vs_chessops')]:
   z=add('old-native',cfg,r['name'],base,vals(a,base),vals(a,'candidate'));cmp(z,r['ratios'][k])
 c=j['cold'];assert len({x['first'] for arm in c.values() for x in arm})==1
 for base in ['parent','native','chessjs','chessops']:add('old-native-cold',cfg,'import+first-fen',base,[x['importMs']+x['firstMs'] for x in c[base]],[x['importMs']+x['firstMs'] for x in c['candidate']])
 j=json.load(open(p/'destination.json'));assert len(j['rows'])==5
 for r in j['rows']:
  a=r['raw'];parity(a,'last')
  for base in ['published-original','published-efficient','chessops']:cmp(add('new-native-dest',cfg,r['name'],base,vals(a,base),vals(a,'candidate')),r['ratios'][base])
 for ver in ['0151','0152']:
  for baseline,label in [('published','published090'),('f55','f55')]:
   j=json.load(open(p/f'adapters-{baseline}-{ver}.json'));assert len(j['result'])==(34 if ver=='0151' else 24)
   for r in j['result']:
    assert r['status']=='matched' and r['oldParity'];a=r['raw'];peer='chessjs1.4' if r['name'].startswith('chessjs') else f'chessops{ver}'
    cmp(add('old-adapter-'+peer,cfg,r['name'],baseline,a[label],a['candidate']),r['candidate_vs_old'])
    cmp(add('old-adapter-peer-'+peer+'-'+baseline,cfg,r['name'],'reference',a['reference'],a['candidate']),r['candidate_vs_ref'])
  j=json.load(open(p/f'isolated-{ver}.json'));assert len(j['result'])==(34 if ver=='0151' else 24)
  for r in j['result']:
   assert r['status']=='matched';a=r['raw'];parity(a)
   for base,cand,key in [('f55','candidate','candidate_vs_f55'),('duplicate-f55','candidate','candidate_vs_duplicate'),('f55','duplicate-f55','duplicate_vs_f55'),('candidate','duplicate-candidate','candidate_duplicate_vs_candidate'),('f55','duplicate-candidate','duplicate_candidate_vs_f55'),('duplicate-f55','duplicate-candidate','duplicate_candidate_vs_duplicate_f55'),('reference','candidate','candidate_vs_ref')]:cmp(ci(vals(a,base),vals(a,cand)),r[key])
   peer='chessjs1.4' if r['name'].startswith('chessjs') else f'chessops{ver}'
   add('isolated-'+peer,cfg,r['name'],'f55',geo(vals(a,'f55'),vals(a,'duplicate-f55')),geo(vals(a,'candidate'),vals(a,'duplicate-candidate')),AA=ci(vals(a,'f55'),vals(a,'duplicate-f55')),BB=ci(vals(a,'candidate'),vals(a,'duplicate-candidate')))
   add('isolated-peer-'+peer,cfg,r['name'],'reference',vals(a,'reference'),geo(vals(a,'candidate'),vals(a,'duplicate-candidate')))
 j=json.load(open(p/'calibration.json'));assert len(j['rows'])==18
 for r in j['rows']:
  a=r['raw'];parity(a)
  for base,cand,key in [('A','A2','A2_vs_A'),('A','B','B_vs_A'),('A2','B','B_vs_A2'),('B','C','C_vs_B'),('A','C','C_vs_A')]:cmp(ci(vals(a,base),vals(a,cand)),r['ratios'][key])
  add('native-adapter-calibration',cfg,r['lane'],'f55',geo(vals(a,'A'),vals(a,'A2')),geo(vals(a,'B'),vals(a,'C')),AA=ci(vals(a,'A'),vals(a,'A2')),BB=ci(vals(a,'B'),vals(a,'C')))
 j=json.load(open(p/'warm-package.json'))
 for name,r in j['lanes'].items():
  a=r['rows'];parity(a,'digest')
  for b in ['B','B2']:cmp(ci(vals(a,'A'),vals(a,b)),r['candidates'][b])
  add('warm-package',cfg,name,'f55',geo(vals(a,'A'),vals(a,'A2')),geo(vals(a,'B'),vals(a,'B2')),AA=ci(vals(a,'A'),vals(a,'A2')),BB=ci(vals(a,'B'),vals(a,'B2')))
 j=json.load(open(p/'chessjs-residual.json'))
 for r in j['result']:
  a=r['raw'];parity(a,'digest')
  z=add('chessjs-targeted',cfg,r['name'],'f55',geo(vals(a,'A1'),vals(a,'A2')),geo(vals(a,'B1'),vals(a,'B2')),AA=ci(vals(a,'A1'),vals(a,'A2')),BB=ci(vals(a,'B1'),vals(a,'B2')));cmp(z,r['ratios']['ms']['A_B'])
 j=json.load(open(p/'san-token.json'))
 for name,summary in j['summary'].items():
  a={k:[x[name] for x in v] for k,v in j['raw'].items()};parity(a,'digest')
  for base,key in [('a1','ab'),('a2','ab2')]:cmp(ci(vals(a,base),vals(a,'candidate')),summary['ms'][key])
  add('san-targeted',cfg,name,'f55',geo(vals(a,'a1'),vals(a,'a2')),vals(a,'candidate'),AA=ci(vals(a,'a1'),vals(a,'a2')))
 j=json.load(open(p/'cold-package.json'))
 for name,r in j['results'].items():
  a=r['rows'];assert len({x['digest'] for arm in a.values() for x in arm})==1
  assert len({x['readyDigest'] for arm in a.values() for x in arm if x['readyDigest'] is not None})<=1
  for base in a:
   if base=='candidate':continue
   for metric in ['totalMs','readyTotalMs']:
    if a[base][0][metric] is None or a['candidate'][0][metric] is None:continue
    z=add('cold-package-'+metric,cfg,name,base,vals(a,base,metric),vals(a,'candidate',metric));cmp(z,r['paired'][base][metric])
for p in sorted(D.glob('combined-browser-*')):
 cfg=p.name.removeprefix('combined-browser-');pack=json.load(open(p/'candidate-pack.json'))[0];ident=json.load(open(p/'candidate-package-identity.json'));assert pack['integrity']==ident['archiveSRI'] and ident['runtimeDependencies']==0
 packages.append(dict(config=cfg,sri=ident['archiveSRI'],sha256=ident['archiveSha256'],files=len(ident['installedFiles'])))
 j=json.load(open(p/'browser-ready.json'));a=j['rows'];assert len({json.dumps(x['result']) for arm in a.values() for x in arm})==1
 for m in ['totalMs','readyTotalMs']:add('browser-cold-ready',cfg,m,'f55',vals(a,'baseline',m),vals(a,'candidate',m))
 for f,base in [('browser-f55.json','f55'),('browser-published.json','published')]:
  j=json.load(open(p/f));assert len(j['result'])==6
  for r in j['result']:
   a=r['raw'];add('browser-warm-adapter',cfg,r['name'],base,a['published080'],a['candidate'])
   add('browser-warm-peer-'+base,cfg,r['name'],'reference',a['reference'],a['candidate'])
 j=json.load(open(p/'verbose-browser.json'));assert len(j['result'])==4
 for r in j['result']:
  a=r['rows'];assert len({x['sink'] for v in a.values() for x in v})==1
  for base in ['parent','released']:add('browser-verbose',cfg,r['name'],base,vals(a,base),vals(a,'candidate'))
# cross-run standard medians not paired: report descriptive medians only.
prev=json.load(open('/tmp/f55-identical-52394402677-report-final/aggregate.json'))
new=json.load(open(out/'aggregate.json'))
key=lambda r:(r['temperature'],r['peer'],r['config'],r['workload'])
old={key(r):r for r in prev['rows']}
cross=[]
for r in new['rows']:
 q=old[key(r)];assert r['parity_digest']==q['parity_digest']
 for arm in ['native','adapter']:
  if r['times'][arm] is not None:cross.append(dict(config=r['config'],temperature=r['temperature'],peer=r['peer'],workload=r['workload'],arm=arm,median_ratio=q['times'][arm]/r['times'][arm],reference_median_ratio=q['times']['reference']/r['times']['reference']))
groups=collections.defaultdict(list)
for r in rows:groups[r['family'],r['baseline']].append(r)
summ=[]
for (fam,base),a in groups.items():
 x=dict(family=fam,baseline=base,total=len(a),nominal_wins=sum(r['ratio']>1 for r in a),conclusive_wins=sum(r['low']>1 for r in a),conclusive_losses=sum(r['high']<1 for r in a),material_conclusive_losses=sum(r['high']<1 and r['ratio']<.95 for r in a),minimum=min(r['ratio'] for r in a),maximum=max(r['ratio'] for r in a));summ.append(x);print(json.dumps(x))
 if base in ['f55','parent','baseline','native','published','released'] and not fam.startswith('old-adapter-peer'):
  for r in a:
   if r['ratio']<.95 and r['high']<1:print('LOSS',r['config'],r['workload'],f"{r['ratio']:.3f} [{r['low']:.3f},{r['high']:.3f}]",'AA',r.get('AA'),'BB',r.get('BB'))
(out/'independent-guards.json').write_text(json.dumps(dict(rows=rows,summary=summ,packages=packages,cross_run_standard_descriptive=cross),indent=2)+'\n')
