#!/usr/bin/env python3
import argparse,pathlib,json,statistics as s,math,collections,hashlib
p=argparse.ArgumentParser();p.add_argument("artifacts",type=pathlib.Path);p.add_argument("--output",required=True,type=pathlib.Path);p.add_argument("--allow-incomplete",action="store_true");p.add_argument("--tree",required=True);p.add_argument("--commit",required=True);args=p.parse_args()
def gm(a):return math.exp(s.mean(math.log(x) for x in a))
def ci(a,b):
 x=[math.log(v/w) for v,w in zip(a,b)];m=s.mean(x);h=2.201*s.stdev(x)/math.sqrt(len(x));return dict(zip(["ratio","low","high"],[math.exp(m),math.exp(m-h),math.exp(m+h)]))
def q(a,p):
 a=sorted(a);v=(len(a)-1)*p;i=int(v);return a[i]+(v-i)*(a[min(i+1,len(a)-1)]-a[i])
keys=["native","adapter","reference"];rows=[];hashes=[];packages=[];raw_configs=[]
for d in sorted(args.artifacts.glob("developer-workflows-*")):
 cfg=d.name.removeprefix("developer-workflows-")
 assert (d/"runtime-tree.txt").read_text().strip()==args.tree
 assert (d/"commit.txt").read_text().strip()==args.commit
 package=json.loads((d/"candidate-package-identity.json").read_text());pack=json.loads((d/"candidate-pack.json").read_text())[0]
 assert package["archiveSRI"]==pack["integrity"] and package["runtimeDependencies"]==0 and len(package["installedFiles"])>40
 packages.append(dict(config=cfg,sri=package["archiveSRI"],sha256=package["archiveSha256"],files=len(package["installedFiles"])))
 raw_configs.append(cfg)
 for file in d.glob("*"):
  if file.is_file():hashes.append({"path":str(file.relative_to(args.artifacts)),"sha256":hashlib.sha256(file.read_bytes()).hexdigest()})
 for family in ["chessjs","chessops"]:
  j=json.loads((d/(family+"-workflows.json")).read_text());assert j["blocks"]==12 and j["realGames"]==256 and j["realPlies"]==16113 and len(j["result"])==5
  for r in j["result"]:
   raw=r["raw"];assert len({v["digest"] for a in raw.values() for v in a})==1 and r["digest"]==raw["native"][0]["digest"]
   assert all(len(raw[k])==12 for k in keys);n=r["workflowsPerBlock"];metrics={}
   for k in keys:
    aa=raw[k];assert all(len(v["latenciesMs"])==n for v in aa)
    for v in aa:assert abs(q(v["latenciesMs"],.5)-v["p50Ms"])<1e-8 and abs(q(v["latenciesMs"],.95)-v["p95Ms"])<1e-8
    med=s.median(v["ms"] for v in aa)
    metrics[k]={"batch_median_ms":med,"throughput_per_second":1000*n/med,"per_invocation_p50_ms":s.median(v["p50Ms"] for v in aa),"per_invocation_p95_ms":s.median(v["p95Ms"] for v in aa),"cpu_median_ms":s.median(v["cpuMs"] for v in aa),"peak_rss_kib_cumulative_lane":max(v["peakRssKiB"] for v in aa),"heap_delta_before_gc_bytes":s.median(v["after"]["heapUsed"]-v["before"]["heapUsed"] for v in aa),"heap_delta_retained_after_gc_bytes":s.median(v["retained"]["heapUsed"]-v["before"]["heapUsed"] for v in aa),"arraybytes_retained_after_gc":s.median(v["retained"]["arrayBuffers"]-v["before"]["arrayBuffers"] for v in aa)}
   ms=lambda k:[v["ms"] for v in raw[k]]
   z={"native_vs_reference":ci(ms("reference"),ms("native")),"adapter_vs_reference":ci(ms("reference"),ms("adapter")),"native_vs_adapter":ci(ms("adapter"),ms("native"))}
   for k in z:assert all(abs(z[k][i]-r["ratios"][k][i])<1e-7 for i in ["ratio","low","high"])
   rows.append(dict(config=cfg,family=family,peer=j["reference"],name=r["name"],n=n,digest=r["digest"],corpusSha256=j["corpusSha256"],metrics=metrics,ratios=z))
assert len(set(r["corpusSha256"] for r in rows))==1
assert len(raw_configs)==6 or args.allow_incomplete
assert len(rows)==10*len(raw_configs)
for key in {(r["family"],r["name"]) for r in rows}:
 assert len({r["digest"] for r in rows if (r["family"],r["name"])==key})==1
out={"runtime_tree":args.tree,"benchmark_commit":args.commit,"complete":len(raw_configs)==6,"configurations":raw_configs,"rows":rows,"packages":packages,"raw_sha256":hashes,"summary":[]};md=["# Complete developer workflow results","",f"Exact runtime tree: `{args.tree}`; {len(raw_configs)}/6 configurations. "+("Complete six-platform measurement." if len(raw_configs)==6 else "**Provisional, incomplete; missing runner(s) not claimed.**"),"", "Warm initialized standard chess, CC0 256 games / 16,113 plies; PGN tokenization outside timing. Equal complete logical outputs on every timed block. Paired geometric ratios with 95% intervals. Absolute medians separately; individual latency p50/p95 are median of per-block p50/p95. Process memory snapshots and cumulative per-lane peak RSS, not exact allocation counts.",""]
for family in ["chessjs","chessops"]:
 rr=[r for r in rows if r["family"]==family];md += [f"## {family} {rr[0]['peer']}","", "| Unique workflow | Native/adapter range | Native/reference range | Config wins native/adapter | Config wins native/ref |","|---|---:|---:|---:|---:|"]
 for name in sorted({r["name"] for r in rr}):
  a=[r for r in rr if r["name"]==name];z=[r["ratios"]["native_vs_adapter"]["ratio"] for r in a];y=[r["ratios"]["native_vs_reference"]["ratio"] for r in a]
  n=sum(r["ratios"]["native_vs_adapter"]["low"]>1 for r in a);m=sum(r["ratios"]["native_vs_reference"]["low"]>1 for r in a)
  md.append(f"| {name} | {min(z):.2f}–{max(z):.2f}× | {min(y):.2f}–{max(y):.2f}× | {n}/{len(a)} confirmed | {m}/{len(a)} confirmed |")
 for comp in ["native_vs_reference","native_vs_adapter","adapter_vs_reference"]:
  ws=collections.defaultdict(list)
  for r in rr:ws[r["name"]].append(r["ratios"][comp]["ratio"])
  out["summary"].append(dict(family=family,comparison=comp,distinct_workflows=len(ws),geomean=gm([gm(v) for v in ws.values()]),nominal_cells=sum(r["ratios"][comp]["ratio"]>1 for r in rr),confirmed_cells=sum(r["ratios"][comp]["low"]>1 for r in rr),total_cells=len(rr)))
 md += ["","### Representative Linux x64 Node24 (absolute measured)","","| Workflow | Workflows/s native | adapter | reference | p95 ms native | adapter | reference |","|---|---:|---:|---:|---:|---:|---:|"]
 for r in rr:
  if r["config"]!="ubuntu-latest-node-24":continue
  a=r["metrics"];md.append("| "+r["name"]+" | "+" | ".join(f"{a[k]['throughput_per_second']:,.0f}" for k in keys)+" | "+" | ".join(f"{a[k]['per_invocation_p95_ms']:.3f}" for k in keys)+" |")
 md += [""]
args.output.mkdir(exist_ok=True,parents=True);(args.output/"DEVELOPER.md").write_text("\n".join(md)+"\n");(args.output/"developer-aggregate.json").write_text(json.dumps(out,indent=2)+"\n");print(json.dumps(out["summary"],indent=2))

