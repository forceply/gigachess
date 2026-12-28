// Screening only. Operates on a detached, throwaway candidate source tree.
import assert from 'node:assert/strict';import {readFileSync,writeFileSync} from 'node:fs';import {resolve} from 'node:path';
const root=resolve(process.argv[2]),mode=process.argv[3],p=resolve(root,'src/nativeBoard96.ts');assert(root.endsWith('candidate-src'));
let s=readFileSync(p,'utf8');
const old='this.words=source?new Uint32Array(source):new Uint32Array(24);';
assert(s.includes(old));
if(mode==='iterator'){}
else if(mode==='copy-set')s=s.replace(old,'const w=new Uint32Array(24);if(source)w.set(source);this.words=w;');
else{
 assert(['adopt-typed','adopt-slice','adopt-buffer'].includes(mode));
 s=s.replace(old,'this.words=source??new Uint32Array(24);');
 const copy=x=>mode==='adopt-typed'?('new Uint32Array('+x+')'):mode==='adopt-slice'?(x+'.slice()'):('new Uint32Array('+x+'.buffer.slice('+x+'.byteOffset,'+x+'.byteOffset+'+x+'.byteLength))');
 assert(s.includes('new Board96(startWords)')&&s.includes('new Board96(this.words)'));
 s=s.replace('new Board96(startWords)','new Board96('+copy('startWords')+')').replace('new Board96(this.words)','new Board96('+copy('this.words')+')');
}
writeFileSync(p,s);
