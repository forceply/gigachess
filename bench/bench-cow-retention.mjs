import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {resolve} from "node:path";
import {pathToFileURL,fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {writeFileSync} from "node:fs";
const sha=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex"),N=Number(process.env.COW_RETAINED??30000);
if(process.argv[2]==="worker"){
 const path=process.argv[3],mode=process.argv[4],{Board96,ensureMagicTablesLoaded,ensureZobristLoaded}=await import(pathToFileURL(resolve(path,"index.js")).href);
 await Promise.all([ensureMagicTablesLoaded(),ensureZobristLoaded()]);
 const p=Board96.fromFen(),e4=p.parseSan("e4");assert(e4!==null);global.gc();const before=process.memoryUsage(),boards=[];
 let t=performance.now();for(let i=0;i<N;i++)boards.push(mode==="clone"?p.clone():Board96.fromFen());const createMs=performance.now()-t;global.gc();
 const afterCreate=process.memoryUsage(),digestBefore=sha(boards.map(b=>[b.turn,b.zobristHex()]));t=performance.now();
 for(const b of boards)b.playTrusted(e4);const mutateMs=performance.now()-t;global.gc();
 const afterMutate=process.memoryUsage(),digestAfter=sha(boards.map(b=>[b.turn,b.zobristHex()]));
 assert.equal(p.toFen(),Board96.fromFen().toFen());console.log(JSON.stringify({N,mode,createMs,mutateMs,before,afterCreate,afterMutate,digestBefore,digestAfter}));
}else{
 const arms=JSON.parse(process.env.COW_RETAIN_ARMS),keys=Object.keys(arms),rows={};
 for(const mode of ["clone","default"]){const out=Object.fromEntries(keys.map(k=>[k,[]]));for(let i=0;i<7;i++)for(let j=0;j<keys.length;j++){const k=keys[(i+j)%keys.length],r=spawnSync(process.execPath,["--expose-gc",fileURLToPath(import.meta.url),"worker",arms[k],mode],{encoding:"utf8"});assert.equal(r.status,0,r.stderr);out[k].push(JSON.parse(r.stdout));}assert.equal(new Set(Object.values(out).flat().map(x=>x.digestBefore+x.digestAfter)).size,1);rows[mode]=out;}
 writeFileSync(process.env.COW_RETAIN_REPORT,JSON.stringify({node:process.version,N,rows},null,2)+"\n");
}

