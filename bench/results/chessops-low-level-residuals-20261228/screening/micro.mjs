import {fork} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {performance} from 'node:perf_hooks';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const lane=process.argv[2]??'size';
const root=process.cwd();
const refs={base:resolve(root,'base-dist/chessops/squareSet.js'),duplicate:resolve(root,'base-dist/chessops/squareSet.js'),ref:resolve(root,'node_modules/chessops/dist/squareSet.js')};
const variantNames=process.env.VARIANTS?.split(',')??({size:['size-fused-int32','size-fused-add','size-two-int32','size-byte-table'],rbit64:['rbit-mask-before','rbit-xor-swap','rbit-byte-swap','rbit-parallel'],minus64:['minus-signed-result','minus-signflip','minus-borrow'],reversed:['reversed-clear-first','reversed-clear-first-clz']}[lane]);
const arms=['base','duplicate','ref',...variantNames];
const paths={...refs,...Object.fromEntries(variantNames.map(n=>[n,resolve(root,'variants',n,'chessops/squareSet.js')]))};
const reps=+(process.env.REPS??9),data=process.env.DATASET??'legacy';
const count=data==='legacy'?64:1024;
const words=Array.from({length:count},(_,i)=>[(Math.imul(0x9e3779b9,i+1)|0),(Math.imul(0x811c9dc5,i+3)|0)]);
if(data!=='legacy'){let state=0x53b63597;const next=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state|0;};for(let i=0;i<count;i++){const a=next(),b=next();words[i]=i%5===0?[a&b&next(),b&next()]:i%5===1?[a|b,b|next()]:i%5===2?[0,b]:i%5===3?[a,0]:[a,b];}}
const n=+(process.env.ITER??(lane==='reversed'?50000:4000000));
if(process.argv[3]==='worker'){
 const path=paths[process.argv[4]],{SquareSet}=await import(pathToFileURL(path).href);
 const sets=words.map(([l,h])=>new SquareSet(l,h));
 const f=lane==='size'?i=>sets[i&(count-1)].size():lane==='rbit64'?i=>sets[i&(count-1)].rbit64():lane==='minus64'?i=>sets[i&(count-1)].minus64(sets[(i+17)&(count-1)]):i=>[...sets[i&(count-1)].reversed()];
 const parity=Array.from({length:count},(_,i)=>{const x=f(i);return typeof x==='number'||Array.isArray(x)?x:[x.lo,x.hi]});
 const hash=createHash('sha256').update(JSON.stringify(parity)).digest('hex');process.send({hash});
 process.on('message',m=>{
  if(m.stop)process.exit(0);
  let sink=0;
  const cpu=process.cpuUsage(),t=performance.now();
  for(let i=0;i<n;i++){const x=f(i);sink+=typeof x==='number'?x:Array.isArray(x)?x.length:x.lo+x.hi;}
  const ms=performance.now()-t,c=process.cpuUsage(cpu);process.send({ms,cpuMs:(c.user+c.system)/1000,sink});
 });
}else{
 const workers=[],rows={};const receive=(p,m)=>new Promise((ok,bad)=>{const good=x=>{p.off('exit',fail);ok(x)};const fail=x=>{p.off('message',good);bad(Error('worker exit '+x))};p.once('message',good);p.once('exit',fail);if(m)p.send(m);});
 try{
  let hash;
  for(const arm of arms){const p=fork(fileURLToPath(import.meta.url),[lane,'worker',arm],{stdio:['ignore','inherit','inherit','ipc']});workers.push(p);const h=await receive(p);hash??=h.hash;assert.equal(h.hash,hash,arm);rows[arm]=[]}
  for(let i=-3;i<reps;i++){const sinks=[];for(let j=0;j<arms.length;j++){const k=(i+j+arms.length)%arms.length;const x=await receive(workers[k],{run:true});sinks.push(x.sink);if(i>=0)rows[arms[k]].push(x)}assert.equal(new Set(sinks).size,1)}
  const med=(a)=>[...a].sort((a,b)=>a-b)[a.length>>1];
  const summary=Object.fromEntries(arms.map(k=>{const m=med(rows[k].map(x=>x.ms)),cpu=med(rows[k].map(x=>x.cpuMs));return [k,{medianMs:m,medianCpuMs:cpu,vsBase:med(rows.base.map(x=>x.ms))/m,vsRef:med(rows.ref.map(x=>x.ms))/m}]}));
  console.log(lane,data,JSON.stringify(summary)); writeFileSync(process.env.REPORT??'micro-'+lane+'-'+data+'.json',JSON.stringify({lane,data,hash,n,reps,node:process.version,platform:process.platform,arch:process.arch,summary,rows},null,2));
 }finally{for(const p of workers)if(p.connected)p.send({stop:true})}
}
