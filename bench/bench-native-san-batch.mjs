import assert from "node:assert/strict";import {fork} from "node:child_process";import {createHash} from "node:crypto";import {readFileSync,writeFileSync} from "node:fs";import {resolve} from "node:path";import {pathToFileURL,fileURLToPath} from "node:url";
const arms=JSON.parse(process.env.BATCH_ARMS),keys=Object.keys(arms),blocks=12,sha=x=>createHash("sha256").update(typeof x==="string"?x:JSON.stringify(x)).digest("hex"),lanes=["real-endpoint","real-legacy-endpoint","real-compile-checked-replay","real-canonical-and-checked-replay"];
function q(a,p){const x=[...a].sort((a,b)=>a-b),i=(x.length-1)*p,j=Math.floor(i);return x[j]+(i-j)*(x[Math.min(j+1,x.length-1)]-x[j]);}
if(process.argv[2]==="worker"){
 const N=await import(pathToFileURL(resolve(arms[process.argv[3]],"index.js")).href),B=N.Board96,lane=process.argv[4],fen=p=>p.toFenWithLegalEp();await Promise.all([N.ensureMagicTablesLoaded(),N.ensureZobristLoaded()]);
 function run(tokens){
  if(lane==="real-endpoint"&&B.fromSanMoves)return fen(B.fromSanMoves(tokens));
  if(lane==="real-compile-checked-replay"&&B.compileSanMoves){const {board,words}=B.compileSanMoves(tokens);return [fen(board),fen(B.fromMoves2Checked(words)),words.length];}
  const p=B.fromFen(),collect=lane==="real-compile-checked-replay"||lane==="real-canonical-and-checked-replay",words=collect?new Uint16Array(tokens.length):undefined,sans=[];
  for(let i=0;i<tokens.length;i++){const w=p.parseSan(tokens[i]);assert(w!==null);if(words)words[i]=w;if(lane==="real-canonical-and-checked-replay")sans.push(p.playWithSanTrusted(w));else p.playTrusted(w);}
  return lane==="real-compile-checked-replay"?[fen(p),fen(B.fromMoves2Checked(words)),words.length]:lane==="real-canonical-and-checked-replay"?[sans,fen(p),fen(B.fromMoves2Checked(words))]:fen(p);
 }
 let games;process.send({ready:true});process.on("message",m=>{if(m.stop)process.exit(0);if(m.games){games=m.games;process.send({digest:sha(games.map(run))});return;}global.gc();const before=process.memoryUsage(),c=process.cpuUsage(),times=[],out=[],t=performance.now();for(const g of games){const t1=performance.now();out.push(run(g));times.push(performance.now()-t1);}const ms=performance.now()-t,cpu=process.cpuUsage(c),after=process.memoryUsage(),digest=sha(out),peakRssKiB=process.resourceUsage().maxRSS;global.gc();const retained=process.memoryUsage();assert.equal(sha(out),digest);process.send({ms,cpuMs:(cpu.user+cpu.system)/1000,times,p50Ms:q(times,.5),p95Ms:q(times,.95),before,after,retained,peakRssKiB,digest});});
}else{
 const {Chess:R}=await import(pathToFileURL(resolve("tmp/native-pack/node_modules/chess.js/dist/esm/chess.js")).href),corpus=readFileSync(new URL("./compact-core/real-256.pgn",import.meta.url),"utf8"),games=corpus.split(/(?=^\[Event ")/m).filter(t=>t.trim()).slice(0,256).map(text=>{const p=new R();p.loadPgn(text);return p.history()}).filter(g=>g.length);assert.equal(games.length,256);
 let seed=0x76278199;const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};const recv=(p,m)=>new Promise((ok,fail)=>{const yes=x=>{p.off("exit",no);ok(x)},no=x=>{p.off("message",yes);fail(Error("exit "+x))};p.once("message",yes);p.once("exit",no);if(m)p.send(m);});const result=[];
 for(const lane of lanes){const ps={},raw=Object.fromEntries(keys.map(k=>[k,[]])),orders=[],parity=[];
  try{for(const k of shuffle(keys)){ps[k]=fork(fileURLToPath(import.meta.url),["worker",k,lane],{execArgv:["--expose-gc"],stdio:["ignore","inherit","inherit","ipc"]});await recv(ps[k]);parity.push((await recv(ps[k],{games})).digest);}assert.equal(new Set(parity).size,1,lane);
   for(const k of shuffle(keys))await recv(ps[k],{sample:true});for(let b=0;b<blocks;b++){const order=shuffle(keys);orders.push(order);for(const k of order)raw[k].push(await recv(ps[k],{sample:true}));assert.equal(new Set(keys.map(k=>raw[k][b].digest)).size,1,lane);}
   result.push({name:lane,n:games.length,digest:parity[0],orders,raw});console.log(lane,parity[0]);
  }finally{for(const p of Object.values(ps))if(p.connected)p.send({stop:true});}}
 writeFileSync(process.env.BATCH_REPORT,JSON.stringify({node:process.version,arch:process.arch,platform:process.platform,blocks,corpusSha256:sha(corpus),games:games.length,plies:games.reduce((s,g)=>s+g.length,0),method:"Actual complete public endpoint/compile+checked replay output; paired duplicate processes; legacy and canonical output unchanged; PGN tokenization and ready table initialization outside warm; no observer semantics",result},null,2)+"\n");
}

