// Browser-only actual package iterable qualification; no reference source
// inspected, no runtime dependency. Five independent page contexts are used.
import assert from "node:assert/strict";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {writeFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {build} from "esbuild";
const playwright=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href:"playwright");
const browserName=process.env.BROWSER??"chromium";
const base=resolve(process.env.BASELINE_DIST??"tmp/v2-src/dist");
const candidate=resolve(process.env.CANDIDATE_DIST??"dist");
const ref=resolve(process.env.CHESSOPS_REFERENCE_DIST??"tmp/native-pack/node_modules/chessops/dist");
const arms={reference:ref,A:base,A2:base,B:candidate,B2:candidate},labels=Object.keys(arms);
const blocks=12,seed=713724;
let orderSeed=seed;
function order(){const a=[...labels];for(let i=a.length-1;i>0;i--){orderSeed^=orderSeed<<13;orderSeed^=orderSeed>>>17;orderSeed^=orderSeed<<5;const j=(orderSeed>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function digest(x){return createHash("sha256").update(JSON.stringify(x)).digest("hex");}
function ci(a,b){const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),e=2.201*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-e),high:Math.exp(m+e)}}
const browser=await playwright[browserName].launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
const pages={},bundleBytes={};
try{
  for(const label of order()){
    const endpoint=resolve(arms[label],label==="reference"?"squareSet.js":"chessops/squareSet.js");
    const code=`
import {SquareSet} from ${JSON.stringify(endpoint)};
const sets=Array.from({length:64},(_,i)=>new SquareSet((0x9e3779b9*(i+1))|0,(0x811c9dc5*(i+3))|0));
globalThis.reverseParity=()=>sets.map(s=>[...s.reversed()]);
globalThis.reverseTimed=n=>{let sink=0,last;const t=performance.now();for(let i=0;i<n;i++){last=[...sets[i&63].reversed()];sink+=last.length;}return {ms:performance.now()-t,sink,last}};
globalThis.protocol=()=>{
 const equal=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("iterator value: "+JSON.stringify(a)+" != "+JSON.stringify(b))};
 const yes=(v,msg)=>{if(!v)throw Error(msg)};
 const throws=fn=>{let thrown=false;try{fn()}catch{thrown=true}yes(thrown,"expected rejection")};
 const s=new SquareSet(1,1),it=s.reversed()[Symbol.iterator]();s.lo=2;s.hi=4;
 equal(it.next(),{value:34,done:false});s.lo=s.hi=0;equal(it.next(),{value:1,done:false});yes(it.next().done,"done");
 equal(it.return("done"),{value:"done",done:true});
 const a=new SquareSet(3,2),b=a.reversed()[Symbol.iterator](),c=a.reversed()[Symbol.iterator]();
 yes(b[Symbol.iterator]()===b,"self");equal(b.next().value,33);equal([...c],[33,1,0]);equal([...b],[1,0]);
 const q=a.reversed()[Symbol.iterator]();equal(q.return("cancel"),{value:"cancel",done:true});yes(q.next().done,"cancel");
 const thrown=a.reversed()[Symbol.iterator](),marker=new Error("before");let caught;try{thrown.throw(marker)}catch(e){caught=e}yes(caught===marker&&thrown.next().done,"throw");
 const frozen=Object.freeze(a.reversed()[Symbol.iterator]());equal(frozen.next(),{value:33,done:false});equal([...frozen],[1,0]);
 const hidden=a.reversed()[Symbol.iterator]();equal(Object.assign({},hidden),{});equal({...hidden},{});
 const intrinsic=Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));
 for(const m of ["map","filter","take","drop","toArray","reduce","forEach","some","every","find","flatMap"])if(typeof intrinsic[m]==="function")yes(typeof hidden[m]==="function","helper "+m);
 if(typeof hidden.take==="function")equal(hidden.take(2).toArray(),[33,1]);
 throws(()=>hidden.next.call({}));throws(()=>hidden.return.call({}));throws(()=>hidden.throw.call({},marker));
 const re=new SquareSet(1,1);let nested;Object.defineProperty(re,"hi",{get(){nested.next();return 1;}});nested=re.reversed()[Symbol.iterator]();throws(()=>nested.next());yes(nested.next().done,"reentry closes");
 return true;
};
`;
    const bundle=await build({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,write:false,platform:"browser",format:"iife",target:"es2022",minify:true});
    bundleBytes[label]=bundle.outputFiles[0].contents.length;
    const context=await browser.newContext();const page=await context.newPage();await page.setContent("<html><body>Reversed streaming qualification</body></html>");await page.addScriptTag({content:bundle.outputFiles[0].text});pages[label]={page,context};
  }
  const protocol={};
  // Candidate and v2 have our documented contract; only useful output is
  // required from competitor, never its internal implementation details.
  for(const l of ["A","A2","B","B2"])protocol[l]=await pages[l].page.evaluate(()=>globalThis.protocol());
  const hashes={};for(const l of order())hashes[l]=digest(await pages[l].page.evaluate(()=>globalThis.reverseParity()));
  assert.equal(new Set(Object.values(hashes)).size,1,"browser reverse output parity");
  const time=(l,n)=>pages[l].page.evaluate(n=>globalThis.reverseTimed(n),n);
  for(const l of order())await time(l,2000);
  let n=200;while(n<200000){let max=0;for(const l of order())max=Math.max(max,(await time(l,n)).ms);if(max>=45)break;n=Math.min(n*2,200000)}
  const raw=Object.fromEntries(labels.map(l=>[l,[]])),orders=[];
  for(let i=0;i<blocks;i++){const o=order();orders.push(o);for(const l of o){const v=await time(l,n);raw[l].push({...v,lastDigest:digest(v.last)});}assert.equal(new Set(labels.map(l=>raw[l][i].sink+":"+raw[l][i].lastDigest)).size,1,"timed browser output parity")}
  const a=raw.A.map((x,i)=>Math.sqrt(x.ms*raw.A2[i].ms)),b=raw.B.map((x,i)=>Math.sqrt(x.ms*raw.B2[i].ms)),r=raw.reference.map(x=>x.ms);
  const report={browser:browserName,version:browser.version(),userAgent:await pages.B.page.evaluate(()=>navigator.userAgent),blocks,seed,n,bundleBytes,protocol,hashes,orders,raw,candidate_vs_v2:ci(a,b),candidate_vs_reference:ci(r,b),duplicate_v2:ci(raw.A.map(x=>x.ms),raw.A2.map(x=>x.ms)),duplicate_candidate:ci(raw.B.map(x=>x.ms),raw.B2.map(x=>x.ms)),scope:"Five independent browser page contexts; complete public descending array; equal result digest; includes materialization, no competitor source inspection."};
  writeFileSync(process.env.REVERSE_BROWSER_REPORT??"tmp/reverse-browser.json",JSON.stringify(report,null,2)+"\n");
  console.log(JSON.stringify({browser:browserName,protocol,vs_v2:report.candidate_vs_v2,vs_reference:report.candidate_vs_reference}));
}finally{for(const p of Object.values(pages))await p.context.close();await browser.close();}

