#!/usr/bin/env bash
# Install and test the exact archive in an empty npm consumer directory.
# No credentials or publication rights required.
set -euo pipefail
archive=$(realpath "${1:?archive}")
version=${2:?expected version}
integrity=${3:?expected SHA-512 SRI}
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ && "$integrity" =~ ^sha512-[A-Za-z0-9+/]{86}==$ ]]
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
npm install --ignore-scripts --no-audit --no-fund --offline "$archive"
VERSION="$version" INTEGRITY="$integrity" node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const manifest=JSON.parse(readFileSync('node_modules/gigachess/package.json','utf8'));
const lock=JSON.parse(readFileSync('package-lock.json','utf8')).packages['node_modules/gigachess'];
assert.equal(lock.version,process.env.VERSION);
assert.equal(lock.integrity,process.env.INTEGRITY);
assert.deepEqual(manifest.dependencies??{},{});
for(const file of ['README.md','LICENSE','CHANGELOG.md','docs/MIGRATION-v0.9.0.md','docs/MIGRATION-v0.10.0.md','docs/QUALIFICATION-v0.10.0.md','docs/BENCHMARKS-v0.9.0.md','docs/COMPATIBILITY-ADAPTER-QUALIFICATION.md','THIRD_PARTY_NOTICES.md'])readFileSync('node_modules/gigachess/'+file);
for(const name of ['gigachess','gigachess/fast','gigachess/core']){
  const m=await import(name);
  assert.equal(m.Board.fromFen().legalMoves().length,20);
  await Promise.all([m.ensureMagicTablesLoaded(),m.ensureZobristLoaded()]);
  const b=m.Board.fromFen();
  assert.equal(b.perft(3),8902);
  assert.equal(b.zobristHex(),'463b96181691fc9c');
}
const {Chess:Js}=await import('gigachess/chessjs');
const js=new Js();
js.move('e4');js.move('e5');
assert.deepEqual(js.history(),['e4','e5']);
const {Chess:Ops,SquareSet,parseSan,makeFen}=await import('gigachess/chessops');
const co=Ops.default();
assert.equal(co.dests(12).size(),2);
co.play(parseSan(co,'e4'));
assert.equal(makeFen(co.toSetup()),'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1');
assert.deepEqual([...SquareSet.fromRank(7)],[56,57,58,59,60,61,62,63]);
console.log('Verified exact archived version, SHA-512, zero runtime dependencies, native/root/core/fast and both adapters');
JS
