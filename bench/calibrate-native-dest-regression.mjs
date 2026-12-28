// A/A distinct module directories and processes; B = candidate; C = B
// with only nativeBoard96.js replaced by the released file.
import {fork} from 'node:child_process';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {performance} from 'node:perf_hooks';
const arms=Object.fromEntries(Object.entries(JSON.parse(process.env.CALIBRATION_ARMS??'{"A":"tmp/native-pack/node_modules/gigachess/dist","A2":"tmp/calibration/A2","B":"dist","C":"tmp/calibration/C"}')).map(([k,v])=>[k,resolve(v)]));
const names=Object.keys(arms),sha=x=>createHash('sha256').update(x).digest('hex'),fileHashes=Object.fromEntries(names.map(a=>[a,{board:sha(readFileSync(resolve(arms[a],'nativeBoard96.js'))),set:sha(readFileSync(resolve(arms[a],'chessops/squareSet.js')))}]));
assert.equal(fileHashes.A.board,fileHashes.A2.board);assert.equal(process.env.CALIBRATION_CONTROL==='duplicate-candidate'?fileHashes.B.board:fileHashes.A.board,fileHashes.C.board);
const nativeLanes=['fresh-dests','construct-to-fen','fen-render','status-rules','projection-64','dests-mixed','all-dests','post-move-dests','legal-san-list','san-replay-8','san-parse-to-uci'];
const adapterLanes=['adapter-default','adapter-fresh-dests','adapter-hot-context-dests','adapter-size','adapter-rbit','adapter-minus','adapter-reversed'];
const fens=['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1','4k3/P7/8/8/8/8/7p/4K3 w - - 0 1','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1'];
if(process.argv[2]==='perft-worker'){
 const arm=process.argv[3],api=await import(pathToFileURL(resolve(arms[arm],'index.js')).href);
 await Promise.all([api.ensureMagicTablesLoaded(),api.ensureZobristLoaded()]);
 const boards=[...fens,'k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/8/8/4N3/1N2K3 w - - 0 1'].map(f=>api.Board.fromFen(f));let n;
 process.send({ready:true});process.on('message',m=>{
 if(m.stop)process.exit(0);
 if(m.lane){n=m.n;process.send({digest:sha(JSON.stringify(boards.map(b=>b.perft(3))))});return;}
 let sink=0,last;const t=performance.now(),c=process.cpuUsage();for(let i=0;i<n;i++){last=boards[i%boards.length].perft(3);sink+=last;}
 const ms=performance.now()-t,u=process.cpuUsage(c);process.send({ms,cpuMs:(u.user+u.system)/1000,sink,lastDigest:sha(JSON.stringify(last)),rss:process.memoryUsage().rss});
 });
}else if(process.argv[2]==='adapter-worker'){
 const arm=process.argv[3],lane=process.argv[4],imp=f=>import(pathToFileURL(resolve(arms[arm],f)).href),{Chess}=await imp('chessops/chess.js'),F=await imp('chessops/fen.js'),{SquareSet}=await imp('chessops/squareSet.js'),p=fens.map(f=>Chess.fromSetup(F.parseFen(f).unwrap()).unwrap()),ctx=p.map(x=>x.ctx()),sets=Array.from({length:64},(_,i)=>new SquareSet((0x9e3779b9*(i+1))|0,(0x811c9dc5*(i+3))|0));
 const f=lane==='adapter-default'?()=>Chess.default():lane==='adapter-fresh-dests'?i=>Chess.fromSetup(F.parseFen(fens[i%fens.length]).unwrap()).unwrap().dests((i*13)&63):lane==='adapter-hot-context-dests'?i=>{const j=(i>>>6)%p.length;return p[j].dests(i&63,ctx[j])}:lane==='adapter-size'?i=>sets[i&63].size():lane==='adapter-rbit'?i=>sets[i&63].rbit64():lane==='adapter-minus'?i=>sets[i&63].minus64(sets[(i+17)&63]):i=>[...sets[i&63].reversed()];
 const norm=x=>lane==='adapter-default'?[x.turn,x.board.occupied.size()]:x&&typeof x.lo==='number'?[x.lo,x.hi]:x,hash=x=>sha(JSON.stringify(norm(x)));let n;
 process.send({ready:true});
 process.on('message',m=>{if(m.stop)process.exit(0);if(m.lane){n=m.n;process.send({digest:sha(JSON.stringify(Array.from({length:448},(_,i)=>norm(f(i)))))});return}let sink=0,last;const t=performance.now(),c=process.cpuUsage();for(let i=0;i<n;i++){last=f(i);sink+=typeof last==='number'?last:Array.isArray(last)?last.length:typeof last.lo==='number'?last.lo+last.hi:1;}const ms=performance.now()-t,u=process.cpuUsage(c);process.send({ms,cpuMs:(u.user+u.system)/1000,sink,lastDigest:hash(last),rss:process.memoryUsage().rss})})
}else{
 const lanes=process.env.CALIBRATION_LANES?.split(',')??[...nativeLanes,...adapterLanes],blocks=12,rows=[],report=process.env.CALIBRATION_REPORT??'tmp/calibration.json';
 const recv=(p,m)=>new Promise((ok,fail)=>{const clean=()=>{p.off('message',good);p.off('exit',bad);p.off('error',err)},good=x=>{clean();ok(x)},bad=x=>{clean();fail(Error('worker exit '+x))},err=x=>{clean();fail(x)};p.once('message',good);p.once('exit',bad);p.once('error',err);if(m)p.send(m)});
 const ci=(a,b)=>{const v=a.map((x,i)=>Math.log(x.ms/b[i].ms)),m=v.reduce((s,x)=>s+x,0)/v.length,h=2.201*Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/(v.length-1))/Math.sqrt(v.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 let seed=0x7be98c1f;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
 for(const lane of lanes){const workers=[],raw=Object.fromEntries(names.map(a=>[a,[]])),orders=[];
 try{
 for(const arm of names){const p=lane==='native-perft-d3'?fork(fileURLToPath(import.meta.url),['perft-worker',arm,lane],{stdio:['ignore','inherit','inherit','ipc']}):lane.startsWith('adapter-')?fork(fileURLToPath(import.meta.url),['adapter-worker',arm,lane],{stdio:['ignore','inherit','inherit','ipc']}):fork(fileURLToPath(new URL('./bench-native-090-competition.mjs',import.meta.url)),['worker','candidate'],{env:{...process.env,NATIVE_CANDIDATE_DIST:arms[arm]},stdio:['ignore','inherit','inherit','ipc']});workers.push(p);await recv(p)}
 let n=lane==='native-perft-d3'?70:10000,parity;
 for(let r=0;r<5;r++){parity=await Promise.all(workers.map(p=>recv(p,{lane,n})));assert.equal(new Set(parity.map(x=>x.digest)).size,1);const obs=[];for(const p of workers)obs.push(await recv(p,{sample:true}));if(Math.min(...obs.map(x=>x.ms))>=30||r===4)break;n*=3}
 let base=[];
 for(let i=-4;i<blocks;i++){const rot=(i+4)%workers.length;if(rot===0){base=workers.map((_,j)=>j);for(let j=base.length-1;j>0;j--){const k=rnd(j+1);[base[j],base[k]]=[base[k],base[j]]}}const order=base.map((_,j)=>base[(j+rot)%base.length]);if(i>=0)orders.push(order.map(j=>names[j]));const out=[];for(const j of order){const r=await recv(workers[j],{sample:true});out.push(r);if(i>=0)raw[names[j]].push(r)}assert.equal(new Set(out.map(r=>r.sink+':'+r.lastDigest)).size,1,lane+' timed output')}
 const ratios={A2_vs_A:ci(raw.A,raw.A2),B_vs_A:ci(raw.A,raw.B),B_vs_A2:ci(raw.A2,raw.B),C_vs_B:ci(raw.B,raw.C),C_vs_A:ci(raw.A,raw.C)};if(raw.P){ratios.P2_vs_P=ci(raw.P,raw.P2);ratios.B_vs_P=ci(raw.P,raw.B);ratios.C_vs_P=ci(raw.P,raw.C);ratios.B_vs_P2=ci(raw.P2,raw.B);ratios.C_vs_P2=ci(raw.P2,raw.C);}rows.push({lane,n,parity:parity[0].digest,orders,raw,ratios});console.log(lane,JSON.stringify(ratios));writeFileSync(report,JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,blocks,control:process.env.CALIBRATION_CONTROL??'replace-board',fileHashes,rows},null,2)+'\n');
 }finally{for(const p of workers)if(p.connected)p.send({stop:true})}
 }
}
