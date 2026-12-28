// Fresh process imports and first use; system process launch is excluded.
import assert from "node:assert/strict";
import {performance} from "node:perf_hooks";
import {resolve} from "node:path";
import {pathToFileURL,fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
import {writeFileSync} from "node:fs";
const [mode,entry,kind]=process.argv.slice(2);
if(mode==="--worker"){
 const t=performance.now(),api=await import(entry),import_ms=performance.now()-t,t2=performance.now();
 const c=kind==="js"?new api.Chess():api.Chess.default();
 const out=kind==="js"?c.moves().sort():[...c.allDests()].map(([k,s])=>[k,[...s]]).sort((a,b)=>a[0]-b[0]);
 console.log(JSON.stringify({import_ms,first_ms:performance.now()-t2,memory:process.memoryUsage(),digest:JSON.stringify(out)}));
}else{
 const base=process.env.BASELINE_DIST;assert(base);
 const files={js:"chessjs.js",ops:"chessops/chess.js"},refs={js:"chess.js",ops:"chessops/chess"},raw={};
 for(const kind of ["js","ops"]){
  const entries={reference:refs[kind],published080:pathToFileURL(resolve(base,files[kind])).href,candidate:pathToFileURL(resolve("dist",files[kind])).href};raw[kind]={reference:[],published080:[],candidate:[]};
  for(let i=0;i<9;i++){const keys=Object.keys(entries);for(let k=0;k<3;k++){const j=keys[(i+k)%3];const p=spawnSync(process.execPath,[fileURLToPath(import.meta.url),"--worker",entries[j],kind],{encoding:"utf8"});assert.equal(p.status,0,p.stderr);raw[kind][j].push(JSON.parse(p.stdout));}}
  assert.equal(new Set(Object.values(raw[kind]).flat().map(x=>x.digest)).size,1);
 }
 writeFileSync(process.env.COLD_REPORT??"/tmp/gigachess-adapter-cold.json",JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,blocks:9,raw},null,2)+"\n");
}
