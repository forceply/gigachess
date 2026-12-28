// Pure public API end-product comparisons; no reference implementation sources.
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {fork} from 'node:child_process';
const root=resolve(process.env.NATIVE_PACK_DIR??'tmp/native-pack/node_modules');
const sha=(x)=>createHash('sha256').update(x).digest('hex');
const pkg=(path)=>import(pathToFileURL(resolve(root,path)).href);
const start='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const fens=[start,'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1','4k3/P7/8/8/8/8/7p/4K3 w - - 0 1','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'];
const sampleSAN=['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6'];
const square=n=>'abcdefgh'[n&7]+(1+(n>>3));
const coord=s=>'abcdefgh'.indexOf(s[0])+8*(Number(s[1])-1);
const sorted=a=>a.sort();
const mapOf=(a,p)=>{const board=a.projection(p),turn=a.turn(p),m=new Map([...board].flatMap((c,k)=>c!=='.'&&(c===c.toUpperCase())===(turn==='w')?[[square(k),new Set()]]:[]));for(const u of a.list(p))m.get(u.slice(0,2)).add(u.slice(2,4));return [...m].map(([k,v])=>[k,sorted([...v])]);};
const fenNorm=(f,ep)=>{const a=f.split(' ');if(!ep)a[3]='-';return a.join(' ');};
const uciOps=m=>square(m.from)+square(m.to)+(m.promotion?{knight:'n',bishop:'b',rook:'r',queen:'q'}[m.promotion]:'');
const castlingUci=(u,role)=>role==='king'&&['e1a1','e1h1','e8a8','e8h8'].includes(u)?u.slice(0,2)+(u[2]==='a'?'c':'g')+u[3]:u;
function prepare(kind,api){
 if(kind==='native'||kind==='candidate'||kind==='parent'){
  const B=api.Board;const fen=p=>fenNorm(p.toFen(),p.hasLegalEp());const uci=(p,w)=>castlingUci(p.toUci(w),p.roleAt(w&63)===5?'king':'');
  return {new:f=>B.fromFen(f),fen,turn:p=>p.turn?'w':'b',list:p=>sorted(Array.from(p.legalMoves(),w=>uci(p,w))),dests:(p,o)=>{const a=new Uint16Array(256),n=p.legalMovesFromInto(o,a);return sorted([...new Set(Array.from(a.subarray(0,n),w=>uci(p,w).slice(2,4)))])},sanList:p=>sorted(Array.from(p.legalMoves(),w=>p.toSan(w))),sanParse:(p,s)=>{const w=p.parseSan(s);return w===null?null:uci(p,w)},sanRender:(p,u)=>p.toSan(p.parseUci(u)),playSAN:(p,s)=>{const w=p.parseSan(s);assert(w!==null&&p.play(w));},playUCI:(p,u)=>{const w=p.parseUci(u);assert(w!==null&&p.play(w));},clone:p=>p.clone(),undo:(p,u)=>{const prior=p.clone();const w=p.parseUci(u);assert(w!==null);p.makeMove(w,prior);p.unmakeMove(prior);return fen(p);},status:p=>[p.inCheck(),p.isCheckmate(),p.isStalemate(),p.isInsufficientMaterial()],count:p=>p.countLegalMoves(),perft:(p,d)=>p.perft(d),projection:p=>{const out=[];for(let s=0;s<64;s++){const q=p.pieceAt(s);out.push(q?(q.color?'PNBRQK':'pnbrqk')[q.role]:'.')}return out.join('')}};
 }
 if(kind==='chessjs'){
  const C=api.Chess,fen=p=>p.fen(),uci=m=>m.from+m.to+(m.promotion??'');
  return {new:f=>new C(f),fen,turn:p=>p.turn(),list:p=>sorted(p.moves({verbose:true}).map(uci)),dests:(p,o)=>sorted([...new Set(p.moves({square:square(o),verbose:true}).map(m=>m.to))]),sanList:p=>sorted(p.moves()),sanParse:(p,s)=>{try{const m=p.move(s,{strict:true});const ret=uci(m);p.undo();return ret}catch{return null}},sanRender:(p,u)=>{const m=p.move({from:u.slice(0,2),to:u.slice(2,4),...(u.length===5?{promotion:u[4]}:{})});const ret=m.san;p.undo();return ret},playSAN:(p,s)=>{assert(p.move(s,{strict:true}))},playUCI:(p,u)=>{assert(p.move({from:u.slice(0,2),to:u.slice(2,4),...(u.length===5?{promotion:u[4]}:{})}))},clone:p=>new C(fen(p)),undo:(p,u)=>{p.move({from:u.slice(0,2),to:u.slice(2,4)});p.undo();return fen(p)},status:p=>[p.isCheck(),p.isCheckmate(),p.isStalemate(),p.isInsufficientMaterial()],count:p=>p.moves().length,perft:(p,d)=>p.perft(d),projection:p=>p.board().slice().reverse().flat().map(q=>q?(q.color==='w'?q.type.toUpperCase():q.type):'.').join('')};
 }
 const {Chess,fen:F,san:S,debug:D}=api;
 const fen=p=>F.makeFen(p.toSetup()),uci=(p,m)=>castlingUci(uciOps(m),p.board.get(m.from)?.role);
 const all=p=>{const a=[];for(const [from,ds] of p.allDests())for(const to of ds){if(p.board.get(from)?.role==='pawn'&&(to>>3===0||to>>3===7)){for(const promotion of ['knight','bishop','rook','queen'])a.push({from,to,promotion})}else a.push({from,to})}return a;};
 const cm=(p,u)=>{const from=coord(u.slice(0,2)),to=coord(u.slice(2,4)),promotion={n:'knight',b:'bishop',r:'rook',q:'queen'}[u[4]],m={from,to,...(promotion?{promotion}:{})};if(p.board.get(from)?.role==='king'&&Math.abs(to-from)===2){const alt={...m,to:to>from?from+3:from-4};if(p.isLegal(alt))return alt}return m;};
 return {allDests:p=>[...p.allDests()].map(([o,ds])=>[square(o),sorted([...ds].map(to=>castlingUci(square(o)+square(to),p.board.get(o)?.role).slice(2,4)))]).sort((a,b)=>coord(a[0])-coord(b[0])),new:f=>Chess.fromSetup(F.parseFen(f).unwrap()).unwrap(),fen,turn:p=>p.turn==='white'?'w':'b',list:p=>sorted(all(p).map(m=>uci(p,m))),dests:(p,o)=>sorted([...new Set([...p.dests(o)].map(to=>castlingUci(square(o)+square(to),p.board.get(o)?.role).slice(2,4)))]),sanList:p=>sorted(all(p).map(m=>S.makeSan(p,m))),sanParse:(p,s)=>{const m=S.parseSan(p,s);return m?uci(p,m):null},sanRender:(p,u)=>S.makeSan(p,cm(p,u)),playSAN:(p,s)=>{const m=S.parseSan(p,s);assert(m&&p.isLegal(m));p.play(m)},playUCI:(p,u)=>{const m=cm(p,u);assert(p.isLegal(m));p.play(m)},clone:p=>p.clone(),undo:(p,u)=>{const q=p.clone(),m=cm(q,u);assert(q.isLegal(m));q.play(m);return fen(p)},status:p=>[p.isCheck(),p.isCheckmate(),p.isStalemate(),p.isInsufficientMaterial()],count:p=>all(p).length,perft:(p,d)=>D.perft(p,d),projection:p=>{const a=[];for(let s=0;s<64;s++){const q=p.board.get(s);const c=q?{pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'}[q.role]:'.';a.push(q?.color==='white'?c.toUpperCase():c)}return a.join('')}};
}
async function load(kind){
 if(kind==='candidate')return import(pathToFileURL(resolve(process.env.NATIVE_CANDIDATE_DIST,'index.js')).href);
 if(kind==='parent')return import(pathToFileURL(resolve(process.env.NATIVE_PARENT_DIST,'index.js')).href);
 if(kind==='native')return pkg('gigachess/dist/index.js');
 if(kind==='chessjs')return pkg('chess.js/dist/esm/chess.js');
 return {Chess:(await pkg('chessops/dist/chess.js')).Chess,fen:await pkg('chessops/dist/fen.js'),san:await pkg('chessops/dist/san.js'),debug:await pkg('chessops/dist/debug.js')};
}
const lanes=[
 ['construct','validated start position construction + turn observation',null,(a)=>a.turn(a.new(start))],
 ['construct-to-fen','validated FEN construction + complete legal-EP FEN',null,(a,s,i)=>a.fen(a.new(fens[i%fens.length]))],
 ['fen-render','existing position complete legal-EP FEN','positions',(a,s,i)=>a.fen(s[i%s.length])],
 ['legal-uci-list','full sorted legal UCI list incl promotion/castling','positions',(a,s,i)=>a.list(s[i%s.length])],
 ['legal-san-list','full sorted legal SAN list','positions',(a,s,i)=>a.sanList(s[i%s.length])],
 ['dests-hot-e2','repeated unchanged e2 origin, full UCI destinations','start',(a,p)=>a.dests(p,12)],
 ['all-dests','complete map of own-piece origins and unique UCI destinations (including empty)','positions',(a,s,i)=>a.allDests?a.allDests(s[i%s.length]):mapOf(a,s[i%s.length])],
 ['dests-mixed','full unique UCI destinations per origin','positions',(a,s,i)=>a.dests(s[(i>>>6)%s.length],i&63)],
 ['fresh-dests','construct + full unique UCI destinations',null,(a,s,i)=>a.dests(a.new(fens[i%fens.length]),(i*13)&63)],
 ['post-move-dests','construct + checked e4 + e7 destinations',null,(a)=>{const p=a.new(start);a.playUCI(p,'e2e4');return a.dests(p,52)}],
 ['san-parse-to-uci','parse SAN to UCI; chess.js has no standalone parser, uses move+undo','start',(a,p)=>a.sanParse(p,'e4')],
 ['san-render-from-uci','render e2e4 SAN; chess.js uses move+undo','start',(a,p)=>a.sanRender(p,'e2e4')],
 ['san-replay-8','construct, checked eight SAN moves, final FEN',null,(a)=>{const p=a.new(start);for(const s of sampleSAN)a.playSAN(p,s);return a.fen(p)}],
 ['clone-position','independent logical position copy with complete piece projection; chess.js has no clone, FEN roundtrip, no history claim','positions',(a,s,i)=>a.projection(a.clone(s[i%s.length]))],
 ['play-restore','checked e4 and restore logical start; chessops clone/branch (no undo API); native caller undo; chess.js undo','start',(a,p)=>a.undo(p,'e2e4')],
 ['status-rules','check/mate/stalemate/insufficient material','positions',(a,s,i)=>a.status(s[i%s.length])],
 ['projection-64','complete 64-square piece/colour string','positions',(a,s,i)=>a.projection(s[i%s.length])],
 ['perft-d2','exact depth-two node count','positions',(a,s,i)=>a.perft(s[i%s.length],2)],
 ['real-replay-san','CC0 256 games, checked complete SAN replay and final FEN; no PGN parser timed','games',(a,g,i)=>{const p=a.new(start);for(const m of g[i%g.length])a.playSAN(p,m);return a.fen(p)}],
 ['mixed-workflow','construct/checked moves/FEN/status/piece projection/full UCI list',null,(a)=>{const p=a.new(start);for(const s of sampleSAN.slice(0,4))a.playSAN(p,s);return [a.fen(p),a.status(p),a.projection(p),a.list(p)]}]
];
function digest(x){return sha(JSON.stringify(x));}
if(process.argv[2]==='worker'){
 const kind=process.argv[3], t0=performance.now(),api=await load(kind),importMs=performance.now()-t0;
 const a=prepare(kind,api),t1=performance.now(),first=a.fen(a.new(start)),firstMs=performance.now()-t1;
 process.send({importMs,firstMs,first,rss:process.memoryUsage().rss,peakRssKiB:process.resourceUsage().maxRSS,pid:process.pid});
 let l,state,n;
 process.on('message',m=>{
  if(m.stop){process.exit(0);return}
  if(m.lane){l=lanes.find(x=>x[0]===m.lane);state=l[2]==='positions'?fens.map(a.new):l[2]==='start'?a.new(start):l[2]==='games'?m.games:null;n=m.n;const d=Array.from({length:l[2]==='games'?state.length:448},(_,i)=>l[3](a,state,i));process.send({digest:digest(d),first:d[0],count:d.length});return}
  let last,sink=0;const c=process.cpuUsage(),t=performance.now();for(let i=0;i<n;i++){last=l[3](a,state,i);sink+=typeof last==='string'||Array.isArray(last)?last.length:typeof last==='number'?last:1;}const ms=performance.now()-t;const cpu=process.cpuUsage(c);process.send({ms,cpuMs:(cpu.user+cpu.system)/1000,sink,lastDigest:digest(last),memory:process.memoryUsage(),peakRssKiB:process.resourceUsage().maxRSS});
 });
}else{
 const arms=['native','chessjs','chessops',...(process.env.NATIVE_PARENT_DIST?['parent']:[]),...(process.env.NATIVE_CANDIDATE_DIST?['candidate']:[])],blocks=9,quick=process.env.NATIVE_QUICK==='1',report=process.env.NATIVE_REPORT??'tmp/native-evidence/native.json';
 const R=(await load('chessjs')).Chess;
 const corpus=readFileSync(new URL('./compact-core/real-256.pgn',import.meta.url),'utf8');
 const games=corpus.split(/(?=^\[Event ")/m).filter(t=>t.trim()).slice(0,quick?16:256).map(text=>{const p=new R();p.loadPgn(text);return p.history()}).filter(g=>g.length);
 const receive=(p,msg)=>new Promise((ok,fail)=>{const cleanup=()=>{p.off('message',good);p.off('exit',bad);p.off('error',err)};const good=x=>{cleanup();ok(x)},bad=x=>{cleanup();fail(Error('worker exit '+x))},err=e=>{cleanup();fail(e)};p.once('message',good);p.once('exit',bad);p.once('error',err);if(msg)p.send(msg)});
 const workers=[],result=[],cold=Object.fromEntries(arms.map(a=>[a,[]]));
 const startWorker=async kind=>{const p=fork(fileURLToPath(import.meta.url),['worker',kind],{stdio:['ignore','inherit','inherit','ipc']});const m=await receive(p);return [p,m]};
 const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.306*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 let seed=0x123abc;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
 try{
  for(let i=0;i<(quick?1:blocks);i++)for(let k=0;k<arms.length;k++){const j=(i+k)%arms.length,[p,m]=await startWorker(arms[j]);cold[arms[j]].push(m);if(i===0)workers[j]=p;else p.send({stop:true});}
  assert.equal(new Set(arms.map(a=>cold[a][0].first)).size,1);
  for(const [name,work] of lanes){
   if(process.env.NATIVE_LANES&&!process.env.NATIVE_LANES.split(',').includes(name))continue;
   const n=name==='real-replay-san'?(quick?16:256):name==='perft-d2'?(quick?16:128):name==='all-dests'?(quick?30:300):quick?200:2000;
   const parity=await Promise.all(workers.map(p=>receive(p,{lane:name,n,games})));
   if(new Set(parity.map(x=>x.digest)).size!==1){result.push({name,work,status:'parity-mismatch',parity});console.log(name,'PARITY MISMATCH');continue}
   const raw=Object.fromEntries(arms.map(a=>[a,[]])),orders=[];
   let base=[];
   for(let i=-arms.length;i<blocks;i++){
    const rot=(i+arms.length)%arms.length;if(rot===0){base=arms.map((_,j)=>j);for(let j=base.length-1;j>0;j--){const k=rnd(j+1);[base[j],base[k]]=[base[k],base[j]]}}
    const order=base.map((_,j)=>base[(j+rot)%arms.length]);if(i>=0)orders.push(order.map(j=>arms[j]));
    const outputs=[];for(const j of order){const v=await receive(workers[j],{sample:true});outputs.push(v);if(i>=0)raw[arms[j]].push(v);}
    assert.equal(new Set(outputs.map(x=>x.lastDigest+':'+x.sink)).size,1,name+' timed output');
   }
   const ratios=Object.fromEntries(arms.slice(1).filter(a=>a!=='candidate'&&a!=='parent').map(a=>[a,ci(raw[a].map(x=>x.ms),raw.native.map(x=>x.ms))]));
   if(raw.candidate){ratios.candidate_vs_published=ci(raw.native.map(x=>x.ms),raw.candidate.map(x=>x.ms));for(const peer of ['chessjs','chessops'])ratios['candidate_vs_'+peer]=ci(raw[peer].map(x=>x.ms),raw.candidate.map(x=>x.ms));if(raw.parent)ratios.candidate_vs_parent=ci(raw.parent.map(x=>x.ms),raw.candidate.map(x=>x.ms));}
   result.push({name,work,status:'matched',parityDigest:parity[0].digest,n,orders,raw,ratios});console.log(name,...Object.values(ratios).map(x=>x.ratio.toFixed(2)));
  }
 }finally{for(const p of workers)if(p?.connected)p.send({stop:true})}
 const r={scope:'standard chess common logical outputs; native-specific raw binary/packed APIs excluded; chess.js SAN conversion/clone and chessops clone-restore represent use-case not identical API; shared-process memory excluded; each arm separate process, memory peaks cumulative across lanes',packageVersions:{native:'0.9.0',chessjs:'1.4.0',chessops:'0.15.2',...(process.env.NATIVE_CANDIDATE_DIST?{candidate:'actual installed candidate, old API guard'}:{}),...(process.env.NATIVE_PARENT_DIST?{parent:'exact compiled f55'}:{})},node:process.version,arch:process.arch,platform:process.platform,quick,blocks,corpusSha256:sha(corpus),realGames:games.length,realPlies:games.reduce((s,g)=>s+g.length,0),cold,result};
 writeFileSync(report,JSON.stringify(r,null,2)+'\n');
 if(result.some(x=>x.status!=='matched'))process.exitCode=1;
}
