#!/usr/bin/env node
// Actual browser ESM artifact sizes, using the public export map. No stubs or
// fabricated fallback. Dynamic-only lazy chunks are reported separately.
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';
const args=process.argv.slice(2),at=args.indexOf('--entry'),entry=at<0?'core':args[at+1],ci=args.includes('--ci');
if(args.includes('--help')||args.includes('-h')){console.log('Usage: node bench/bench-bundle.mjs [--entry core|all|pgn|chess960] [--ci]\nMeasures actual static browser ESM graph and optional dynamic chunks; legacy numeric gate is enforced only with --ci.');process.exit(0);}
const names={core:'gigachess/core',all:'gigachess',pgn:'gigachess/pgn',chess960:'gigachess/chess960'};assert(names[entry],'unknown entry');
const manifest=JSON.parse(readFileSync('package.json','utf8'));assert.equal(manifest.sideEffects,false);assert(manifest.exports);
async function measure(specifier){
 const r=await build({stdin:{contents:`export * from ${JSON.stringify(specifier)};`,resolveDir:process.cwd(),sourcefile:'bundle-entry.mjs'},bundle:true,splitting:true,write:false,format:'esm',platform:'browser',target:'es2022',minify:true,outdir:'tmp/actual-bundle-measurement',metafile:true,logLevel:'silent'});
 const outputs=Object.entries(r.metafile.outputs).filter(([p])=>p.endsWith('.js'));const byName=new Map(r.outputFiles.map(f=>[f.path.replaceAll('\\','/').split('/').at(-1),f.contents]));
 const staticFiles=new Set();const root=outputs.find(([,m])=>m.entryPoint==='bundle-entry.mjs')??outputs.find(([,m])=>m.entryPoint?.endsWith('bundle-entry.mjs'));assert(root,'missing static bundle entry');const graph=new Map(outputs);function walk(p){if(staticFiles.has(p))return;staticFiles.add(p);const m=graph.get(p);assert(m,`missing static import ${p}`);for(const x of m.imports)if(!x.external&&x.kind!=='dynamic-import')walk(x.path);}
 walk(root[0]);const sums=files=>files.reduce((a,[p])=>{const data=byName.get(p.replaceAll('\\','/').split('/').at(-1));assert(data);return {bytes:a.bytes+data.length,gzip:a.gzip+gzipSync(data).length};},{bytes:0,gzip:0});
 const initial=outputs.filter(([p])=>staticFiles.has(p)),lazy=outputs.filter(([p])=>!staticFiles.has(p));return {initial:sums(initial),lazy:sums(lazy),initialFiles:initial.length,lazyFiles:lazy.length,initialInputs:[...new Set(initial.flatMap(([,m])=>Object.keys(m.inputs)))].sort()};
}
const peer=await measure('chessops'),actual=await measure(names[entry]);const ratio=actual.initial.gzip/peer.initial.gzip;const report={entry,native:actual,peer,ratio,method:'esbuild browser condition, real static imports; gzip sum per static chunk; dynamic-only chunks separate'};
console.log(JSON.stringify(report,null,2));if(entry==='core')assert(!actual.initialInputs.some(p=>/(^|\/)pgn\.js$/.test(p)),'core must not load PGN');
const limit=entry==='core'?0.70:entry==='all'?1.10:null;if(limit!==null){const pass=ratio<=limit;console.log(`Historical static gzip ratio budget ${limit}: ${pass?'PASS':'UNMET (actual measurement)'}`);if(ci&&!pass)process.exitCode=1;}
