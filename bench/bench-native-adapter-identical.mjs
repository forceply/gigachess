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

const load=async d=>({js:(await import(pathToFileURL(resolve(d,"chessjs.js")))).Chess,ops:(await import(pathToFileURL(resolve(d,"chessops/chess.js")))).Chess,fen:await import(pathToFileURL(resolve(d,"chessops/fen.js"))),san:await import(pathToFileURL(resolve(d,"chessops/san.js"))),debug:await import(pathToFileURL(resolve(d,"chessops/debug.js"))),set:(await import(pathToFileURL(resolve(d,"chessops/squareSet.js")))).SquareSet});
const referenceDir=process.env.CHESSOPS_REFERENCE_DIST;
const referenceModule=async name=>import(pathToFileURL(resolve(referenceDir,name+".js")));
const ref=referenceDir?{js:RefJs,ops:(await referenceModule("chess")).Chess,fen:await referenceModule("fen"),san:await referenceModule("san"),debug:await referenceModule("debug"),set:(await referenceModule("squareSet")).SquareSet}:{js:RefJs,ops:RefOps,fen:RefFen,san:RefSan,debug:RefDebug,set:RefSet};
const adapter=await load(process.env.CANDIDATE_DIST??"./dist"), native=await import(pathToFileURL(resolve(process.env.CANDIDATE_DIST??"./dist","index.js")).href);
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
// These independent native benchmark compositions return only the useful
// workflow result, not a simulated stateful compatibility class. Timed
// normalization on every arm gives independent, equal useful DTO/array values.
const N=native, NB=N.Board;
const np=()=>fens.map(f=>NB.fromFen(f));
const turnJs=p=>p.turn?"w":"b",turnOps=p=>p.turn?"white":"black";
const fenN=p=>p.toFenWithLegalEp();
const nSet=s=>{const a=[];N.forEachSquare(s,x=>a.push(x));return a};
const nd=(p,o)=>nSet(N.legalDestinations(p,o));
const word=m=>N.packMove(m.from,m.to,0);
const nativeSpecs=new Map();
const nLane=(name,description,setup,run)=>nativeSpecs.set(name,{description,setup,run});
const startN=()=>NB.fromFen();
nLane("chessjs/fen-start","Board.fromFen + toFenWithLegalEp",retain,()=>fenN(NB.fromFen(start)));
nLane("chessjs/fen-mixed","Board.fromFen + toFenWithLegalEp",retain,(_s,i)=>fenN(NB.fromFen(fens[i%fens.length])));
nLane("chessjs/moves-san",N.legalSanMoves?"Public native legalSanMoves; same full sorted independently owned SAN array":"Board.legalMoves + Board.toSan; sorted owned SAN array",np,(s,i)=>{const p=s[i%s.length];return sortedMoves(N.legalSanMoves?N.legalSanMoves(p):Array.from(p.legalMoves(),w=>p.toSan(w)))});
nLane("chessjs/square-san",N.legalSanMoves?"Public native legalSanMoves from origin; complete independently owned SAN array":"Board.legalMovesFromInto with private caller-owned scratch + Board.toSan; independent SAN array",()=>({p:startN(),scratch:new Uint16Array(256)}),(s,i)=>{const f=[12,6,27,52][i%4];if(N.legalSanMoves)return sortedMoves(N.legalSanMoves(s.p,f));const n=s.p.legalMovesFromInto(f,s.scratch),a=[];for(let k=0;k<n;k++)a.push(s.p.toSan(s.scratch[k]));return sortedMoves(a)});
nLane("chessjs/san-replay","Board.parseSan (legal admission) + playTrusted + toFenWithLegalEp; no stateful history requested",retain,()=>{const p=startN();for(const san of sanMoves){const w=p.parseSan(san);assert(w!==null);p.playTrusted(w)}return fenN(p)});
nLane("chessjs/history-undo","Caller-owned history of independent Board.clone states and canonical SAN, unmakeMove latest; no verbose DTO contract",retain,()=>{const p=startN(),history=[],prior=[];for(const san of sanMoves){const w=p.parseSan(san);assert(w!==null);prior.push(p.clone());history.push(p.playWithSanTrusted(w))}p.unmakeMove(prior.pop());history.pop();return history});
nLane("chessjs/default","Board.fromFen + turn observation; no stateful history object requested",retain,()=>turnJs(startN()));
nLane("chessjs/status","Fresh positions only: inCheck, isCheckmate, isStalemate, isFiftyMoveDraw, isInsufficientMaterial; no earlier repetition history",np,(s,i)=>{const p=s[i%s.length],mate=p.isCheckmate(),stalemate=p.isStalemate();return [p.inCheck(),mate,stalemate,stalemate||p.isFiftyMoveDraw()||p.isInsufficientMaterial()]});
nLane("chessjs/perft-d2","Board.perft(2)",np,(s,i)=>s[i%s.length].perft(2));
nLane("chessops/fen-start","Board.fromFen + toFenWithLegalEp",retain,()=>fenN(NB.fromFen(start)));
nLane("chessops/fen-mixed","Board.fromFen + toFenWithLegalEp",retain,(_s,i)=>fenN(NB.fromFen(fens[i%fens.length])));
nLane("chessops/default-dest-count","Board.fromFen + legalDestinations + native size",retain,()=>N.size(N.legalDestinations(startN(),12)));
nLane("chessops/default","Board.fromFen + turn and occupiedMask size; useful result, no facade snapshot requested",retain,()=>{const p=startN();return [turnOps(p),N.size(p.occupiedMask())]});
nLane("chessops/dests-hot-e2","legalDestinations + full ascending numeric square array",startN,p=>nd(p,12));
nLane("chessops/dests-mixed","legalDestinations + full ascending numeric square array",np,(s,i)=>nd(s[(i>>>6)%s.length],i&63));
const nc=p=>{const king=p.kingSquare(p.turn),checkers=nSet(p.checkersMask()),blockers=new Set();for(const x of N.singleBlockerLines(p,king,1-p.turn))blockers.add(x.blocker);return {king,blockers:[...blockers].sort((a,b)=>a-b),checkers,variantEnd:false,mustCapture:false}};
nLane("chessops/context","Native kingSquare/checkersMask/singleBlockerLines; complete standard context DTO, either-colour blockers",np,(s,i)=>nc(s[i%s.length]));
nLane("chessops/context-dests","Native has no reusable context argument: prepared context DTO outside time, actual legalDestinations query (equal end result)",()=>np().map(p=>[p,nc(p)]),(s,i)=>nd(s[(i>>>6)%s.length][0],i&63));
const na=p=>{const masks=new Uint32Array(128);N.legalDestinationsInto(p,masks);const out=[];N.forEachSquare(p.colorMask(p.turn),o=>out.push([o,nSet({lo:masks[o*2],hi:masks[o*2+1]})]));return out};
nLane("chessops/all-dests","legalDestinationsInto new caller-owned buffer + complete owned numeric-map projection incl empty own origins",np,(s,i)=>na(s[i%s.length]));
nLane("chessops/fresh-mixed-dests","Board.fromFen + legalDestinations + full numeric array",retain,(_s,i)=>nd(NB.fromFen(fens[i%fens.length]),(i*13)&63));
nLane("chessops/fresh-mixed-all-dests","Board.fromFen + legalDestinationsInto new owned buffer + complete owned numeric-map projection",retain,(_s,i)=>na(NB.fromFen(fens[i%fens.length])));
nLane("chessops/fresh-context","Board.fromFen + full native context composition",retain,(_s,i)=>nc(NB.fromFen(fens[i%fens.length])));
nLane("chessops/dests-after-play","Board.fromFen + isLegal + playTrusted + legalDestinations + full array",retain,()=>{const p=startN(),w=word(normalMoves[0]);assert(p.isLegal(w));p.playTrusted(w);return nd(p,52)});
nLane("chessops/perft-d2","Board.perft(2)",np,(s,i)=>s[i%s.length].perft(2));
nLane("chessops/has-dests","Board.countLegalMoves >0",np,(s,i)=>s[i%s.length].countLegalMoves()>0);
nLane("chessops/is-legal","Board.isLegal with native packMove",startN,(p,i)=>p.isLegal(word(normalMoves[i%normalMoves.length])));
nLane("chessops/clone","Board.clone + turn and occupiedMask size, independent native board",np,(s,i)=>{const p=s[i%s.length].clone();return [turnOps(p),N.size(p.occupiedMask())]});
nLane("chessops/san-render","Board.toSan native packed word",startN,p=>p.toSan(word(normalMoves[0])));
nLane("chessops/san-parse","Board.parseSan + unpackMove; no promotion in this exact fixture",startN,p=>{const w=p.parseSan("e4");assert(w!==null);const x=N.unpackMove(w);return [x.from,x.to,x.promo?["","knight","bishop","rook","queen"][x.promo]:null]});
nLane("chessops/checked-replay","Board.fromFen + packMove/isLegal/playTrusted + legal EP FEN",retain,()=>{const p=startN();for(const m of normalMoves){const w=word(m);assert(p.isLegal(w));p.playTrusted(w)}return fenN(p)});
const ns=()=>Array.from({length:64},(_,i)=>({lo:(0x9e3779b9*(i+1))>>>0,hi:(0x811c9dc5*(i+3))>>>0}));
nLane("chessops/set-size","Public native size(split32)",ns,(s,i)=>N.size(s[i%64]));
nLane("chessops/set-reversed",N.toArrayDescending?"Public native toArrayDescending; same complete independently owned descending numeric array":"Public native iter + complete array reverse (legacy baseline)",ns,(s,i)=>N.toArrayDescending?N.toArrayDescending(s[i%64]):[...N.iter(s[i%64])].reverse());
const NA={"chessjs/moves-verbose":"No native chess.js VerboseMove DTO contract (flags/LAN/before/after); recreating facade is not native API","chessops/set-rbit":"No public native 64-bit bit-reversal primitive","chessops/set-minus":"No public native unsigned 64-bit arithmetic subtraction; native minus is set difference"};
function med(a){const x=[...a].sort((a,b)=>a-b);return x[Math.floor(x.length/2)]}
function ratioCI(a,b){const x=a.map((y,i)=>Math.log(y/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1));const t=x.length===9?2.306:2.262;return {ratio:Math.exp(m),low:Math.exp(m-t*sd/Math.sqrt(x.length)),high:Math.exp(m+t*sd/Math.sqrt(x.length))}}
let sink=0;const blocks=9,result=[];
for(const l of lanes){
 if(process.env.COMPAT_LANES&&!process.env.COMPAT_LANES.split(",").includes(l.name))continue;
 if(process.env.COMPAT_PREFIX&&!l.name.startsWith(process.env.COMPAT_PREFIX))continue;
 const spec=nativeSpecs.get(l.name),arms={reference:{setup:()=>l.setup(ref),run:(s,i)=>l.norm(l.run(ref,s,i))},adapter:{setup:()=>l.setup(adapter),run:(s,i)=>l.norm(l.run(adapter,s,i))}};
 if(spec)arms.native={setup:spec.setup,run:spec.run};
 else assert(NA[l.name],l.name+" missing disposition");
 const labels=Object.keys(arms),states=Object.fromEntries(labels.map(k=>[k,arms[k].setup()]));
 const parity=[];
 try{for(let i=0;i<384;i++){const a=labels.map(k=>arms[k].run(states[k],i));for(const x of a.slice(1))assert.deepEqual(x,a[0]);parity.push(a[0]);}}
 catch(e){result.push({name:l.name,api:l.api,status:"parity-mismatch",error:String(e).slice(0,1600),nativeDisposition:spec?.description??NA[l.name]});console.log(l.name,"PARITY MISMATCH",String(e).slice(0,600));continue;}
 const digest=createHash("sha256").update(JSON.stringify(parity)).digest("hex");
 if(process.env.PARITY_ONLY==="1"){result.push({name:l.name,status:"matched",nativeApplicable:!!spec,nativeDisposition:spec?.description??NA[l.name],digest});console.log(l.name,"parity PASS");continue;}
 const fold=x=>typeof x==="number"?x:typeof x==="string"?x.length:Array.isArray(x)?x.length:typeof x==="boolean"?Number(x):1;
 function time(k,n){let last;let r=0;const t=performance.now();for(let i=0;i<n;i++){last=arms[k].run(states[k],i);r+=fold(last)}const ms=performance.now()-t;sink^=r;return {ms,sink:r,lastDigest:createHash("sha256").update(JSON.stringify(last)).digest("hex")}}
 for(const k of labels)time(k,1000);
 let n=200;while(n<200000&&Math.max(...labels.map(k=>time(k,n).ms))<18)n*=2;
 const raw=Object.fromEntries(labels.map(k=>[k,[]])),orders=[];
 for(let i=0;i<blocks;i++){const order=labels.map((_,k)=>labels[(k+i)%labels.length]);orders.push(order);for(const k of order){const c=process.cpuUsage(),r=time(k,n),u=process.cpuUsage(c);raw[k].push({...r,cpuMs:(u.user+u.system)/1000,memory:process.memoryUsage()})}assert.equal(new Set(labels.map(k=>raw[k][i].lastDigest+":"+raw[k][i].sink)).size,1,l.name)}
 const times=k=>raw[k].map(x=>x.ms);
 const ratios={adapter_vs_reference:ratioCI(times("reference"),times("adapter"))};
 if(spec){ratios.native_vs_reference=ratioCI(times("reference"),times("native"));ratios.native_vs_adapter=ratioCI(times("adapter"),times("native"));}
 result.push({name:l.name,api:l.api,status:"matched",nativeApplicable:!!spec,nativeDisposition:spec?.description??NA[l.name],digest,n,orders,raw,ratios});console.log(l.name,JSON.stringify(ratios));
}
const report={scope:"Exact same 34/24 prior workflow fixtures, complete equal logical output normalization timed for all arms; native public APIs and explicit native compositions (not identical facade feature contract); cold separately; shared-process snapshots are not isolated RSS",node:process.version,arch:process.arch,platform:process.platform,blocks,sink,versions:{candidate:process.env.CANDIDATE_LABEL??"source candidate",chessjs:"1.4.0",chessops:referenceDir?"0.15.2":"0.15.1"},result};
writeFileSync(process.env.COMPAT_REPORT??"tmp/native-adapter-identical.json",JSON.stringify(report,null,2)+"\n");
if(result.some(x=>x.status!=="matched"))process.exitCode=1;
