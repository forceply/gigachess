import assert from "node:assert/strict";
import {Board,ensureZobristLoaded,legalDestinations,legalDestinationsInto} from "../dist/index.js";
await ensureZobristLoaded();
const fens=[
 "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
 "r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1",
 "4k3/P7/8/8/8/8/7p/4K3 w - - 0 1",
 "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
 "4r1k1/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
 "4k3/8/8/8/4r3/8/4R3/4K3 w - - 0 1",
 "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
 "r1k4r/8/8/8/8/8/8/R1K4R w AHah - 0 1"
];
let checks=0;
const out=new Uint32Array(128);
function check(b){
 const before=b.toBinary(),w=b.legalMoves(),expected=new Uint32Array(128);
 for(const m of w){const f=m&63,t=(m>>>6)&63;expected[f*2+(t>>>5)]|=1<<(t&31);}
 out.fill(0xffffffff);legalDestinationsInto(b,out);assert.deepEqual(out,expected);
 for(let i=0;i<64;i++){const v=legalDestinations(b,i);assert.deepEqual(v,{lo:expected[2*i],hi:expected[2*i+1]});v.lo=123;assert.deepEqual(legalDestinations(b,i),{lo:expected[2*i],hi:expected[2*i+1]});}
 for(const i of [-1,64,NaN,1.5,Infinity])assert.deepEqual(legalDestinations(b,i),{lo:0,hi:0});
 assert.throws(()=>legalDestinationsInto(b,new Uint32Array(127)));assert.throws(()=>legalDestinationsInto(b,new Uint32Array(129)));
 assert.deepEqual(b.toBinary(),before);checks++;
}
let seed=0x982abc12;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
for(const f of fens){const b=Board.fromFen(f);check(b);for(let i=0;i<120;i++){const moves=b.legalMoves();if(!moves.length)break;const prior=b.clone(),move=moves[rand(moves.length)];b.makeMove(move,prior);check(b);b.unmakeMove(prior);check(b);b.playTrusted(move);check(b.clone());}}
console.log("native destination projection parity",checks,"positions incl mutations, clone, undo, invalid origins and scratch isolation");
