// SPDX-License-Identifier: MIT
// Real old/new PGN producer operations; no simulated parsing or inferred throughput.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {performance} from 'node:perf_hooks';
import {createHash} from 'node:crypto';
const paths=Object.fromEntries(process.argv.slice(2).map(x=>x.split('=')));
assert.deepEqual(Object.keys(paths).sort(),['A1','A2','B1','B2']);
const modules=Object.fromEntries(await Promise.all(Object.entries(paths).map(async ([arm,p])=>[arm,await import(pathToFileURL(join(p,'index.js')))])));
const source=readFileSync(new URL('./real-256.pgn',import.meta.url),'utf8').split(/(?=^\[Event ")/m).filter(Boolean);
// Predeclared equal-contract mainline: no FEN/variation/line-comment delimiter
// repair case. Ordinary attached brace comments and NAGs remain represented.
const ordinary=source.filter(t=>!/^\[FEN /m.test(t)&&!/[();]/.test(t.slice(t.indexOf('\n\n')+2)));
assert(ordinary.length>=32,ordinary.length);
const annotations=Array.from({length:128},(_,i)=>`[Event "Annotation ${i}"]\n[Result "*"]\n\n{intro ${i}} 1. e4 $1 {King pawn} (1. d4 {Queen pawn}) e5 2. Nf3 $14 Nc6 3. Bb5 a6 *`);
const corrected=[
  '[Result "*"]\n\n1. e4 e5 (1... c5 (1... e6) 2. Nf3 (2. c3)) 2. Nf3 *',
  '[Result "*"]\n\n;root }\n1. e4 e5 (;lead }\n1... c5 $1 ;tail }\n) 2. Nf3 *',
  '[SetUp "1"]\n[FEN "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 17"]\n[Result "*"]\n\n17... e5 (17... c5) 18. Nf3 *',
];
const parse=(m,t)=>{const r=m.parsePgn(t);assert(r.ok);return r.value};
const treeOf=(m,t)=>{const d=m.pgnImport(t);return {data:{game:d.game},tree:m.buildTree(d.treeParts[0])}};
const trees=ordinary.map(t=>parse(modules.B1,t));
const annotatedTrees=annotations.map(t=>parse(modules.B1,t));
const facades=annotations.map(t=>treeOf(modules.B1,t));
const lanes=[
  ['real-mainline-parse',ordinary,(m,x)=>{const t=m.parsePgn(x);if(!t.ok)throw Error('parse');return t.value.moves.length}],
  ['real-mainline-write',trees,(m,x)=>m.makePgn(x).length],
  ['annotation-write',annotatedTrees,(m,x)=>m.makePgn(x).length],
  ['chesstree-annotation-write',facades,(m,x)=>m.pgnExport.renderFullTxt(x).length],
];
const digests={};
for(const [name,items] of lanes){
  const results=Object.fromEntries(Object.entries(modules).map(([k,m])=>[k,items.map(x=>name.endsWith('-parse')?parse(m,x):name.startsWith('chesstree')?m.pgnExport.renderFullTxt(x):m.makePgn(x))]));
  for(const v of Object.values(results))assert.deepEqual(v,results.A1,name+' exact output');
  digests[name]=createHash('sha256').update(JSON.stringify(results.A1)).digest('hex');
}
const blocks=Number(process.env.PGN_BLOCKS??15),med=a=>{const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)]};
const labels=['A1','A2','B1','B2'],orders=[labels,[...labels].reverse(),['B1','A2','B2','A1'],['A2','B2','A1','B1']];
function measure(m,items,fn,repeat){
  let sink=0;const start=performance.now();
  for(let k=0;k<repeat;k++)for(const x of items)sink+=fn(m,x);
  return {ns:(performance.now()-start)*1e6/(repeat*items.length),sink};
}
const results=[];
for(const [name,items,fn] of lanes){
  for(const m of Object.values(modules))measure(m,items,fn,20);
  const pilot=measure(modules.A1,items,fn,10);
  const repeat=Math.max(2,Math.min(500,Math.ceil(30e6/(pilot.ns*items.length))));
  const samples=Object.fromEntries(labels.map(k=>[k,[]]));let witness;
  for(let block=0;block<blocks;block++)for(const k of orders[block%orders.length]){
    global.gc?.();
    const t=measure(modules[k],items,fn,repeat);if(witness===undefined)witness=t.sink;else assert.equal(t.sink,witness,name);
    samples[k].push(t.ns);
  }
  const median=Object.fromEntries(labels.map(k=>[k,med(samples[k])]));
  results.push({name,items:items.length,repeat,outputDigest:digests[name],witness,samples,median,speedup:(median.A1+median.A2)/(median.B1+median.B2),controls:[median.A1/median.A2,median.B1/median.B2]});
}
const repairTrees=corrected.map(t=>parse(modules.B1,t));
const oldInvalid=repairTrees.map(t=>modules.A1.makePgn(t));
const correctedOutput=repairTrees.map(t=>modules.B1.makePgn(t));
for(let i=0;i<corrected.length;i++){assert.notEqual(oldInvalid[i],correctedOutput[i]);assert.deepEqual(parse(modules.B1,correctedOutput[i]),repairTrees[i]);}
const repairSamples=[];for(let i=0;i<blocks;i++){global.gc?.();repairSamples.push(measure(modules.B1,repairTrees,(m,x)=>m.makePgn(x).length,10000).ns);}
console.log(JSON.stringify({node:process.version,arch:process.arch,ordinaryGames:ordinary.length,annotationGames:annotations.length,results,correctedOnly:{games:corrected.length,medianNs:med(repairSamples),samples:repairSamples,oldOutputsNotEquivalent:true}}));
