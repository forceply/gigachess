import assert from 'node:assert/strict';
import {Board96,ensureMagicTablesLoaded,ensureZobristLoaded} from '../dist/index.js';

// Capture clones before lazy hash publication; every public byte observation
// after table initialization must be independent of subsequent mutations.
const fen='r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1';
const cold=Board96.fromFen(fen),coldClone=cold.clone(),coldCopy=Board96.fromFen();
cold.copyInto(coldCopy);
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
assert.deepEqual(coldClone.toBinary(),cold.toBinary());assert.deepEqual(coldCopy.toBinary(),cold.toBinary());
const immutable=cold.toBinary(),coldWord=coldClone.legalMoves()[0];assert(coldClone.play(coldWord));assert.deepEqual(cold.toBinary(),immutable);assert.deepEqual(coldCopy.toBinary(),immutable);
const starts=Array.from({length:8},()=>Board96.fromFen());
const initial=starts[0].toBinary();
const move=starts[0].parseSan('e4');assert(move!==null&&starts[0].play(move));
for(const b of starts.slice(1))assert.deepEqual(b.toBinary(),initial);
const variant=starts[1].withVariant('chess960');
const variantBytes=initial.slice();variantBytes[78]=1;
assert.deepEqual(variant.toBinary(),variantBytes);assert.deepEqual(starts[1].toBinary(),initial);
const explicit=Board96.fromFenWithVariant(starts[1].toFen(),'chess960');
assert.deepEqual(explicit.toBinary(),variantBytes);
const raw=starts[1].toBinary();raw.fill(0);assert.deepEqual(starts[1].toBinary(),initial);
const out=new Uint8Array(96);starts[1].encodeInto(out);out.fill(255);assert.deepEqual(starts[1].toBinary(),initial);
const masks=new Uint32Array(16),pieces=new Uint8Array(64);starts[1].readBitboardsInto(masks);starts[1].readPieces(pieces);masks.fill(0);pieces.fill(0);assert.deepEqual(starts[1].toBinary(),initial);
const occ=starts[1].occupiedMask();occ.lo=0;occ.hi=0;assert.deepEqual(starts[1].toBinary(),initial);
const from=Board96.fromBinary(initial.slice()),clone=from.clone(),target=clone.clone();
const word=from.parseSan('d4');assert(word!==null);from.makeMove(word,target);assert.deepEqual(target.toBinary(),initial);assert.deepEqual(clone.toBinary(),initial);from.unmakeMove(target);assert.deepEqual(from.toBinary(),initial);from.copyInto(from);assert.deepEqual(from.toBinary(),initial);
from.loadFen(fen);assert.deepEqual(clone.toBinary(),initial);const copy=from.clone();copy.loadFen(starts[1].toFen());assert.equal(from.toFen(),fen);assert.deepEqual(copy.toBinary(),initial);

// Repeated ownership branches in a legal sequence, including render-snapshot
// then actual move, private undo workspace, clones of clones, and serialization.
let seed=0x1924ed31;
const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
let scenarios=0;
for(let game=0;game<24;game++){
 const b=game%2?Board96.fromFen(fen):Board96.fromFen(),prior=b.clone();
 for(let ply=0;ply<48;ply++){
  const legal=b.legalMoves();if(!legal.length)break;
  const snapshot=b.toBinary(),c=b.clone(),d=c.clone(),w=legal[rnd(legal.length)];
  const label=b.toSan(w);assert(label);assert.deepEqual(b.toBinary(),snapshot);
  b.makeMove(w,prior);assert.deepEqual(c.toBinary(),snapshot);assert.deepEqual(d.toBinary(),snapshot);assert.deepEqual(prior.toBinary(),snapshot);
  const advanced=b.toBinary();assert(c.play(w));assert.deepEqual(c.toBinary(),advanced);assert.deepEqual(d.toBinary(),snapshot);
  b.unmakeMove(prior);assert.deepEqual(b.toBinary(),snapshot);assert.deepEqual(c.toBinary(),advanced);
  c.copyInto(b);assert.deepEqual(b.toBinary(),advanced);assert.deepEqual(d.toBinary(),snapshot);
  scenarios++;
 }
}
// Certified replay and checked scan observations may be retained/mutated by
// caller without altering start, certificate, another callback or endpoint.
const replayWords=new Uint16Array([move,starts[0].parseSan('e5')]);
const prepared=Board96.prepareReplayStart(),cert=prepared.admit(replayWords),endpoint=cert.endPosition().toBinary(),seen=[];
const scan=cert.scan((p,event,ply)=>{seen.push(p.toBinary());const m=p.legalMoves()[0];if(m!==undefined)p.play(m);});
assert.deepEqual(scan.board.toBinary(),endpoint);assert.deepEqual(cert.endPosition().toBinary(),endpoint);assert.deepEqual(prepared.startPosition().toBinary(),initial);
const checked=Board96.scanChecked(replayWords,(p,event,ply)=>{assert.deepEqual(p.toBinary(),seen[ply]);const m=p.legalMoves()[0];if(m!==undefined)p.play(m)});
assert.deepEqual(checked.board.toBinary(),endpoint);
console.log('Native independent clone/start/hash/moves2/undo/variant/observer ownership PASS',scenarios);
