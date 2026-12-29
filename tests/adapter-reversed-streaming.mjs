import assert from "node:assert/strict";
import { SquareSet } from "../dist/chessops/squareSet.js";
// Exact lazy snapshot semantics (no array precomputation).
const s=new SquareSet(1,1),a=s.reversed()[Symbol.iterator]();
s.lo=2;s.hi=4;
assert.deepEqual(a.next(),{value:34,done:false});
s.lo=0;s.hi=0;
assert.deepEqual(a.next(),{value:1,done:false});
assert.deepEqual(a.next(),{value:undefined,done:true});
assert.deepEqual(a.next(),{value:undefined,done:true});
assert.deepEqual(a.return("done"),{value:"done",done:true});
const x=new SquareSet(3,2),b=x.reversed()[Symbol.iterator](),c=x.reversed()[Symbol.iterator]();
assert.equal(b[Symbol.iterator](),b);
assert.equal(b.next().value,33);
assert.deepEqual([...c],[33,1,0]);assert.deepEqual([...b],[1,0]);
const before=x.reversed()[Symbol.iterator]();
assert.deepEqual(before.return("cancel"),{value:"cancel",done:true});
assert.deepEqual(before.next(),{value:undefined,done:true});
const err=new Error("before-start");
const thrown=x.reversed()[Symbol.iterator]();
assert.throws(()=>thrown.throw(err),e=>e===err);assert(thrown.next().done);
// JavaScript can redefine nominally readonly fields. A reentrant
// getter on first-next must reject recursion and close a failed iterator.
const re=new SquareSet(1,1);let it;
Object.defineProperty(re,"hi",{get(){it.next();return 1;}});
it=re.reversed()[Symbol.iterator]();
assert.throws(()=>it.next(),TypeError);
assert.equal(it.next().done,true);
console.log("Reversed streaming lifetime, independent iterations, cancellation, errors and reentrancy PASS");

const prot=new SquareSet(3,2).reversed()[Symbol.iterator]();
const iteratorPrototype=Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));
for(const method of ["map","filter","take","drop","toArray","reduce","forEach","some","every","find","flatMap"]){
 if(typeof iteratorPrototype[method]==="function")assert.equal(typeof prot[method],"function",method);
}
if(typeof prot.take==="function")assert.deepEqual(prot.take(2).toArray(),[33,1]);
assert.equal(Object.keys(prot).length,0,"iterator state must not expose string keys");
assert.throws(()=>prot.next.call({}),TypeError);
assert.throws(()=>prot.return.call({}),TypeError);
assert.throws(()=>prot.throw.call({},Error("bad receiver")),TypeError);
{
 const frozen=Object.freeze(new SquareSet(1,2).reversed()[Symbol.iterator]());
 assert.deepEqual(frozen.next(),{value:33,done:false});
 assert.deepEqual(frozen.next(),{value:0,done:false});
 assert.deepEqual(frozen.return("closed"),{value:"closed",done:true});
}
const hidden=new SquareSet(1,2).reversed()[Symbol.iterator]();
assert.deepEqual(Object.assign({},hidden),{});
assert.deepEqual({...hidden},{});
assert.equal(Object.getOwnPropertySymbols(hidden).filter(k=>Object.getOwnPropertyDescriptor(hidden,k).enumerable).length,0);
// This documented Iterable does not promise a native Generator brand or
// structured clone of a live traversal. If generic cloning accepts the
// wrapper, it must not expose or duplicate state as a resumable iterator.
if(typeof structuredClone==="function"){
 try{const clone=structuredClone(hidden);assert.deepEqual(clone,{});assert.equal(clone.next,undefined);}
 catch(e){assert.equal(e.name,"DataCloneError");}
}
const ownPrototype=Object.getPrototypeOf(hidden);
Object.freeze(ownPrototype); // never freeze the shared intrinsic prototype
Object.freeze(hidden);
assert.deepEqual(hidden.next(),{value:33,done:false});
assert.deepEqual(hidden.next(),{value:0,done:false});
assert.deepEqual(hidden.return("closed"),{value:"closed",done:true});
const rr=new SquareSet(1,1);let ri;
Object.defineProperty(rr,"hi",{get(){ri.return("nested");return 1;}});
ri=rr.reversed()[Symbol.iterator]();assert.throws(()=>ri.next(),TypeError);assert(ri.next().done);
const rt=new SquareSet(1,1);let ti;
Object.defineProperty(rt,"hi",{get(){ti.throw(new Error("nested"));return 1;}});
ti=rt.reversed()[Symbol.iterator]();assert.throws(()=>ti.next(),TypeError);assert(ti.next().done);
console.log("Iterator helpers, receiver brand, hidden nonenumerable state, freeze, cloning and reentrancy PASS");
