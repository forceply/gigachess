// Matched public-API micro/workload benchmark. No competitor source copied.
// Run with a published 0.8.0 tarball extracted to BASELINE_DIST.
import assert from "node:assert/strict";
import {performance} from "node:perf_hooks";
import {createHash} from "node:crypto";
import {writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {Chess as RefJs} from "chess.js";
import {Chess as RefOps} from "chessops/chess";
import * as RefFen from "chessops/fen";
import * as RefSan from "chessops/san";
import * as RefDebug from "chessops/debug";
import {SquareSet as RefSet} from "chessops/squareSet";

const base=process.env.BASELINE_DIST;
if(!base) throw new Error("BASELINE_DIST must be the dist directory of the installed published 0.8.0 package");
const load=async d=>({js:(await import(pathToFileURL(resolve(d,"chessjs.js")))).Chess,ops:(await import(pathToFileURL(resolve(d,"chessops/chess.js")))).Chess,fen:await import(pathToFileURL(resolve(d,"chessops/fen.js"))),san:await import(pathToFileURL(resolve(d,"chessops/san.js"))),debug:await import(pathToFileURL(resolve(d,"chessops/debug.js"))),set:(await import(pathToFileURL(resolve(d,"chessops/squareSet.js")))).SquareSet});
const referenceDir=process.env.CHESSOPS_REFERENCE_DIST;
const referenceModule=async name=>import(pathToFileURL(resolve(referenceDir,name+".js")));
const ref=referenceDir?{js:RefJs,ops:(await referenceModule("chess")).Chess,fen:await referenceModule("fen"),san:await referenceModule("san"),debug:await referenceModule("debug"),set:(await referenceModule("squareSet")).SquareSet}:{js:RefJs,ops:RefOps,fen:RefFen,san:RefSan,debug:RefDebug,set:RefSet};
const old=await load(base),candidate=await load(process.env.CANDIDATE_DIST??"./dist");
const variants=[ref,old,candidate], labels=["reference",process.env.BASELINE_LABEL??"published080","candidate"];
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
function ratioCI(a,b){const x=a.map((y,i)=>Math.log(y/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1));const t=x.length===9?2.306:2.262;return {ratio:Math.exp(m),low:Math.exp(m-t*sd/Math.sqrt(x.length)),high:Math.exp(m+t*sd/Math.sqrt(x.length))}}
let sink=0;const blocks=9, result=[];
for(const l of lanes){
 if(process.env.COMPAT_LANES&&!process.env.COMPAT_LANES.split(",").includes(l.name))continue;
 if(process.env.COMPAT_PREFIX&&!l.name.startsWith(process.env.COMPAT_PREFIX))continue;
 const states=variants.map(v=>l.setup(v));const parity=[];let oldParity=true;
 try {for(let i=0;i<384;i++){const a=variants.map((v,j)=>l.norm(l.run(v,states[j],i)));if(oldParity){try{assert.deepEqual(a[1],a[0])}catch{oldParity=false}}assert.deepEqual(a[2],a[0]);parity.push(a[0]);}}
 catch(e){result.push({name:l.name,api:l.api,status:"parity-mismatch",error:String(e).slice(0,1000)});console.log(l.name,"PARITY MISMATCH",String(e).slice(0,250));continue;}
 const digest=createHash("sha256").update(JSON.stringify(parity)).digest("hex");
 function time(j,n){const v=variants[j],s=states[j];let last;const t=performance.now();for(let i=0;i<n;i++)last=l.run(v,s,i);const elapsed=performance.now()-t;sink^=typeof last==="number"?last:typeof last==="string"?last.length:Array.isArray(last)?last.length:typeof last==="boolean"?Number(last):last?.size instanceof Function?last.size():last?.size??1;return elapsed;}
 for(let j=0;j<3;j++)time(j,1000);
 let n=200;while(n<200000&&Math.max(...variants.map((_,j)=>time(j,n)))<18)n*=2;
 const raw=[[],[],[]],cpu=[[],[],[]],memory=[[],[],[]];for(let i=0;i<blocks;i++){for(let k=0;k<3;k++){const j=(k+i)%3;const before=process.cpuUsage();raw[j].push(time(j,n));const usage=process.cpuUsage(before);cpu[j].push((usage.user+usage.system)/1000);memory[j].push(process.memoryUsage());}}
 const row={name:l.name,api:l.api,status:"matched",oldParity,digest,n,raw:Object.fromEntries(labels.map((k,i)=>[k,raw[i]])),cpu_ms:Object.fromEntries(labels.map((k,i)=>[k,cpu[i]])),process_memory_after_block:Object.fromEntries(labels.map((k,i)=>[k,memory[i]])),median_ms:Object.fromEntries(labels.map((k,i)=>[k,med(raw[i])])),old_vs_ref:oldParity?ratioCI(raw[0],raw[1]):null,candidate_vs_ref:ratioCI(raw[0],raw[2]),candidate_vs_old:oldParity?ratioCI(raw[1],raw[2]):null};
 result.push(row);console.log(l.name,"published/ref",row.old_vs_ref?.ratio.toFixed(2)??"N/A parity","candidate/ref",row.candidate_vs_ref.ratio.toFixed(2),"candidate/old",row.candidate_vs_old?.ratio.toFixed(2)??"N/A parity");
}
const report={memory_scope:"Shared process snapshots, not isolated per-library RSS. Timing excludes sampling.",resource_usage:process.resourceUsage(),node:process.version,arch:process.arch,platform:process.platform,blocks,sink,versions:{gigachess:process.env.BASELINE_VERSION??"0.8.0",chessjs:"1.4.0",chessops:referenceDir?"0.15.2":"0.15.1"},result};
writeFileSync(process.env.COMPAT_REPORT??"/tmp/gigachess-compat-results.json",JSON.stringify(report,null,2)+"\n");
