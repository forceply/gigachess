import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';import {createHash} from 'node:crypto';import {fileURLToPath,pathToFileURL} from 'node:url';import {resolve} from 'node:path';import {writeFileSync} from 'node:fs';
const fens=['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','7k/6Q1/6K1/8/8/8/8/8 b - - 0 1','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1','4k3/P7/8/3pP3/8/8/8/4K3 w - d6 17 42','k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/8/8/8/RK5R w HA - 0 1'];
const sha=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex'),sequence=['e4','e5','Qh5','Nc6','Bc4','Nf6','Qxf7#'];
const names=['legal-count','legal-list','native-replay','chessjs-replay','plain-square','perft-d3'];
if(process.argv[2]==='worker'){
 const base=resolve(process.argv[3]),lane=process.argv[4],api=await import(pathToFileURL(resolve(base,'index.js')).href),{Board}=api,{Chess}=await import(pathToFileURL(resolve(base,'chessjs.js')).href);await Promise.all([api.ensureMagicTablesLoaded(),api.ensureZobristLoaded()]);
 const bs=fens.map(f=>Board.fromFen(f)),cs=fens.map(f=>new Chess(f));let fn,n,size;
 if(lane==='legal-count'){fn=i=>bs[i%bs.length].countLegalMoves();n=300000;size=bs.length;}
 else if(lane==='legal-list'){fn=i=>bs[i%bs.length].legalMoves();n=200000;size=bs.length;}
 else if(lane==='native-replay'){fn=()=>{const b=Board.fromFen();for(const s of sequence){const w=b.parseSan(s);assert(w!==null);b.playWithSanTrusted(w);}return b.toFen();};n=30000;size=1;}
 else if(lane==='chessjs-replay'){fn=()=>{const c=new Chess();for(const s of sequence)assert(c.move(s));return c.history({verbose:true});};n=8000;size=1;}
 else if(lane==='plain-square'){fn=i=>cs[i%cs.length].moves({square:['e2','a7','h1','e5','e8','b1'][i%6]});n=100000;size=cs.length*6;}
 else{fn=i=>bs[i%bs.length].perft(3);n=140;size=bs.length;}
 const fold=v=>typeof v==='number'?v:typeof v==='string'||ArrayBuffer.isView(v)?v.length:Array.isArray(v)?v.reduce((n,m)=>n+(typeof m==='string'?m.length:m.san.length),0):0;
 const digest=sha(Array.from({length:size},(_,i)=>fn(i)));let sink=0;for(let i=0;i<(lane==='perft-d3'?size:5000);i++)sink+=fold(fn(i));global.gc?.();let t=performance.now();sink=0;for(let i=0;i<n;i++)sink+=fold(fn(i));console.log(JSON.stringify({ms:performance.now()-t,digest,sink,n}));
}else{
 const arms={published:process.env.RELEASE_DIST??'tmp/native-pack/package/dist',A:process.env.PARENT_DIST??'tmp/parent-dist',A2:process.env.PARENT_DIST??'tmp/parent-dist',B:'dist'},labels=Object.keys(arms),blocks=9;
 const self=fileURLToPath(import.meta.url),report={node:process.version,arch:process.arch,platform:process.platform,blocks,method:'one workload per isolated process, byte-identical A/A2 control, rotating arm order, exact output digest and timed sink',lanes:{}};
 const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.306*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 for(const lane of names){const rows=Object.fromEntries(labels.map(k=>[k,[]]));for(let b=0;b<blocks;b++)for(let i=0;i<labels.length;i++){const k=labels[(b+i)%labels.length],r=spawnSync(process.execPath,['--expose-gc',self,'worker',arms[k],lane],{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr+'\n'+r.stdout);rows[k].push(JSON.parse(r.stdout));}assert.equal(new Set(labels.flatMap(k=>rows[k].map(x=>x.digest))).size,1,lane);assert.equal(new Set(labels.flatMap(k=>rows[k].map(x=>x.sink))).size,1,lane);const t=k=>rows[k].map(x=>x.ms);report.lanes[lane]={rows,summary:{sameBinary:ci(t('A'),t('A2')),parent:ci(t('A'),t('B')),published:ci(t('published'),t('B'))}};console.log(lane,report.lanes[lane].summary)}
 writeFileSync(process.env.EXISTENCE_GUARD_REPORT??'tmp/existence-guard.json',JSON.stringify(report,null,2)+'\n');
}
