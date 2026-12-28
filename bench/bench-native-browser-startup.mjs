import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
const pw=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href:'playwright');
const arms={released:resolve(process.env.RELEASE_DIST??'tmp/native-pack/node_modules/gigachess/dist'),parent:resolve(process.env.PARENT_DIST??'tmp/parent-src/dist'),candidate:resolve('dist')},keys=Object.keys(arms);
const entries=['index.js','core.js','fast/index.js'],blocks=9;
const server=createServer(async(req,res)=>{
 try {
  const url=new URL(req.url,'http://127.0.0.1');
  res.setHeader('Cache-Control','no-store');if(url.pathname==='/'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><meta charset="utf-8"><title>native startup</title>');return}
  const [,key,...parts]=url.pathname.split('/'),root=arms[key];if(!root)throw Error();
  const path=resolve(root,...parts);if(!path.startsWith(root+sep)||!path.endsWith('.js'))throw Error();
  res.setHeader('Content-Type','text/javascript');res.end(await readFile(path));
 }catch{res.statusCode=404;res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port,browserName=process.env.BROWSER??'chromium',browser=await pw[browserName].launch({headless:true});
const rows=Object.fromEntries(entries.map(e=>[e,Object.fromEntries(keys.map(k=>[k,[]]))]));
try{
 for(let b=0;b<blocks;b++)for(let e=0;e<entries.length;e++)for(let a=0;a<keys.length;a++){
  const key=keys[(a+b+e)%keys.length],entry=entries[(e+b)%entries.length],context=await browser.newContext(),page=await context.newPage();
  try{
   await page.goto(origin);
   const result=await page.evaluate(async path=>{
    const t=performance.now(),m=await import(path),a=performance.now(),b=m.Board.fromFen(),p=m.Board.fromFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1'),w=b.parseSan('e4'),out=[b.toFen(),Array.from(b.legalMoves()),p.toFen(),Array.from(p.legalMoves()),w],z=performance.now();
    const rr=performance.getEntriesByType('resource');return {importMs:a-t,firstMs:z-a,totalMs:z-t,out,requests:rr.length,decodedBytes:rr.reduce((n,x)=>n+x.decodedBodySize,0)};
   },origin+'/'+key+'/'+entry);
   const {out,...other}=result;rows[entry][key].push({...other,digest:createHash('sha256').update(JSON.stringify(out)).digest('hex')});
  }finally{await context.close()}
 }
 const median=x=>[...x].sort((a,b)=>a-b)[Math.floor(x.length/2)];
 for(const e of entries)assert.equal(new Set(keys.flatMap(k=>rows[e][k].map(x=>x.digest))).size,1,e);
 const summary=Object.fromEntries(entries.map(e=>[e,Object.fromEntries(keys.map(k=>[k,Object.fromEntries(['importMs','firstMs','totalMs','requests','decodedBytes'].map(m=>[m,median(rows[e][k].map(x=>x[m]))]))]))]));
 await writeFile(process.env.BROWSER_STARTUP_REPORT??'tmp/browser-startup.json',JSON.stringify({browser:browserName,version:browser.version(),method:'fresh context, no-store, loopback served real package ESM; actual import+two validated boards, legal lists, FEN and SAN; not a real network latency claim',blocks,rows,summary},null,2)+'\n');console.log(summary);
}finally{await browser.close();server.close();}
