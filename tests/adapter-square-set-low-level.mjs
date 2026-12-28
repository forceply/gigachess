import assert from 'node:assert/strict';
import {SquareSet} from '../dist/chessops/squareSet.js';
import {Board} from '../dist/chessops/board.js';
import {Castles} from '../dist/chessops/chess.js';
import {between} from '../dist/attacks.js';

// Independent integer oracle. BigInt and per-bit loops deliberately live
// only in test code; the runtime remains split32 and allocation-conscious.
const mask32=0xffffffffn,mask64=(1n<<64n)-1n;
const word=(lo,hi)=>(BigInt(hi>>>0)<<32n)|BigInt(lo>>>0);
const pair=x=>[Number(x&mask32)|0,Number((x>>32n)&mask32)|0];
const edge=[0,1,-1,0x7fffffff,0x80000000|0,0x55555555,0xaaaaaaaa|0,0x0000ffff,0xffff0000|0,0x0f0f0f0f,0xf0f0f0f0|0];
let checked=0,seed=0x5b49a6d1;
function next(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0;}
function check(l,h,sl,sh){
 const set=new SquareSet(l,h),sub=new SquareSet(sl,sh);
 const x=word(l,h),y=word(sl,sh),desc=[];
 let rev=0n,n=0;
 for(let b=0;b<64;b++)if((x>>BigInt(b))&1n){n++;rev|=1n<<BigInt(63-b);desc.unshift(b);}
 assert.equal(set.size(),n);
 assert.deepEqual([set.minus64(sub).lo,set.minus64(sub).hi],pair((x-y)&mask64));
 const reversed=set.rbit64();assert.deepEqual([reversed.lo,reversed.hi],pair(rev));
 assert.deepEqual([...set.reversed()],desc);
 checked++;
}
for(const a of edge)for(const b of edge)for(const c of edge)check(a,b,c,~c);
for(let i=0;i<100_000;i++)check(next(),next(),next(),next());
// Both halves are snapshotted when iteration begins; a JS consumer can
// mutate a nominally readonly field during suspension. Preserve generator
// lifetime, ordering, iterator identity, early return and exception behavior.
const original=new SquareSet(0x80000001,0x80000001);
const iterator=original.reversed()[Symbol.iterator]();
assert.equal(iterator[Symbol.iterator](),iterator);
assert.deepEqual(iterator.next(),{value:63,done:false});
original.lo=original.hi=0;
assert.deepEqual([...iterator],[32,31,0]);
const canceled=new SquareSet(-1,-1).reversed()[Symbol.iterator]();
assert.equal(canceled.next().value,63);
assert.deepEqual(canceled.return('done'),{value:'done',done:true});
assert.equal(canceled.next().done,true);
const thrown=new SquareSet(-1,-1).reversed()[Symbol.iterator]();
thrown.next();const marker=new Error('consumer interruption');assert.throws(()=>thrown.throw(marker),e=>e===marker);
assert.equal(thrown.next().done,true);
// Public board getters retain independent fresh wrappers, signed words.
const board=Board.default(),first=board.occupied,second=board.occupied;
assert.notEqual(first,second);assert.equal(first.size(),32);assert.equal(second.size(),32);
first.lo=0;assert.equal(board.occupied.size(),32);
// Literal standard-start masks have one authoritative engine geometry oracle.
// No path object, rights object or mutable nested container is shared.
const castles=Castles.default(),otherCastles=Castles.default();
for(const [color,side,king,rook] of [['white','a',4,0],['white','h',4,7],['black','a',60,56],['black','h',60,63]]){
 const expected=between(king,rook),path=castles.path[color][side],other=otherCastles.path[color][side];
 assert.deepEqual([path.lo,path.hi],[expected.lo|0,expected.hi|0]);assert.notEqual(path,other);
 assert.equal(castles.rook[color][side],rook);
 path.lo=0;path.hi=0;
 assert.deepEqual([other.lo,other.hi],[expected.lo|0,expected.hi|0]);
 assert.deepEqual([Castles.default().path[color][side].lo,Castles.default().path[color][side].hi],[expected.lo|0,expected.hi|0]);
}
assert.notEqual(castles.castlingRights,otherCastles.castlingRights);
assert.notEqual(castles.path,otherCastles.path);
assert.notEqual(castles.rook,otherCastles.rook);
assert.equal(castles.castlingRights.lo,0x81);assert.equal(castles.castlingRights.hi,0x81000000|0);
console.log('Independent BigInt arithmetic, reversed generator lifetime and board wrapper ownership PASS',checked);
