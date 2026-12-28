// One-axis source remediation diagnostics on the frozen combined candidate.
// Builds exact independent source variants with the checkout's pinned compiler.
// No third-party source is inspected or modified.
import {execFileSync} from "node:child_process";
import {mkdirSync,readFileSync,writeFileSync,cpSync,rmSync} from "node:fs";
import {resolve} from "node:path";
import assert from "node:assert/strict";
const root=process.cwd(), out=resolve(process.env.RESIDUAL_OUTPUT??"tmp/adapter-residual");
mkdirSync(out,{recursive:true});
const frozen="d2f74bdf31495f6ffc849548fa3e8f50f65bc555";
const f55="f55b55dcef45418a159f2e1523ad1e2af5bbb9d9";
function git(...args){return execFileSync("git",args,{encoding:"utf8",cwd:root});}
assert.equal(git("rev-parse","HEAD:src").trim(),frozen);
const paths=["src/chessops/board.ts","src/chessops/chess.ts","src/chessops/squareSet.ts","src/chessops/canonicalStart.ts","src/nativeChess.ts"];
const [board,chess,size,start,native]=paths;
const base=Object.fromEntries(paths.map(p=>[p,readFileSync(p,"utf8")]));
const old=p=>git("show",f55+":"+p);
const replaceOnce=(s,a,b)=>{assert.equal(s.split(a).length,2);return s.replace(a,b);};
const dest=base[chess].replace('import { canonicalStartDestinations } from "./canonicalStart.js";\n','').replaceAll('canonicalStartDestinations()','projectDestinations(Board96.fromFen())');
const castleStart='  static default(): Castles {',castleEnd='  /** Reconcile';
const section=s=>s.slice(s.indexOf(castleStart),s.indexOf(castleEnd,s.indexOf(castleStart)));
const castle=replaceOnce(base[chess],section(base[chess]),section(old(chess)));
const ss=replaceOnce(replaceOnce(base[size],'import type { Color, Square } from "./types.js";','import type { Color, Square } from "./types.js";\nimport {popcountParts} from "../squareSet.js";'),'return countSignedHalves(this.lo,this.hi);','return popcountParts(this.lo,this.hi);');
const lines=base[start].split("\n");
const white=lines.find(x=>x.includes("white:")),black=lines.find(x=>x.includes("black:"));
assert(white&&black);
lines.splice(lines.indexOf(white),1);lines.splice(lines.indexOf(black),1);
lines.splice(lines.findIndex(x=>x.includes('pawn:')),0,white,black);
const ordered=lines.join("\n");
const helper=replaceOnce(base[chess].replaceAll('initialDestinations??=canonicalStartDestinations()','getInitialDestinations()'),'function canonicalStartLegal(word:number):boolean {','function getInitialDestinations():Int32Array {\n  return initialDestinations??=canonicalStartDestinations();\n}\nfunction canonicalStartLegal(word:number):boolean {');
const own="    const own=this.board._b[this.turn],bit=1<<(square&31);\n    if(!((square<32?own.lo:own.hi)&bit))return SquareSet.empty();\n";
const nativeLine="    const native=this[nativePosition]();if(!native)return SquareSet.empty();\n";
const first=s=>replaceOnce(replaceOnce(s,own,""),nativeLine,own+nativeLine);
// Keep canonical exact path masks but share the generic allocation site.
const betweenBody=base[chess].slice(base[chess].indexOf("const between ="),base[chess].indexOf("// Standard initial position only."));
const maskFactory=betweenBody.replace("const between =","const pathSet = (lo:number, hi:number):SquareSet=>new SquareSet(lo,hi);\nconst between =").replace("return new SquareSet(r.lo, r.hi);","return pathSet(r.lo,r.hi);");
const sharedSite=replaceOnce(base[chess],betweenBody,maskFactory)
 .replaceAll("new SquareSet(START_CASTLE_","pathSet(START_CASTLE_")
 .replaceAll("new SquareSet(0,START_CASTLE_","pathSet(0,START_CASTLE_");
// The original default constructor call sites, but avoid creating native
// temporary masks for the four standard paths. All paths share one allocation site.
const unifiedBetween=replaceOnce(castle,betweenBody,`const between = (a:number,b:number):SquareSet=>{
  let lo=0,hi=0;
  if(a===4&&(b===0||b===7))lo=b===0?START_CASTLE_A_PATH:START_CASTLE_H_PATH;
  else if(a===60&&(b===56||b===63))hi=(b===56?START_CASTLE_A_PATH:START_CASTLE_H_PATH)<<24;
  else {const r=engineAttacks.between(a,b);lo=r.lo;hi=r.hi;}
  return new SquareSet(lo,hi);
};

`);
const unifiedSwitch=replaceOnce(castle,betweenBody,`const between = (a:number,b:number):SquareSet=>{
  let lo=0,hi=0;
  switch((a<<6)|b){
    case (4<<6)|0: lo=START_CASTLE_A_PATH;break;
    case (4<<6)|7: lo=START_CASTLE_H_PATH;break;
    case (60<<6)|56: hi=START_CASTLE_A_PATH<<24;break;
    case (60<<6)|63: hi=START_CASTLE_H_PATH<<24;break;
    default: {const r=engineAttacks.between(a,b);lo=r.lo;hi=r.hi;}
  }
  return new SquareSet(lo,hi);
};

`);
const variants={
 combined:{},'castle-shared-site':{[chess]:sharedSite},'castle-unified-between':{[chess]:unifiedBetween},'castle-unified-switch':{[chess]:unifiedSwitch},'board-revert':{[board]:old(board)},'board-order':{[start]:ordered},
 'dest-revert':{[chess]:dest},'castle-revert':{[chess]:castle},'size-revert':{[size]:ss},
 'board-dest':{[board]:old(board),[chess]:dest},
 'dest-helper':{[chess]:helper},'canonical-first':{[chess]:first(base[chess])},
 'canonical-first-helper':{[chess]:first(helper)},'canonical-first-board-order':{[chess]:first(base[chess]),[start]:ordered},
 'native-chess-revert':{[native]:old(native)},
};
const selected=(process.env.RESIDUAL_VARIANTS??Object.keys(variants).join(",")).split(",");
function run(file,args=[],env={}){execFileSync(process.execPath,[file,...args],{stdio:"inherit",env:{...process.env,...env},cwd:root});}
try{
 for(const name of selected){
  assert(variants[name]);
  for(const p of paths)writeFileSync(p,variants[name][p]??base[p]);
  run("node_modules/typescript/bin/tsc",["-p","tsconfig.build.json"]);
  const target=resolve(out,name);rmSync(target,{recursive:true,force:true});cpSync("dist",target,{recursive:true});
  const changed=git("diff","--",...paths);writeFileSync(resolve(out,name+".patch"),changed);
 }
}finally{for(const p of paths)writeFileSync(p,base[p]);}
assert.equal(git("diff","--",...paths),"");
const baseDist=resolve(process.env.BASELINE_DIST);
const ref=resolve(process.env.CHESSOPS_REFERENCE_DIST);
const rawMixed=process.env.RESIDUAL_RAW==="1";
const common={BASELINE_DIST:baseDist,CHESSOPS_REFERENCE_DIST:ref,COMPAT_EXTRA_CTOR:"1",TIMED_NORMALIZED:rawMixed?"0":"1",BLOCKS:"12",MINIMUM_MS:rawMixed?"45":"40",MAXIMUM_ITERATIONS:rawMixed?"200000":"2000000",ORDER_SEED:"713724"};
const lanes=(rawMixed?"chessops/fen-start,chessops/fen-mixed,":"")+"chessops/default-dest-count,chessops/default,diagnostic/default-occupied-count,chessops/dests-hot-e2,chessops/dests-mixed,chessops/all-dests,chessops/set-size,diagnostic/set-size-sparse";
for(const name of selected.filter(n=>n!=="native-chess-revert")){
 const candidate=resolve(out,name);
 run("bench/bench-compat-adapters-duplicate-controls.mjs",[],{...common,CANDIDATE_DIST:candidate,COMPAT_EXTRA_SPARSE:"1",COMPAT_LANES:lanes,COMPAT_REPORT:resolve(out,name+".json")});
}
if(selected.includes("native-chess-revert")){
 for(const name of ["combined","native-chess-revert"]){
  run("bench/bench-chessjs-residuals.mjs",[],{BASELINE_DIST:baseDist,CANDIDATE_DIST:resolve(out,name),COMPAT_LANES:"chessjs/perft-d2",ORDER_SEED:"787813",COMPAT_REPORT:resolve(out,name+"-perft.json")});
 }
}
if(rawMixed)process.exit(0);
const cold={baseline:baseDist,...Object.fromEntries(selected.filter(n=>n!=="native-chess-revert").map(n=>[n,resolve(out,n)]))};
run("bench/bench-cold-startup-review.mjs",[],{COLD_ARMS:JSON.stringify(cold),COLD_CASES:"chessops/chess.js",COLD_CHESSOPS152:resolve(ref,".."),COLD_BLOCKS:"12",COLD_REPORT:resolve(out,"cold.json")});

