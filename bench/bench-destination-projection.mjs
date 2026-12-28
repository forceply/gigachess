// Compare identical complete sorted coordinate maps/sets, not packed counts.
// Reference package remains a black-box public API import.
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {fork} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=resolve(process.env.NATIVE_PACK_DIR??'tmp/native-pack/node_modules');
const load=p=>import(pathToFileURL(resolve(root,p)).href);
const start='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fens=[start,'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1','4k3/P7/8/8/8/8/7p/4K3 w - - 0 1','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'];
const squares=Array.from({length:64},(_,n)=>'abcdefgh'[n&7]+(1+(n>>3)));
const sq=n=>squares[n],coord=s=>s.charCodeAt(0)-97+(s.charCodeAt(1)-49)*8;
const castle=(from,to,king)=>king&&(from===4||from===60)&&((to===from-4)||(to===from+3))?from+(to<from?-2:2):to;
const norm=(l,h,from,king)=>{const a=[];for(let half=0;half<2;half++){let bits=half?h:l;while(bits){const n=half*32+31-Math.clz32(bits&-bits);bits&=bits-1;a.push(sq(castle(from,n,king)));}}return a.sort()};
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const roles=['published-original','published-efficient','candidate','chessops'];
const names=['hot-e2','mixed-origin','all-dests','fresh-origin','post-move-origin'];
async function api(kind){
 if(kind==='chessops'){
  const {Chess}=await load('chessops/dist/chess.js'),F=await load('chessops/dist/fen.js');
  return {new:f=>Chess.fromSetup(F.parseFen(f).unwrap()).unwrap(),move:p=>{const m={from:12,to:28};assert(p.isLegal(m));p.play(m)},dests:(p,o)=>[...p.dests(o)].map(t=>sq(castle(o,t,p.board.get(o)?.role==='king'))).sort(),all:p=>[...p.allDests()].map(([o,ds])=>[sq(o),[...ds].map(t=>sq(castle(o,t,p.board.get(o)?.role==='king'))).sort()]).sort((a,b)=>coord(a[0])-coord(b[0]))}
 }
 const {Board,legalDestinations,legalDestinationsInto}=kind==='candidate'?await import(pathToFileURL(resolve(process.env.CANDIDATE_DIST??'dist','index.js')).href):await load('gigachess/dist/index.js');
 const words=new Uint16Array(256),mask=new Uint32Array(128);
 const one=(p,o)=>{if(kind==='candidate'){const m=legalDestinations(p,o);return norm(m.lo,m.hi,o,p.roleAt(o)===5);}
  const n=p.legalMovesFromInto(o,words);let l=0,h=0;for(let i=0;i<n;i++){const t=(words[i]>>>6)&63;if(t<32)l|=1<<t;else h|=1<<(t-32)}return norm(l,h,o,p.roleAt(o)===5)};
 const all=(p)=>{if(kind==='candidate')legalDestinationsInto(p,mask);else{mask.fill(0);const n=p.legalMovesInto(words);for(let i=0;i<n;i++){const w=words[i],f=w&63,t=(w>>>6)&63;mask[2*f+(t>>>5)]|=1<<(t&31);}}
  const a=[],own=p.colorMask(p.turn),ks=p.kingSquare(p.turn);for(let h=0;h<2;h++){let bits=h?own.hi:own.lo;while(bits){const o=h*32+31-Math.clz32(bits&-bits);bits&=bits-1;a.push([sq(o),norm(mask[2*o],mask[2*o+1],o,o===ks)])}}return a};
 const oldOne=(p,o)=>{const a=new Uint16Array(256),n=p.legalMovesFromInto(o,a);return [...new Set(Array.from(a.subarray(0,n),w=>sq(castle(o,(w>>>6)&63,p.roleAt(o)===5))))].sort()};
 const oldAll=p=>{const own=new Map();for(let i=0;i<64;i++)if(p.colorAt(i)===p.turn)own.set(i,new Set());for(const w of p.legalMoves()){const f=w&63,t=(w>>>6)&63;own.get(f).add(sq(castle(f,t,p.roleAt(f)===5)))}return [...own].map(([k,v])=>[sq(k),[...v].sort()])};
 return {new:f=>Board.fromFen(f),move:p=>{assert(p.play(p.parseUci('e2e4')))},dests:kind==='published-original'?oldOne:one,all:kind==='published-original'?oldAll:all}
}
function lane(a,n){
 const states=fens.map(a.new),p=states[0];
 if(n==='hot-e2')return ()=>a.dests(p,12);
 if(n==='mixed-origin')return i=>a.dests(states[(i>>>6)%states.length],i&63);
 if(n==='all-dests')return i=>a.all(states[i%states.length]);
 if(n==='fresh-origin')return i=>a.dests(a.new(fens[i%fens.length]),(i*13)&63);
 return ()=>{const p=a.new(start);a.move(p);return a.dests(p,52)};
}
if(process.argv[2]==='worker'){
 const a=await api(process.argv[3]);let f,n;
 process.send('ready');
 process.on('message',m=>{if(m.stop)process.exit(0);if(m.name){f=lane(a,m.name);n=m.n;process.send({digest:hash(Array.from({length:448},(_,i)=>f(i)))});return}
 let r,sink=0;const t=performance.now(),c=process.cpuUsage();for(let i=0;i<n;i++){r=f(i);sink+=r.length;}const ms=performance.now()-t,u=process.cpuUsage(c);process.send({ms,cpuMs:(u.user+u.system)/1000,sink,last:hash(r),rss:process.memoryUsage().rss});});
}else{
 const workers=[],rows=[];
 const recv=(p,m)=>new Promise((ok,fail)=>{const end=()=>{p.off('message',good);p.off('exit',bad);p.off('error',err)},good=x=>{end();ok(x)},bad=x=>{end();fail(Error('exit '+x))},err=x=>{end();fail(x)};p.once('message',good);p.once('exit',bad);p.once('error',err);if(m)p.send(m)});
 const ci=(a,b)=>{const l=a.map((x,i)=>Math.log(x.ms/b[i].ms)),m=l.reduce((s,x)=>s+x,0)/l.length,sd=Math.sqrt(l.reduce((s,x)=>s+(x-m)**2,0)/(l.length-1)),h=2.201*sd/Math.sqrt(l.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 try{
 for(const k of roles){const p=fork(fileURLToPath(import.meta.url),['worker',k],{stdio:['ignore','inherit','inherit','ipc']});workers.push(p);await recv(p);}
 for(const name of names){const n=name==='all-dests'?10000:30000,parity=await Promise.all(workers.map(p=>recv(p,{name,n})));assert.equal(new Set(parity.map(x=>x.digest)).size,1,name);
 const raw=Object.fromEntries(roles.map(k=>[k,[]])),orders=[];
 for(let i=-4;i<12;i++){const order=roles.map((_,j)=>(j+i+4)%4),out=[];if(i>=0)orders.push(order.map(j=>roles[j]));for(const j of order){const r=await recv(workers[j],{sample:true});out.push(r);if(i>=0)raw[roles[j]].push(r)}assert.equal(new Set(out.map(x=>x.sink+':'+x.last)).size,1,name+' timed parity');}
 const ratios=Object.fromEntries(roles.filter(k=>k!=='candidate').map(k=>[k,ci(raw[k],raw.candidate)]));rows.push({name,n,parity:parity[0].digest,orders,raw,ratios});console.log(name,JSON.stringify(ratios));writeFileSync(process.env.DEST_REPORT??'tmp/destination-projection.json',JSON.stringify({node:process.version,arch:process.arch,platform:process.platform,blocks:12,rows},null,2)+'\n');
 }}finally{for(const p of workers)if(p.connected)p.send({stop:true})}
 writeFileSync(process.env.DEST_REPORT??'tmp/destination-projection.json',JSON.stringify({node:process.version,arch:process.arch,platform:process.platform,blocks:12,rows},null,2)+'\n');
}
