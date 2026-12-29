// Benchmark-only exact public useful operations, independent browser contexts.
import assert from "node:assert/strict";import {resolve} from "node:path";import {pathToFileURL} from "node:url";import {writeFileSync} from "node:fs";import {createHash} from "node:crypto";import {build} from "esbuild";
const pw=await import(pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href),browser=await pw[process.env.BROWSER].launch({headless:true});
const arms=JSON.parse(process.env.RESIDUAL_ARMS),keys=Object.keys(arms),pages={},bundles={},rows=[],blocks=12;
let seed=+(process.env.ORDER_SEED??921437);const order=()=>{const r=[...keys];for(let i=r.length-1;i;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[r[i],r[j]]=[r[j],r[i]];}return r;};
const sha=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex");
try{
 for(const k of order()){
  const path=resolve(arms[k],"chessops/chess.js");
  bundles[path]??=(await build({stdin:{contents:`
import {Chess as C} from ${JSON.stringify(path)};
const state=C.default(),lanes={
 "default-dest-count":()=>C.default().dests(12).size(),
 "hot-dests":i=>[...state.dests(i&63)],
 "after-play":()=>{const c=C.default(),m={from:12,to:28};if(!c.isLegal(m))throw Error("illegal");c.play(m);return [...c.dests(52)]},
 "all-dests":()=>[...state.allDests()].map(([k,d])=>[k,[...d]]).sort((a,b)=>a[0]-b[0])
};
globalThis.measure=(name,n)=>{const f=lanes[name],start=performance.now();let last,sink=0;for(let i=0;i<n;i++){last=f(i);sink+=typeof last==="number"?last:last.length;}return {ms:performance.now()-start,last,sink};};
`,resolveDir:process.cwd()},bundle:true,write:false,platform:"browser",format:"iife",target:"es2022",minify:true})).outputFiles[0].text;
  const ctx=await browser.newContext(),page=await ctx.newPage();await page.setContent("<html><body>Independent v3 residuals</body></html>");await page.addScriptTag({content:bundles[path]});pages[k]=page;
 }
 const run=async(k,lane,n)=>{const r=await pages[k].evaluate(([l,n])=>globalThis.measure(l,n),[lane,n]);return {...r,lastDigest:sha(r.last)};};
 for(const lane of ["default-dest-count","hot-dests","after-play","all-dests"]){
  const hashes=[];for(const k of order())for(let n=1;n<=64;n++){(hashes[n]??=[]).push((await run(k,lane,n)).lastDigest);}for(const h of hashes.filter(Boolean))assert.equal(new Set(h).size,1,lane);
  let n=256;while(n<1048576){let fast=Infinity;for(const k of order())fast=Math.min(fast,(await run(k,lane,n)).ms);if(fast>=35)break;n*=2;}
  const raw=Object.fromEntries(keys.map(k=>[k,[]])),orders=[];for(let j=0;j<blocks;j++){const o=order();orders.push(o);for(const k of o)raw[k].push(await run(k,lane,n));assert.equal(new Set(keys.map(k=>raw[k][j].lastDigest+":"+raw[k][j].sink)).size,1,lane);assert.ok(keys.every(k=>raw[k][j].ms>0));}
  rows.push({name:lane,n,raw,orders});
 }
 writeFileSync(process.env.RESIDUAL_REPORT,JSON.stringify({browser:process.env.BROWSER,version:browser.version(),blocks,method:"Independent minified bundles and contexts; repeated exact A/A B/B P/P; full normalized destination output consumed during timing, same useful result; no pooled shared bundle",results:rows},null,2)+"\n");
}finally{await browser.close();}
