// Node's heavy public ESM entries share one runtime rather than repeatedly
// resolving the source graph. Keep independent lightweight chessops value
// entrypoints small (and share those exact live exports with the runtime).
// Browser/default resolution retains the ordinary tree-shakable modules;
// /fast retains its documented independent bundle and lazy table caches.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname,relative,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
const manifest=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'));
const light=new Set(['./chessops/squareSet','./chessops/types','./chessops/util']);
const experiment=process.env.COLD_NODE_LAYOUT_EXPERIMENT;
if(experiment!==undefined&&experiment!=='readable')throw Error('unsupported Node layout experiment');
const output=resolve(experiment==='readable'?'dist/node-readable':'dist/node'),external=new Map(),heavy=[];
let entrySource='';
const options={bundle:true,minify:experiment!=='readable',format:'esm',platform:'neutral',target:'es2022'};
for(const [name,entry] of Object.entries(manifest.exports)){
  if(name==='./fast')continue;
  const {node,default:source}=entry.import;
  if(!node?.startsWith('./dist/node/')||!source?.startsWith('./dist/'))throw Error('invalid Node ESM export '+name);
  const dest=node.slice('./dist/node/'.length),path=resolve(source);
  if(light.has(name)){
    external.set(path,dest);
    await build({...options,entryPoints:[path],outfile:resolve(output,dest)});
    continue;
  }
  // The compiled source's real ESM names are the authority. These modules
  // have synchronous evaluation but do not prewarm lazy hash/sliding blobs.
  const names=Object.keys(await import(pathToFileURL(path)));
  const aliases=names.map(n=>[n,'m'+heavy.length+'_'+n]);
  if(names.some(n=>!/^[A-Za-z_$][\w$]*$/.test(n)))throw Error('unsupported named export');
  entrySource+='export {'+aliases.map(([n,a])=>n+' as '+a).join(',')+'} from '+JSON.stringify(source)+';\n';
  heavy.push({dest,aliases});
}
await build({...options,
  stdin:{contents:entrySource,resolveDir:process.cwd(),sourcefile:'node-runtime-entry.mjs'},
  splitting:true,outdir:output,entryNames:'engine',chunkNames:'shared/[name]-[hash]',
  plugins:[{name:'shared-light-public-boundary',setup(builder){
    builder.onResolve({filter:/^\./},args=>{
      const dest=external.get(resolve(args.resolveDir,args.path));
      if(dest)return {path:'./'+dest,external:true};
    });
  }}],
});
for(const {dest,aliases} of heavy){
  const path=resolve(output,dest);mkdirSync(dirname(path),{recursive:true});
  const rel=relative(dirname(path),resolve(output,'engine.js')).split(sep).join('/');
  writeFileSync(path,'export {'+aliases.map(([n,a])=>a+' as '+n).join(',')+'} from '+JSON.stringify(rel.startsWith('.')?rel:'./'+rel)+';\n');
}
