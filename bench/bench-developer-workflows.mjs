// Complete developer workloads, equal useful outputs, actual public APIs only.
// CC0 public corpus pinned in this repository, tokenization outside timed path.
import assert from "node:assert/strict";
import {fork} from "node:child_process";
import {createHash} from "node:crypto";
import {readFileSync,writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
const imp=p=>import(pathToFileURL(resolve(p)).href),sha=x=>createHash("sha256").update(typeof x==="string"?x:JSON.stringify(x)).digest("hex");
const candidate=process.env.CANDIDATE_DIST??"dist",root=process.env.PEER_ROOT??"tmp/native-pack/node_modules";
const family=process.env.WORKFLOW_FAMILY??"chessjs",baseline=process.env.WORKFLOW_BASELINE_DIST,keys=["native","adapter","reference",...(baseline?["baseline-native","baseline-adapter"]:[]),...(process.env.WORKFLOW_ADAPTER_DUPLICATES==="1"?["adapter2","baseline-adapter2","native2","baseline-native2"]:[])],blocks=12;
const start="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const fens=[start,"r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1","8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1","4k3/P7/8/8/8/8/7p/4K3 w - - 0 1","4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1","4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1"];
const sq=n=>"abcdefgh"[n&7]+(1+(n>>>3)),idx=s=>"abcdefgh".indexOf(s[0])+8*(Number(s[1])-1);
const toRole=c=>"pnbrqk".indexOf(c.toLowerCase()),roleName=["pawn","knight","bishop","rook","queen","king"];
function normalizedTo(from,to,role){return role===5&&Math.abs(to-from)>1&&([0,7,56,63].includes(to))&&([4,60].includes(from))?((from&56)+((to&7)===0?2:6)):to;}
function maskOf(pieces){
 const bb=new Uint32Array(16);
 for(let i=0;i<64;i++){const q=pieces(i);if(!q)continue;const {role,color}=q,half=i>>>5,bit=1<<(i&31);bb[role*2+half]|=bit;bb[12+color*2+half]|=bit;}return bb;
}
function fieldsFromFen(f){
 const [pos,turn,rights,ep,half,full]=f.split(" ");let s=56;const p=[];
 for(const c of pos){if(c==="/"){s-=16;continue;}if(/[1-8]/.test(c)){s+=Number(c);continue;}p[s++]={role:toRole(c),color:c===c.toUpperCase()?1:0};}
 return {bitboards:Array.from(maskOf(i=>p[i])),turn:turn==="w"?1:0,castleRooks:[rights.includes("K")?7:null,rights.includes("Q")?0:null,rights.includes("k")?63:null,rights.includes("q")?56:null],epSquare:ep==="-"?null:idx(ep),halfmove:Number(half),fullmove:Number(full),isChess960:false};
}
function fenFromFields(f){
 const {bitboards:b,castleRooks}=f;let x="";
 for(let rank=7;rank>=0;rank--){let gaps=0;for(let file=0;file<8;file++){const i=8*rank+file,h=i>>>5,bit=1<<(i&31);let c="";for(let r=0;r<6;r++)if(b[r*2+h]&bit){c="pnbrqk"[r];break;}if(!c){gaps++;continue;}if(gaps){x+=gaps;gaps=0;}x+=(b[14+h]&bit)?c.toUpperCase():c;}if(gaps)x+=gaps;if(rank)x+="/";}
 return [x,f.turn?"w":"b",castleRooks.map((r,i)=>r!==null?"KQkq"[i]:"").join("")||"-",f.epSquare===null?"-":sq(f.epSquare),f.halfmove,f.fullmove].join(" ");
}
const records=fens.map(fieldsFromFen);
async function api(kind){
 if(kind.endsWith("adapter2")||kind.endsWith("native2"))kind=kind.slice(0,-1);
 const useBaseline=kind.startsWith("baseline-"),active=useBaseline?baseline:candidate;
 if(useBaseline)kind=kind.slice(9);
 if(kind==="native"){
  const N=await imp(resolve(active,"index.js")),B=N.Board96;
  // Ready-state throughput, initialization also separately timed by cold standard suite.
  // All arms may initialize their own public tables before warm measurement.
  await Promise.all([N.ensureMagicTablesLoaded(),N.ensureZobristLoaded()]);
  const list=p=>(N.legalSanMoves?N.legalSanMoves(p):Array.from(p.legalMoves(),w=>p.toSan(w))).sort();
  const map=p=>{const masks=new Uint32Array(128),out=[];N.legalDestinationsInto(p,masks);N.forEachSquare(p.colorMask(p.turn),o=>{const ds=[];N.forEachSquare({lo:masks[o*2],hi:masks[o*2+1]},t=>ds.push(normalizedTo(o,t,p.roleAt(o))));out.push([o,[...new Set(ds)].sort((a,b)=>a-b)]);});return out;};
  const move=(p,s)=>{const w=p.parseSan(s);assert(w!==null);return {san:p.playWithSanTrusted(w),saved:w};};
  return {new:f=>B.fromFen(f),fen:p=>p.toFenWithLegalEp(),list,map,move,replayEndpoint:B.fromSanMoves?tokens=>B.fromSanMoves(tokens):undefined,compileEndpoint:B.compileSanMoves?tokens=>B.compileSanMoves(tokens):undefined,compile:(p,s)=>{const w=p.parseSan(s);assert(w!==null);p.playTrusted(w);return w;},replaySan:(p,s)=>{const w=p.parseSan(s);assert(w!==null);p.playTrusted(w);},beforeUndo:p=>p.clone(),undo:(p,b)=>{p.unmakeMove(b);return p;},snapshot:p=>p.clone(),restore:s=>s.clone(),finishSaved:saved=>B.fromMoves2Checked(saved instanceof Uint16Array?saved:Uint16Array.from(saved)),fromFields:f=>B.fromFields({...f,bitboards:Uint32Array.from(f.bitboards),castleRooks:f.castleRooks.map(r=>r===null?undefined:r)}),masks:p=>{const out=new Uint32Array(16);p.readBitboardsInto(out);return Array.from(out);}};
 }
 if(family==="chessjs"){
  const {Chess:C}=await imp(kind==="adapter"?resolve(active,"chessjs.js"):resolve(root,"chess.js/dist/esm/chess.js"));
  if(kind==="adapter"){const N=await imp(resolve(active,"index.js"));await Promise.all([N.ensureMagicTablesLoaded(),N.ensureZobristLoaded()]);}
  const fen=p=>p.fen(),piece=(p,i)=>{const q=p.get(sq(i));return q?{role:toRole(q.type),color:q.color==="w"?1:0}:undefined;};
  const map=p=>{const out=new Map();for(let i=0;i<64;i++){const q=piece(p,i);if(q&&q.color===(p.turn()==="w"?1:0))out.set(i,new Set());}for(const m of p.moves({verbose:true}))out.get(idx(m.from)).add(idx(m.to));return [...out].map(([o,d])=>[o,[...d].sort((a,b)=>a-b)]);};
  const move=(p,s)=>{const m=p.move(s,{strict:true});assert(m);return {san:m.san,saved:{from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})}};};
  return {new:f=>new C(f),fen,list:p=>p.moves().sort(),map,move,compile:(p,s)=>move(p,s).saved,replaySan:(p,s)=>{assert(p.move(s,{strict:true}));},beforeUndo:()=>undefined,undo:p=>{assert(p.undo());return p;},snapshot:p=>fen(p),restore:s=>new C(s),finishSaved:saved=>{const p=new C();for(const m of saved)assert(p.move(m));return p;},fromFields:f=>new C(fenFromFields(f)),masks:p=>Array.from(maskOf(i=>piece(p,i)))};
 }
 const base=kind==="adapter"?resolve(active,"chessops"):resolve(root,"chessops/dist"),{Chess:C}=await imp(resolve(base,"chess.js")),F=await imp(resolve(base,"fen.js")),S=await imp(resolve(base,"san.js"));
 if(kind==="adapter"){const N=await imp(resolve(active,"index.js"));await Promise.all([N.ensureMagicTablesLoaded(),N.ensureZobristLoaded()]);}
 const fen=p=>F.makeFen(p.toSetup()),piece=(p,i)=>{const q=p.board.get(i);return q?{role:roleName.indexOf(q.role),color:q.color==="white"?1:0}:undefined;};
 const fromFen=f=>C.fromSetup(F.parseFen(f).unwrap()).unwrap();
 const map=p=>{const out=[];for(const [o,ds] of p.allDests())out.push([o,[...new Set([...ds].map(t=>normalizedTo(o,t,piece(p,o).role)))].sort((a,b)=>a-b)]);return out.sort((a,b)=>a[0]-b[0]);};
 const list=p=>{const out=[];for(const [from,ds] of p.allDests())for(const to of ds){if(p.board.get(from)?.role==="pawn"&&(to>>>3===0||to>>>3===7)){for(const promotion of ["knight","bishop","rook","queen"])out.push(S.makeSan(p,{from,to,promotion}));}else out.push(S.makeSan(p,{from,to}));}return out.sort();};
 const move=(p,s)=>{const m=S.parseSan(p,s);assert(m);return {san:S.makeSanAndPlay(p,m),saved:{...m}};};
 return {new:fromFen,fen,list,map,move,compile:(p,s)=>{const m=S.parseSan(p,s);assert(m);p.play(m);return {...m};},replaySan:(p,s)=>{const m=S.parseSan(p,s);assert(m);p.play(m);},beforeUndo:p=>p.clone(),undo:(_p,b)=>b,snapshot:p=>p.clone(),restore:s=>s.clone(),finishSaved:saved=>{const p=C.default();for(const m of saved){assert(p.isLegal(m));p.play(m);}return p;},fromFields:f=>fromFen(fenFromFields(f)),masks:p=>Array.from(maskOf(i=>piece(p,i)))};
}
const lanes={
 "interactive-import-dests-play-restore":{n:96,run:(a,_,i)=>{const p=a.new(fens[i%fens.length]),initial=a.fen(p),map=a.map(p),moves=a.list(p),before=a.beforeUndo(p);if(!moves.length)return [initial,map,moves,null,initial,initial];const {san}=a.move(p,moves[i%moves.length]),after=a.fen(p),restored=a.undo(p,before);return [initial,map,moves,san,after,a.fen(restored)];}},
 "real-complete-san-replay":{n:256,run:(a,g,i)=>{if(a.replayEndpoint)return a.fen(a.replayEndpoint(g[i]));const p=a.new(start);for(const s of g[i])a.replaySan(p,s);return a.fen(p);}},
 "real-convert-owned-moves-replay-twice":{n:256,run:(a,g,i)=>{if(a.compileEndpoint){const {board,words}=a.compileEndpoint(g[i]);return [a.fen(board),a.fen(a.finishSaved(words)),words.length];}const p=a.new(start),saved=[];for(const s of g[i])saved.push(a.compile(p,s));return [a.fen(p),a.fen(a.finishSaved(saved)),saved.length];}},
 "real-convert-and-replay-twice":{n:256,run:(a,g,i)=>{const p=a.new(start),saved=[],sans=[];for(const s of g[i]){const m=a.move(p,s);saved.push(m.saved);sans.push(m.san);}const q=a.finishSaved(saved);return [sans,a.fen(p),a.fen(q)];}},
 "real-history-navigation-branch":{n:64,run:(a,g,i)=>{const p=a.new(start),history=[a.snapshot(p)];for(const s of g[i]){a.replaySan(p,s);history.push(a.snapshot(p));}const final=a.fen(p),out=[];for(const j of [history.length-1,Math.floor(history.length/2),0,Math.floor(history.length/4)]){const q=a.restore(history[j]),before=a.fen(q),moves=a.list(q);const san=moves.length?a.move(q,moves[0]).san:null;out.push([before,moves,san,a.fen(q),a.fen(a.restore(history[j]))]);}return [final,out,a.fen(p)];}},
 "logical-mask-admission-and-processing":{n:96,run:(a,_,i)=>{const input=records[i%records.length],p=a.fromFields(input);return [a.fen(p),a.masks(p),a.map(p),a.list(p)];}}
};
function latency(a,p){const x=[...a].sort((a,b)=>a-b),q=(x.length-1)*p,i=Math.floor(q);return x[i]+(q-i)*(x[Math.min(i+1,x.length-1)]-x[i]);}
if(process.argv[2]==="worker"){
 const a=await api(process.argv[3]),l=lanes[process.argv[4]];let games=[];
 process.send({ready:true});
 process.on("message",m=>{if(m.stop)process.exit(0);if(m.games){games=m.games;process.send({digest:sha(Array.from({length:l.n},(_,i)=>l.run(a,games,i)))});return;}
  global.gc(); const before=process.memoryUsage(),t=performance.now(),cpu=process.cpuUsage(),times=[],out=[];
  for(let i=0;i<l.n;i++){const start=performance.now();out.push(l.run(a,games,i));times.push(performance.now()-start);}
  const ms=performance.now()-t,c=process.cpuUsage(cpu),after=process.memoryUsage(),digest=sha(out),peakRssKiB=process.resourceUsage().maxRSS;
  global.gc();const retained=process.memoryUsage();assert.equal(sha(out),digest);process.send({ms,cpuMs:(c.user+c.system)/1000,latenciesMs:times,p50Ms:latency(times,.5),p95Ms:latency(times,.95),digest,before,after,retained,peakRssKiB});
 });
}else{
 const {Chess:R}=await imp(resolve(root,"chess.js/dist/esm/chess.js")),corpus=readFileSync(new URL("./compact-core/real-256.pgn",import.meta.url),"utf8");
 const games=corpus.split(/(?=^\[Event ")/m).filter(t=>t.trim()).slice(0,256).map(text=>{const p=new R();p.loadPgn(text);return p.history()}).filter(g=>g.length);assert.equal(games.length,256);
 let seed=+(process.env.WORKFLOW_ORDER_SEED??0x2ed7bb);const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
 const recv=(p,m)=>new Promise((ok,fail)=>{const yes=x=>{p.off("exit",no);ok(x)},no=x=>{p.off("message",yes);fail(Error("exit "+x))};p.once("message",yes);p.once("exit",no);if(m)p.send(m);});
 const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,h=2.201*Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1))/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)};};
 const result=[];
 for(const [lane,l] of Object.entries(lanes)){if(process.env.WORKFLOW_LANES&&!process.env.WORKFLOW_LANES.split(',').includes(lane))continue;
  const ps={},raw=Object.fromEntries(keys.map(k=>[k,[]])),orders=[],parity=[];
  try{
   for(const k of shuffle(keys)){ps[k]=fork(fileURLToPath(import.meta.url),["worker",k,lane],{execArgv:["--expose-gc"],stdio:["ignore","inherit","inherit","ipc"]});await recv(ps[k]);parity.push((await recv(ps[k],{games})).digest);}
   assert.equal(new Set(parity).size,1,lane+" output parity "+parity);console.log(lane,"parity PASS");
   if(process.env.PARITY_ONLY==="1")continue;
   for(const k of shuffle(keys))await recv(ps[k],{sample:true});
   for(let i=0;i<blocks;i++){const order=shuffle(keys);orders.push(order);for(const k of order)raw[k].push(await recv(ps[k],{sample:true}));assert.equal(new Set(keys.map(k=>raw[k][i].digest)).size,1,lane+" timed digest");}
   const ms=k=>raw[k].map(x=>x.ms);
   const ratios={native_vs_reference:ci(ms("reference"),ms("native")),adapter_vs_reference:ci(ms("reference"),ms("adapter")),native_vs_adapter:ci(ms("adapter"),ms("native"))};if(baseline){ratios.native_vs_baseline=ci(ms("baseline-native"),ms("native"));ratios.adapter_vs_baseline=ci(ms("baseline-adapter"),ms("adapter"));}
   result.push({name:lane,workflowsPerBlock:l.n,digest:parity[0],orders,raw,ratios});console.log(lane,JSON.stringify(ratios));
  }finally{for(const p of Object.values(ps))if(p.connected)p.send({stop:true});}
 }
 if(process.env.PARITY_ONLY!=="1")writeFileSync(process.env.WORKFLOW_REPORT,JSON.stringify({node:process.version,arch:process.arch,platform:process.platform,family,candidate:process.env.CANDIDATE_LABEL,baseline:process.env.WORKFLOW_BASELINE_LABEL,reference:family==="chessjs"?"1.4.0":"0.15.2",corpusSha256:sha(corpus),realGames:games.length,realPlies:games.reduce((s,g)=>s+g.length,0),blocks,method:"12 randomized paired independent process/lane blocks, actual complete outputs, recorded per-invocation latencies and process memory snapshots (not exact allocation counts); initialization outside warm; tokenization outside; conversion+replay twice timed including input conversion; shared logical masks only; native binary peer N/A",result},null,2)+"\n");
}

