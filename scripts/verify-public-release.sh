#!/usr/bin/env bash
# npm publication processing may take several minutes. Verify only; never publish.
set -euo pipefail
version=${1:?expected version}
integrity=${2:?expected SHA-512 SRI}
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ && "$integrity" =~ ^sha512-[A-Za-z0-9+/]{86}==$ ]]
registry=https://registry.npmjs.org
read_npm() {
  npm view "$@" --registry="$registry" --prefer-online --fetch-retries=0 --fetch-timeout=10000 2>/dev/null || true
}
# A bounded wait, with each registry call also bounded. Stop immediately if
# the immutable release exists but differs from the built archive.
deadline=$((SECONDS+600))
actual=
actual_integrity=
latest=
while (( SECONDS < deadline )); do
  actual=$(read_npm "gigachess@$version" version)
  actual_integrity=$(read_npm "gigachess@$version" dist.integrity)
  latest=$(read_npm gigachess dist-tags.latest)
  if [[ -n "$actual_integrity" && "$actual_integrity" != "$integrity" ]]; then
    echo "::error::Published archive integrity does not match candidate"
    exit 1
  fi
  if [[ "$actual" == "$version" && "$latest" == "$version" && "$actual_integrity" == "$integrity" ]]; then break; fi
  sleep 10
done
if [[ "$actual" != "$version" || "$latest" != "$version" || "$actual_integrity" != "$integrity" ]]; then
  printf '::error::Registry verification timed out (expected %s, exact version %s, latest %s, integrity matched: %s)\n' "$version" "${actual:-unavailable}" "${latest:-unavailable}" "$([[ "$actual_integrity" == "$integrity" ]] && echo yes || echo no)"
  exit 1
fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
npm install --ignore-scripts --no-audit --no-fund --fetch-retries=1 --fetch-timeout=20000 "gigachess@$version" --registry="$registry"
VERSION="$version" INTEGRITY="$integrity" node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const lock=JSON.parse(readFileSync('package-lock.json','utf8')).packages['node_modules/gigachess'];
assert.equal(lock.version,process.env.VERSION);
assert.equal(lock.integrity,process.env.INTEGRITY);
for(const name of ['gigachess','gigachess/fast']){
  const m=await import(name);
  const cold=m.Board.fromFen();
  assert.equal(cold.legalMoves().length,20);
  await Promise.all([m.ensureMagicTablesLoaded(),m.ensureZobristLoaded()]);
  const b=m.Board.fromFen();
  assert.equal(b.perft(3),8902);
  assert.equal(b.zobristHex(),'463b96181691fc9c');
}
console.log('Verified installed public npm package, exact integrity, root and fast entries');
JS
