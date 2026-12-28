import assert from 'node:assert/strict';
import {Board96,ensureMagicTablesLoaded,ensureZobristLoaded} from '../dist/index.js';
import {Chess} from '../dist/chessjs.js';
import {realCorpus} from '../bench/compact-core/real-corpus.mjs';
const cases=[
 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
 '7k/6Q1/6K1/8/8/8/8/8 b - - 0 1',
 '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1',
 '4k3/8/8/8/8/8/8/RK5R w HA - 0 1',
 '4k3/P7/8/3pP3/8/8/8/4K3 w - d6 17 42',
 'k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
 '4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1',
 '4k3/8/8/8/1b6/8/4r3/4K3 w - - 0 1',
 '4k3/P7/8/8/8/8/7p/4K3 w - - 0 1',
 '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',
];
let positions=0,moves=0;
function verify(b,full=false){
 const pre=b.toFen(),list=b.legalMoves();positions++;
 assert.equal(b.countLegalMoves(),list.length);
 assert.equal(b.isCheckmate(),b.inCheck()&&list.length===0,pre);
 assert.equal(b.isStalemate(),!b.inCheck()&&list.length===0,pre);
 for(const w of list){const child=b.clone();child.playTrusted(w);const san=b.toSan(w);assert.equal(san.endsWith('#'),child.inCheck()&&child.legalMoves().length===0);assert.equal(san.endsWith('+'),child.inCheck()&&child.legalMoves().length!==0);const next=b.clone();assert.equal(next.playWithSanTrusted(w),san);assert.equal(next.toFen(),child.toFen());moves++;}
 if(full){
  const c=new Chess(pre,b.variant),all=c.moves({verbose:true}),normal=c.moves();assert.deepEqual(all.map(m=>m.san),normal);
  for(let i=0;i<list.length;i++){const w=list[i],child=b.clone();child.playTrusted(w);assert.equal(all[i].before,c.fen());assert.equal(all[i].after,child.toFenWithLegalEp());}
  for(const s of ['a1','b1','e1','e5','a7','h8','z9']){assert.deepEqual(c.moves({square:s,verbose:true}),all.filter(m=>m.from===s));assert.deepEqual(c.moves({square:s}),all.filter(m=>m.from===s).map(m=>m.san));}
  if(all.length){const old=all[0].san;all[0].san='mutated';assert.equal(c.moves({verbose:true})[0].san,old);}
  assert.equal(c.fen(),b.toFenWithLegalEp());assert.deepEqual(c.history(),[]);assert.deepEqual(c.toMoves2(),new Uint16Array(0));
 }
 assert.equal(b.toFen(),pre);
}
for(const f of cases)verify(Board96.fromFen(f),true);
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
for(const f of cases)verify(Board96.fromFen(f),true);
for(const g of (await realCorpus(64)).games){const b=Board96.fromFen();for(let i=0;i<g.length;i++){if(i%5===0)verify(b);b.playTrusted(g[i]);}verify(b)}
const c=new Chess();for(const san of ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','--','--'])assert(c.move(san));const words=c.toMoves2();assert.equal(words.length,10);assert.deepEqual(Array.from(words),c.historyEntries.map(e=>e.word));words[0]=0;assert.notEqual(c.toMoves2()[0],0);assert(c.undo());assert.equal(c.toMoves2().length,9);
console.log({positions,moves,fixtures:cases.length});
