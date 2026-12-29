import assert from "node:assert/strict";
import {Board96,legalSanMoves,ensureMagicTablesLoaded,ensureZobristLoaded} from "../dist/index.js";
import {legalSanMoves as core} from "../dist/core.js";
assert.equal(legalSanMoves,core);
const fens=[undefined,"r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1","4k3/P7/8/8/8/8/7p/4K3 w - - 0 1","4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1","r3k2r/8/8/8/8/8/8/3K4 b kq - 0 1","1r1k1r2/8/8/8/8/8/8/1R1K1R2 w FBfb - 0 1"];
let checked=0,seed=0x83b7a61;
const random=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;};
const expected=b=>Array.from(b.legalMoves(),w=>b.toSan(w));
function check(b){
 const fen=b.toFen(),words=b.legalMoves(),ans=expected(b),r=legalSanMoves(b);
 assert.deepEqual(r,ans);assert.equal(b.toFen(),fen);
 for(let i=0;i<64;i++){const filtered=Array.from(words).filter(w=>(w&63)===i).map(w=>b.toSan(w));assert.deepEqual(legalSanMoves(b,i),filtered);}
 for(const origin of [-1,64,NaN,Infinity,0.5])assert.deepEqual(legalSanMoves(b,origin),[]);
 r.fill("broken");assert.deepEqual(legalSanMoves(b),ans);
 checked++;
}
for(const fen of fens)check(Board96.fromFen(fen));
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
for(let g=0;g<18;g++){const b=Board96.fromFen(fens[g%fens.length]);for(let p=0;p<32;p++){check(b);const m=b.legalMoves();if(!m.length)break;b.playTrusted(m[random(m.length)]);}}
const b=Board96.fromFen(),other=Board96.fromFen(fens[1]),ans=expected(b),otherAns=expected(other),original=b.toSan;
let entered=false;b.toSan=function(word){if(!entered){entered=true;assert.deepEqual(legalSanMoves(other),otherAns);}return original.call(this,word);};
assert.deepEqual(legalSanMoves(b),ans);
b.toSan=()=>{throw Error("injected")};assert.throws(()=>legalSanMoves(b),/injected/);b.toSan=original;assert.deepEqual(legalSanMoves(b),ans);
console.log("Direct owned SAN list, all origins/promotion/castling/EP/Chess960, nested scratch and exception release PASS",checked);

