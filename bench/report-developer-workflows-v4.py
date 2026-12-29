#!/usr/bin/env python3
"""Audit five independent process arms, same complete logical output.
Headline magnitude uses the original five equal-weight workflows; owned
Move2 compile is reported separately as an additional useful contract.
"""
import argparse,pathlib,json,statistics as s,math,collections,hashlib
p=argparse.ArgumentParser();p.add_argument("artifacts",type=pathlib.Path);p.add_argument("--output",required=True,type=pathlib.Path);p.add_argument("--allow-incomplete",action="store_true");p.add_argument("--tree",required=True);p.add_argument("--commit",required=True);p.add_argument("--baseline",default="e0c434768273ac9f776a8bb8214c1286686c06c2");args=p.parse_args()
def gm(a):return math.exp(s.mean(math.log(x) for x in a))
def ci(a,b):
 assert len(a)==len(b)==12
 x=[math.log(v/w) for v,w in zip(a,b)];m=s.mean(x);h=2.201*s.stdev(x)/math.sqrt(len(x));return dict(zip(["ratio","low","high"],[math.exp(m),math.exp(m-h),math.exp(m+h)]))
def q(a,p):
 a=sorted(a);v=(len(a)-1)*p;i=int(v);return a[i]+(v-i)*(a[min(i+1,len(a)-1)]-a[i])
keys=["native","adapter","reference","baseline-native","baseline-adapter"];rows=[];configs=[];packages=[]
expected={"gigachess@0.9.0":"sha512-M6QYmBFTTVZm+1bQH8C7KwMfgK32YpRqYY/SDKbHago7bfbojfli+Lewt27MnQR3n8qZcN5hCSwP6OXqGeLFBQ==","chess.js@1.4.0":"sha512-BBJgrrtKQOzFLonR0l+k64A98NLemPwNsCskwb+29bRwobUa4iTm51E1kwGPbWXAcfdDa18nad6vpPPKPWarqw==","chessops@0.15.2":"sha512-hmszjYaj+ANrWja8NZdo9qEHP/CDMcfsrR6WDHaZ9qYdI+YIeE9HIydt9T/qMS9Sug1QZ3bpGleb+RB7lR8usA=="}
comparisons={"native_vs_reference":("reference","native"),"adapter_vs_reference":("reference","adapter"),"native_vs_adapter":("adapter","native"),"native_vs_baseline":("baseline-native","native"),"adapter_vs_baseline":("baseline-adapter","adapter")}
extra="real-convert-owned-moves-replay-twice"
for d in sorted(args.artifacts.glob("identical-workflows-*")):
 if not all((d/f).exists() for f in ["chessjs-workflows.json","chessops-workflows.json"]):
  if args.allow_incomplete:continue
  raise RuntimeError(f"incomplete {d}")
 cfg=d.name.removeprefix("identical-workflows-")
 assert (d/"runtime-tree.txt").read_text().strip()==args.tree and (d/"commit.txt").read_text().strip()==args.commit
 assert {x["id"]:x["integrity"] for x in json.load(open(d/"pack.json"))}==expected
 pack=json.load(open(d/"candidate-pack.json"))[0];ident=json.load(open(d/"candidate-package-identity.json"))
 assert pack["integrity"]==ident["archiveSRI"] and ident["runtimeDependencies"]==0
 packages.append(dict(config=cfg,sri=ident["archiveSRI"],sha256=ident["archiveSha256"]));configs.append(cfg)
 for family in ["chessjs","chessops"]:
  j=json.load(open(d/(family+"-workflows.json")))
  assert j["candidate"]==args.commit and j["baseline"]==args.baseline and j["blocks"]==12 and j["realGames"]==256 and j["realPlies"]==16113 and len(j["result"])==6
  for r in j["result"]:
   raw=r["raw"];assert set(raw)==set(keys) and len({v["digest"] for y in raw.values() for v in y})==1 and r["digest"]==raw["native"][0]["digest"]
   n=r["workflowsPerBlock"];metrics={};ratio={}
   for k in keys:
    y=raw[k];assert len(y)==12
    for v in y:
     assert len(v["latenciesMs"])==n and abs(q(v["latenciesMs"],.5)-v["p50Ms"])<1e-8 and abs(q(v["latenciesMs"],.95)-v["p95Ms"])<1e-8
    med=s.median(v["ms"] for v in y)
    metrics[k]=dict(batch_median_ms=med,throughput_per_second=1000*n/med,p50_ms=s.median(v["p50Ms"] for v in y),p95_ms=s.median(v["p95Ms"] for v in y),cpu_median_ms=s.median(v["cpuMs"] for v in y),peak_rss_kib=max(v["peakRssKiB"] for v in y),heap_delta_bytes=s.median(v["after"]["heapUsed"]-v["before"]["heapUsed"] for v in y),retained_heap_delta_bytes=s.median(v["retained"]["heapUsed"]-v["before"]["heapUsed"] for v in y))
   for name,(a,b) in comparisons.items():
    ratio[name]=ci([v["ms"] for v in raw[a]],[v["ms"] for v in raw[b]])
    assert all(abs(ratio[name][k]-r["ratios"][name][k])<1e-7 for k in ["ratio","low","high"])
   rows.append(dict(config=cfg,family=family,peer=j["reference"],name=r["name"],n=n,digest=r["digest"],corpus=j["corpusSha256"],metrics=metrics,ratios=ratio))
assert configs and (args.allow_incomplete or len(configs)==6)
assert len(rows)==len(configs)*12 and len({r["corpus"] for r in rows})==1
for name in {(r["family"],r["name"]) for r in rows}:assert len({r["digest"] for r in rows if (r["family"],r["name"])==name})==1
out=dict(runtime_tree=args.tree,commit=args.commit,baseline=args.baseline,configurations=configs,rows=rows,packages=packages,summary=[])
md=["# Exact v4 complete developer workflows","",f"{len(configs)}/6 configuration coverage, exact source {args.tree}. Five primary matched workflows have equal unique weight; extra owned conversion lane reported separately. PGN tokenization and ready table init outside warm timing; full output digests checked. Fresh process startup separately qualified. RSS is cumulative process peak, not allocation count.",""]
for family in ["chessjs","chessops"]:
 rr=[r for r in rows if r["family"]==family];md += [f"## {family} {rr[0]['peer']}","","| Unique workflow | Native vs reference | Native vs adapter | Native vs exact v3 native | Adapter vs exact v3 adapter |","|---|---:|---:|---:|---:|"]
 for name in sorted({r["name"] for r in rr}):
  a=[r for r in rr if r["name"]==name]
  def fmt(comp):
   z=[r["ratios"][comp] for r in a];return f"{min(v['ratio'] for v in z):.3f}–{max(v['ratio'] for v in z):.3f}×; {sum(v['low']>1 for v in z)}/{len(z)} confirmed wins"
  md.append("| "+name+" | "+" | ".join(fmt(comp) for comp in ["native_vs_reference","native_vs_adapter","native_vs_baseline","adapter_vs_baseline"])+" |")
 for comp in comparisons:
  ws=collections.defaultdict(list);raw=[]
  for r in rr:
   if r["name"]==extra:continue
   v=r["ratios"][comp];ws[r["name"]].append(v["ratio"]);raw.append(v)
  assert len(ws)==5
  out["summary"].append(dict(family=family,comparison=comp,distinct_workflows=5,geomean=gm([gm(v) for v in ws.values()]),nominal=sum(x["ratio"]>1 for x in raw),confirmed=sum(x["low"]>1 for x in raw),material_adverse=sum(x["ratio"]<.95 and x["high"]<1 for x in raw),total=len(raw)))
 md += ["","### Representative Linux x64 Node24 absolute medians","","| Workflow | Native ops/s | Own adapter | Ref | v3 native | v3 adapter | Native p95 ms | v3 native p95 ms |","|---|---:|---:|---:|---:|---:|---:|---:|"]
 for r in rr:
  if r["config"]!="ubuntu-latest-node-24":continue
  a=r["metrics"];md.append("| "+r["name"]+" | "+" | ".join(f"{a[k]['throughput_per_second']:,.0f}" for k in keys)+" | "+" | ".join(f"{a[k]['p95_ms']:.3f}" for k in ["native","baseline-native"])+" |")
 md += [""]
args.output.mkdir(exist_ok=True,parents=True);(args.output/"DEVELOPER.md").write_text("\n".join(md)+"\n");(args.output/"developer-aggregate.json").write_text(json.dumps(out,indent=2)+"\n");print(json.dumps(out["summary"],indent=2))
