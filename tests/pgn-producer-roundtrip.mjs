// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import {parsePgn,makePgn} from '../dist/index.js';
import {parsePgn as entryParse,makePgn as entryMake} from '../dist/pgn.js';
import {pgnImport,buildTree,pgnExport} from '../dist/chesstree.js';

const header='[Result "*"]\n\n';
const setupBlack='[SetUp "1"]\n[FEN "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 17"]\n[Result "*"]\n\n';
const setupWhite='[SetUp "1"]\n[FEN "4k3/P7/8/8/8/8/7p/4K3 w - - 0 37"]\n[Result "*"]\n\n';
export const producerCases=[
  ['black-first variation',header+'1. e4 e5 (1... c5) *',header+'1. e4 e5 (1... c5) *'],
  ['nested variations',header+'1. e4 e5 (1... c5 (1... e6) 2. Nf3 (2. c3)) 2. Nf3 Nc6 (2... Nf6) *',header+'1. e4 e5 (1... c5 (1... e6) 2. Nf3 (2. c3)) 2. Nf3 Nc6 (2... Nf6) *'],
  ['setup black',setupBlack+'17... e5 (17... c5 (17... e6) 18. Nf3 (18. c3)) 18. Nf3 *',setupBlack+'17... e5 (17... c5 (17... e6) 18. Nf3 (18. c3)) 18. Nf3 *'],
  ['setup white',setupWhite+'37. a8=Q+ Kf7 38. Qb7+ Kg6 *',setupWhite+'37. a8=Q+ Kf7 38. Qb7+ Kg6 *'],
  ['literal brace',header+'1. e4 ;literal closing } brace\ne5 *',header+'1. e4 ;literal closing } brace\n e5 *'],
  ['root and variation lead/tail',header+';root }\n1. e4 e5 (;lead }\n1... c5 $1 ;tail }\n) 2. Nf3 *',header+';root }\n 1. e4 e5 (;lead }\n 1... c5 $1 ;tail }\n) 2. Nf3 *'],
  ['result after semicolon',header+'1. e4 ;tail }\n*',header+'1. e4 ;tail }\n *'],
  ['comment sequence',header+'1. e4 $1 ;first }\r\n{ordinary}{more} ;second }\ne5 *',header+'1. e4 $1 ;first }\n {ordinary} {more} ;second }\n e5 *'],
  ['white variation legacy formatting',header+'{intro} 1. e4 (1. d4 {choice}) e5 2. Nf3 $1 *',header+'{intro} 1. e4 (1. d4 {choice}) e5 2. Nf3 $1 *'],
  ['tolerant missing numbers',header+'e4 e5 Nf3 Nc6 *',header+'1. e4 e5 2. Nf3 Nc6 *'],
];
function parse(text){const r=parsePgn(text);assert.equal(r.ok,true,text);return r.value;}
function movetext(text){return text.slice(text.indexOf('\n\n')+2);}
for(const [name,input,expected] of producerCases){
  const tree=parse(input);
  const output=makePgn(tree);
  assert.equal(output,expected,name);
  assert.deepEqual(parse(output),tree,name);
  assert.deepEqual(entryParse(input),{ok:true,value:tree},name);
  assert.equal(entryMake(tree),output,name);
  assert.equal(makePgn(parse(output)),output,name);
}
for (const name of ['literal brace','root and variation lead/tail','result after semicolon','comment sequence','setup black']){
  // The chesstree node model intentionally folds same-position alternatives
  // into sibling nodes; exercise its supported setup context without that
  // separate structural canonicalization. Core nested RAVs stay exact.
  const input=name==="setup black" ? setupBlack+"17... e5 (17... c5 18. Nf3 (18. c3)) 18. Nf3 *" : producerCases.find(x=>x[0]===name)[1];
  const imported=pgnImport(input);
  const full=pgnExport.renderFullTxt({data:{game:imported.game},tree:buildTree(imported.treeParts[0])});
  const coreOriginal=parse(input),coreAfter=parse(full);
  assert.deepEqual(coreAfter.moves,coreOriginal.moves,name+' facade');
  assert.equal(coreAfter.headers.get('FEN')??null,coreOriginal.headers.get('FEN')??null,name+' setup metadata');
  const again=pgnImport(full);
  assert.equal(pgnExport.renderFullTxt({data:{game:again.game},tree:buildTree(again.treeParts[0])}),full);
  if (name==='literal brace') {
    const root=imported.treeParts[0];
    const short=pgnExport.renderVariationPgn(imported.game,[root]);
    assert.match(movetext(short),/;literal closing } brace\n/);
  }
}
const invalid=parse(header+'1. e4 *');
for(const text of ['first }\nsecond','first }\rsecond',' leading }','trailing } ']){
  invalid.moves[0].comments=[text];
  assert.throws(()=>makePgn(invalid),/single trimmed line/);
}
console.log({producerRoundTrips:producerCases.length,facadeRoundTrips:5,unrepresentableRejected:4});
