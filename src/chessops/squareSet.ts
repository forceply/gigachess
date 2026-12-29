// src/baseline/squareSet.ts — baseline-exact immutable SquareSet class over
// the engine's {lo,hi} bitboards (ADR-014). Same bit layout: square s is
// `lo` bit s for s < 32, `hi` bit s-32 otherwise; iteration is ascending.
import type { Color, Square } from "./types.js";

function reverse32(v:number):number {
  v=((v>>>1)&0x55555555)|((v&0x55555555)<<1);
  v=((v>>>2)&0x33333333)|((v&0x33333333)<<2);
  v=((v>>>4)&0x0f0f0f0f)|((v&0x0f0f0f0f)<<4);
  v=((v>>>8)&0x00ff00ff)|((v&0x00ff00ff)<<8);
  return (v>>>16)|(v<<16);
}

export class SquareSet implements Iterable<Square> {
  readonly lo: number;
  readonly hi: number;

  constructor(lo: number, hi: number) {
    // baseline stores lo/hi as SIGNED int32 — coerce identically so `.hi`
    // reads compare equal to baseline (e.g. full() is -1/-1, not 0xffffffff).
    this.lo = lo | 0;
    this.hi = hi | 0;
  }

  static fromSquare(square: Square): SquareSet {
    return square < 32 ? new SquareSet(1 << square, 0) : new SquareSet(0, 1 << (square - 32));
  }
  static fromRank(rank: number): SquareSet {
    return rank<4?new SquareSet(0xff<<(8*rank),0):new SquareSet(0,0xff<<(8*(rank-4)));
  }
  static fromFile(file: number): SquareSet {
    return new SquareSet(0x01010101 << file, 0x01010101 << file);
  }
  static empty(): SquareSet {
    return new SquareSet(0, 0);
  }
  static full(): SquareSet {
    return new SquareSet(0xffffffff, 0xffffffff);
  }
  static corners(): SquareSet {
    return new SquareSet(0x81, 0x81000000);
  }
  static center(): SquareSet {
    return new SquareSet(0x18000000, 0x18); // d4, e4, d5, e5
  }
  static backranks(): SquareSet {
    return new SquareSet(0xff, 0xff000000); // a1-h1 + a8-h8
  }
  static backrank(color: Color): SquareSet {
    return color === "white" ? new SquareSet(0xff, 0) : new SquareSet(0, 0xff000000);
  }
  static lightSquares(): SquareSet {
    return new SquareSet(0x55aa55aa, 0x55aa55aa);
  }
  static darkSquares(): SquareSet {
    return new SquareSet(0xaa55aa55, 0xaa55aa55);
  }

  complement(): SquareSet {
    return new SquareSet(~this.lo, ~this.hi);
  }
  xor(other: SquareSet): SquareSet {
    return new SquareSet(this.lo ^ other.lo, this.hi ^ other.hi);
  }
  union(other: SquareSet): SquareSet {
    return new SquareSet(this.lo | other.lo, this.hi | other.hi);
  }
  intersect(other: SquareSet): SquareSet {
    return new SquareSet(this.lo & other.lo, this.hi & other.hi);
  }
  diff(other: SquareSet): SquareSet {
    return new SquareSet(this.lo & ~other.lo, this.hi & ~other.hi);
  }
  intersects(other: SquareSet): boolean {
    return (this.hi & other.hi) !== 0 || (this.lo & other.lo) !== 0;
  }
  isDisjoint(other: SquareSet): boolean {
    return !this.intersects(other);
  }
  supersetOf(other: SquareSet): boolean {
    return other.subsetOf(this);
  }
  subsetOf(other: SquareSet): boolean {
    return (this.lo & ~other.lo) === 0 && (this.hi & ~other.hi) === 0;
  }
  shr64(shift: number): SquareSet {
    if (shift === 0) return this;
    if (shift >= 64) return SquareSet.empty();
    if (shift >= 32) return new SquareSet(this.hi >>> (shift - 32), 0);
    return new SquareSet((this.lo >>> shift) | (this.hi << (32 - shift)), this.hi >>> shift);
  }
  shl64(shift: number): SquareSet {
    if (shift === 0) return this;
    if (shift >= 64) return SquareSet.empty();
    if (shift >= 32) return new SquareSet(0, this.lo << (shift - 32));
    return new SquareSet(this.lo << shift, (this.hi << shift) | (this.lo >>> (32 - shift)));
  }
  bswap64(): SquareSet {
    const b = (x: number) =>
      ((x >>> 24) & 0xff) | ((x >>> 8) & 0xff00) | ((x << 8) & 0xff0000) | ((x << 24) & 0xff000000);
    return new SquareSet(b(this.hi), b(this.lo));
  }
  rbit64(): SquareSet {
    return new SquareSet(reverse32(this.hi),reverse32(this.lo));
  }
  minus64(other: SquareSet): SquareSet {
    // Word subtraction modulo 2^32. The high bit of the borrow generate/
    // propagate expression records the unsigned borrow without a branch.
    // For each bit, (~a & b) generates borrow, (~a | b) propagates it;
    // the corresponding result bit identifies the incoming borrow.
    const a=this.lo|0,b=other.lo|0,lo=(a-b)|0;
    const borrow=((~a&b)|((~a|b)&lo))>>>31;
    return new SquareSet(lo,(this.hi-other.hi-borrow)|0);
  }
  equals(other: SquareSet): boolean {
    return this.lo === other.lo && this.hi === other.hi;
  }
  size(): number { return countSignedHalves(this.lo,this.hi); }
  isEmpty(): boolean {
    return this.lo === 0 && this.hi === 0;
  }
  nonEmpty(): boolean {
    return !this.isEmpty();
  }
  has(square: Square): boolean {
    return square < 32 ? ((this.lo >>> square) & 1) !== 0 : ((this.hi >>> (square - 32)) & 1) !== 0;
  }
  set(square: Square, on: boolean): SquareSet {
    return on ? this.with(square) : this.without(square);
  }
  with(square: Square): SquareSet {
    return square < 32
      ? new SquareSet(this.lo | (1 << square), this.hi)
      : new SquareSet(this.lo, this.hi | (1 << (square - 32)));
  }
  without(square: Square): SquareSet {
    return square < 32
      ? new SquareSet(this.lo & ~(1 << square), this.hi)
      : new SquareSet(this.lo, this.hi & ~(1 << (square - 32)));
  }
  toggle(square: Square): SquareSet {
    return square < 32
      ? new SquareSet(this.lo ^ (1 << square), this.hi)
      : new SquareSet(this.lo, this.hi ^ (1 << (square - 32)));
  }
  last(): Square | undefined {
    if (this.hi !== 0) return 32 + (31 - Math.clz32(this.hi));
    if (this.lo !== 0) return 31 - Math.clz32(this.lo);
    return undefined;
  }
  first(): Square | undefined {
    if (this.lo !== 0) return 31 - Math.clz32((this.lo & -this.lo) >>> 0);
    if (this.hi !== 0) return 32 + (31 - Math.clz32((this.hi & -this.hi) >>> 0));
    return undefined;
  }
  withoutFirst(): SquareSet {
    const first = this.first();
    return first === undefined ? this : this.without(first);
  }
  moreThanOne(): boolean {
    return (this.hi !== 0 && this.lo !== 0) || ((this.lo & (this.lo - 1)) >>> 0) !== 0 || ((this.hi & (this.hi - 1)) >>> 0) !== 0;
  }
  singleSquare(): Square | undefined {
    return this.moreThanOne() ? undefined : this.first();
  }
  *[Symbol.iterator](): Iterator<Square> {
    let lo = this.lo, hi = this.hi;
    while (lo !== 0) {
      const lsb = (lo & -lo) >>> 0;
      yield 31 - Math.clz32(lsb);
      lo = (lo ^ lsb) >>> 0;
    }
    while (hi !== 0) {
      const lsb = (hi & -hi) >>> 0;
      yield 32 + (31 - Math.clz32(lsb));
      hi = (hi ^ lsb) >>> 0;
    }
  }
  /** Lazy descending traversal; the returned Iterable owns its iteration state. */
  reversed(): Iterable<Square> { return new DescendingIterator(this); }
}

// The public adapter stores signed int32 halves, so retain that domain
// rather than materializing unsigned Number values. After pair and nibble
// counting each nibble contains at most four bits per half. Combine the
// two halves while nibble counts are at most eight (no inter-nibble carry),
// then sum the byte counts and horizontally reduce with one int32 multiply.
function countSignedHalves(lo:number,hi:number): number {
  lo|=0; hi|=0;
  lo=(lo-((lo>>>1)&0x55555555))|0;
  hi=(hi-((hi>>>1)&0x55555555))|0;
  lo=(lo&0x33333333)+((lo>>>2)&0x33333333);
  hi=(hi&0x33333333)+((hi>>>2)&0x33333333);
  const both=(lo+hi)|0;
  return Math.imul((both&0x0f0f0f0f)+((both>>>4)&0x0f0f0f0f),0x01010101)>>>24;
}

// One lazy streaming state object, no materialized square array. Match
// iterator identity, first-next snapshot, early return and thrown error.

// A single owned mutable record per traversal: the wrapper stays iterable
// even when shallow-frozen. No materialized square list or per-square extra
// storage is allocated; only the standard next() result object is returned.
// The public contract is Iterable<Square>, not a Generator prototype brand.
type DescendingState={source:SquareSet|undefined;hi:number;lo:number;closed:boolean;running:boolean};
const descendingState=Symbol();
class DescendingIterator implements IterableIterator<Square> {
  declare private readonly [descendingState]:DescendingState;
  constructor(source:SquareSet){Object.defineProperty(this,descendingState,{value:{source,hi:0,lo:0,closed:false,running:false}});}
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

// Shared intrinsic Iterator prototype (works with or without new helpers).
Object.setPrototypeOf(DescendingIterator.prototype,Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]())));
