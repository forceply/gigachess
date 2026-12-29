import assert from "node:assert/strict";
import {Board96,INITIAL_FEN,ensureMagicTablesLoaded,ensureZobristLoaded} from "../dist/index.js";
const seq=["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O","Be7","Re1","b5","Bb3","d6","c3","O-O","h3","Nb8","d4","Nbd7","c4","c6","Nc3","Qc7","Be3","Bb7"];
function exact(tokens,fen=INITIAL_FEN,variant){
 const b=variant===undefined?Board96.fromFen(fen):Board96.fromFenWithVariant(fen,variant),words=[];
 for(const s of tokens){const w=b.parseSan(s);assert(w!==null,s);words.push(w);b.playTrusted(w);}return {board:b,words};
}
const cold=Board96.fromSanMoves(seq),coldCompile=Board96.compileSanMoves(seq),coldExpected=exact(seq);
assert.equal(cold.toFen(),coldExpected.board.toFen());assert.deepEqual(Array.from(coldCompile.words),coldExpected.words);
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
assert.deepEqual(cold.toBinary(),coldExpected.board.toBinary());assert.deepEqual(coldCompile.board.toBinary(),coldExpected.board.toBinary());
let checked=0;
function check(tokens,fen,variant){
 const oracle=exact(tokens,fen,variant),endpoint=Board96.fromSanMoves(tokens,fen,variant),compiled=Board96.compileSanMoves(tokens,fen,variant);
 assert.deepEqual(endpoint.toBinary(),oracle.board.toBinary());assert.deepEqual(compiled.board.toBinary(),oracle.board.toBinary());assert.deepEqual(Array.from(compiled.words),oracle.words);
 if(variant!=="chess960")assert.deepEqual(Board96.fromMoves2Checked(compiled.words,fen).toBinary(),oracle.board.toBinary());
 const snap=compiled.board.toBinary();compiled.words.fill(65535);assert.deepEqual(compiled.board.toBinary(),snap);assert.deepEqual(endpoint.toBinary(),snap);checked++;
}
for(let n=0;n<=seq.length;n++)check(seq.slice(0,n));
check(["--","--"]);check(["O-O"],"4k3/8/8/8/8/8/8/RK5R w HA - 0 1","chess960");check(["O-O-O+"],"r3k2r/8/8/8/8/8/8/3K4 b kq - 0 1","standard");
check(["a8=Q+"],"4k3/P7/8/8/8/8/7p/4K3 w - - 0 1");check(["exd6"],"4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1");
assert.throws(()=>Board96.fromSanMoves(["e4","bad"]),/ply 2/);assert.throws(()=>Board96.compileSanMoves(["e4",null]),/ply 2/);
assert.throws(()=>Board96.fromSanMoves("e4"),/token array/);assert.throws(()=>Board96.fromSanMoves([,"e4"]),/ply 1/);
const pre=new AbortController();pre.abort(Error('pre-aborted'));assert.throws(()=>Board96.fromSanMoves(seq,undefined,undefined,pre.signal),/pre-aborted/);
const mid=new AbortController(),getter=['e4','e5'];Object.defineProperty(getter,1,{get(){mid.abort(Error('mid-aborted'));return 'e5';}});assert.throws(()=>Board96.compileSanMoves(getter,undefined,undefined,mid.signal),/mid-aborted/);
let seed=0x8736abc;
for(let g=0;g<72;g++){const p=Board96.fromFen(),tokens=[];for(let i=0;i<96;i++){const legal=p.legalMoves();if(!legal.length)break;seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const w=legal[(seed>>>0)%legal.length];tokens.push(p.playWithSanTrusted(w));}check(tokens);}
console.log("Native checked SAN batch endpoint, owned Move2 compilation, cold/ready hash, explicit variant, null, promotion, EP and illegal ply PASS",checked);

