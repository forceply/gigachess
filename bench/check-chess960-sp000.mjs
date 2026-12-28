// Benchmark-only fixture check. Preserve old invalid HAha as a negative witness.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseFen,makeFen} from 'chessops/fen';
import {Chess as Reference} from 'chessops/chess';
import {perft} from 'chessops/debug';
const authority=readFileSync(new URL('../tests/position-keys-v1.tsv',import.meta.url),'utf8').split('\n').find(x=>x.startsWith('960-pos0\t')).split('\t')[2];
const row=authority.split('/').at(-1).split(' ')[0];
const rights=[...row].map((c,i)=>c==='R'?String.fromCharCode(65+i):'').filter(Boolean).reverse().join('');
assert.equal(rights,'HF');
const corrected=authority.replace(' KQkq ',' '+rights+rights.toLowerCase()+' '),invalid=authority.replace(' KQkq ',' HAha ');
const ref=Reference.fromSetup(parseFen(corrected).unwrap()).unwrap();assert.equal(makeFen(ref.toSetup()),authority);
for(const [label,dist] of [['baseline',process.env.BASELINE_DIST??'dist'],['candidate',process.env.CANDIDATE_DIST??'dist']]){
 const {Board96}=await import(pathToFileURL(resolve(dist,'nativeBoard96.js')).href);
 assert.throws(()=>Board96.fromFen(invalid,true),/Castling/);
 const b=Board96.fromFen(corrected,true);assert.equal(b.toFen(),authority);assert.equal(b.perft(2),perft(ref,2));
 let refCount=0;for(const d of ref.allDests().values())refCount+=d.size();assert.equal(b.countLegalMoves(),refCount);
 console.log(JSON.stringify({label,authority,corrected,invalidRejected:true,canonical:b.toFen(),legalMoves:b.countLegalMoves(),perft2:b.perft(2)}));
}
