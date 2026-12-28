import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const start='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const position='r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1';
if(process.argv[2]==='worker'){
 const [,kind,entry]=process.argv.slice(2);
 const t0=performance.now(),api=await import(entry),t1=performance.now();let out;
 if(kind==='js'){
  const c=new api.Chess(),p=new api.Chess(position);const m1=c.moves().sort(),m2=p.moves().sort();assert.equal(m1.length,20);assert.equal(p.fen(),position);assert.equal(c.move('e4').san,'e4');out=[m1,m2,c.fen()];
 }else if(kind==='set'){
  const s=api.SquareSet.fromRank(7).union(api.SquareSet.fromSquare(0));out=[[...s],s.size(),[...s.rbit64()]];assert.equal(s.size(),9);
 }else if(kind==='ops'){
  const c=api.Chess.default();const ds=x=>[...x.allDests()].map(([k,s])=>[k,[...s].sort((a,b)=>a-b)]).sort((a,b)=>a[0]-b[0]);const moves=ds(c);assert.equal(moves.reduce((a,[,x])=>a+x.length,0),20);c.play({from:12,to:28});const piece=c.board.get(28);assert(piece);out=[moves,c.turn,[piece.color,piece.role,piece.promoted??false],ds(c)];
 }else{
  const c=api.Board.fromFen(),p=api.Board.fromFen(position);const m1=Array.from(c.legalMoves()),m2=Array.from(p.legalMoves());assert.equal(m1.length,20);assert.equal(c.toFen(),start);const w=c.parseSan('e4');assert.notEqual(w,null);assert.equal(c.play(w),true);out=[m1,m2,c.toFen(),w];
 }
 const t2=performance.now(),mem=process.memoryUsage().rss/1048576;let initMs=null,readyDigest=null;
 if(kind==='native') { await Promise.all([api.ensureMagicTablesLoaded(),api.ensureZobristLoaded()]);const c=api.Board.fromFen(),w=c.parseSan('e4');assert.equal(c.play(w),true);readyDigest=hash([c.toFen(),c.zobristHex(),Array.from(c.legalMoves()),Array.from(c.toBinary())]);initMs=performance.now()-t2;}
 console.log(JSON.stringify({importMs:t1-t0,usefulMs:t2-t1,totalMs:t2-t0,initMs,readyTotalMs:initMs===null?null:t2-t0+initMs,rssMiB:mem,digest:hash(out),readyDigest}));
}else{
 const arms=JSON.parse(process.env.COLD_ARMS),blocks=Number(process.env.COLD_BLOCKS??12),script=fileURLToPath(import.meta.url);
 const fastArms=JSON.parse(process.env.COLD_FAST_ARMS??"{}");
 const cases=[['native','index.js'],['native','core.js'],['native','fast/index.js'],['js','chessjs.js'],['ops','chessops/chess.js'],['set','chessops/squareSet.js']].filter(([,f])=>!process.env.COLD_CASES||process.env.COLD_CASES.split(',').includes(f));const results={};
 for(const [kind,file] of cases){
  const entries=Object.fromEntries(Object.entries(arms).map(([k,p])=>[k,pathToFileURL(resolve(file==='fast/index.js'&&fastArms[k]?fastArms[k]:p,file)).href]));
  if(kind==='js')entries.chessjs140=import.meta.resolve('chess.js');
  if(kind==='ops'||kind==='set'){const name=kind==='ops'?'chess':'squareSet';entries.chessops151=import.meta.resolve('chessops/'+name);if(process.env.COLD_CHESSOPS152)entries.chessops152=pathToFileURL(resolve(process.env.COLD_CHESSOPS152,'dist/'+name+'.js')).href;}
  const keys=Object.keys(entries),rows=Object.fromEntries(keys.map(k=>[k,[]]));
  for(let b=0;b<blocks;b++)for(let i=0;i<keys.length;i++){const k=keys[(b+i)%keys.length],r=spawnSync(process.execPath,[script,'worker',kind,entries[k]],{encoding:'utf8'});assert.equal(r.status,0,k+' '+r.stderr);rows[k].push(JSON.parse(r.stdout));}
  assert.equal(new Set(Object.values(rows).flat().map(r=>r.digest)).size,1,file+' useful output');assert.equal(new Set(Object.values(rows).flat().map(r=>r.readyDigest)).size,1,file+' ready output');
  const median=a=>{const x=[...a].sort((a,b)=>a-b),i=x.length>>1;return x.length%2?x[i]:(x[i-1]+x[i])/2;};
  const metrics=['importMs','usefulMs','totalMs','initMs','readyTotalMs','rssMiB'];const summary=Object.fromEntries(keys.map(k=>[k,Object.fromEntries(metrics.map(m=>[m,rows[k][0][m]===null?null:median(rows[k].map(r=>r[m]))]))]));
  const paired={};
  for(const k of keys.filter(k=>k!=="candidate"))if(rows.candidate)for(const m of metrics){if(rows[k][0][m]===null||rows.candidate[0][m]===null)continue;const x=rows[k].map((r,i)=>Math.log(r[m]/rows.candidate[i][m])),mean=x.reduce((a,b)=>a+b,0)/x.length,sd=Math.sqrt(x.reduce((a,v)=>a+(v-mean)**2,0)/(x.length-1)),factor=x.length>=20?2.093:x.length>=12?2.201:2.365,h=factor*sd/Math.sqrt(x.length);(paired[k]??={})[m]={speedup:Math.exp(mean),low:Math.exp(mean-h),high:Math.exp(mean+h)};}
  results[file]={rows,summary,paired};console.log(file,JSON.stringify({summary,paired}));
 }
 writeFileSync(process.env.COLD_REPORT,JSON.stringify({platform:process.platform,arch:process.arch,node:process.version,blocks,method:'fresh node process, rotated order, import and equivalent useful output plus optional async table readiness separate; same result hashes required',results},null,2)+'\n');
}
