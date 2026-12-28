// Exact original public API benchmark worker, one lane per fresh process,
// no changes to public workflow or compiler source; independent A/A/B.
import assert from 'node:assert/strict';
import {fork} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {writeFileSync} from 'node:fs';
const worker=fileURLToPath(new URL('./bench-native-090-competition.mjs',import.meta.url));
const labels=['a1','a2','b'],dist={a1:process.env.PARENT_DIST??'tmp/parent-src/dist',a2:process.env.PARENT_DIST??'tmp/parent-src/dist',b:process.env.CANDIDATE_DIST??'dist'};
const lanes=['dests-mixed','dests-hot-e2','fen-render','legal-uci-list','legal-san-list'];
const blocks=9,n=20000,summary={};
const receive=(p,msg)=>new Promise((ok,fail)=>{const done=()=>{p.off('message',good);p.off('exit',bad);p.off('error',err);};const good=x=>{done();ok(x);},bad=x=>{done();fail(Error('worker exit '+x));},err=e=>{done();fail(e);};p.once('message',good);p.once('exit',bad);p.once('error',err);if(msg)p.send(msg);});
const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.306*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
for(const lane of lanes){
 const raw=Object.fromEntries(labels.map(k=>[k,[]]));
 for(let b=0;b<blocks;b++)for(let a=0;a<labels.length;a++){
  const k=labels[(a+b)%labels.length],p=fork(worker,['worker','candidate'],{env:{...process.env,NATIVE_CANDIDATE_DIST:dist[k]},stdio:['ignore','inherit','inherit','ipc']});
  try{const start=await receive(p),parity=await receive(p,{lane,n,games:[]});
   await receive(p,{sample:true});await receive(p,{sample:true});
   const samples=[];for(let s=0;s<3;s++)samples.push(await receive(p,{sample:true}));
   assert.equal(new Set(samples.map(x=>`${x.lastDigest}:${x.sink}`)).size,1,lane);
   raw[k].push({parity:parity.digest,first:start.first,ms:samples.reduce((v,x)=>v+x.ms,0),cpuMs:samples.reduce((v,x)=>v+x.cpuMs,0),sink:samples[0].sink,lastDigest:samples[0].lastDigest,samples});
  }finally{if(p.connected)p.send({stop:true});}
 }
 assert.equal(new Set(labels.flatMap(k=>raw[k].map(x=>`${x.parity}:${x.first}:${x.sink}:${x.lastDigest}`))).size,1,lane);
 const ratios=Object.fromEntries(['ms','cpuMs'].map(m=>[m,{aa:ci(raw.a1.map(x=>x[m]),raw.a2.map(x=>x[m])),ab:ci(raw.a1.map(x=>x[m]),raw.b.map(x=>x[m])),ab2:ci(raw.a2.map(x=>x[m]),raw.b.map(x=>x[m]))}]));
 summary[lane]={raw,ratios};console.log(lane,JSON.stringify(ratios));
}
writeFileSync(process.env.GUARD_REPORT??'tmp/san-token-guards.json',JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,blocks,n,samplesPerBlock:3,method:'same unchanged original public API worker, one fresh process per lane/arm/block, two warmup samples, 3 timed samples, A/A control and both A/B ratios; exact digest/sink',summary},null,2)+'\n');
