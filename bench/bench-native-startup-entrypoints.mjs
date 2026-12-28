// Exact released native entry points, end-to-end useful result, fresh processes.
import {spawnSync} from 'node:child_process';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';import {writeFileSync} from 'node:fs';
const p=resolve(process.env.PUBLISHED_NATIVE_DIST??'tmp/native-pack/node_modules/gigachess/dist');
const mods=['index.js','core.js','fast/index.js'],rows=Object.fromEntries(mods.map(m=>[m,[]]));
for(let i=0;i<12;i++)for(let j=0;j<mods.length;j++){
 const mod=mods[(i+j)%mods.length],path=pathToFileURL(resolve(p,mod)).href;
 const code='const t=performance.now();const m=await import('+JSON.stringify(path)+');const a=performance.now();const b=m.Board.fromFen();const fen=b.toFen();const n=b.legalMoves().length;const z=performance.now();if(n!==20||fen!=="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1")throw Error();console.log(JSON.stringify({importMs:a-t,firstUsefulMs:z-a,totalMs:z-t,rssMiB:process.memoryUsage().rss/1048576}))';
 const r=spawnSync(process.execPath,['--input-type=module','-e',code],{encoding:'utf8'});if(r.status)throw Error(r.stderr);rows[mod].push(JSON.parse(r.stdout));
}
const med=a=>a.sort((x,y)=>x-y).slice(5,7).reduce((s,x)=>s+x,0)/2;
const summary=Object.fromEntries(mods.map(m=>[m,Object.fromEntries(Object.keys(rows[m][0]).map(k=>[k,med(rows[m].map(r=>r[k]))]))]));
writeFileSync(process.env.STARTUP_REPORT??'tmp/native-entrypoints.json',JSON.stringify({node:process.version,arch:process.arch,platform:process.platform,rows,summary},null,2)+'\n');console.log(summary);
