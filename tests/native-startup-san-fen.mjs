import assert from 'node:assert/strict';
import {Board96,ensureMagicTablesLoaded,ensureZobristLoaded} from '../dist/index.js';
import {ray,between,lineRay} from '../dist/attacks.js';
import {Chess} from '../dist/chessjs.js';
import {realCorpus} from '../bench/compact-core/real-corpus.mjs';
const bits=(n)=>({lo:Number(n&0xffffffffn),hi:Number(n>>32n)});
const mask=(a)=>bits(a.reduce((n,s)=>n|(1n<<BigInt(s)),0n));
for(let f=0;f<64;f++)for(let t=0;t<64;t++){
 const fx=f&7,fy=f>>>3,tx=t&7,ty=t>>>3,dx=tx-fx,dy=ty-fy;
 const aligned=dx===0||dy===0||Math.abs(dx)===Math.abs(dy);
 const points=[];let line=[];
 if(aligned){const sx=Math.sign(dx),sy=Math.sign(dy),steps=Math.max(Math.abs(dx),Math.abs(dy));for(let i=0;i<=steps;i++)points.push((fy+i*sy)*8+fx+i*sx);
  if(f!==t)for(let s=0;s<64;s++)if(((s&7)-fx)*sy===((s>>>3)-fy)*sx)line.push(s);
 }
 assert.deepEqual(ray(f,t),mask(points));assert.deepEqual(between(f,t),mask(points.slice(1,-1)));assert.deepEqual(lineRay(f,t),mask(line));
}
const fixture=[
 '4k3/8/8/8/8/8/4N3/1N2K3 w - - 0 1',
 '4k3/P7/8/3pP3/8/8/8/4K3 w - d6 17 42',
 'k3r3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1',
 '4k3/8/8/8/8/8/8/RK5R w HA - 0 1',
 '4k3/8/8/8/8/8/4r3/4K3 w - - 0 1',
];
let checks=0;
function verify(b){
 const raw=b.toFen(),legalEp=b.hasLegalEp(),fields=raw.split(' ');if(!legalEp)fields[3]='-';
 assert.equal(b.toFenWithLegalEp(),fields.join(' '));
 assert.equal(new Chess(raw,b.variant).fen(),fields.join(' '));
 const tokens=new Set(['Nc3','N1c3','Nec3','Nbc3','e4','Qz9','Nxxa3','0-0','0-0-0','--','Z0','  --  ','e8=Q','a8N','exd6+','xd6','']);
 for(const w of b.legalMoves()){const san=b.toSan(w);tokens.add(san);tokens.add(' '+san+'?! ');}
 for(const san of tokens)for(const strict of [true,false]){
   const c=b.parseSanCandidates(san,strict);assert.equal(b.parseSan(san,strict),c.length===1?c[0]:null);
   if(strict){const r=b.parseSanResult(san);assert.equal(r.ok,c.length===1);if(!r.ok){assert.equal(r.code,c.length?'san/ambiguous':'san/noLegalMove');assert.deepEqual(r.candidates,c);if(c.length)c[0]=0;assert.deepEqual(r.candidates,b.parseSanCandidates(san));}else assert.equal(r.moveWord,c[0]);}
   checks++;
 }
 for(const variant of ['standard','chess960']){
   let expected;try{expected=b.withVariant(variant)}catch{assert.throws(()=>Board96.fromFenWithVariant(raw,variant));continue}
   const actual=Board96.fromFenWithVariant(raw,variant);assert.equal(actual.variant,expected.variant);assert.equal(actual.toFen(),expected.toFen());assert.deepEqual(actual.legalMoves(),expected.legalMoves());
 }
}
for(const f of fixture)verify(Board96.fromFen(f));
await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
for(const f of fixture)verify(Board96.fromFen(f));
for(const game of (await realCorpus(32)).games){const b=Board96.fromFen();for(let i=0;i<game.length;i++){if(i%7===0)verify(b);b.playTrusted(game[i]);}}
console.log('4096 independent geometry pairs, scalar/diagnostic and FEN/variant checks:',checks);
