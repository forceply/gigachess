// Browser exact same-parent A/A/B; each public API arm gets its own bundled
// module, fresh page, warmup and timed output. Original workflow semantics.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import {build} from 'esbuild';
const {BROWSER='chromium',PLAYWRIGHT_MODULE,PARENT_DIST='tmp/parent-src/dist',CANDIDATE_DIST='dist',BROWSER_REPORT='tmp/browser-guards.json'}=process.env;
const pw=await import(PLAYWRIGHT_MODULE?pathToFileURL(resolve(PLAYWRIGHT_MODULE)).href:'playwright');
const sha=x=>createHash('sha256').update(x).digest('hex');
const fens=['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1'];
const laneNames=['chessjs/fen','chessjs/san-replay','chessops/default-dest-count','chessops/hot-dests','chessops/after-play','chessops/all-dests'];
const counts=[24000,3000,160000,200000,60000,30000],blocks=9;
const make=async dir=>{
 const sources=`
 import {Chess as J} from ${JSON.stringify(resolve(dir,'chessjs.js'))};
 import {Chess as O} from ${JSON.stringify(resolve(dir,'chessops/chess.js'))};
 const fens=${JSON.stringify(fens)},moves=['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6'];
 const lanes=[
  [()=>null,(_,i)=>new J(fens[i%2]).fen(),x=>x],
  [()=>null,()=>{const c=new J();for(const m of moves)c.move(m);return c.fen()},x=>x],
  [()=>null,()=>O.default().dests(12).size(),x=>x],
  [()=>O.default(),(s,i)=>s.dests(i&63),x=>[...x]],
  [()=>null,()=>{const c=O.default(),m={from:12,to:28};if(!c.isLegal(m))throw Error('illegal');c.play(m);return c.dests(52)},x=>[...x]],
  [()=>O.default(),s=>s.allDests(),m=>[...m].map(([k,d])=>[k,[...d]]).sort((a,b)=>a[0]-b[0])]
 ];
 globalThis.measure=(lane,n)=>{const [setup,run,norm]=lanes[lane],s=setup();const parity=Array.from({length:128},(_,i)=>norm(run(s,i)));const time=()=>{let last;const t=performance.now();for(let i=0;i<n;i++)last=run(s,i);const ms=performance.now()-t;return {ms,last:norm(last)}};time();time();return {parity,samples:[time(),time(),time()]};};
 `;
 return (await build({stdin:{contents:sources,resolveDir:process.cwd()},bundle:true,write:false,platform:'browser',format:'iife',target:'es2022',minify:true})).outputFiles[0].text;
};
const a=await make(PARENT_DIST),b=await make(CANDIDATE_DIST),arms={a1:a,a2:a,b},keys=Object.keys(arms),report={browser:BROWSER,blocks,bundle:{parent:sha(a),candidate:sha(b),parentBytes:a.length,candidateBytes:b.length},summary:{}};
const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.306*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
const browser=await pw[BROWSER].launch({headless:true});report.version=browser.version();
try{for(let lane=0;lane<laneNames.length;lane++){
 const raw=Object.fromEntries(keys.map(k=>[k,[]]));
 for(let i=0;i<blocks;i++)for(let j=0;j<keys.length;j++){
  const k=keys[(i+j)%keys.length],page=await browser.newPage();
  try{await page.setContent('<html><body>SAN token isolated browser guards</body></html>');await page.addScriptTag({content:arms[k]});const r=await page.evaluate(([l,n])=>globalThis.measure(l,n),[lane,counts[lane]]);
   assert.equal(new Set(r.samples.map(x=>JSON.stringify(x.last))).size,1);
   raw[k].push({digest:sha(JSON.stringify(r.parity)),lastDigest:sha(JSON.stringify(r.samples[0].last)),ms:r.samples.reduce((v,x)=>v+x.ms,0),samples:r.samples.map(x=>x.ms)});
  }finally{await page.close();}
 }
 assert.equal(new Set(keys.flatMap(k=>raw[k].map(x=>x.digest+':'+x.lastDigest))).size,1,laneNames[lane]);
 const ratios={aa:ci(raw.a1.map(x=>x.ms),raw.a2.map(x=>x.ms)),ab:ci(raw.a1.map(x=>x.ms),raw.b.map(x=>x.ms)),ab2:ci(raw.a2.map(x=>x.ms),raw.b.map(x=>x.ms))};
 report.summary[laneNames[lane]]={raw,ratios,n:counts[lane]};console.log(laneNames[lane],JSON.stringify(ratios));
}}finally{await browser.close();}
writeFileSync(BROWSER_REPORT,JSON.stringify(report,null,2)+'\n');
