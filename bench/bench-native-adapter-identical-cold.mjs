// Exact same useful first output in a new process, import + first useful work.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const [mode,uri,kind,arm]=process.argv.slice(2);
if(mode==='worker'){
 const t=performance.now(),api=await import(uri),importMs=performance.now()-t;
 const t1=performance.now();let out;
 if(arm==='native'){
  const p=api.Board.fromFen();
  if(kind==='js')out=Array.from(p.legalMoves(),w=>p.toSan(w)).sort();
  else {const masks=new Uint32Array(128);api.legalDestinationsInto(p,masks);out=[];api.forEachSquare(p.colorMask(p.turn),o=>{const ds=[];api.forEachSquare({lo:masks[2*o],hi:masks[2*o+1]},x=>ds.push(x));out.push([o,ds])});}
 }else if(kind==='js')out=new api.Chess().moves().sort();
 else out=[...api.Chess.default().allDests()].map(([o,s])=>[o,[...s]]).sort((a,b)=>a[0]-b[0]);
 const firstMs=performance.now()-t1;
 console.log(JSON.stringify({importMs,firstMs,totalMs:importMs+firstMs,digest:JSON.stringify(out),memory:process.memoryUsage(),peakRss:process.resourceUsage().maxRSS}));
}else{
 const root=resolve(process.env.CANDIDATE_DIST??'dist'),file=p=>pathToFileURL(resolve(p)).href;
 const ops=process.env.CHESSOPS_REFERENCE_DIST?file(resolve(process.env.CHESSOPS_REFERENCE_DIST,'chess.js')):'chessops/chess';
 const blocks=9,result=[],kinds=process.env.COLD_OPS_ONLY==='1'?['ops']:['js','ops'];
 const ci=(a,b)=>{const x=a.map((v,i)=>Math.log(v/b[i])),m=x.reduce((s,v)=>s+v,0)/x.length,sd=Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/(x.length-1)),h=2.306*sd/Math.sqrt(x.length);return {ratio:Math.exp(m),low:Math.exp(m-h),high:Math.exp(m+h)}};
 for(const k of kinds){
  const entries={reference:k==='js'?'chess.js':ops,adapter:file(resolve(root,k==='js'?'chessjs.js':'chessops/chess.js')),native:file(resolve(root,'index.js'))},labels=Object.keys(entries),raw=Object.fromEntries(labels.map(k=>[k,[]]));
  for(let i=0;i<blocks;i++)for(let j=0;j<labels.length;j++){const a=labels[(i+j)%labels.length],r=spawnSync(process.execPath,[fileURLToPath(import.meta.url),'worker',entries[a],k,a],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);raw[a].push(JSON.parse(r.stdout));}
  assert.equal(new Set(Object.values(raw).flat().map(r=>r.digest)).size,1);
  const t=k=>raw[k].map(x=>x.totalMs);
  const ratios={native_vs_reference:ci(t('reference'),t('native')),adapter_vs_reference:ci(t('reference'),t('adapter')),native_vs_adapter:ci(t('adapter'),t('native'))};
  result.push({name:k==='js'?'chessjs/cold-first-san-list':'chessops/cold-first-all-dests',status:'matched',raw,ratios});console.log(k,ratios);
 }
 writeFileSync(process.env.COLD_REPORT??'tmp/native-adapter-identical-cold.json',JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,blocks,scope:'new process module import + first complete useful normalized output, excluding process launch; native root entry; no hidden lazy first-use work excluded',versions:{chessjs:'1.4.0',chessops:process.env.CHESSOPS_REFERENCE_DIST?'0.15.2':'0.15.1'},result},null,2)+'\n');
}
