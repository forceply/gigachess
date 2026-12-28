// Independent isolated-process comparison using the exact workload definitions
// from bench-compat-adapters.mjs. Original shared-process evidence is retained.
import {fork} from "node:child_process";
import {fileURLToPath} from "node:url";
// Run with a published 0.8.0 tarball extracted to BASELINE_DIST.
import assert from "node:assert/strict";
import {performance} from "node:perf_hooks";
import {createHash} from "node:crypto";
import {writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
// Only the selected library is imported in each worker. The coordinator
// imports none. This prevents cross-library JIT feedback and module state.
const base=process.env.BASELINE_DIST;
if(!base)throw new Error("BASELINE_DIST must point to exact f55 dist");
const armId=process.argv[2]==='worker'?Number(process.argv[3]):-1;
const load=async d=>({js:(await import(pathToFileURL(resolve(d,"chessjs.js")))).Chess,ops:(await import(pathToFileURL(resolve(d,"chessops/chess.js")))).Chess,fen:await import(pathToFileURL(resolve(d,"chessops/fen.js"))),san:await import(pathToFileURL(resolve(d,"chessops/san.js"))),debug:await import(pathToFileURL(resolve(d,"chessops/debug.js"))),set:(await import(pathToFileURL(resolve(d,"chessops/squareSet.js")))).SquareSet});
const referenceDir=process.env.CHESSOPS_REFERENCE_DIST;
const referenceModule=async name=>referenceDir?import(pathToFileURL(resolve(referenceDir,name+".js"))):import("chessops/"+name);
const ref=armId===0?{js:(await import("chess.js")).Chess,ops:(await referenceModule("chess")).Chess,fen:await referenceModule("fen"),san:await referenceModule("san"),debug:await referenceModule("debug"),set:(await referenceModule("squareSet")).SquareSet}:undefined;
const old=armId===1||armId===3?await load(base):undefined;
const candidate=armId===2||armId===4?await load(process.env.CANDIDATE_DIST??"./dist"):undefined;
const start="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const fens=[start,"r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1","8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1","4k3/P7/8/8/8/8/7p/4K3 w - - 0 1","4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1","4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1"];
const sanMoves=["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6"];
const normalMoves=[{from:12,to:28},{from:52,to:36},{from:6,to:21},{from:57,to:42},{from:5,to:33},{from:48,to:40},{from:33,to:24},{from:62,to:45}];
const opsPos=(v,f)=>v.ops.fromSetup(v.fen.parseFen(f).unwrap()).unwrap();
const sortedMoves=a=>a.map(x=>typeof x==="string"?x:JSON.stringify(x,Object.keys(x).sort())).sort();
const mapNorm=m=>[...m].map(([k,s])=>[k,[...s]]).sort((a,b)=>a[0]-b[0]);
const ctxNorm=c=>({king:c.king,blockers:[...c.blockers],checkers:[...c.checkers],variantEnd:c.variantEnd,mustCapture:c.mustCapture});
const lanes=[];
function lane(name,api,setup,run,norm=(x)=>x){lanes.push({name,api,setup,run,norm})}
const pq=v=>fens.map(f=>opsPos(v,f)),jq=v=>fens.map(f=>new v.js(f));
const retain=(_v)=>null;
lane("chessjs/fen-start","constructor + fen",retain,v=>new v.js(start).fen());
lane("chessjs/fen-mixed","constructor + fen",retain,(v,_s,i)=>new v.js(fens[i%fens.length]).fen());
lane("chessjs/moves-san","moves",jq,(_v,s,i)=>s[i%s.length].moves(),sortedMoves);
lane("chessjs/moves-verbose","moves({verbose:true})",jq,(_v,s,i)=>s[i%s.length].moves({verbose:true}),sortedMoves);
lane("chessjs/square-san","moves({square})",v=>new v.js(),(_v,s,i)=>s.moves({square:["e2","g1","d4","e7"][i%4]}),sortedMoves);
lane("chessjs/san-replay","constructor + move + fen",retain,v=>{const p=new v.js();for(const m of sanMoves)p.move(m);return p.fen()});
lane("chessjs/history-undo","move + undo + history",retain,v=>{const p=new v.js();for(const m of sanMoves)p.move(m);p.undo();return p.history()});
lane("chessjs/default","constructor",retain,v=>new v.js(),p=>p.turn());
lane("chessjs/status","isCheck/isCheckmate/isStalemate/isDraw",jq,(_v,s,i)=>{const p=s[i%s.length];return [p.isCheck(),p.isCheckmate(),p.isStalemate(),p.isDraw()]});
lane("chessjs/perft-d2","perft(2)",jq,(_v,s,i)=>s[i%s.length].perft(2));
lane("chessops/fen-start","parseFen + fromSetup + toSetup + makeFen",retain,v=>v.fen.makeFen(opsPos(v,start).toSetup()));
lane("chessops/fen-mixed","parseFen + fromSetup + toSetup + makeFen",retain,(v,_s,i)=>v.fen.makeFen(opsPos(v,fens[i%fens.length]).toSetup()));
lane("chessops/default-dest-count","default + dests(e2) + size",retain,v=>v.ops.default().dests(12).size());
lane("chessops/default","default",retain,v=>v.ops.default(),p=>[p.turn,p.board.occupied.size()]);
lane("chessops/dests-hot-e2","dests(e2)",v=>v.ops.default(),(_v,s)=>s.dests(12),s=>[...s]);
lane("chessops/dests-mixed","dests(square)",pq,(_v,s,i)=>s[(i>>>6)%s.length].dests(i&63),s=>[...s]);
lane("chessops/context","ctx",pq,(_v,s,i)=>s[i%s.length].ctx(),ctxNorm);
lane("chessops/context-dests","dests(square, ctx)",v=>pq(v).map(p=>[p,p.ctx()]),(_v,s,i)=>{const [p,c]=s[(i>>>6)%s.length];return p.dests(i&63,c)},s=>[...s]);
lane("chessops/all-dests","allDests",pq,(_v,s,i)=>s[i%s.length].allDests(),mapNorm);
lane("chessops/fresh-mixed-dests","parseFen/fromSetup/dests(origin)",retain,(v,_s,i)=>opsPos(v,fens[i%fens.length]).dests((i*13)&63),s=>[...s]);
lane("chessops/fresh-mixed-all-dests","parseFen/fromSetup/allDests",retain,(v,_s,i)=>opsPos(v,fens[i%fens.length]).allDests(),mapNorm);
lane("chessops/fresh-context","parseFen/fromSetup/ctx",retain,(v,_s,i)=>opsPos(v,fens[i%fens.length]).ctx(),ctxNorm);
lane("chessops/dests-after-play","default/isLegal/play/dests",retain,v=>{const p=v.ops.default();assert(p.isLegal(normalMoves[0]));p.play(normalMoves[0]);return p.dests(52)},s=>[...s]);
lane("chessops/perft-d2","debug perft(2)",pq,(v,s,i)=>v.debug.perft(s[i%s.length],2));
lane("chessops/has-dests","hasDests",pq,(_v,s,i)=>s[i%s.length].hasDests());
lane("chessops/is-legal","isLegal",v=>v.ops.default(),(_v,s,i)=>s.isLegal(normalMoves[i%normalMoves.length]));
lane("chessops/clone","clone",pq,(_v,s,i)=>s[i%s.length].clone(),p=>[p.turn,p.board.occupied.size()]);
lane("chessops/san-render","makeSan",v=>v.ops.default(),(v,s)=>v.san.makeSan(s,normalMoves[0]));
lane("chessops/san-parse","parseSan",v=>v.ops.default(),(v,s)=>v.san.parseSan(s,"e4"),x=>[x.from,x.to,x.promotion??null]);
lane("chessops/checked-replay","default + isLegal + play + FEN",retain,v=>{const p=v.ops.default();for(const m of normalMoves){assert(p.isLegal(m));p.play(m)}return v.fen.makeFen(p.toSetup())});
const sets=v=>Array.from({length:64},(_,i)=>new v.set((0x9e3779b9*(i+1))|0,(0x811c9dc5*(i+3))|0));
const bits=s=>[s.lo,s.hi];
lane("chessops/set-size","SquareSet.size",sets,(_v,s,i)=>s[i%64].size());
lane("chessops/set-rbit","SquareSet.rbit64",sets,(_v,s,i)=>s[i%64].rbit64(),bits);
lane("chessops/set-minus","SquareSet.minus64",sets,(_v,s,i)=>s[i%64].minus64(s[(i+17)%64]),bits);
lane("chessops/set-reversed","SquareSet.reversed complete array",sets,(_v,s,i)=>[...s[i%64].reversed()]);
function med(a){const x=[...a].sort((a,b)=>a-b);return x[Math.floor(x.length/2)]}
function ratioCI(a,b){const x=a.map((y,i)=>Math.log(y/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1));const t=x.length===9?2.306:x.length===12?2.201:2.262;return {ratio:Math.exp(m),low:Math.exp(m-t*sd/Math.sqrt(x.length)),high:Math.exp(m+t*sd/Math.sqrt(x.length))}}

// Explicit additional diagnostic, not mixed into the original 34 cells:
// the conventional default lane normalizes occupied size only for parity,
// while this variant times construction and the occupied count together.
if(process.env.COMPAT_EXTRA_CTOR==="1")lane("diagnostic/default-occupied-count","default + occupied.size (timed)",retain,v=>v.ops.default().board.occupied.size());
if(process.env.COMPAT_EXTRA_SPARSE==="1")lane("diagnostic/set-size-sparse","SquareSet.size sparse two/three bits",v=>Array.from({length:64},(_,i)=>new v.set((1<<(i&31))|(1<<((i+11)&31)),i%2?1<<((i+19)&31):0)),(_v,s,i)=>s[i%64].size());
const armNames=['reference','f55','candidate','duplicate-f55','duplicate-candidate'];
const arms=[ref,old,candidate,old,candidate];
const timedNormalized=process.env.TIMED_NORMALIZED==='1';
const blocks=+(process.env.BLOCKS??9),minimumMs=+(process.env.MINIMUM_MS??18),maximumIterations=+(process.env.MAXIMUM_ITERATIONS??200000);
const seed=+(process.env.ORDER_SEED??0x7137a31);let orderState=seed||1;
const randomized=()=>{const a=arms.map((_,i)=>i);for(let i=a.length-1;i>0;i--){orderState^=orderState<<13;orderState^=orderState>>>17;orderState^=orderState<<5;const j=(orderState>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const selected=lanes.filter(l=>(!process.env.COMPAT_LANES||process.env.COMPAT_LANES.split(",").includes(l.name))&&(!process.env.COMPAT_PREFIX||l.name.startsWith(process.env.COMPAT_PREFIX)));
if(process.argv[2]==='worker'){
 const arm=+process.argv[3],v=arms[arm];let lane,state;
 process.send({ready:true});
 process.on('message',m=>{
  if(m.stop)process.exit(0);
  if(m.lane!==undefined){
   lane=lanes.find(l=>l.name===m.lane);state=lane.setup(v);
   const parity=Array.from({length:384},(_,i)=>lane.norm(lane.run(v,state,i)));
   const digest=createHash('sha256').update(JSON.stringify(parity)).digest('hex');
   process.send({digest});return;
  }
  const n=m.n;let last;const cpu=process.cpuUsage(),t=performance.now();
  if(timedNormalized){for(let i=0;i<n;i++)last=lane.norm(lane.run(v,state,i));}
  else{for(let i=0;i<n;i++)last=lane.run(v,state,i);}
  const ms=performance.now()-t,usage=process.cpuUsage(cpu);
  const normalized=timedNormalized?last:lane.norm(last);
  const sink=typeof normalized==="number"?normalized:typeof normalized==="string"?normalized.length:Array.isArray(normalized)?normalized.length:typeof normalized==="boolean"?Number(normalized):1;
  const lastDigest=createHash('sha256').update(JSON.stringify(normalized)).digest('hex');
  process.send({ms,cpuMs:(usage.user+usage.system)/1000,sink,lastDigest});
 });
}else{
 const workers=[],result=[];
 const receive=(p,m)=>new Promise((ok,bad)=>{const good=x=>{p.off('exit',fail);ok(x)},fail=x=>{p.off('message',good);bad(Error('worker exit '+x))};p.once('message',good);p.once('exit',fail);if(m)p.send(m);});
 try{
  for(const i of randomized()){const p=fork(fileURLToPath(import.meta.url),['worker',String(i)],{stdio:['ignore','inherit','inherit','ipc']});workers[i]=p;await receive(p);}
  for(const l of selected){
   let digest;
   for(const j of randomized()){const r=await receive(workers[j],{lane:l.name});digest??=r.digest;assert.equal(r.digest,digest,l.name+' '+armNames[j]);}
   for(const j of randomized())await receive(workers[j],{n:1000});
   let n=200;
   while(n<maximumIterations){let max=0;for(const j of randomized()){const x=await receive(workers[j],{n});max=Math.max(max,x.ms)}if(max>=minimumMs)break;n=Math.min(n*2,maximumIterations);}
   const raw=Object.fromEntries(armNames.map(k=>[k,[]]));
   const orders=[];for(let i=0;i<blocks;i++){const order=randomized();orders.push(order.map(j=>armNames[j]));for(const j of order){const x=await receive(workers[j],{n});raw[armNames[j]].push(x);}assert.equal(new Set(armNames.map(k=>raw[k][i].sink+":"+raw[k][i].lastDigest)).size,1,l.name+" timed parity");}
   const ms=k=>raw[k].map(x=>x.ms);
   const row={name:l.name,api:l.api,status:'matched',digest,n,orders,raw,median_ms:Object.fromEntries(armNames.map(k=>[k,med(ms(k))])),candidate_vs_ref:ratioCI(ms('reference'),ms('candidate')),candidate_vs_f55:ratioCI(ms('f55'),ms('candidate')),duplicate_vs_f55:ratioCI(ms('f55'),ms('duplicate-f55')),candidate_vs_duplicate:ratioCI(ms('duplicate-f55'),ms('candidate')),f55_vs_ref:ratioCI(ms('reference'),ms('f55')),candidate_duplicate_vs_candidate:ratioCI(ms('candidate'),ms('duplicate-candidate')),duplicate_candidate_vs_f55:ratioCI(ms('f55'),ms('duplicate-candidate')),duplicate_candidate_vs_duplicate_f55:ratioCI(ms('duplicate-f55'),ms('duplicate-candidate'))};
   result.push(row);console.log(l.name,"candidate/f55",row.candidate_vs_f55.ratio.toFixed(2),"candidate/ref",row.candidate_vs_ref.ratio.toFixed(2),"duplicate/f55",row.duplicate_vs_f55.ratio.toFixed(2));
  }
 }finally{for(const p of workers)if(p.connected)p.send({stop:true})}
 writeFileSync(process.env.COMPAT_REPORT??"/tmp/gigachess-compat-isolated.json",JSON.stringify({scope:"Same exact public workload and parity definitions, each arm in its own process, seeded randomized process and paired sample order; duplicate f55 and candidate controls; optional full useful output normalization timed. Original shared process evidence retained.",node:process.version,arch:process.arch,platform:process.platform,blocks,seed,minimumMs,maximumIterations,timedNormalized,result},null,2)+"\n");
}
