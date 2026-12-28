import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const sha=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const dist=(p,m='index.js')=>pathToFileURL(resolve(p,m)).href;
const special=['Nc3','Qz9','Nxe4','O-O','0-0-0','--','Z0','a8=Q','Nbd2!','e4++','N1c3','bxe4','1.e4'];
if(process.argv[2]==='worker'){
 const api=await import(dist(process.argv[3])),{Board96:B}=api;
 await Promise.all([api.ensureMagicTablesLoaded(),api.ensureZobristLoaded()]);
 const corpus=JSON.parse(readFileSync(process.argv[4],'utf8'));
 const games=corpus.games,positions=corpus.positions.map(p=>[B.fromFen(p.fen),p.san]),queries=positions.flatMap(([b,s],i)=>[[b,s],[b,s+'!?'],[b,special[i%special.length]]]);
 const guard=positions.filter((_,i)=>i%13===0).map(([b])=>b);
 const ambiguous=B.fromFen('4k3/8/8/8/8/8/4N3/1N2K3 w - - 0 1');queries.push([ambiguous,'Nc3']);
 const replay=(g,kind)=>{const b=B.fromFen();for(const [san,expected] of g){const w=b.parseSan(san);assert.equal(w,expected);if(kind===1){assert.equal(b.playWithSan(w),san);}else b.playTrusted(w);}return b.toFen();};
 const lanes=[
  ['real-san-unique',i=>{const [b,s]=queries[i%queries.length];return b.parseSan(s);},queries.length,240000],
  ['real-san-candidates',i=>{const [b,s]=queries[i%queries.length];return b.parseSanCandidates(s);},queries.length,120000],
  ['real-san-diagnostics',i=>{const [b,s]=queries[i%queries.length];const d=b.parseSanResult(s);return d.ok?d.moveWord:[...d.candidates];},queries.length,100000],
  ['real-san-replay',i=>replay(games[i%games.length],0),games.length,1200],
  ['real-san-render-replay',i=>replay(games[i%games.length],1),games.length,800],
  ['real-fen-guard',i=>guard[i%guard.length].toFen(),guard.length,90000],
  ['real-move-list-guard',i=>guard[i%guard.length].legalMoves(),guard.length,90000],
  ['real-san-list-guard',i=>{const b=guard[i%guard.length];return [...b.legalMoves()].map(w=>b.toSan(w));},guard.length,12000],
 ];
 const rows={};for(const [name,fn,size,n] of lanes){
  const digest=sha(Array.from({length:size},(_,i)=>fn(i)));
  const fold=x=>typeof x==='number'?x:typeof x==='string'||ArrayBuffer.isView(x)||Array.isArray(x)?x.length:0;
  let sink=0;for(let i=0;i<Math.min(10000,n/12);i++)sink+=fold(fn(i));global.gc?.();const cpu=process.cpuUsage(),t=performance.now();sink=0;
  for(let i=0;i<n;i++)sink+=fold(fn(i));const ms=performance.now()-t,c=process.cpuUsage(cpu);
  rows[name]={ms,cpuMs:(c.user+c.system)/1000,digest,sink,n};
 }
 console.log(JSON.stringify(rows));
}else{
 const base=process.env.PARENT_DIST??'tmp/parent-src/dist',candidate=process.env.CANDIDATE_DIST??'dist',self=fileURLToPath(import.meta.url);
 const fixtureDir=mkdtempSync(join(tmpdir(),'gigachess-san-fixture-')),fixturePath=join(fixtureDir,'corpus.json');
 try{
  // Existing repository-pinned CC0 game corpus, compiled by the unchanged
  // independent historical PGN parser before entering the timed processes.
  const {realCorpus}=await import('./compact-core/real-corpus.mjs'),{games,digest}=await realCorpus(64);
  const {Board96:B,ensureMagicTablesLoaded,ensureZobristLoaded}=await import(dist(base));await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
  const positions=[],sanGames=games.map(words=>{const b=B.fromFen(),g=[];for(let i=0;i<words.length;i++){const w=words[i],s=b.toSan(w);if(i%7===0)positions.push({fen:b.toFen(),san:s});g.push([s,w]);b.playTrusted(w);}return g;});
  writeFileSync(fixturePath,JSON.stringify({games:sanGames,positions,digest}));
  const arms={a1:base,a2:base,candidate},keys=Object.keys(arms),raw=Object.fromEntries(keys.map(k=>[k,[]]));
  const blocks=Number(process.env.SAN_BLOCKS??9);assert([6,9].includes(blocks));
  for(let b=0;b<blocks;b++)for(let a=0;a<keys.length;a++){const k=keys[(a+b)%keys.length];const r=spawnSync(process.execPath,['--expose-gc',self,'worker',arms[k],fixturePath],{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr+'\n'+r.stdout);raw[k].push(JSON.parse(r.stdout));}
  const lanes=Object.keys(raw.a1[0]);for(const lane of lanes){assert.equal(new Set(keys.flatMap(k=>raw[k].map(x=>x[lane].digest))).size,1,lane);assert.equal(new Set(keys.flatMap(k=>raw[k].map(x=>x[lane].sink))).size,1,lane);}
  const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=(blocks===9?2.306:2.571)*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)};};
  const med=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
  const summary=Object.fromEntries(lanes.map(l=>[l,Object.fromEntries(['ms','cpuMs'].map(metric=>[metric,{aa:ci(raw.a1.map(x=>x[l][metric]),raw.a2.map(x=>x[l][metric])),ab:ci(raw.a1.map(x=>x[l][metric]),raw.candidate.map(x=>x[l][metric])),ab2:ci(raw.a2.map(x=>x[l][metric]),raw.candidate.map(x=>x[l][metric])),medians:Object.fromEntries(keys.map(k=>[k,med(raw[k].map(x=>x[l][metric]))]))}]))]));
  const report={node:process.version,platform:process.platform,arch:process.arch,blocks,fixtureDigest:digest,positions:positions.length,games:games.length,method:'fresh process counterbalanced A/A/B; exact digest and timed sink; paired ratio baseline / candidate, 95% log t interval; CPU and wall; no competitor source',raw,summary};
  writeFileSync(process.env.SAN_REPORT??'tmp/san-token-evidence.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(summary,null,2));
 }finally{rmSync(fixtureDir,{recursive:true,force:true});}
}
