#!/usr/bin/env python3
"""Equal distinct workflow weight; preserve each peer, temperature and support set."""
import argparse,json,math,statistics as s,collections,pathlib
parser=argparse.ArgumentParser()
parser.add_argument("aggregate",type=pathlib.Path)
parser.add_argument("--output",type=pathlib.Path,required=True)
args=parser.parse_args();x=json.loads(args.aggregate.read_text())
def gm(a):return math.exp(s.mean(math.log(t) for t in a))
def quant(a,p):
 a=sorted(a);i=(len(a)-1)*p;j=int(i);return a[j]+(i-j)*(a[min(j+1,len(a)-1)]-a[j])
def stats(a):return dict(n=len(a),geomean=gm(a),median=s.median(a),p10=quant(a,.1),p90=quant(a,.9),worst=min(a),best=max(a))
def category(name):
 k=name.split("/")[1]
 if k in ["fen-start","fen-mixed"]:return "FEN roundtrip"
 if k in ["default","clone","default-dest-count"]:return "Construction/clone"
 if k in ["san-render","san-parse","moves-san","moves-verbose","square-san"]:return "SAN output and parse"
 if k in ["san-replay","history-undo","checked-replay","dests-after-play"]:return "Replay/history and first mutation"
 if k.startswith("set-"):return "SquareSet primitives"
 if k in ["perft-d2","has-dests","is-legal","status"]:return "Legality/status/perft"
 return "Legal destinations/context"
out={};text=["# Matched workflow magnitude","", "Every distinct workload has equal weight. First take geometric mean of paired ratios over the same six configurations, then summarize unique workflows. All comparisons in a common-support group use exactly the native-applicable rows; adapter-only rows reported separately. Percentiles are linear interpolation over workflow geometric means, not confidence intervals or latency quantiles. Raw worst cell is separate; cold is separate. No pool across different peer versions or contracts.",""]
for peer in sorted({r["peer"] for r in x["rows"]}):
 out[peer]={};text += ["## "+peer,""]
 for temp in ["warm","cold"]:
  out[peer][temp]={};text += ["### "+temp,"","| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |","|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|"]
  group=[r for r in x["rows"] if r["peer"]==peer and r["temperature"]==temp and r["speedups"].get("native_vs_reference")]
  allrows=[r for r in x["rows"] if r["peer"]==peer and r["temperature"]==temp and r["speedups"].get("adapter_vs_reference")]
  configs={r["config"] for r in allrows}
  for support,comp,rows in [("common","native_vs_reference",group),("common","adapter_vs_reference",group),("common","native_vs_adapter",group),("adapter-all","adapter_vs_reference",allrows)]:
   d=collections.defaultdict(list);platform=collections.defaultdict(list)
   for r in rows:
    q=r["speedups"].get(comp)
    assert q and r["parity"]
    d[r["workload"]].append((r["config"],q["ratio"],q["low"],q["high"]));platform[r["config"]].append(q["ratio"])
   if not d:continue
   assert all({z[0] for z in v}==configs and len(v)==len(configs) for v in d.values())
   w={k:gm([z[1] for z in v]) for k,v in d.items()};cats=collections.defaultdict(list)
   if temp=="warm":
    for k,v in w.items():cats[category(k)].append(v)
   v=list(w.values());cells=[z[1] for a in d.values() for z in a];summary=stats(v);cs=stats(cells)
   distinct=sum(z>1 for z in v);allwins=sum(all(z[1]>1 for z in a) for a in d.values());cellwins=sum(z>1 for z in cells);confirmed=sum(z[2]>1 for a in d.values() for z in a)
   item=dict(support=support,comparison=comp,workflow_equal=summary,cells=cs,distinct_nominal_wins=distinct,all_config_nominal_wins=allwins,cell_nominal_wins=cellwins,cell_confirmed_wins=confirmed,per_workload={k:{"geomean":w[k],"config_wins":sum(z[1]>1 for z in a),"confirmed_config_wins":sum(z[2]>1 for z in a),"config_count":len(a)} for k,a in d.items()},categories={k:stats(a) for k,a in cats.items()},per_platform={k:stats(a) for k,a in platform.items()})
   out[peer][temp][support+"/"+comp]=item
   text.append(f"| {support}: {comp} | {distinct}/{len(v)} | {allwins}/{len(v)} | {cellwins}/{len(cells)} ({confirmed} confirmed) | {summary['geomean']:.3f}× | {summary['median']:.3f}× | {summary['p10']:.3f}× | {summary['p90']:.3f}× | {summary['worst']:.3f}× | {cs['worst']:.3f}× |")
  text.append("")
  if temp=="warm":
   native=out[peer][temp]["common/native_vs_adapter"]
   text += ["Native vs adapter categories:"]+[f"- {k}: {v['geomean']:.3f}× across {v['n']} distinct workflows." for k,v in native["categories"].items()]+["","Per-platform geometric mean native vs adapter:"]+[f"- {k}: {v['geomean']:.3f}×." for k,v in native["per_platform"].items()]+[""]
args.output.mkdir(parents=True,exist_ok=True);(args.output/"MAGNITUDE.md").write_text("\n".join(text)+"\n");(args.output/"magnitude.json").write_text(json.dumps(out,indent=2)+"\n")

