import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';import {resolve} from 'node:path';import {writeFileSync} from 'node:fs';
const arms=process.env.WARM_ARMS?JSON.parse(process.env.WARM_ARMS):{A:process.env.PARENT_DIST,A2:process.env.PARENT_DIST,B:process.env.CANDIDATE_DIST},keys=Object.keys(arms),blocks=9,report={node:process.version,platform:process.platform,arch:process.arch,blocks,lanes:{}};
assert(arms.A&&arms.A2&&keys.length>=3);const worker=resolve('bench/bench-native-existence-guard.mjs');
const ci=(a,b)=>{const x=a.map((r,i)=>Math.log(r.ms/b[i].ms)),m=x.reduce((a,b)=>a+b,0)/x.length,sd=Math.sqrt(x.reduce((a,v)=>a+(v-m)**2,0)/(x.length-1)),h=2.306*sd/Math.sqrt(x.length);return {speedup:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)};};
for(const lane of ['legal-count','legal-list','native-replay','chessjs-replay','plain-square','perft-d3']){
 const rows=Object.fromEntries(keys.map(k=>[k,[]]));
 for(let b=0;b<blocks;b++)for(let i=0;i<keys.length;i++){const k=keys[(b+i)%keys.length],r=spawnSync(process.execPath,['--expose-gc',worker,'worker',arms[k],lane],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);rows[k].push(JSON.parse(r.stdout));}
 assert.equal(new Set(Object.values(rows).flat().map(r=>r.digest)).size,1,lane);assert.equal(new Set(Object.values(rows).flat().map(r=>r.sink)).size,1,lane);
 const candidates=Object.fromEntries(keys.filter(k=>k!=="A"&&k!=="A2").map(k=>[k,ci(rows.A,rows[k])]));report.lanes[lane]={rows,sameBinary:ci(rows.A,rows.A2),candidates,...(rows.B?{candidate:candidates.B}:{})};console.log(lane,report.lanes[lane].sameBinary,candidates);
}
writeFileSync(process.env.WARM_REPORT,JSON.stringify(report,null,2)+'\n');
