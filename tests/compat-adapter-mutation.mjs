// Independent public-API oracle and ownership checks for cached destinations.
import assert from "node:assert/strict";
import {Chess as Peer} from "chessops/chess";
import {parseFen as peerFen} from "chessops/fen";
import {SquareSet as PeerSet} from "chessops/squareSet";
import {Board96} from "../dist/nativeBoard96.js";
import {Chess,parseFen,SquareSet} from "../dist/chessops/index.js";
const norm=m=>[...m].map(([k,v])=>[k,[...v]]).sort((a,b)=>a[0]-b[0]);
function check(a,b){
  assert.deepEqual(norm(a.allDests()),norm(b.allDests()));
  const ac=a.ctx(),bc=b.ctx();
  assert.deepEqual([ac.king,[...ac.blockers],[...ac.checkers]],[bc.king,[...bc.blockers],[...bc.checkers]]);
  for(let i=0;i<64;i++){
    assert.deepEqual([...a.dests(i)],[...b.dests(i)]);
    assert.deepEqual([...a.dests(i,ac)],[...b.dests(i,bc)]);
  }
  // Set / map result ownership, even when JS callers disregard TS readonly.
  const m=a.allDests(); const origin=[...m.keys()][0];
  if(origin!==undefined){const d=m.get(origin);d.lo=0;d.hi=0;m.clear();assert.deepEqual(norm(a.allDests()),norm(b.allDests()));}
}
const fens=[
 "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
 "r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1",
 "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
 "4k3/P7/8/8/8/8/8/4K3 w - - 0 1",
 "4k3/8/8/8/8/8/8/RK5R w AH - 0 1",
 "4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1",
 "4k3/8/8/8/4r3/8/4p3/4K3 w - - 0 1"
];
for(const fen of fens){
 const a=Chess.fromSetup(parseFen(fen).unwrap()).unwrap(),b=Peer.fromSetup(peerFen(fen).unwrap()).unwrap();
 check(a,b);check(a.clone(),b.clone());
 const native=Board96.fromFen(fen),all=[...native.legalMoves()],buf=new Uint16Array(256);
 for(let from=0;from<64;from++){
    const n=native.legalMovesFromInto(from,buf);
    assert.deepEqual([...buf.subarray(0,n)],all.filter(w=>(w&63)===from));
    assert.deepEqual([...a.clone().dests(from)],[...b.dests(from)]);
 }
 for(const [f,d] of b.allDests())for(const t of d){
   const m={from:f,to:t,...(b.board.get(f).role==="pawn"&&(t<8||t>=56)?{promotion:"queen"}:{})};
   const aa=a.clone(),bb=b.clone(),stale=aa.ctx(); aa.play(m);bb.play(m);
   // GigaChess follows current position, never a stale external context.
   for(let i=0;i<64;i++)assert.deepEqual([...aa.dests(i,stale)],[...bb.dests(i)]);
   check(aa,bb);check(a,b);
 }
}
const a=Chess.default(),b=Peer.default(),other=Chess.default();
check(a,b);a.board.take(12);b.board.take(12);check(a,b);assert.equal(other.dests(12).size(),2);
a.board.set(12,{role:"pawn",color:"white"});b.board.set(12,{role:"pawn",color:"white"});check(a,b);
a.turn="black";b.turn="black";check(a,b);
a.turn="white";b.turn="white";a.castles.castlingRights=SquareSet.empty();b.castles.castlingRights=b.castles.castlingRights.diff(b.castles.castlingRights);check(a,b);
a.reset();b.reset();check(a,b);
console.log("Adapter generation, mutation, ownership, stale context and clone tests PASS");

const bits=s=>[s.lo,s.hi];
for(let r=0;r<8;r++)assert.deepEqual(bits(SquareSet.fromRank(r)),bits(PeerSet.fromRank(r)));
let seed=0x19a47b21;const next=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0};
for(let i=0;i<10000;i++){
 const l=next(),h=next(),m=next(),n=next(),a=new SquareSet(l,h),b=new PeerSet(l,h),x=new SquareSet(m,n),y=new PeerSet(m,n);
 assert.deepEqual(bits(a.minus64(x)),bits(b.minus64(y)));
 assert.deepEqual(bits(a.rbit64()),bits(b.rbit64()));
 assert.deepEqual([...a.reversed()],[...b.reversed()]);
 assert.equal(a.size(),b.size());
}
console.log("10,000 independently checked SquareSet arithmetic and scan cases PASS");

// Exhaustively validate the canonical template's fast legality/first move
// path against the reference, including invalid and promotion candidates.
for(let from=0;from<64;from++)for(let to=0;to<64;to++){
 const a=Chess.default(),b=Peer.default(),m={from,to};
 assert.equal(a.isLegal(m),b.isLegal(m));
 if(b.isLegal(m)){a.play(m);b.play(m);check(a,b);}
}
for(const bad of [{from:12,to:28,promotion:"queen"},{from:12,to:12},{from:64,to:28},{from:12,to:28,promotion:"king"}]){
 const a=Chess.default();assert.equal(a.isLegal(bad),false);assert.throws(()=>a.play(bad));assert.equal(a.dests(12).size(),2);
}
// Warm legality and mutate public state before a checked play.
const stale=Chess.default();assert(stale.isLegal({from:12,to:28}));stale.board.take(12);
assert(!stale.isLegal({from:12,to:28}));assert.throws(()=>stale.play({from:12,to:28}));
console.log("Canonical first-move exhaustive and stale validation PASS");

// The façade preserves the mutable Castles object and paths across play.
for(const m of [{from:7,to:15},{from:4,to:12},{from:4,to:7}]){
 const f="r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1";
 const a=Chess.fromSetup(parseFen(f).unwrap()).unwrap(),b=Peer.fromSetup(peerFen(f).unwrap()).unwrap(),c=a.castles;
 a.play(m);b.play(m);assert.equal(a.castles,c);
 assert.deepEqual([...a.castles.castlingRights],[...b.castles.castlingRights]);
 assert.deepEqual(a.castles.rook,b.castles.rook);
 for(const color of ["white","black"])for(const side of ["a","h"])assert.deepEqual([...a.castles.path[color][side]],[...b.castles.path[color][side]]);
 check(a,b);
}
console.log("Castling object mutation and removed-right paths PASS");
