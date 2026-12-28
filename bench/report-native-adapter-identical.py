#!/usr/bin/env python3
"""Aggregate identical workflow artifacts without dropping loss/N/A rows."""
import argparse, json, math, pathlib, statistics, collections, hashlib

def ratio(a,b):
    assert len(a)==len(b)==9
    z=[math.log(x/y) for x,y in zip(a,b)]
    m=statistics.mean(z); h=2.306*statistics.stdev(z)/3
    return dict(ratio=math.exp(m),low=math.exp(m-h),high=math.exp(m+h))
def check_ratio(a,b):
    assert all(abs(a[k]-b[k]) < 1e-8 for k in ('ratio','low','high'))
def outcome(x):
    return ('conclusive win' if x['low']>1 else 'conclusive loss' if x['high']<1 else 'inconclusive')
def nsratio(x):
    if x is None:return 'N/A'
    return f"{x['ratio']:.2f}× [{x['low']:.2f}, {x['high']:.2f}]"
def summarize(rows):
    groups=collections.defaultdict(list)
    for r in rows:
        for k,v in r['speedups'].items():
            if v is not None:groups[(r['temperature'],r['peer'],k)].append(v)
    return [dict(temperature=t,peer=p,comparison=c,total=len(a),nominal_wins=sum(x['ratio']>1 for x in a),nominal_losses=sum(x['ratio']<1 for x in a),nominal_ties=sum(x['ratio']==1 for x in a),conclusive_wins=sum(x['low']>1 for x in a),conclusive_losses=sum(x['high']<1 for x in a),inconclusive=sum(x['low']<=1<=x['high'] for x in a)) for (t,p,c),a in groups.items()]

parser=argparse.ArgumentParser()
parser.add_argument('artifacts',type=pathlib.Path,help='Directory containing downloaded identical-workflows-* artifact directories')
parser.add_argument('--output',type=pathlib.Path,required=True)
parser.add_argument('--representative',default='ubuntu-latest-node-24')
parser.add_argument('--expected-source-tree',required=True)
parser.add_argument('--expected-commit',required=True)
parser.add_argument('--allow-incomplete',action='store_true')
args=parser.parse_args();args.output.mkdir(parents=True,exist_ok=True)
files=[];rows=[];configurations=[]
expected={'gigachess@0.9.0':'sha512-M6QYmBFTTVZm+1bQH8C7KwMfgK32YpRqYY/SDKbHago7bfbojfli+Lewt27MnQR3n8qZcN5hCSwP6OXqGeLFBQ==','chess.js@1.4.0':'sha512-BBJgrrtKQOzFLonR0l+k64A98NLemPwNsCskwb+29bRwobUa4iTm51E1kwGPbWXAcfdDa18nad6vpPPKPWarqw==','chessops@0.15.2':'sha512-hmszjYaj+ANrWja8NZdo9qEHP/CDMcfsrR6WDHaZ9qYdI+YIeE9HIydt9T/qMS9Sug1QZ3bpGleb+RB7lR8usA=='}
for p in sorted(args.artifacts.glob('identical-workflows-*')):
    config=p.name.removeprefix('identical-workflows-')
    if not all((p/f).exists() for f in ['matched-0151.json','matched-0152.json','cold-0151.json','cold-0152.json']):
        if args.allow_incomplete:continue
        raise RuntimeError(f'Incomplete artifact {p}')
    assert (p/'commit.txt').read_text().strip()==args.expected_commit
    assert (p/'runtime-tree.txt').read_text().strip()==args.expected_source_tree
    assert {x['id']:x['integrity'] for x in json.load(open(p/'pack.json'))}==expected
    configurations.append(config)
    for q in sorted(p.iterdir()):
        if q.is_file():files.append({'file':str(q.relative_to(args.artifacts)),'sha256':hashlib.sha256(q.read_bytes()).hexdigest(),'bytes':q.stat().st_size})
    for f,want,native_count in [('matched-0151.json',34,31),('matched-0152.json',24,22)]:
        j=json.load(open(p/f));assert j['blocks']==9 and len(j['result'])==want and sum(r['nativeApplicable'] for r in j['result'])==native_count
        for r in j['result']:
            assert r['status']=='matched' and r['digest']
            a=r['raw'];assert len({(x['lastDigest'],x['sink']) for arm in a.values() for x in arm})==1
            times={k:[x['ms'] for x in v] for k,v in a.items()}
            ms={k:statistics.median(v) for k,v in times.items()}
            speedups={'adapter_vs_reference':ratio(times['reference'],times['adapter']),'native_vs_reference':None,'native_vs_adapter':None}
            if r['nativeApplicable']:
                speedups.update(native_vs_reference=ratio(times['reference'],times['native']),native_vs_adapter=ratio(times['adapter'],times['native']))
            for k,v in speedups.items():
                if v is not None:check_ratio(v,r['ratios'][k])
            peer='chess.js@1.4.0' if r['name'].startswith('chessjs/') else 'chessops@'+j['versions']['chessops']
            rows.append(dict(temperature='warm',peer=peer,workload=r['name'],config=config,api=r['api'],native_applicable=r['nativeApplicable'],native_disposition=r['nativeDisposition'],parity=True,parity_digest=r['digest'],iterations_per_block=r['n'],units='µs/useful operation',times={k:ms[k]*1000/r['n'] if k in ms else None for k in ['reference','adapter','native']},speedups=speedups,outcomes={k:outcome(v) if v is not None else 'N/A' for k,v in speedups.items()},raw_file=str((p/f).relative_to(args.artifacts))))
    for f,want in [('cold-0151.json',2),('cold-0152.json',1)]:
        j=json.load(open(p/f));assert j['blocks']==9 and len(j['result'])==want
        for r in j['result']:
            assert r['status']=='matched';a=r['raw'];assert len({x['digest'] for arm in a.values() for x in arm})==1
            for arm in a.values():
                for x in arm:assert abs(x['totalMs']-(x['importMs']+x['firstMs']))<1e-8
            t={k:[x['totalMs'] for x in v] for k,v in a.items()}
            speedups={'adapter_vs_reference':ratio(t['reference'],t['adapter']),'native_vs_reference':ratio(t['reference'],t['native']),'native_vs_adapter':ratio(t['adapter'],t['native'])}
            for k,v in speedups.items():check_ratio(v,r['ratios'][k])
            peer='chess.js@1.4.0' if r['name'].startswith('chessjs/') else 'chessops@'+j['versions']['chessops']
            rows.append(dict(temperature='cold',peer=peer,workload=r['name'],config=config,api='fresh process import + first complete useful result',native_applicable=True,native_disposition='native root entry; first useful result included',parity=True,parity_digest=hashlib.sha256(a['native'][0]['digest'].encode()).hexdigest(),iterations_per_block=1,units='ms/first use',times={k:statistics.median(v) for k,v in t.items()},speedups=speedups,outcomes={k:outcome(v) for k,v in speedups.items()},raw_file=str((p/f).relative_to(args.artifacts))))
assert configurations and (args.allow_incomplete or len(configurations)==6)
summary=summarize(rows)
out={'schema_version':1,'candidate_benchmark_commit':args.expected_commit,'runtime_source_tree':args.expected_source_tree,'configurations':configurations,'method':{'time':'median elapsed per useful operation (complete normalized outputs in timed region)','ratio':'paired geometric log ratios; Student t 95% CI, speedup >1','nominal':'point estimate >1','conclusive':'95% CI lower endpoint >1','cold':'separate fresh-process import + first useful result; process launch excluded','memory':'warm shared process snapshots, not isolated per-arm RSS'},'summary':summary,'rows':rows,'raw_manifest':files}
(args.output/'aggregate.json').write_text(json.dumps(out,indent=2)+'\n')
md=['# Identical native / adapter / reference workflow comparison','','Exact runtime source tree: `'+args.expected_source_tree+'`. Configurations: '+', '.join(configurations)+'.','', 'Times are medians per useful operation; speedups are paired geometric ratios with 95% intervals, not quotients of medians. Higher is faster. A confidence interval crossing 1 is inconclusive. All listed cells passed output parity. Unequal API feature guarantees are separately described.','', '| Temperature | Peer | Comparison | Nominal wins | Conclusive wins | Conclusive losses | Inconclusive |','|---|---|---|---:|---:|---:|---:|']
for x in summary:md.append(f"| {x['temperature']} | {x['peer']} | {x['comparison']} | {x['nominal_wins']}/{x['total']} | {x['conclusive_wins']} | {x['conclusive_losses']} | {x['inconclusive']} |")
def fmt(x):return 'N/A' if x is None else f'{x:.3f}'
def table(section):
    return ['| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |','|---|---:|---:|---:|---|---|---|---|']+[f"| {r['workload']} | {fmt(r['times']['reference'])} | {fmt(r['times']['adapter'])} | {fmt(r['times']['native'])} | {nsratio(r['speedups']['adapter_vs_reference'])} | {nsratio(r['speedups']['native_vs_reference'])} | {nsratio(r['speedups']['native_vs_adapter'])} | PASS |" for r in section]
for config in [args.representative]+[x for x in configurations if x!=args.representative]:
    if config not in configurations:continue
    if config!=args.representative:md.extend(['','<details>','<summary>'+config+' per-platform rows</summary>',''])
    else:md.extend(['','## Representative platform: '+config])
    for temp in ['warm','cold']:
        for peer in ['chess.js@1.4.0','chessops@0.15.2','chessops@0.15.1']:
            section=[r for r in rows if r['config']==config and r['temperature']==temp and r['peer']==peer]
            if section:md.extend(['',f'### {peer} — {temp} ({section[0]["units"]})','']+table(section))
    if config!=args.representative:md.extend(['','</details>'])
md.extend(['','## Native applicability and semantics',''])
seen={}
for r in rows:
    if r['temperature']=='warm':seen[r['workload']]=r['native_disposition']
for k,v in seen.items():md.append(f'- **{k}:** {v}')
md.extend(['','All raw samples, iteration counts, CPU and memory evidence, exact digest, configuration and result are in the artifact files and aggregate JSON. No universal fastest claim.'])
(args.output/'SUMMARY.md').write_text('\n'.join(md)+'\n')
print(json.dumps(summary,indent=2))
