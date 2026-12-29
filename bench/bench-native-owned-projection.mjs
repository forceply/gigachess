// Public native output screen. Actual reference packages are black-box.
import assert from 'node:assert/strict';
import {fork} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const arms=JSON.parse(process.env.NATIVE_OWNED_ARMS??'{"A":"tmp/parent-src/dist","A2":"tmp/parent-src/dist","B":"dist","B2":"dist"}');
const labels=['reference',...Object.keys(arms)],blocks=12,seed=+(process.env.ORDER_SEED??0xc718bd3);let rng=seed;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;const j=(rng>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex'),imp=p=>import(pathToFileURL(resolve(p)).href);
const start='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fens=[start,'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1','4k3/P7/8/8/8/8/7p/4K3 w - - 0 1','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1'];
const san=['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6'];
const names=['default','default-dest-count','clone','clone-play','default-play','fen-mixed','set-reversed-legacy','set-reversed-direct','set-size','san-replay','moves-san','moves-san-standard','moves-san-native-direct','square-san-native-direct','perft-d2','all-dests'];
const masks=Array.from({length:64},(_,i)=>({lo:(0x9e3779b9*(i+1))>>>0,hi:(0x811c9dc5*(i+3))>>>0}));
async function library(kind){
 if(kind==='reference'){
  const dir=process.env.CHESSOPS_REFERENCE_DIST??'tmp/native-pack/node_modules/chessops/dist',C=(await imp(resolve(dir,'chess.js'))).Chess,F=await imp(resolve(dir,'fen.js')),San=await imp(resolve(dir,'san.js')),D=await imp(resolve(dir,'debug.js')),Set=(await imp(resolve(dir,'squareSet.js'))).SquareSet,J=(await imp('tmp/native-pack/node_modules/chess.js/dist/esm/chess.js')).Chess;
  const pos=f=>C.fromSetup(F.parseFen(f).unwrap()).unwrap(),obs=p=>[p.turn,p.board.occupied.size()],fen=p=>F.makeFen(p.toSetup()),step=(p,m)=>{assert(p.isLegal(m));p.play(m)},states=fens.map(pos),chesses=fens.map(f=>new J(f)),sets=masks.map(m=>new Set(m.lo|0,m.hi|0));
  return {
   'default':()=>obs(C.default()),'default-dest-count':()=>C.default().dests(12).size(),'clone':i=>obs(states[i%states.length].clone()),
   'clone-play':()=>{const p=states[0].clone();step(p,{from:12,to:28});return [fen(p),fen(states[0])]},
   'default-play':()=>{const p=C.default();step(p,{from:12,to:28});return fen(p)},'fen-mixed':i=>fen(pos(fens[i%fens.length])),
   'set-reversed-legacy':i=>[...sets[i&63].reversed()],'set-reversed-direct':i=>[...sets[i&63].reversed()],'set-size':i=>sets[i&63].size(),
   'san-replay':()=>{const p=C.default();for(const s of san){const m=San.parseSan(p,s);assert(m);step(p,m)}return fen(p)},
   'moves-san':i=>chesses[i%chesses.length].moves().sort(),
   'moves-san-standard':i=>chesses[i%chesses.length].moves().sort(),
   'moves-san-native-direct':i=>chesses[i%chesses.length].moves().sort(),
   'square-san-native-direct':i=>chesses[i%chesses.length].moves({square:['e2','g1','d4','e7'][i%4]}).sort(),
   'perft-d2':i=>D.perft(states[i%states.length],2),
   'all-dests':i=>[...states[i%states.length].allDests()].map(([o,s])=>[o,[...s]]).sort((a,b)=>a[0]-b[0])
  };
 }
 const N=await imp(resolve(arms[kind],'index.js')),B=N.Board,states=fens.map(f=>B.fromFen(f)),fen=p=>p.toFenWithLegalEp(),obs=p=>[p.turn?'white':'black',N.size(p.occupiedMask())],step=(p,w)=>{assert(p.isLegal(w));p.playTrusted(w)};
 const sanScratch=new Uint16Array(256);
 const squares=m=>{let a=[];N.forEachSquare(m,o=>a.push(o));return a};
 return {
  'default':()=>obs(B.fromFen()),'default-dest-count':()=>N.size(N.legalDestinations(B.fromFen(),12)),
  'clone':i=>obs(states[i%states.length].clone()),
  'clone-play':()=>{const p=states[0].clone();step(p,N.packMove(12,28));return [fen(p),fen(states[0])]},
  'default-play':()=>{const p=B.fromFen();step(p,N.packMove(12,28));return fen(p)},'fen-mixed':i=>fen(B.fromFen(fens[i%fens.length])),
  'set-reversed-legacy':i=>[...N.iter(masks[i&63])].reverse(),
  'set-reversed-direct':i=>N.toArrayDescending?N.toArrayDescending(masks[i&63]):[...N.iter(masks[i&63])].reverse(),
  'set-size':i=>N.size(masks[i&63]),
  'san-replay':()=>{const p=B.fromFen();for(const s of san){const w=p.parseSan(s);assert(w!==null);step(p,w)}return fen(p)},
  'moves-san':i=>{const p=states[i%states.length],out=[];for(const w of p.legalMoves())out.push(p.toSan(w));return out.sort()},
  'moves-san-standard':i=>{const p=states[i%states.length];return Array.from(p.legalMoves(),w=>p.toSan(w)).sort()},
  'moves-san-native-direct':i=>{const p=states[i%states.length];return (N.legalSanMoves?N.legalSanMoves(p):Array.from(p.legalMoves(),w=>p.toSan(w))).sort()},
  'square-san-native-direct':i=>{const p=states[i%states.length],from=[12,6,27,52][i%4];if(N.legalSanMoves)return N.legalSanMoves(p,from).sort();const out=[],n=p.legalMovesFromInto(from,sanScratch);for(let j=0;j<n;j++)out.push(p.toSan(sanScratch[j]));return out.sort()},
  'perft-d2':i=>states[i%states.length].perft(2),
  'all-dests':i=>{const p=states[i%states.length],a=[],out=new Uint32Array(128);N.legalDestinationsInto(p,out);N.forEachSquare(p.colorMask(p.turn),o=>a.push([o,squares({lo:out[o*2],hi:out[o*2+1]})]));return a}
 };
}
if(process.argv[2]==='worker'){
 const lib=await library(process.argv[3]);let fn;
 process.send({ready:true});
 process.on('message',m=>{if(m.stop){process.exit(0);return}if(m.lane){fn=lib[m.lane];process.send({digest:sha(Array.from({length:384},(_,i)=>fn(i)))});return}
  let last,sink=0;const t=performance.now(),c=process.cpuUsage();
  for(let i=0;i<m.n;i++){last=fn(i);sink+=typeof last==='number'?last:typeof last==='string'||Array.isArray(last)?last.length:1}
  const ms=performance.now()-t,u=process.cpuUsage(c);process.send({ms,cpuMs:(u.user+u.system)/1000,sink,lastDigest:sha(last),rss:process.memoryUsage().rss});
 });
}else{
 const recv=(p,m)=>new Promise((ok,fail)=>{const done=x=>{p.off('exit',bad);ok(x)},bad=x=>{p.off('message',done);fail(Error('worker exit '+x))};p.once('message',done);p.once('exit',bad);if(m)p.send(m)});
 const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.201*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 const ps={},result=[];
 try{
 for(const k of shuffle(labels)){const p=fork(fileURLToPath(import.meta.url),['worker',k],{stdio:['ignore','inherit','inherit','ipc']});ps[k]=p;await recv(p);}
 for(const name of names){if(process.env.NATIVE_OWNED_LANES&&!process.env.NATIVE_OWNED_LANES.split(',').includes(name))continue;
  const parity=[];for(const k of shuffle(labels))parity.push((await recv(ps[k],{lane:name})).digest);assert.equal(new Set(parity).size,1,name);
  for(const k of shuffle(labels))await recv(ps[k],{n:1000});
  let n=200;while(n<200000){let ms=0;for(const k of shuffle(labels))ms=Math.max(ms,(await recv(ps[k],{n})).ms);if(ms>=35)break;n=Math.min(n*2,200000)}
  const raw=Object.fromEntries(labels.map(k=>[k,[]])),orders=[];
  for(let b=0;b<blocks;b++){const order=shuffle(labels);orders.push(order);for(const k of order)raw[k].push(await recv(ps[k],{n}));assert.equal(new Set(labels.map(k=>raw[k][b].sink+':'+raw[k][b].lastDigest)).size,1,name+' timed parity')}
  const ms=k=>raw[k].map(x=>x.ms),geo=(a,b)=>ms(a).map((x,i)=>Math.sqrt(x*ms(b)[i]));
  const ratios={A_A2:ci(ms('A'),ms('A2')),B_B2:ci(ms('B'),ms('B2')),B_vs_A:ci(geo('A','A2'),geo('B','B2')),B_vs_ref:ci(ms('reference'),geo('B','B2')),A_vs_ref:ci(ms('reference'),geo('A','A2'))};
  result.push({name,n,parityDigest:parity[0],orders,raw,ratios});console.log(name,JSON.stringify(ratios));
 }
 }finally{for(const p of Object.values(ps))if(p.connected)p.send({stop:true})}
 writeFileSync(process.env.NATIVE_OWNED_REPORT??'tmp/native-owned.json',JSON.stringify({node:process.version,arch:process.arch,platform:process.platform,seed,blocks,mode:process.env.NATIVE_OWNED_VARIANT??'selected source',method:'Fresh independent library workers; equal full useful results; two exact baseline and candidate processes, 12 paired randomized samples',result},null,2)+'\n');
}
