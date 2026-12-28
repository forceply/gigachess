// Browser-only differential smoke. No runtime dependency or bundled oracle
// ships with GigaChess; this temporary test bundle stays inside qualification.
import assert from "node:assert/strict";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {writeFileSync} from "node:fs";
import {build} from "esbuild";
const baseline=process.env.BASELINE_DIST;
assert(baseline,"BASELINE_DIST is required");
const playwright=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href:"playwright");
const browserName=process.env.BROWSER??"chromium";
const sources=`
import {Chess as RJ} from "chess.js";import {Chess as RO} from "chessops/chess";
import {Chess as AJ} from ${JSON.stringify(resolve(baseline,"chessjs.js"))};
import {Chess as AO} from ${JSON.stringify(resolve(baseline,"chessops/chess.js"))};
import {Chess as BJ} from ${JSON.stringify(resolve("dist/chessjs.js"))};
import {Chess as BO} from ${JSON.stringify(resolve("dist/chessops/chess.js"))};
const variants=[{js:RJ,ops:RO},{js:AJ,ops:AO},{js:BJ,ops:BO}],labels=["reference","published080","candidate"];
const fens=["rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1","r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1"];
const moves=["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6"];
const lanes=[
 ["chessjs/fen",v=>null,(v,s,i)=>new v.js(fens[i%2]).fen(),x=>x],
 ["chessjs/san-replay",v=>null,v=>{const c=new v.js();for(const m of moves)c.move(m);return c.fen()},x=>x],
 ["chessops/default-dest-count",v=>null,v=>v.ops.default().dests(12).size(),x=>x],
 ["chessops/hot-dests",v=>v.ops.default(),(v,s,i)=>s.dests(i&63),x=>[...x]],
 ["chessops/after-play",v=>null,v=>{const c=v.ops.default(),m={from:12,to:28};if(!c.isLegal(m))throw Error("illegal");c.play(m);return c.dests(52)},x=>[...x]],
 ["chessops/all-dests",v=>v.ops.default(),(v,s)=>s.allDests(),m=>[...m].map(([k,d])=>[k,[...d]]).sort((a,b)=>a[0]-b[0])]
];
globalThis.runAdapterBench=()=>{
 const result=[];let sink=0;
 for(const [name,setup,run,norm] of lanes){
  const states=variants.map(setup);
  for(let i=0;i<128;i++){const out=variants.map((v,j)=>JSON.stringify(norm(run(v,states[j],i))));if(new Set(out).size!==1)throw Error(name+" parity: "+out);}
  function time(j,n){let last;const t=performance.now();for(let i=0;i<n;i++)last=run(variants[j],states[j],i);const elapsed=performance.now()-t;sink^=typeof last==="number"?last:typeof last==="string"?last.length:typeof last?.size==="number"?last.size:1;return elapsed}
  for(let j=0;j<3;j++)time(j,1000);
  let n=200;while(n<200000&&Math.max(...variants.map((_,j)=>time(j,n)))<35)n*=2;
  const raw=[[],[],[]];for(let i=0;i<9;i++)for(let k=0;k<3;k++){const j=(i+k)%3;raw[j].push(time(j,n));}
  const med=a=>[...a].sort((a,b)=>a-b)[4];result.push({name,n,raw:Object.fromEntries(labels.map((l,i)=>[l,raw[i]])),candidate_vs_reference:med(raw[0])/med(raw[2]),candidate_vs_published:med(raw[1])/med(raw[2])});
 }
 return {result,sink,userAgent:navigator.userAgent};
};
`;
const bundle=await build({stdin:{contents:sources,resolveDir:process.cwd()},bundle:true,write:false,platform:"browser",format:"iife",target:"es2022",minify:true});
const browser=await playwright[browserName].launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
try{
 const page=await browser.newPage();await page.setContent("<html><body>Compatibility benchmark</body></html>");await page.addScriptTag({content:bundle.outputFiles[0].text});
 const result=await page.evaluate(()=>globalThis.runAdapterBench());
 const report={browser:browserName,version:browser.version(),blocks:9,bundleBytes:bundle.outputFiles[0].contents.length,...result};
 writeFileSync(process.env.BROWSER_REPORT??"/tmp/gigachess-adapters-browser.json",JSON.stringify(report,null,2)+"\n");
 console.log(JSON.stringify(result.result.map(r=>({name:r.name,ref:r.candidate_vs_reference,old:r.candidate_vs_published}))));
}finally{await browser.close()}
