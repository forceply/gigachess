import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
if(process.argv[2]==='worker'){
 const kind=process.argv[3],path=process.argv[4],t=performance.now();
 const {SquareSet}=await import(path),afterImport=performance.now();
 const s=SquareSet.fromRank(7).union(SquareSet.fromSquare(0));
 const base=[[...s],s.size(),[...s.rbit64()]];
 assert.equal(s.size(),9);
 let out=base;
 if(kind==='reverse')out=[base,[...s.reversed()]];
 if(kind==='first-reverse'){const iter=s.reversed()[Symbol.iterator]();out=[base,iter.next(),iter.return()];}
 const after=performance.now();
 console.log(JSON.stringify({import:afterImport-t,useful:after-afterImport,total:after-t,digest:hash(out),rss:process.memoryUsage().rss}));
}else{
 const arms=JSON.parse(process.env.COLD_REVERSE_ARMS),labels=Object.keys(arms),blocks=Number(process.env.COLD_REVERSE_BLOCKS??24),path=fileURLToPath(import.meta.url);
 const report={node:process.version,arch:process.arch,platform:process.platform,blocks,arms,results:{}};
 function ci(a,b){const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,z)=>s+z,0)/x.length,sd=Math.sqrt(x.reduce((s,z)=>s+(z-m)**2,0)/(x.length-1)),e=2.069*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-e),high:Math.exp(m+e)}}
 for(const kind of ['normal','reverse','first-reverse']){
 const rows=Object.fromEntries(labels.map(x=>[x,[]])),orders=[];
 for(let b=0;b<blocks;b++){
   const order=labels.map((_,i)=>labels[(b+i)%labels.length]);orders.push(order);
   for(const l of order){
    const url=pathToFileURL(resolve(arms[l])).href;
    const r=spawnSync(process.execPath,[path,'worker',kind,url],{encoding:'utf8'});
    assert.equal(r.status,0,r.stderr);
    rows[l].push(JSON.parse(r.stdout));
   }
 }
 assert.equal(new Set(Object.values(rows).flat().map(r=>r.digest)).size,1,'actual useful output');
 const base=rows.v3.map((r,i)=>Math.sqrt(r.total*rows.v3dup[i].total));
 const comparisons=Object.fromEntries(labels.map(l=>[l,ci(base,rows[l].map(r=>r.total))]));
 const duplicate=ci(rows.v3.map(r=>r.total),rows.v3dup.map(r=>r.total));
 report.results[kind]={rows,orders,comparisons,duplicate};
 console.log(kind,comparisons,duplicate);
 }
 writeFileSync(process.env.COLD_REVERSE_REPORT,JSON.stringify(report,null,2)+'\n');
}
