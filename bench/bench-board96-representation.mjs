import assert from "node:assert/strict";
import {fork} from "node:child_process";
import {resolve} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {writeFileSync} from "node:fs";
import {names,workflows,normalize,time} from "./board96-representation-workloads.mjs";
const arms=JSON.parse(process.env.REP_ARMS),keys=Object.keys(arms),blocks=12;
let seed=0x837176ab;const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
if(process.argv[2]==="worker"){
 const N=await import(pathToFileURL(resolve(arms[process.argv[3]],"index.js")).href),f=await workflows(N);
 process.send({ready:true});process.on("message",m=>{if(m.stop)process.exit(0);if(m.parity){process.send(JSON.stringify(Array.from({length:96},(_,i)=>normalize(f[m.lane](i)))));return;}const c=process.cpuUsage(),r=time(f[m.lane],m.n),u=process.cpuUsage(c);process.send({...r,cpuMs:(u.user+u.system)/1000,rss:process.memoryUsage().rss});});
}else{
 const workers={},results=[],recv=(p,m)=>new Promise((ok,fail)=>{const yes=x=>{p.off("exit",no);ok(x)},no=x=>{p.off("message",yes);fail(Error("exit "+x))};p.once("message",yes);p.once("exit",no);if(m)p.send(m);});
 try{
  for(const k of shuffle(keys)){workers[k]=fork(fileURLToPath(import.meta.url),["worker",k],{stdio:["ignore","inherit","inherit","ipc"]});await recv(workers[k]);}
  for(const lane of names){if(process.env.REP_LANES&&!process.env.REP_LANES.split(',').includes(lane))continue;const parity=[];for(const k of shuffle(keys))parity.push(await recv(workers[k],{lane,parity:true}));assert.equal(new Set(parity).size,1,lane);
   for(const k of shuffle(keys))await recv(workers[k],{lane,n:1000});
   let n=200;while(n<200000){let peak=0;for(const k of shuffle(keys))peak=Math.max(peak,(await recv(workers[k],{lane,n})).ms);if(peak>=35)break;n=Math.min(n*2,200000);}
   const raw=Object.fromEntries(keys.map(k=>[k,[]])),orders=[];
   for(let i=0;i<blocks;i++){const order=shuffle(keys);orders.push(order);for(const k of order)raw[k].push(await recv(workers[k],{lane,n}));assert.equal(new Set(keys.map(k=>raw[k][i].last+":"+raw[k][i].sink)).size,1,lane);}
   results.push({name:lane,n,raw,orders,parity:JSON.parse(parity[0])});
  }
 }finally{for(const p of Object.values(workers))if(p.connected)p.send({stop:true});}
 writeFileSync(process.env.REP_REPORT,JSON.stringify({node:process.version,arch:process.arch,blocks,results},null,2)+"\n");
}

