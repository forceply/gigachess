import assert from 'node:assert/strict';import {performance} from 'node:perf_hooks';import {fork} from 'node:child_process';import {pathToFileURL,fileURLToPath} from 'node:url';import {resolve} from 'node:path';import {writeFileSync} from 'node:fs';
const root=resolve(process.env.NATIVE_PACK_DIR??'tmp/native-pack/node_modules'),pub=resolve(root,'gigachess/dist/chessops/squareSet.js'),ref=resolve(root,'chessops/dist/squareSet.js'),cand=resolve(process.env.CANDIDATE_DIST??'dist','chessops/squareSet.js');
const paths={published:pub,candidate:cand,chessops:ref},arms=Object.keys(paths),lanes=process.env.SQUARE_LANES?.split(',')??['size','minus64','rbit64','reversed'];
function ci(a,b){const v=a.map((x,i)=>Math.log(x.ms/b[i].ms)),m=v.reduce((s,x)=>s+x,0)/v.length,h=2.201*Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/(v.length-1))/Math.sqrt(v.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}}
if(process.argv[2]==='worker'){
 const {SquareSet}=await import(pathToFileURL(paths[process.argv[3]]).href);
 const sets=Array.from({length:64},(_,i)=>new SquareSet((0x9e3779b9*(i+1))|0,(0x811c9dc5*(i+3))|0));let f,n;
 process.send('ready');process.on('message',m=>{if(m.stop)process.exit(0);if(m.lane){n=m.lane==='reversed'?25000:2000000;f=m.lane==='size'?i=>sets[i&63].size():m.lane==='minus64'?i=>sets[i&63].minus64(sets[(i+17)&63]):m.lane==='rbit64'?i=>sets[i&63].rbit64():i=>[...sets[i&63].reversed()];process.send({parity:Array.from({length:64},(_,i)=>f(i))});return}
 let sink=0;const t=performance.now();for(let i=0;i<n;i++){const x=f(i);sink+=typeof x==='number'?x:Array.isArray(x)?x.length:x.lo+x.hi;}process.send({ms:performance.now()-t,sink});});
}else{
 const workers=[],rows=[];const receive=(p,m)=>new Promise((ok,fail)=>{const good=x=>{p.off('exit',bad);ok(x)},bad=x=>{p.off('message',good);fail(Error('exit '+x))};p.once('message',good);p.once('exit',bad);if(m)p.send(m)});
 try{for(const k of arms){const p=fork(fileURLToPath(import.meta.url),['worker',k],{stdio:['ignore','inherit','inherit','ipc']});workers.push(p);await receive(p);}
 for(const lane of lanes){const parity=await Promise.all(workers.map(p=>receive(p,{lane})));assert.deepEqual(parity[0].parity,parity[1].parity);assert.deepEqual(JSON.stringify(parity[0]),JSON.stringify(parity[2]));const raw=Object.fromEntries(arms.map(k=>[k,[]]));for(let i=-3;i<12;i++){const out=[];for(let j=0;j<3;j++){const k=(i+j+3)%3,x=await receive(workers[k],{sample:true});out.push(x.sink);if(i>=0)raw[arms[k]].push(x)}assert.equal(new Set(out).size,1)}const ratios={candidateVsPublished:ci(raw.published,raw.candidate),candidateVsChessops:ci(raw.chessops,raw.candidate),publishedVsChessops:ci(raw.chessops,raw.published)};rows.push({lane,raw,ratios});console.log(lane,ratios);}
 }finally{for(const p of workers)if(p.connected)p.send({stop:true})}
 writeFileSync(process.env.SQUARE_REPORT??'tmp/adapter-square-set.json',JSON.stringify({node:process.version,arch:process.arch,platform:process.platform,rows},null,2)+'\n');
}
