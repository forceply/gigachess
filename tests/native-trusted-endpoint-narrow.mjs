import assert from "node:assert/strict";
import {Board96,INITIAL_FEN,ensureMagicTablesLoaded,ensureZobristLoaded} from "../dist/index.js";
let seed=0x77a318b,cases=0;
const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
function generate(fen=INITIAL_FEN,variant=false,pre=[]){
 const p=Board96.fromFen(fen,variant),ws=[];for(const san of pre){const w=p.parseSan(san);assert(w!==null,san);ws.push(w);p.playTrusted(w);}
 for(let i=ws.length;i<100;i++){const a=p.legalMoves();if(!a.length)break;let w=a[rand(a.length)];if(i%11===0&&p.isLegal(65535))w=65535;ws.push(w);p.playTrusted(w);}return Uint16Array.from(ws);
}
const seeds=[
 [INITIAL_FEN,false,["e4","e5","Nf3","Nc6","Bc4","Bc5","O-O","Nf6"]],
 ["4k3/8/8/3pP3/8/8/8/4K3 w - d6 65535 65535",false,["exd6"]],
 ["4k3/P7/8/8/8/8/7p/4K3 w - - 24 42",false,["a8=Q+"]],
 ["4k3/8/8/8/8/8/8/RK5R w HA - 0 1",true,["O-O"]],
 ["r3k2r/8/8/8/8/8/8/3K4 b kq - 0 1",false,["O-O-O+"]]
];
function check(fen,variant,ws,ready){
 const w=ws.slice(),expected=Board96.fromFen(fen,variant);for(const m of w){assert(expected.isLegal(m));expected.playTrusted(m);}
 const bytes=new Uint8Array(w.length*2+1),view=new DataView(bytes.buffer);for(let i=0;i<w.length;i++)view.setUint16(1+i*2,w[i],true);
 for(const input of [w,bytes.subarray(1)]){
  const trusted=Board96.fromMoves2Trusted(input,fen,variant),checked=Board96.fromMoves2Checked(input,fen,variant);
  assert.equal(trusted.toFen(),expected.toFen());assert.deepEqual(trusted.checkersMask(),expected.checkersMask());assert.equal(trusted.variant,expected.variant);assert.deepEqual(trusted.legalMoves(),expected.legalMoves());assert.equal(checked.toFen(),expected.toFen());
  if(ready){assert.deepEqual(trusted.toBinary(),expected.toBinary());assert.deepEqual(checked.toBinary(),expected.toBinary());}
  cases++;
 }
}
const cold=seeds.map(([f,v,p])=>[f,v,generate(f,v,p)]);for(const [f,v,w] of cold)check(f,v,w,false);
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
for(const [f,v,w] of cold)for(const n of [0,1,23,24,25,48,100])check(f,v,w.slice(0,n),true);
for(let g=0;g<180;g++){const [f,v,p]=seeds[g%seeds.length];const w=generate(f,v,p);check(f,v,w,true);}
assert.throws(()=>Board96.fromMoves2Trusted(Uint8Array.of(1)),/truncated/);
console.log("Trusted endpoint ordinary/special exact aligned/unaligned, cold/ready, 23/24 boundary, null/EP/promotion/960/clock/checked parity PASS",cases);

