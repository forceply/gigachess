import assert from "node:assert/strict";
import {Board96,ensureMagicTablesLoaded,ensureZobristLoaded} from "../dist/index.js";

// Exact true-private storage: no reflective mutable typed array exposed. This
// is a stronger constraint than the old TS-private property, not public API.
const origin=Board96.fromFen(),siblings=Array.from({length:16},()=>origin.clone()),grand=siblings[0].clone();
for(const p of [origin,...siblings,grand])assert(!Object.values(p).some(ArrayBuffer.isView));
const fen=origin.toFen(),e4=origin.parseSan("e4"),d4=origin.parseSan("d4");assert(e4!==null&&d4!==null);
assert(origin.play(e4));assert(grand.play(d4));
for(const p of siblings)assert.equal(p.toFen(),fen);
const beforeCold=origin.toFen(),coldClone=origin.clone(),coldOther=origin.clone();
const e5=coldClone.parseSan("e5");assert(e5!==null&&coldClone.play(e5));assert.equal(origin.toFen(),beforeCold);assert.equal(coldOther.toFen(),beforeCold);
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
const initial=siblings[0].toBinary(),e4Bytes=origin.toBinary(),d4Bytes=grand.toBinary();
assert.deepEqual(coldOther.toBinary(),e4Bytes);assert.notDeepEqual(coldClone.toBinary(),e4Bytes);
const target=siblings[1],targetSib=target.clone();grand.copyInto(target);assert.deepEqual(target.toBinary(),d4Bytes);assert.deepEqual(targetSib.toBinary(),initial);
const replacement=target.clone();assert.throws(()=>replacement.loadFen("broken FEN"));assert.deepEqual(replacement.toBinary(),d4Bytes);assert.deepEqual(target.toBinary(),d4Bytes);
const variant=siblings[2].withVariant("chess960");assert.equal(variant.variant,"chess960");assert.equal(siblings[2].variant,"standard");
const bytes=initial.slice();const p=Board96.fromBinary(bytes);bytes.fill(0);assert.deepEqual(p.toBinary(),initial);
const out=new Uint8Array(96);p.encodeInto(out);out.fill(0);assert.deepEqual(p.toBinary(),initial);
const masks=new Uint32Array(16);p.readBitboardsInto(masks);masks.fill(0);assert.deepEqual(p.toBinary(),initial);
const pieces=new Uint8Array(64);p.readPieces(pieces);pieces.fill(255);assert.deepEqual(p.toBinary(),initial);
const moves=Uint16Array.of(e4,e5),raw=new Uint8Array(5),view=new DataView(raw.buffer);view.setUint16(1,e4,true);view.setUint16(3,e5,true);
for(const input of [moves,raw.subarray(1)]){assert.deepEqual(Board96.fromMoves2Checked(input).toBinary(),coldClone.toBinary());assert.deepEqual(Board96.fromMoves2Trusted(input).toBinary(),coldClone.toBinary());}
assert.deepEqual(Board96.fromMoves2Checked(new Uint16Array()).toBinary(),initial);
const prepared=Board96.prepareReplayStart(),cert=prepared.admit(moves),retained=[];
const scan=cert.scan((q)=>{retained.push(q);});assert.deepEqual(scan.board.toBinary(),coldClone.toBinary());
retained[0].play(d4);retained[1].loadFen(fen);retained[2].loadFen(fen);
assert.deepEqual(cert.endPosition().toBinary(),coldClone.toBinary());assert.deepEqual(prepared.startPosition().toBinary(),initial);
for(const q of siblings.slice(3))assert.deepEqual(q.toBinary(),initial);
console.log("True-private shared backing, multi-branch independent mutations, cold hash, copyInto/rollback, unaligned replay and retained observers PASS");

