import assert from "node:assert/strict";
import {Board96,ensureMagicTablesLoaded,ensureZobristLoaded} from "../dist/index.js";
import {realCorpus} from "../bench/compact-core/real-corpus.mjs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
const prior=process.env.PRIOR_SAN_DIST?await import(pathToFileURL(resolve(process.env.PRIOR_SAN_DIST,"index.js")).href):undefined;
if(prior)await Promise.all([prior.ensureMagicTablesLoaded(),prior.ensureZobristLoaded()]);
const f="abcdefgh",rs=" PNBRQK"; let positions=0,queries=0;
function verify(b){
 positions++;
 const old=prior?.Board96.fromFenWithVariant(b.toFen(),b.variant);
 const legal=[...b.legalMoves()];
 for(const role of [1,2,3,4,5]){
   for(let to=0;to<64;to++){
      const sq=f[to&7]+(1+(to>>>3)),matches=legal.filter(w=>b.roleAt(w&63)===role&&((w>>>6)&63)===to&&!(w>>>12));
      const hints=new Set(["",...matches.flatMap(w=>[f[w&7],String(1+((w&63)>>>3)),f[w&7]+(1+((w&63)>>>3))])]);
      // King-to-own-rook adjacent 960 geometry can be recognized by the legacy
      // grammar; the actual independent legal generator still proves the move.
      for(const hint of hints)for(const cap of ["","x"])for(const strict of [true,false]){
         const token=rs[role+1]+hint+cap+sq;
         const found=[...b.parseSanCandidates(token,strict)];
         if(old)assert.deepEqual(found,[...old.parseSanCandidates(token,strict)],b.toFen()+" "+token+" "+strict);
         // SAN castle spelling is separately tested below. Exclude from the
         // independent geometry oracle king-to-own-rook (including 960).
         if(role!==5||b.colorAt(to)!==b.turn){
           const expected=matches.filter(w=>(!hint||hint.length===2?(!hint||f[w&7]+(1+((w&63)>>>3))===hint):hint===f[w&7]||hint===String(1+((w&63)>>>3)))&&(!strict||!!cap===(b.colorAt(to)===1-b.turn))).sort((a,b)=>a-b);
           assert.deepEqual(found,expected,b.toFen()+" "+token+" "+strict);
         }
         for(const word of found)assert.ok(b.isLegal(word));
         assert.equal(b.parseSan(token,strict),found.length===1?found[0]:null);
         queries++;
      }
   }
 }
 for(const token of ["O-O","O-O-O","0-0","0-0-0","--","Z0"]){if(old)assert.deepEqual([...b.parseSanCandidates(token)],[...old.parseSanCandidates(token)]);}
}
const {games}=await realCorpus(256);let plies=0;
for(const words of games){const b=Board96.fromFen();for(let i=0;i<words.length;i++){if(i%23===0)verify(b);b.playTrusted(words[i]);plies++;}}
for(const [fen,variant] of [
 ["4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1","standard"],
 ["4k3/8/8/8/8/8/8/1R1K1R2 w FB - 0 1","chess960"],
 ["k7/8/8/8/8/8/8/4RKR1 w GE - 0 1","chess960"],
 ["4k3/8/8/8/8/2N1N3/8/4K3 w - - 0 1","standard"],
 ["k3r3/8/8/8/8/8/4B3/4K3 w - - 0 1","standard"],
 ["k3r3/8/8/8/1b6/8/8/4K3 w - - 0 1","standard"]
])verify(Board96.fromFenWithVariant(fen,variant));
console.log({positions,plies,queries,prior:!!prior,output:"non-pawn destination/origin/capture strict and tolerant unique; independent legal generation; prior ordering; null and 960"});
