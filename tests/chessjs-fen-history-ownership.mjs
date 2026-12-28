// The facade stores canonical FENs as part of private, immutable history.
// Test public ownership and every state transition, including rollback on error.
import assert from 'node:assert/strict';
import {Chess,INITIAL_FEN} from '../dist/chessjs.js';
import {Chess as Reference} from 'chess.js';
const starts=[INITIAL_FEN,'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','4k3/P7/8/8/8/8/7p/4K3 w - - 0 1'];
let checked=0,seed=0x72a932;const next=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
const canonical=c=>assert.equal(c.fen(),c.boardInstance.toFenWithLegalEp());
for(const fen of starts){
 const c=new Chess(fen),r=new Reference(fen),start=c.fen();assert.equal(c.startFen,start);assert.equal(start,r.fen());
 for(let ply=0;ply<80;ply++){
  canonical(c);assert.equal(c.fen(),r.fen());const all=c.moves({verbose:true});assert.deepEqual(all.map(x=>x.san).sort(),r.moves().sort());
  assert.deepEqual(c.moves(),all.map(m=>m.san));for(let sq=0;sq<64;sq++){const square=String.fromCharCode(97+(sq&7),49+(sq>>>3));const expected=all.filter(m=>m.from===square);assert.deepEqual(c.moves({square,verbose:true}),expected);assert.deepEqual(c.moves({square}),expected.map(x=>x.san));checked++;}
  if(!all.length)break;const m=all[next(all.length)],before=c.fen();const actual=c.move(m.san),ref=r.move(m.san);assert.equal(actual.before,before);assert.equal(actual.after,ref.after);canonical(c);
  const after=c.fen();actual.after='corrupt';actual.before='corrupt';c.history({verbose:true}).at(-1).after='corrupt';const entries=c.historyEntries;entries.at(-1).verbose.after='corrupt';entries.at(-1).after.loadFen(INITIAL_FEN);c.boardInstance.loadFen(INITIAL_FEN);assert.equal(c.fen(),after);assert.equal(c.move('invalid'),null);assert.equal(c.fen(),after);
  assert.deepEqual(c.moves({square:'invalid'}),[]);assert.equal(c.startFen,start);
 }
 const words=c.toMoves2(),clone=Chess.fromMoves2(words,fen);assert.equal(clone.fen(),c.fen());assert.deepEqual(clone.history({verbose:true}),c.history({verbose:true}));
 const prior=clone.fen();assert.throws(()=>clone.loadMoves2(Uint16Array.of(0),fen));assert.equal(clone.fen(),prior);
 while(c.history().length){const old=c.history({verbose:true}).at(-1);const u=c.undo();r.undo();assert.deepEqual(u,old);assert.equal(c.fen(),r.fen());canonical(c);u.before='corrupt';assert.equal(c.fen(),r.fen());}assert.equal(c.fen(),start);
 c.load(fen);assert.equal(c.fen(),start);c.reset();assert.equal(c.fen(),INITIAL_FEN);assert.equal(c.startFen,INITIAL_FEN);
}
for(const variant of ['standard','chess960']){const c=new Chess(INITIAL_FEN,variant);canonical(c);assert.equal(c.fen(),INITIAL_FEN);c.move('--');canonical(c);c.undo();canonical(c);assert.equal(c.fen(),INITIAL_FEN);}
// Option getters are user code. Borrow scratch only after resolving all of them;
// if a getter changes position, continue to describe the originally captured board.
const nested=new Chess();const expected=nested.moves();assert.deepEqual(nested.moves({get verbose(){nested.moves({square:'e2'});return false;}}),expected);
const before=nested.fen();const orig=nested.moves({verbose:true});const seen=nested.moves({get verbose(){nested.move('e4');return true;}});assert.deepEqual(seen,orig);assert(seen.every(m=>m.before===before));assert.notEqual(nested.fen(),before);canonical(nested);

const unchanged=nested.fen();assert.throws(()=>nested.load("not a FEN"));assert.equal(nested.fen(),unchanged);canonical(nested);
console.log({originQueries:checked,fenHistoryOwnership:true,variantAndNull:true,reentrantOptions:true,failedLoadPreservesState:true});
