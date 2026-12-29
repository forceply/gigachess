import assert from "node:assert/strict";import {resolve} from "node:path";import {pathToFileURL} from "node:url";import {writeFileSync} from "node:fs";import {build} from "esbuild";import {names} from "./board96-representation-workloads.mjs";
const pw=await import(pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href),browser=await pw[process.env.BROWSER].launch({headless:true}),arms=JSON.parse(process.env.REP_ARMS),keys=Object.keys(arms),pages={},bundles={},results=[],blocks=12;
let seed=0x837176ab;const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
try{
 for(const k of shuffle(keys)){
  const path=resolve(arms[k],"index.js");
  bundles[path]??=(await build({stdin:{contents:"import * as N from "+JSON.stringify(path)+"; import {workflows,normalize,time} from "+JSON.stringify(resolve("bench/board96-representation-workloads.mjs"))+"; globalThis.prepare=async()=>{const f=await workflows(N);globalThis.check=(l)=>JSON.stringify(Array.from({length:96},(_,i)=>normalize(f[l](i))));globalThis.measure=(l,n)=>time(f[l],n);};",resolveDir:process.cwd()},bundle:true,write:false,minify:true,platform:"browser",format:"iife",target:"es2020"})).outputFiles[0].text;
  const context=await browser.newContext(),page=await context.newPage();await page.setContent("<!doctype html><title>Native representation</title>");await page.addScriptTag({content:bundles[path]});await page.evaluate(()=>globalThis.prepare());pages[k]=page;
 }
 const run=(k,lane,n)=>pages[k].evaluate(([l,n])=>globalThis.measure(l,n),[lane,n]);
 for(const lane of names){if(process.env.REP_LANES&&!process.env.REP_LANES.split(',').includes(lane))continue;
  const parity=[];for(const k of shuffle(keys))parity.push(await pages[k].evaluate(l=>globalThis.check(l),lane));assert.equal(new Set(parity).size,1,lane);
  for(const k of shuffle(keys))await run(k,lane,1000);
  let n=200;while(n<200000){let peak=0;for(const k of shuffle(keys))peak=Math.max(peak,(await run(k,lane,n)).ms);if(peak>=45)break;n=Math.min(n*2,200000);}
  const raw=Object.fromEntries(keys.map(k=>[k,[]])),orders=[];
  for(let i=0;i<blocks;i++){const order=shuffle(keys);orders.push(order);for(const k of order)raw[k].push(await run(k,lane,n));assert.equal(new Set(keys.map(k=>raw[k][i].last+":"+raw[k][i].sink)).size,1,lane);}
  results.push({name:lane,n,raw,orders,parity:JSON.parse(parity[0])});
 }
 writeFileSync(process.env.REP_REPORT,JSON.stringify({browser:process.env.BROWSER,version:browser.version(),method:"separate minified bundles and independent browser contexts; randomized paired A/A+B/B; not separate OS process guarantee",blocks,results},null,2)+"\n");
}finally{await browser.close();}

