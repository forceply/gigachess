// Exact v2 adapter engineering variants, independently compiled, no reference source.
import {execFileSync} from "node:child_process";
import {mkdirSync,readFileSync,writeFileSync,cpSync,rmSync} from "node:fs";
import {resolve} from "node:path";
import assert from "node:assert/strict";
const out=resolve("tmp/v2-adapter-residual");
mkdirSync(out,{recursive:true});
function git(...args){return execFileSync("git",args,{encoding:"utf8"});}
assert.equal(git("rev-parse","HEAD:src").trim(),"7af11d75af608bcd9730a3a86712033f4a9b5049");
const square="src/chessops/squareSet.ts",board="src/chessops/board.ts",chess="src/chessops/chess.ts",fen="src/chessops/fen.ts",convert="src/chessops/convert.ts",bridge="src/chessops/nativeBridge.ts";
const paths=[square,board,chess,fen,convert,bridge];
const base=Object.fromEntries(paths.map(p=>[p,readFileSync(p,"utf8").replace(/\r\n/g,"\n")]));
function replace(s,a,b){assert.equal(s.split(a).length,2,a.slice(0,80));return s.replace(a,b);}
function part(s,a,b){return s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));}
const oldReverse=part(base[square],"  *reversed():","\n}\n\n// The public");
const reverseNative=replace(replace(base[square], 'import type { Color, Square } from "./types.js";','import type { Color, Square } from "./types.js";\nimport { iterReversed } from "../squareSet.js";'),oldReverse,"  reversed(): Iterable<Square> { return iterReversed(this); }");
const iterator=replace(base[square],oldReverse,"  reversed(): Iterable<Square> { return new DescendingIterator(this); }")+`
// One lazy streaming state object, no materialized square array. Match
// iterator identity, first-next snapshot, early return and thrown error.
class DescendingIterator implements IterableIterator<Square> {
  private source:SquareSet|undefined;
  private hi=0;
  private lo=0;
  private closed=false;
  private running=false;
  constructor(source:SquareSet){this.source=source;}
  [Symbol.iterator]():IterableIterator<Square>{return this;}
  next():IteratorResult<Square>{
    if(this.running)throw new TypeError("Generator is already running");
    if(this.closed)return {value:undefined,done:true};
    if(this.source){
      this.running=true;
      try{this.hi=this.source.hi;this.lo=this.source.lo;}
      catch(error){this.closed=true;throw error;}
      finally{this.source=undefined;this.running=false;}
    }
    if(this.hi){const c=Math.clz32(this.hi);this.hi^=0x80000000>>>c;return {value:63-c,done:false};}
    if(this.lo){const c=Math.clz32(this.lo);this.lo^=0x80000000>>>c;return {value:31-c,done:false};}
    this.closed=true;return {value:undefined,done:true};
  }
  return(value?:unknown):IteratorResult<Square>{if(this.running)throw new TypeError("Generator is already running");this.source=undefined;this.hi=this.lo=0;this.closed=true;return {value,done:true};}
  throw(error?:unknown):IteratorResult<Square>{if(this.running)throw new TypeError("Generator is already running");this.source=undefined;this.hi=this.lo=0;this.closed=true;throw error;}
}
`;
// Preserve standard Iterator helpers and hide the state from ordinary
// property enumeration. Only our own class prototype is linked, never
// a global prototype mutation or a forged Generator brand.
const protoTail=`
// Shared intrinsic Iterator prototype (works with or without new helpers).
Object.setPrototypeOf(DescendingIterator.prototype,Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]())));
`;
const iteratorClassStart=iterator.indexOf("class DescendingIterator implements");
const iteratorPrefix=iterator.slice(0,iteratorClassStart);
let symbolIterator=iterator.slice(iteratorClassStart);
const fields=["source","hi","lo","closed","running"];
for(const field of fields){
  symbolIterator=symbolIterator.replaceAll("this."+field,"this[reverse"+field[0].toUpperCase()+field.slice(1)+"]");
  symbolIterator=symbolIterator.replace("private "+field,"private [reverse"+field[0].toUpperCase()+field.slice(1)+"]");
}
symbolIterator=symbolIterator.replace("class DescendingIterator implements",fields.map(f=>"const reverse"+f[0].toUpperCase()+f.slice(1)+"=Symbol();").join("\n")+"\nclass DescendingIterator implements");
symbolIterator=symbolIterator.replaceAll("if(this[reverseRunning])throw","if(this[reverseClosed]===undefined||this[reverseRunning])throw");
symbolIterator=iteratorPrefix+symbolIterator+protoTail;
let privateIterator=iterator.slice(iteratorClassStart);
for(const field of fields){
  privateIterator=privateIterator.replaceAll("this."+field,"this.#"+field);
  privateIterator=privateIterator.replace("private "+field,"#"+field);
}
privateIterator=iteratorPrefix+privateIterator+protoTail;
// One private record per iterator, rather than five transpiled WeakMaps.
// Shallow Object.freeze(iterator) must not freeze its iteration state.
const stateRecord=`
type DescendingState={source:SquareSet|undefined;hi:number;lo:number;closed:boolean;running:boolean};
const descendingState=Symbol();
class DescendingIterator implements IterableIterator<Square> {
  private [descendingState]:DescendingState;
  constructor(source:SquareSet){this[descendingState]={source,hi:0,lo:0,closed:false,running:false};}
  [Symbol.iterator]():IterableIterator<Square>{return this;}
  next():IteratorResult<Square>{
    const s=this[descendingState];if(!s||s.running)throw new TypeError("Generator is already running or invalid receiver");
    if(s.closed)return {value:undefined,done:true};
    if(s.source){
      s.running=true;
      try{s.hi=s.source.hi;s.lo=s.source.lo;}
      catch(error){s.closed=true;throw error;}
      finally{s.source=undefined;s.running=false;}
    }
    if(s.hi){const c=Math.clz32(s.hi);s.hi^=0x80000000>>>c;return {value:63-c,done:false};}
    if(s.lo){const c=Math.clz32(s.lo);s.lo^=0x80000000>>>c;return {value:31-c,done:false};}
    s.closed=true;return {value:undefined,done:true};
  }
  return(value?:unknown):IteratorResult<Square>{
    const s=this[descendingState];if(!s||s.running)throw new TypeError("Generator is already running or invalid receiver");
    s.source=undefined;s.hi=s.lo=0;s.closed=true;return {value,done:true};
  }
  throw(error?:unknown):IteratorResult<Square>{
    const s=this[descendingState];if(!s||s.running)throw new TypeError("Generator is already running or invalid receiver");
    s.source=undefined;s.hi=s.lo=0;s.closed=true;throw error;
  }
}
`;
const symbolRecord=iteratorPrefix+stateRecord+protoTail;
const privateRecord=iteratorPrefix+stateRecord.replace("const descendingState=Symbol();","").replace("private [descendingState]","#state").replaceAll("this[descendingState]","this.#state")+protoTail;
const ownedBoard=replace(replace(base[board],"export class Board implements", "// Internal projection-only constructor; the facade still owns its wrapper.\nexport const ownedBoardSnapshot=Symbol(\"gigachess.chessops.ownedBoardSnapshot\");\nexport class Board implements"),"  static empty(): Board {","  static [ownedBoardSnapshot](b:engine.BoardLike):Board { return new Board(b); }\n  static empty(): Board {");
const ownedFen=replace(replace(base[fen],'import { Board } from "./board.js";','import { Board, ownedBoardSnapshot } from "./board.js";'), 'const n=Board96.fromFen(fen),board=Board.empty();board._b=nativeBoardProjection(n);','const n=Board96.fromFen(fen),board=Board[ownedBoardSnapshot](nativeBoardProjection(n));');
const ownedConvert=replace(replace(base[convert],'import { Board } from "./board.js";','import { Board, ownedBoardSnapshot } from "./board.js";'), '  const facade = Board.empty();\n  facade._b = b; // engine boards are already unsigned-normalized\n  return facade;','  return Board[ownedBoardSnapshot](b);');
const constructorOld=part(base[chess],"  protected constructor(rules:","\n  reset():");
const constructorNew=`  protected constructor(rules: Rules, initial = false, setup?:Setup) {
    this.rules = rules;
    this.board = setup?setup.board.clone():initial?Board.default():Board.empty();
    this.pockets = undefined;
    this.turn = setup?setup.turn:"white";
    this.castles = setup?Castles.fromSetup(setup):initial?Castles.default():Castles.empty();
    this.epSquare = setup?setup.epSquare:undefined;
    this.remainingChecks = undefined;
    this.halfmoves = setup?setup.halfmoves:0;
    this.fullmoves = setup?setup.fullmoves:1;
    this.variantIdentity=setup?.variant;
  }
`;
const directSetup=replace(replace(replace(base[chess],constructorOld,constructorNew),"  private constructor(initial = false) {\n    super(\"chess\",initial);","  private constructor(initial = false,setup?:Setup) {\n    super(\"chess\",initial,setup);"),"    const pos = new Chess();\n    pos.setupUnchecked(setup);","    const pos = new Chess(false,setup);");
const castlesOld=part(base[chess],"  static fromSetup(setup: Setup): Castles {","\n  discardRook");
const castlesNew=`  static fromSetup(setup: Setup): Castles {
    const c = new Castles(setup.castlingRights);
    const whiteKing=setup.board.kingOf("white"),blackKing=setup.board.kingOf("black");
    for(const square of setup.castlingRights){
      const piece=setup.board.get(square);
      if(!piece||piece.role!=="rook")continue;
      const color=piece.color,king=color==="white"?whiteKing:blackKing;
      const side:CastlingSide=king!==undefined&&(square&7)>(king&7)?"h":"a";
      c.rook[color][side]=square;
      c.path[color][side]=king===undefined?SquareSet.empty():between(king,square);
    }
    return c;
  }
`;
const castlesOnce=replace(base[chess],castlesOld,castlesNew);
const oldKing=part(base[board],"  kingOf(color: Color): Square | undefined {","\n}\n\nexport const boardEquals");
const newKing=`  kingOf(color: Color): Square | undefined {
    const b=this._b,c=color==="white"?b.white:b.black;
    const lo=c.lo&b.king.lo,hi=c.hi&b.king.hi;
    if(lo){if(hi||(lo&(lo-1)))return undefined;return 31-Math.clz32(lo);}
    if(hi&&!(hi&(hi-1)))return 63-Math.clz32(hi);
    return undefined;
  }
`;
const kingDirect=replace(base[board],oldKing,newKing);
const projectionOld=part(base[bridge],"const projectionScratch","import type { Setup }");
const projectionNew=`const projectionScratch = new Uint32Array(16);
function projectionMask(w:Uint32Array,i:number,p?:{lo:number;hi:number}):{lo:number;hi:number}{
  return p&&p.lo===w[i]&&p.hi===w[i+1]?p:{lo:w[i],hi:w[i+1]};
}
export function nativeBoardProjection(b:Board96,prior?:BoardLike):BoardLike{
  const w=projectionScratch;b.readBitboardsInto(w);
  const lo=(w[12]|w[14])>>>0,hi=(w[13]|w[15])>>>0;
  const bk=b.kingSquare(1),wk=b.kingSquare(0);
  const occupied=prior?.occupied,promoted=prior?.promoted,kings=prior?.kingSq;
  return {
    pawn:projectionMask(w,0,prior?.pawn),knight:projectionMask(w,2,prior?.knight),
    bishop:projectionMask(w,4,prior?.bishop),rook:projectionMask(w,6,prior?.rook),
    queen:projectionMask(w,8,prior?.queen),king:projectionMask(w,10,prior?.king),
    black:projectionMask(w,12,prior?.black),white:projectionMask(w,14,prior?.white),
    occupied:occupied&&occupied.lo===lo&&occupied.hi===hi?occupied:{lo,hi},
    promoted:promoted&&promoted.lo===0&&promoted.hi===0?promoted:{lo:0,hi:0},
    kingSq:kings&&kings[0]===bk&&kings[1]===wk?kings:[bk,wk],
  };
}
`;
const projected=replace(base[bridge],projectionOld,projectionNew);
const playAfter=replace(base[chess],"      this.invalidate();\n      this.rememberNative(native);","      this._context=undefined;\n      this.rememberNative(native);");
const fenAll={ [board]:replace(ownedBoard,oldKing,newKing),[fen]:ownedFen,[convert]:ownedConvert,[chess]:replace(directSetup,castlesOld,castlesNew) };
const variants={
  original:{}, "reverse-native":{[square]:reverseNative}, "reverse-iterator":{[square]:iterator}, "reverse-iterator-symbol":{[square]:symbolIterator}, "reverse-iterator-private":{[square]:privateIterator}, "reverse-symbol-record":{[square]:symbolRecord}, "reverse-private-record":{[square]:privateRecord},
  "owned-fen":{[board]:ownedBoard,[fen]:ownedFen,[convert]:ownedConvert},
  "direct-setup":{[chess]:directSetup},"one-pass-castles":{[chess]:castlesOnce},"king-direct":{[board]:kingDirect},
  "projection":{[bridge]:projected}, "play-invalidate":{[chess]:playAfter}, "fen-all":fenAll,
  "fen-play-all":{...fenAll,[bridge]:projected,[chess]:replace(fenAll[chess],"      this.invalidate();\n      this.rememberNative(native);","      this._context=undefined;\n      this.rememberNative(native);")},
};
const selected=(process.env.RESIDUAL_VARIANTS??Object.keys(variants).join(",")).split(",");
function run(file,args=[],env={}){execFileSync(process.execPath,[file,...args],{stdio:"inherit",env:{...process.env,...env}});}
try{
  for(const name of selected){
    assert(variants[name]);
    for(const p of paths)writeFileSync(p,variants[name][p]??base[p]);
    run("node_modules/typescript/bin/tsc",["-p","tsconfig.build.json"]);
    run("tests/adapter-square-set-low-level.mjs");run("tests/adapter-reversed-streaming.mjs",[],{EXPECT_FREEZENEXT:"1"});run("tests/compat-adapter-mutation.mjs");run("tests/chessops-board96.mjs");
    const target=resolve(out,name);rmSync(target,{recursive:true,force:true});cpSync("dist",target,{recursive:true});
    writeFileSync(resolve(out,name+".patch"),git("diff","--",...paths));
  }
}finally{for(const p of paths)writeFileSync(p,base[p]);}
assert.equal(git("diff","--",...paths),"");
const baseline=resolve(process.env.BASELINE_DIST);
const ref=resolve(process.env.CHESSOPS_REFERENCE_DIST);
const shared={BASELINE_DIST:baseline,BLOCKS:"12",MINIMUM_MS:"45",MAXIMUM_ITERATIONS:"200000",ORDER_SEED:"713724",TIMED_NORMALIZED:"0"};
const lowLanes="chessops/set-size,chessops/set-minus,chessops/set-reversed,chessops/set-rbit";
const appLanes="chessops/fen-start,chessops/fen-mixed,chessops/default-dest-count,chessops/default,chessops/dests-hot-e2,chessops/dests-mixed,chessops/all-dests,chessops/fresh-mixed-dests,chessops/fresh-mixed-all-dests,chessops/fresh-context,chessops/dests-after-play,chessops/clone,chessops/checked-replay";
for(const name of selected){
  const candidate=resolve(out,name),common={...shared,CANDIDATE_DIST:candidate};
  if(name==="original"||name.startsWith("reverse")){
    run("bench/bench-compat-adapters-duplicate-controls.mjs",[],{...common,CHESSOPS_REFERENCE_DIST:ref,COMPAT_LANES:lowLanes,COMPAT_REPORT:resolve(out,name+"-low.json")});
  }
  if(process.env.REVERSE_ONLY!=="1"&&!name.startsWith("reverse")){
    run("bench/bench-compat-adapters-duplicate-controls.mjs",[],{...common,COMPAT_LANES:appLanes,COMPAT_REPORT:resolve(out,name+"-locked.json")});
    run("bench/bench-compat-adapters-duplicate-controls.mjs",[],{...common,CHESSOPS_REFERENCE_DIST:ref,COMPAT_LANES:appLanes,COMPAT_REPORT:resolve(out,name+"-latest.json")});
  }
}


if(process.env.REVERSE_ONLY==="1"){
  const arms={baseline,...Object.fromEntries(selected.filter(n=>n!=="original").map(n=>[n,resolve(out,n)]))};
  run("bench/bench-cold-startup-review.mjs",[],{COLD_ARMS:JSON.stringify(arms),COLD_CASES:"chessops/squareSet.js",COLD_CHESSOPS152:resolve(ref,".."),COLD_BLOCKS:"12",COLD_REPORT:resolve(out,"reverse-cold.json")});
}
