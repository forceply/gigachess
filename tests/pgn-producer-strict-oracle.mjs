// SPDX-License-Identifier: MIT
// Qualification only: use the actual independently packaged PgnVault API,
// never as a GigaChess runtime dependency or implementation source.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {producerCases} from './pgn-producer-roundtrip.mjs';
import {parsePgn,makePgn} from '../dist/index.js';
import {pgnImport,buildTree,pgnExport} from '../dist/chesstree.js';
const entry=process.env.PGNVAULT_ENTRY;
assert(entry,'PGNVAULT_ENTRY must identify verified PgnVault 0.4.2 public entry');
const pv=await import(pathToFileURL(entry));
await pv.initialize();
function project(text,keepTags=true){
  const result=pv.parse(text);
  assert.equal(result.games.length,1,text);
  assert.equal(result.coverage.errorRecords,0,text);
  assert.equal(result.coverage.incompleteRecords,0,text);
  const record=result.games[0];
  const tags=Object.fromEntries(record.tags.map(t=>[t.name,t.value]).sort((a,b)=>a[0].localeCompare(b[0])));
  return [record.startFen,record.termination,record.game.line,...(keepTags?[tags]:[])];
}
let core=0,facade=0;
for(const [name,input] of producerCases){
  if(name==='tolerant missing numbers')continue;
  const tree=parsePgn(input);assert(tree.ok);
  assert.deepEqual(project(makePgn(tree.value)),project(input),name);
  core++;
  if(['literal brace','root and variation lead/tail','result after semicolon','comment sequence'].includes(name)){
    const data=pgnImport(input);
    const out=pgnExport.renderFullTxt({data:{game:data.game},tree:buildTree(data.treeParts[0])});
    assert.deepEqual(project(out,false),project(input,false),name+' facade');
    facade++;
  }
}
const oldEntry=process.env.PUBLISHED_GIGACHESS_ENTRY;
if (oldEntry) {
  const old=await import(pathToFileURL(oldEntry));
  const bad=[];
  for(const name of ['black-first variation','literal brace']){
    const input=producerCases.find(x=>x[0]===name)[1];
    const t=old.parsePgn(input);assert(t.ok);
    const emitted=old.makePgn(t.value);
    let exact=false;
    try{assert.deepEqual(project(emitted),project(input));exact=true;}catch{}
    assert.equal(exact,false,name+' baseline must reproduce defect');
    bad.push({name,emitted});
  }
  const input=producerCases.find(x=>x[0]==='literal brace')[1];
  const data=old.pgnImport(input);
  const emitted=old.pgnExport.renderFullTxt({data:{game:data.game},tree:old.buildTree(data.treeParts[0])});
  let exact=false;
  try{assert.deepEqual(project(emitted,false),project(input,false));exact=true;}catch{}
  assert.equal(exact,false,'published facade delimiter defect');
  bad.push({name:'chesstree literal brace',emitted});
  console.log(JSON.stringify({publishedDefects:bad}));
}
console.log(JSON.stringify({strictPgnVaultCore:core,strictPgnVaultFacade:facade}));
