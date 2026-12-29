import {resolve} from "node:path";import {pathToFileURL} from "node:url";import {workflows} from "./board96-representation-workloads.mjs";
const N=await import(pathToFileURL(resolve(process.argv[2],"index.js")).href),f=await workflows(N);
const b=N.Board96.fromFen(),words=b.words; // private own implementation diagnostic only; never public runtime contract
if(Array.isArray(words))console.log("ENGINE_STORAGE",eval("%HasDoubleElements(words)"),eval("%HasHoleyElements(words)"),eval("%HasFastPackedElements(words)"));
else console.log("ENGINE_STORAGE",words?.constructor?.name,words?.length);
let sink=0;
for(const k of ["default","clone","default-dest-count","clone-play","default-play","fen","legal-list","moves-san","replay","perft-d2","binary-export","binary-import","binary-unaligned","copyInto-mutation"]){for(let i=0;i<5000;i++){const x=f[k](i);sink+=typeof x==="number"?x:x.length;}}
console.log("ENGINE_PROFILE_SINK",sink);

