import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';
const start='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fens=[start,'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1','4k3/P7/8/8/8/8/7p/4K3 w - - 0 1','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/8/8/4N3/1N2K3 w - - 0 1'];
const sha=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const dist=(p,m='index.js')=>pathToFileURL(resolve(p,m)).href;
const legalFen=b=>{if(typeof b.toFenWithLegalEp==='function')return b.toFenWithLegalEp();const f=b.toFen();if(b.epSquare===null||b.hasLegalEp())return f;const a=f.split(' ');a[3]='-';return a.join(' ');};
if(process.argv[2]==='cold'){
 const t=performance.now(),{Board}=await import(dist(process.argv[3],process.argv[4])),a=performance.now();
 const b=Board.fromFen(),p=Board.fromFen(fens[1]),w=b.parseSan('e4'),out=[b.toFen(),Array.from(b.legalMoves()),p.toFen(),Array.from(p.legalMoves()),w];
 const z=performance.now();console.log(JSON.stringify({importMs:a-t,firstMs:z-a,totalMs:z-t,digest:sha(out),rssMiB:process.memoryUsage().rss/1048576}));
}else if(process.argv[2]==='warm'){
 const api=await import(dist(process.argv[3])),{Board}=api,{Chess}=await import(dist(process.argv[3],'chessjs.js'));
 await Promise.all([api.ensureMagicTablesLoaded(),api.ensureZobristLoaded()]);
 const boards=fens.map(f=>Board.fromFen(f)),queries=boards.flatMap(b=>Array.from(b.legalMoves(),w=>[b,b.toSan(w)]).concat([[b,'Qz9'],[b,'Nc3'],[b,'--']]));
 const chesses=fens.map(f=>new Chess(f));
 const sequence=['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6'];
 const lanes=[
  ['san-unique',i=>{const [b,s]=queries[i%queries.length];return b.parseSan(s);},queries.length],
  ['san-candidates',i=>{const [b,s]=queries[i%queries.length];return b.parseSanCandidates(s);},queries.length],
  ['san-replay-8',()=>{const b=Board.fromFen();for(const s of sequence){const w=b.parseSan(s);assert(w!==null);b.playTrusted(w);}return b.toFen();},1],
  ['fen-explicit',i=>Board.fromFenWithVariant(fens[i%fens.length],i%2?'standard':'chess960').toFen(),fens.length*2],
  ['fen-raw',i=>boards[i%boards.length].toFen(),boards.length],
  ['fen-legal-ep',i=>legalFen(boards[i%boards.length]),boards.length],
  ['chessjs-fen',i=>chesses[i%chesses.length].fen(),chesses.length],
  ['legal-move-list',i=>boards[i%boards.length].legalMoves(),boards.length],
  ['perft-d3',i=>boards[i%boards.length].perft(3),boards.length],
 ];
 const rows={};
 for(const [name,fn,size] of lanes){
  const n=name==='perft-d3'?70:name==='san-replay-8'?15000:100000;
  const vals=Array.from({length:size},(_,i)=>fn(i));const digest=sha(vals);
  const fold=x=>typeof x==='number'?x:typeof x==='string'||ArrayBuffer.isView(x)?x.length:0;
  let sink=0;for(let i=0;i<(name==='perft-d3'?7:5000);i++)sink+=fold(fn(i));global.gc?.();const cpu=process.cpuUsage(),t=performance.now();sink=0;
  for(let i=0;i<n;i++)sink+=fold(fn(i));const ms=performance.now()-t,c=process.cpuUsage(cpu);
  rows[name]={ms,cpuMs:(c.user+c.system)/1000,digest,sink,n,rssMiB:process.memoryUsage().rss/1048576};
 }
 console.log(JSON.stringify(rows));
}else{
 const arms={released:process.env.RELEASE_DIST??'tmp/native-pack/node_modules/gigachess/dist',parent:process.env.PARENT_DIST??'tmp/parent-src/dist',candidate:process.env.CANDIDATE_DIST??'dist'};
 const keys=Object.keys(arms),entries=['index.js','core.js','fast/index.js'],self=fileURLToPath(import.meta.url),blocks=Number(process.env.NOTATION_BLOCKS??9),coldBlocks=Number(process.env.NOTATION_COLD_BLOCKS??12);
 const run=(...args)=>{const r=spawnSync(process.execPath,['--expose-gc',self,...args],{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr+'\n'+r.stdout);return JSON.parse(r.stdout)};
 const cold=Object.fromEntries(entries.map(e=>[e,Object.fromEntries(keys.map(k=>[k,[]]))])),warm=Object.fromEntries(keys.map(k=>[k,[]]));
 for(let b=0;b<coldBlocks;b++)for(let e=0;e<entries.length;e++)for(let a=0;a<keys.length;a++){const k=keys[(a+b+e)%keys.length],entry=entries[(e+b)%entries.length];cold[entry][k].push(run('cold',arms[k],entry));}
 for(const e of entries)assert.equal(new Set(keys.flatMap(k=>cold[e][k].map(x=>x.digest))).size,1,e);
 for(let b=0;b<blocks;b++)for(let a=0;a<keys.length;a++){const k=keys[(a+b)%keys.length];warm[k].push(run('warm',arms[k]));}
 const lanes=Object.keys(warm.candidate[0]);for(const l of lanes){assert.equal(new Set(keys.flatMap(k=>warm[k].map(x=>x[l].digest))).size,1,l);assert.equal(new Set(keys.flatMap(k=>warm[k].map(x=>x[l].sink))).size,1,l);}
 const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.306*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 const summary={cold:Object.fromEntries(entries.map(e=>[e,Object.fromEntries(['released','parent'].map(k=>[k,ci(cold[e][k].map(x=>x.totalMs),cold[e].candidate.map(x=>x.totalMs))]))])),warm:Object.fromEntries(lanes.map(l=>[l,Object.fromEntries(['released','parent'].map(k=>[k,ci(warm[k].map(x=>x[l].ms),warm.candidate.map(x=>x[l].ms))]))]))};
 const report={node:process.version,arch:process.arch,platform:process.platform,blocks,coldBlocks,method:'separate fresh processes; counterbalanced order; exact output digest and warm timed sink; ratio baseline time/candidate time; log paired interval (9-block t factor)',cold,warm,summary};
 writeFileSync(process.env.NOTATION_REPORT??'tmp/notation-evidence.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(summary,null,2));
}
