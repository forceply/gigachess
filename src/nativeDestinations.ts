// MIT GigaChess. Native legal destination and SAN-list projections over existing
// caller-owned packed generation; no additional legality implementation.
import type { Board96 } from "./nativeBoard96.js";
import type { SquareSet } from "./squareSet.js";

// Private synchronous numeric scratch, lazily allocated only by callers
// choosing these additive helpers; no state cache or public alias.
let scratch:Uint16Array|undefined;
/** Unique legal encoded destinations from one origin, independently owned.
 * Castling uses original rook-square moves2 encoding. Promotions collapse. */
export function legalDestinations(board:Board96,from:number):SquareSet {
  if(!Number.isInteger(from)||from<0||from>=64)return {lo:0,hi:0};
  const words=scratch??=new Uint16Array(256),n=board.legalMovesFromInto(from,words);
  let lo=0,hi=0;
  for(let i=0;i<n;i++){const to=(words[i]>>>6)&63;if(to<32)lo|=1<<to;else hi|=1<<(to-32);}
  return {lo:lo>>>0,hi:hi>>>0};
}
/** Overwrite all 64 origin-indexed split32 masks in a 128-word owned buffer.
 * Own origins (including empty destinations) use board.colorMask(board.turn). */
export function legalDestinationsInto(board:Board96,out:Uint32Array):void {
  if(out.length!==128)throw Error("Board96 destination buffer length");
  const words=scratch??=new Uint16Array(256),n=board.legalMovesInto(words);
  out.fill(0);
  for(let i=0;i<n;i++){const w=words[i],from=w&63,to=(w>>>6)&63;out[(from<<1)+(to>>>5)]|=1<<(to&31);}
}

/** Complete native SAN list, in the same order as legalMoves()/legalMovesFromInto.
 * The returned array is independently owned. An optional origin uses the same
 * move generator including all legal promotion variants and castling. */
let sanWords:Uint16Array|undefined,sanBusy=false;
export function legalSanMoves(board:Board96,from?:number):string[] {
  if(from!==undefined&&(!Number.isInteger(from)||from<0||from>=64))return [];
  // No packed-array intermediate in the usual synchronous path. A separate
  // scratch borrow handles nested calls even through replaced public methods.
  const borrowed=!sanBusy;
  const words=borrowed?(sanWords??=new Uint16Array(256)):new Uint16Array(256);
  if(borrowed)sanBusy=true;
  try{
    const n=from===undefined?board.legalMovesInto(words):board.legalMovesFromInto(from,words);
    const result:string[]=[];
    for(let i=0;i<n;i++)result.push(board.toSan(words[i]));
    return result;
  }finally{if(borrowed)sanBusy=false;}
}
