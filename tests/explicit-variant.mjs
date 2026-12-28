import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Board96, ensureZobristLoaded} from '../dist/index.js';
await ensureZobristLoaded();
const rows = readFileSync(new URL('./data/explicit-variant-v1.tsv', import.meta.url),'utf8').trim().split(/\r?\n/).filter(r=>!r.startsWith('#'));
for (const row of rows) {
  const [fen,variant,accept,inferred]=row.split('\t');
  const old=Board96.fromFen(fen);
  const original=old.toBinary();
  assert.equal(old.isChess960,inferred==='1',row);
  if(accept==='0'){
    assert.throws(()=>Board96.fromFenWithVariant(fen,variant),row);
    assert.throws(()=>old.withVariant(variant),row);
    assert.deepEqual(old.toBinary(),original);
    continue;
  }
  const b=Board96.fromFenWithVariant(fen,variant);
  assert.equal(b.variant,variant,row);
  const expected=original.slice();expected[78]=variant==='chess960'?1:0;
  assert.deepEqual(b.toBinary(),expected,row);
  assert.deepEqual(old.withVariant(variant).toBinary(),expected,row);
  assert.deepEqual(old.toBinary(),original,row);
  assert.equal(b.zobristHex(),old.zobristHex(),row);
  assert.equal(b.toFen(),old.toFen(),row);
  assert.equal(Board96.fromBinary(expected).variant,variant,row);
  assert.deepEqual(Board96.fromFenWithVariant(b.toFen(),variant).toBinary(),expected,row);
  assert.deepEqual([...b.legalMoves()].sort((a,b)=>a-b),[...old.legalMoves()].sort((a,b)=>a-b),row);
  assert.equal(b.perft(2),old.perft(2),row);
  for(const word of [...b.legalMoves(),65535]){
    if(!b.isLegal(word))continue;
    const prior=b.clone();
    b.makeMove(word,prior);assert.equal(b.variant,variant,row);
    b.unmakeMove(prior);assert.deepEqual(b.toBinary(),expected,row);
  }
}
assert.throws(()=>Board96.fromFenWithVariant(rows[0].split('\t')[0],'unknown'));
console.log('Explicit variant shared vectors:',rows.length);

// Inactive king displacement does not turn active orthodox rights into 960.
// Both black/white ordinary castles still use exact standard encoding and
// keep the standard flag, even though the opposite king has moved.
for(const [fen,king,rookK,rookQ,toK,toQ] of [
 ['r3k2r/8/8/8/8/8/8/3K4 b kq - 0 1',60,63,56,62,58],
 ['3k4/8/8/8/8/8/8/R3K2R w KQ - 0 1',4,7,0,6,2],
]){
 const base=Board96.fromFen(fen),bytes=base.toBinary();
 assert.equal(base.variant,'standard');assert.equal(bytes[78],0);
 for(const [san,rook,to] of [['O-O',rookK,toK],['O-O-O',rookQ,toQ]]){
  const b=base.clone(),word=b.parseSan(san),expected=king|(rook<<6);
  assert.equal(word,expected);assert.equal(b.isLegal(word),true);
  assert.equal(b.playWithSan(word),san==="O-O-O"?san+"+":san);assert.equal(b.kingSquare(1-b.turn),to);assert.equal(b.variant,'standard');
 }
 assert.deepEqual(base.toBinary(),bytes);
 const explicit=Board96.fromFenWithVariant(fen,'chess960'),same=bytes.slice();same[78]=1;
 assert.deepEqual(explicit.toBinary(),same);assert.equal(explicit.zobristHex(),base.zobristHex());
}
for(const fen of ['3k4/8/8/8/8/8/8/R2K3R w HA - 0 1','3k4/8/8/8/8/8/8/1R2K3 w B - 0 1']){
 const b=Board96.fromFen(fen);assert.equal(b.variant,'chess960');assert.throws(()=>Board96.fromFenWithVariant(fen,'standard'));
}
console.log('Active castling geometry and inactive king inference PASS');
