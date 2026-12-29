import assert from "node:assert/strict";
import {Board96,ensureMagicTablesLoaded,ensureZobristLoaded} from "../dist/index.js";
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
const a=Board96.fromFen(),b=a.clone(),m=b.parseSan("e4");assert(m!==null&&b.play(m));
const initial=a.toBinary(),after=b.toBinary(),out=new Uint8Array(99).subarray(3);
a.encodeInto(out);assert.deepEqual(out,initial);b.encodeInto(out);assert.deepEqual(out,after);
assert.deepEqual(initial,a.toBinary());assert.deepEqual(after,b.toBinary());
const outputs=[];for(let i=0;i<128;i++){const x=new Uint8Array(96+i%4).subarray(i%4);(i%2?a:b).encodeInto(x);outputs.push(x);}
for(let i=0;i<outputs.length;i++)assert.deepEqual(outputs[i],i%2?initial:after);
class NoOverride extends Uint8Array {set(){throw Error("overridden set cannot receive native scratch");}}
const x=new NoOverride(96);a.encodeInto(x);assert.deepEqual(Array.from(x),Array.from(initial));
console.log("Exact independent byte exports, unaligned destinations and private transfer scratch PASS");

