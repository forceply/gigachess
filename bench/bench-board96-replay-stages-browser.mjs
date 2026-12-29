import assert from "node:assert/strict";import {resolve} from "node:path";import {pathToFileURL} from "node:url";import {writeFileSync,readFileSync} from "node:fs";import {createHash} from "node:crypto";import {build} from "esbuild";import {names} from "./board96-replay-stage-workloads.mjs";
const sha=x=>createHash("sha256").update(x).digest("hex"),root=process.env.PEER_ROOT??"tmp/native-pack/node_modules",{Chess:R}=await import(pathToFileURL(resolve(root,"chess.js/dist/esm/chess.js")).href),corpus=readFileSync(new URL("./compact-core/real-256.pgn",import.meta.url),"utf8");
const all=corpus.split(/(?=^\[Event ")/m).filter(t=>t.trim()).slice(0,256).map(text=>{const p=new R();p.loadPgn(text);return p.history()}).filter(g=>g.length);assert.equal(all.length,256);
const games=all.filter((_,i)=>i%4===0);assert.equal(games.length,64);
const pw=await import(pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href),browser=await pw[process.env.BROWSER].launch({headless:true}),arms=JSON.parse(process.env.REPLAY_ARMS),keys=Object.keys(arms),pages={},bundles={},results=[],blocks=12;
let seed=0x387ac168;const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
try{
 for(const k of shuffle(keys)){
  const path=resolve(arms[k],"index.js");
  bundles[path]??=(await build({stdin:{contents:"import * as N from "+JSON.stringify(path)+"; import {create,measure} from "+JSON.stringify(resolve("bench/board96-replay-stage-workloads.mjs"))+"; globalThis.prepare=async(games)=>{const f=await create(N,games);globalThis.measure=(l,n)=>measure(f[l],n);};",resolveDir:process.cwd()},bundle:true,write:false,minify:true,platform:"browser",format:"iife",target:"es2020"})).outputFiles[0].text;
  const context=await browser.newContext(),page=await context.newPage();await page.setContent("<!doctype html><title>Native real replay stages</title>");await page.addScriptTag({content:bundles[path]});await page.evaluate(g=>globalThis.prepare(g),games);pages[k]=page;
 }
 const run=async(k,lane,n)=>{const r=await pages[k].evaluate(([l,n])=>globalThis.measure(l,n),[lane,n]);return {ms:r.ms,sink:r.sink,digest:sha(r.output)};};
 for(const lane of names){if(process.env.STAGE_LANES&&!process.env.STAGE_LANES.split(',').includes(lane))continue;
  const parity=[];for(const k of shuffle(keys))parity.push(await run(k,lane,games.length));assert.equal(new Set(parity.map(r=>r.digest)).size,1,lane);
  let n=64;while(n<65536){let min=Infinity;for(const k of shuffle(keys))min=Math.min(min,(await run(k,lane,n)).ms);if(min>=35)break;n*=2;}
  const raw=Object.fromEntries(keys.map(k=>[k,[]])),orders=[];
  for(let i=0;i<blocks;i++){const order=shuffle(keys);orders.push(order);for(const k of order)raw[k].push(await run(k,lane,n));assert.equal(new Set(keys.map(k=>raw[k][i].digest+":"+raw[k][i].sink)).size,1,lane);assert(keys.every(k=>raw[k][i].ms>0),lane+' timer resolution');}
  results.push({name:lane,n,raw,orders,parity:parity[0].digest});console.log(lane,n,parity[0].digest);
 }
 writeFileSync(process.env.REPLAY_REPORT,JSON.stringify({browser:process.env.BROWSER,version:browser.version(),method:"Separate own-source minified bundles and independent browser contexts; randomized paired A/A B/B C/C; no debugger; stage decomposition and complete endpoint/history/convert workloads; exact CC0 every fourth of 256, input preparation outside warm",blocks,corpusSha256:sha(corpus),games:games.length,plies:games.reduce((a,g)=>a+g.length,0),results},null,2)+"\n");
}finally{await browser.close();}

