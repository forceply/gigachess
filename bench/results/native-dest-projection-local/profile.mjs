import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const {Board}=await import(pathToFileURL(resolve(process.env.PUBLISHED_NATIVE_DIST??'tmp/native-pack/node_modules/gigachess/dist','index.js')).href);
import {performance} from 'node:perf_hooks';
const p=Board.fromFen();const a=new Uint16Array(256);const square=n=>'abcdefgh'[n&7]+(1+(n>>3));
const methods={
 old:()=>{const b=new Uint16Array(256),n=p.legalMovesFromInto(12,b);return [...new Set(Array.from(b.subarray(0,n),w=>square((w>>>6)&63)))].sort()},
 reuse:()=>{const n=p.legalMovesFromInto(12,a);return [...new Set(Array.from(a.subarray(0,n),w=>square((w>>>6)&63)))].sort()},
 masks:()=>{const n=p.legalMovesFromInto(12,a);let lo=0,hi=0;for(let i=0;i<n;i++){const to=(a[i]>>>6)&63;if(to<32)lo|=1<<to;else hi|=1<<(to-32)}return [lo,hi]},
 words:()=>p.legalMovesFromInto(12,a),
 norm:()=>[square(20),square(28)].sort()
};
for(const [k,f] of Object.entries(methods)){let sink=0;for(let i=0;i<100000;i++)sink+=f()?.length??1;let t=performance.now();for(let i=0;i<1000000;i++)sink+=f()?.length??1;console.log(k,performance.now()-t,sink)}
