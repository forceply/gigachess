import assert from 'node:assert/strict';
import {iter,iterReversed,toArrayDescending,forEachSquare,size} from '../dist/index.js';
let rng=0x9e3779b9;
const next=()=>{rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng|0};
const oracle=(lo,hi)=>Array.from({length:64},(_,i)=>i).filter(i=>((i<32?lo:hi)>>> (i&31))&1);
const pairs=[[0,0],[-1,-1],[0x80000000,1],[1,0x80000000],[-1,0],[0,-1]];
for(let i=0;i<100000;i++)pairs.push([next(),next()]);
for(const [lo,hi] of pairs){const mask={lo,hi},expected=oracle(lo,hi);assert.deepEqual([...iter(mask)],expected);assert.deepEqual([...iterReversed(mask)],expected.slice().reverse());assert.deepEqual(toArrayDescending(mask),expected.slice().reverse());let seen=[];forEachSquare(mask,i=>seen.push(i));assert.deepEqual(seen,expected);assert.equal(size(mask),expected.length);}
const owned=toArrayDescending({lo:7,hi:0});owned[0]=99;assert.deepEqual(toArrayDescending({lo:7,hi:0}),[2,1,0]);
const mask={lo:7,hi:0},a=iter(mask)[Symbol.iterator](),b=iterReversed(mask)[Symbol.iterator]();
assert.equal(a.next().value,0);assert.equal(b.next().value,2);mask.lo=0;
assert.deepEqual([...a],[1,2]);assert.deepEqual([...b],[1,0]);
console.log('native square iterator ascending/descending exact independent masks PASS',pairs.length);
