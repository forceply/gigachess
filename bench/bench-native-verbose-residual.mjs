import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';
const start='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fens=[start,'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','7k/6Q1/6K1/8/8/8/8/8 b - - 0 1','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1','4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1','4k3/8/8/8/1b6/8/4r3/4K3 w - - 0 1','4k3/P7/8/3pP3/8/8/8/4K3 w - d6 17 42','k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/8/8/8/RK5R w HA - 0 1','8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1'];
const sha=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const dist=(p,m='index.js')=>pathToFileURL(resolve(p,m)).href;
if(process.argv[2]==='worker'){
 const api=await import(dist(process.argv[3])),{Board}=api,{Chess}=await import(dist(process.argv[3],'chessjs.js'));
 await Promise.all([api.ensureMagicTablesLoaded(),api.ensureZobristLoaded()]);
 const boards=fens.map(f=>Board.fromFen(f)),chesses=fens.map(f=>new Chess(f)),pairs=boards.flatMap(b=>Array.from(b.legalMoves(),w=>[b,w]));
 const checks=pairs.filter(([b,w])=>{const c=b.clone();c.playTrusted(w);return c.inCheck()});assert(checks.length);
 const origins=boards.flatMap(b=>Array.from({length:64},(_,o)=>[b,o]));const scratch=new Uint16Array(256);
 const history=new Chess();for(const m of ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6'])assert(history.move(m));for(let i=0;i<90;i++)assert(history.move('--'));
 const sequence=['e4','e5','Qh5','Nc6','Bc4','Nf6','Qxf7#'];
 const lanes=[
 ['status',i=>{const b=boards[i%boards.length];return [b.isCheckmate(),b.isStalemate()];},boards.length,150000],
 ['san-check-suffix',i=>{const [b,w]=checks[i%checks.length];return b.toSan(w);},checks.length,30000],
 ['san-all',i=>{const [b,w]=pairs[i%pairs.length];return b.toSan(w);},pairs.length,100000],
 ['san-replay-mate',()=>{const b=Board.fromFen(),s=[];for(const token of sequence){const w=b.parseSan(token);assert(w!==null);s.push(b.playWithSanTrusted(w))}return s;},1,10000],
 ['legal-count',i=>boards[i%boards.length].countLegalMoves(),boards.length,100000],
 ['legal-list',i=>boards[i%boards.length].legalMoves(),boards.length,100000],
 ['legal-origin',i=>{const [b,o]=origins[i%origins.length];return Array.from(scratch.subarray(0,b.legalMovesFromInto(o,scratch)));},origins.length,100000],
 ['perft-d3',i=>boards[i%boards.length].perft(3),boards.length,100],
 ['verbose-list',i=>chesses[i%chesses.length].moves({verbose:true}),chesses.length,5000],
 ['verbose-square',i=>chesses[i%chesses.length].moves({square:['e2','a7','h1','e5','e8','b1'][i%6],verbose:true}),chesses.length*6,30000],
 ['plain-list',i=>chesses[i%chesses.length].moves(),chesses.length,10000],
 ['packed-history',()=>history.toMoves2(),1,100000],
 ];
 const rows={};const fold=x=>typeof x==='number'?x:typeof x==='string'||ArrayBuffer.isView(x)?x.length:Array.isArray(x)?x.reduce((n,v)=>n+(typeof v==='boolean'?Number(v):typeof v==='number'?v:typeof v==='string'?v.length:v.san.length),0):0;
 for(const [name,fn,size,n] of lanes){if(name!==process.argv[4])continue;const digest=sha(Array.from({length:size},(_,i)=>fn(i)));let sink=0;for(let i=0;i<(name==='perft-d3'?size:Math.min(n,3000));i++)sink+=fold(fn(i));global.gc?.();const c=process.cpuUsage(),t=performance.now();sink=0;for(let i=0;i<n;i++)sink+=fold(fn(i));const ms=performance.now()-t,cpu=process.cpuUsage(c);rows[name]={ms,cpuMs:(cpu.user+cpu.system)/1000,digest,sink,n};}
 console.log(JSON.stringify(rows));
 }else{
 const parent=process.env.PARENT_DIST??'tmp/parent-src/dist',released=process.env.RELEASE_DIST??'tmp/native-pack/node_modules/gigachess/dist';
 const arms={released,A:parent,A2:parent,B:'dist',B2:'dist'},keys=Object.keys(arms),blocks=12;
 const self=fileURLToPath(import.meta.url),report={node:process.version,arch:process.arch,platform:process.platform,blocks,method:'single focused workload per process, independent identical A/A2 and B/B2, alternating rotated order',lanes:{}};
 const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.201*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 for(const lane of ['plain-list','san-check-suffix','san-all','status','verbose-list']){
  const rows=Object.fromEntries(keys.map(k=>[k,[]]));
  for(let b=0;b<blocks;b++)for(let i=0;i<keys.length;i++){const k=keys[(b+(b%2?keys.length-i:i))%keys.length],r=spawnSync(process.execPath,['--expose-gc',self,'worker',arms[k],lane],{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr+'\n'+r.stdout);rows[k].push(JSON.parse(r.stdout)[lane]);}
  assert.equal(new Set(Object.values(rows).flat().map(x=>x.digest)).size,1);assert.equal(new Set(Object.values(rows).flat().map(x=>x.sink)).size,1);
  const t=k=>rows[k].map(x=>x.ms);const summary=Object.fromEntries([['A/A2','A','A2'],['B/B2','B','B2'],['A/B','A','B'],['A/B2','A','B2'],['released/B','released','B'],['released/B2','released','B2']].map(([n,a,b])=>[n,ci(t(a),t(b))]));report.lanes[lane]={rows,summary};console.log(lane,summary);
 }
 writeFileSync(process.env.EXISTENCE_GUARD_REPORT??'tmp/existence-guard.json',JSON.stringify(report,null,2)+'\n');
}
