// Matched public-API micro/workload benchmark. No competitor source copied.
// BASELINE_DIST and CANDIDATE_DIST are independently built dist directories.
// Reference chess.js 1.4.0 is used only through its documented public API.
import {fork} from "node:child_process";
import {fileURLToPath} from "node:url";
import assert from "node:assert/strict";
import {performance} from "node:perf_hooks";
import {createHash} from "node:crypto";
import {writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {Chess as RefJs} from "chess.js";
const load=async d=>({js:(await import(pathToFileURL(resolve(d,"chessjs.js")))).Chess});
const ref={js:RefJs};
const adapter=await load(process.env.CANDIDATE_DIST??"./dist"), baseline=await load(process.env.BASELINE_DIST??"./dist");
const start="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const fens=[start,"r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1","8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1","4k3/P7/8/8/8/8/7p/4K3 w - - 0 1","4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1","4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1"];
const sanMoves=["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6"];
const sortedMoves=a=>a.map(x=>typeof x==="string"?x:JSON.stringify(x,Object.keys(x).sort())).sort();
const lanes=[];
function lane(name,api,setup,run,norm=(x)=>x){lanes.push({name,api,setup,run,norm})}
const jq=v=>fens.map(f=>new v.js(f));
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
if(process.env.PROFILE_LANE){
 const l=lanes.find(x=>x.name===process.env.PROFILE_LANE);assert(l);const state=l.setup(baseline);let sink=0;
 const start=performance.now();let i=0;while(performance.now()-start<3000){const x=l.norm(l.run(baseline,state,i++));sink+=typeof x==="string"||Array.isArray(x)?x.length:1;}
 console.log({lane:l.name,operations:i,sink});process.exit(0);
}
function ratioCI(a,b){const x=a.map((y,i)=>Math.log(y/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1));const t=x.length===9?2.306:2.262;return {ratio:Math.exp(m),low:Math.exp(m-t*sd/Math.sqrt(x.length)),high:Math.exp(m+t*sd/Math.sqrt(x.length))}}
const labels=["reference","A1","A2","B1","B2"], arms=[ref,baseline,baseline,adapter,adapter];
const blocks=9, result=[],seed=+(process.env.ORDER_SEED??0x78281A);let orderSeed=seed;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){orderSeed^=orderSeed<<13;orderSeed^=orderSeed>>>17;orderSeed^=orderSeed<<5;const j=(orderSeed>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const select=lanes.filter(l=>!process.env.COMPAT_LANES||process.env.COMPAT_LANES.split(",").includes(l.name));
if(process.argv[2]==="worker"){
 const v=arms[+process.argv[3]];let l,s;
 process.send({ready:true});process.on("message",m=>{
 if(m.stop)process.exit(0);
 if(m.lane){l=lanes.find(x=>x.name===m.lane);s=l.setup(v);const values=Array.from({length:384},(_,i)=>l.norm(l.run(v,s,i)));process.send({digest:createHash("sha256").update(JSON.stringify(values)).digest("hex")});return;}
 let last,sum=0;const cpu=process.cpuUsage(),t=performance.now();
 for(let i=0;i<m.n;i++){last=l.norm(l.run(v,s,i));sum+=typeof last==="number"?last:typeof last==="string"||Array.isArray(last)?last.length:typeof last==="boolean"?Number(last):1;}
 const ms=performance.now()-t,u=process.cpuUsage(cpu);
 process.send({ms,cpuMs:(u.user+u.system)/1000,sink:sum,digest:createHash("sha256").update(JSON.stringify(last)).digest("hex"),memory:process.memoryUsage()});
 });
}else{
 const ps=[];const request=(p,m)=>new Promise((ok,bad)=>{const done=x=>{p.off("exit",fail);ok(x)},fail=x=>{p.off("message",done);bad(Error("worker exit "+x))};p.once("message",done);p.once("exit",fail);if(m)p.send(m)});
 try{
 for(const j of shuffle([0,1,2,3,4])){const p=fork(fileURLToPath(import.meta.url),["worker",String(j)],{stdio:["ignore","inherit","inherit","ipc"]});ps[j]=p;await request(p);}
 for(const l of select){let digest;for(const j of shuffle([0,1,2,3,4])){const r=await request(ps[j],{lane:l.name});digest??=r.digest;assert.equal(r.digest,digest,l.name);}
 const active=[1,2,3,4];for(const j of shuffle(active))await request(ps[j],{n:3000});
 let n=200;while(n<200000){let max=0;for(const j of shuffle(active))max=Math.max(max,(await request(ps[j],{n})).ms);if(max>=45)break;n*=2;}
 const raw=Object.fromEntries(labels.slice(1).map(x=>[x,[]])),orders=[];
 for(let i=0;i<blocks;i++){const order=shuffle(active);orders.push(order.map(j=>labels[j]));for(const j of order)raw[labels[j]].push(await request(ps[j],{n}));assert.equal(new Set(active.map(j=>{const x=raw[labels[j]][i];return x.digest+":"+x.sink})).size,1,l.name);}
 const secs=(k,metric)=>raw[k].map(x=>x[metric]),ratios={};for(const metric of ["ms","cpuMs"]){const a=secs("A1",metric),aa=secs("A2",metric),b=secs("B1",metric),bb=secs("B2",metric);ratios[metric]={A_A:ratioCI(a,aa),B_B:ratioCI(b,bb),A_B:ratioCI(a.map((v,i)=>Math.sqrt(v*aa[i])),b.map((v,i)=>Math.sqrt(v*bb[i])))};}
 const row={name:l.name,api:l.api,digest,n,raw,orders,ratios};result.push(row);console.log(l.name,JSON.stringify(ratios));}
 }finally{for(const p of ps)if(p?.connected)p.send({stop:true});}
 writeFileSync(process.env.COMPAT_REPORT??"/tmp/chessjs-residuals.json",JSON.stringify({scope:"Exact ten matched workflows; reference digest parity, normalized full results, isolated two control A and two candidate B workers, seeded randomized paired blocks; reference parity only",node:process.version,arch:process.arch,platform:process.platform,blocks,seed,baseline:process.env.BASELINE_DIST,candidate:process.env.CANDIDATE_DIST,result},null,2)+"\n");
}
