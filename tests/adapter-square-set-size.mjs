import assert from 'node:assert/strict';
import {SquareSet} from '../dist/chessops/squareSet.js';
import {popcountParts} from '../dist/squareSet.js';
let checks=0;
const check=(l,h)=>{const expected=popcountParts(l,h);assert.equal(new SquareSet(l,h).size(),expected);checks++};
const edges=[0,-1,1,-2147483648,2147483647,0x55555555,0xaaaaaaaa|0,0xffff,0xffff0000|0];
for(const l of edges)for(const h of edges)check(l,h);
let seed=0x71289a3;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed}
for(let i=0;i<1000000;i++)check(rand(),rand());
console.log('adapter SquareSet.size parity',checks,'edge and randomized split32 pairs');
