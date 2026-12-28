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
