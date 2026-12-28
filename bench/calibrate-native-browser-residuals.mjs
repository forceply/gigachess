// Independent real ESM contexts, released A/A2 and candidate B/C duplicate arms.
// Complete output parity and matched warm real API workloads.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
const pw=await import(pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href);
const arms={A:resolve('tmp/native-pack/node_modules/gigachess/dist'),A2:resolve('tmp/calibration/A2'),B:resolve('dist'),C:resolve('tmp/calibration/C')},keys=Object.keys(arms),blocks=12;
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const server=createServer(async(req,res)=>{try{const url=new URL(req.url,'http://127.0.0.1');res.setHeader('Cache-Control','no-store');if(url.pathname==='/'){res.setHeader('Content-Type','text/html');return res.end('<!doctype html><title>isolated calibration</title>')}const [,key,...parts]=url.pathname.split('/'),root=arms[key];if(!root)throw Error();const path=resolve(root,...parts);if(!path.startsWith(root+sep)||!path.endsWith('.js'))throw Error();res.setHeader('Content-Type','text/javascript');res.end(await readFile(path));}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port,browserName=process.env.BROWSER??'chromium',browser=await pw[browserName].launch({headless:true}),result=[];
const ci=(a,b)=>{const v=a.map((x,i)=>Math.log(x.ms/b[i].ms)),m=v.reduce((s,x)=>s+x,0)/v.length,h=2.201*Math.sqrt(v.reduce((s,x)=>s+(x-m)**2,0)/(v.length-1))/Math.sqrt(v.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
try{
 for(const lane of ['fen','default-dest-count','hot-dests']){
  const pages=[],contexts=[],parity=[],raw=Object.fromEntries(keys.map(k=>[k,[]])),orders=[];
  try{
   for(const k of keys){const context=await browser.newContext(),page=await context.newPage();contexts.push(context);pages.push(page);await page.goto(origin);
    const data=await page.evaluate(async({path,lane})=>{
      const {Chess:Js}=await import(path+'/chessjs.js'),{Chess:Ops}=await import(path+'/chessops/chess.js'),fens=['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1'],state=Ops.default(),fn=lane==='fen'?i=>new Js(fens[i%2]).fen():lane==='default-dest-count'?()=>Ops.default().dests(12).size():i=>state.dests(i&63),norm=x=>typeof x==='number'||typeof x==='string'?x:[...x];
      globalThis.sample=n=>{let last,sink=0;const t=performance.now();for(let i=0;i<n;i++){last=fn(i);sink+=typeof last==='number'?last:typeof last==='string'?last.length:1;}return {ms:performance.now()-t,sink,last:norm(last)}};
      return Array.from({length:128},(_,i)=>norm(fn(i)));
    },{path:origin+'/'+k,lane});parity.push(sha(data));
   }
   assert.equal(new Set(parity).size,1);
   let n=2000;for(let r=0;r<6;r++){const values=[];for(const p of pages)values.push(await p.evaluate(n=>globalThis.sample(n),n));if(Math.min(...values.map(x=>x.ms))>=50||r===5)break;n*=3}
   for(let i=-4;i<blocks;i++){const order=keys.map((_,j)=>(j+i+4)%4);if(i>=0)orders.push(order.map(j=>keys[j]));const out=[];for(const j of order){const x=await pages[j].evaluate(n=>globalThis.sample(n),n);out.push(x);if(i>=0)raw[keys[j]].push(x)}assert.equal(new Set(out.map(x=>sha([x.sink,x.last]))).size,1);}
   const ratios={A2_vs_A:ci(raw.A,raw.A2),B_vs_A:ci(raw.A,raw.B),B_vs_A2:ci(raw.A2,raw.B),C_vs_B:ci(raw.B,raw.C),C_vs_A:ci(raw.A,raw.C)};
   result.push({lane,n,parity:parity[0],orders,raw,ratios});console.log(lane,ratios);
  }finally{for(const c of contexts)await c.close()}
 }
 await writeFile(process.env.BROWSER_CALIBRATION_REPORT??'tmp/browser-residuals.json',JSON.stringify({browser:browserName,version:browser.version(),blocks,result},null,2)+'\n')
}finally{await browser.close();server.close()}
