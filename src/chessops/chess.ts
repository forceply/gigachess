// src/baseline/chess.ts — baseline-exact Position/Chess/Castles classes (ADR-014).
// The facade keeps the baseline mutable-instance semantics (play() mutates the
// position, exactly like baseline) while delegating all rules to the immutable
// gigachess engine. Caller-provided values (Setup, Move) are never mutated.
import { Result } from "./result.js";
import * as engineAttacks from "../attacks.js";
import { Board, boardEquals } from "./board.js";
import { SquareSet } from "./squareSet.js";
import type { Setup } from "./setup.js";
import { boardToEngine } from "./convert.js";
import { isDrop } from "./types.js";
import type { ByCastlingSide, ByColor, CastlingSide, Color, Move, Rules, Square } from "./types.js";
import { Board96, type Variant } from "../nativeBoard96.js";
import { nativeFromSetup, nativeBoardProjection, nativeRights, nativeWord, nativePosition } from "./nativeBridge.js";

export enum IllegalSetup {
  Empty = "ERR_EMPTY",
  OppositeCheck = "ERR_OPPOSITE_CHECK",
  PawnsOnBackrank = "ERR_PAWNS_ON_BACKRANK",
  Kings = "ERR_KINGS",
  Variant = "ERR_VARIANT",
}

export class PositionError extends Error {}

export interface Context {
  king: Square | undefined;
  blockers: SquareSet;
  checkers: SquareSet;
  variantEnd: boolean;
  mustCapture: boolean;
}

const between = (a: number, b: number): SquareSet => {
  const r = engineAttacks.between(a, b);
  return new SquareSet(r.lo, r.hi);
};

// Standard initial position only. These canonical path masks are checked
// against engineAttacks.between in the ownership regression suite; arbitrary
// setups and Chess960 continue to derive paths from the native engine.
const START_CASTLE_A_PATH = 0x0e;
const START_CASTLE_H_PATH = 0x60;
const toFacadeSet = (s: { lo: number; hi: number }): SquareSet => new SquareSet(s.lo | 0, s.hi | 0);
// Internal synchronous scratch; only numeric copies escape into an owned
// generation projection, and no user callbacks run while filling it.
const destinationScratch = new Uint16Array(256);
let initialDestinations:Int32Array|undefined;
function projectDestinations(native:Board96):Int32Array{
  const dest=new Int32Array(128),n=native.legalMovesInto(destinationScratch);
  for(let i=0;i<n;i++){const w=destinationScratch[i],from=w&63,to=(w>>>6)&63;dest[(from<<1)+(to>>>5)]|=1<<(to&31);}
  return dest;
}
function canonicalStartLegal(word:number):boolean {
  if(word<0||(word>>>12)!==0)return false;
  const from=word&63,to=(word>>>6)&63,d=initialDestinations??=projectDestinations(Board96.fromFen());
  return !!(d[(from<<1)+(to>>>5)]&(1<<(to&31)));
}
type NativeSnapshot = { board: Board["_b"]; rights: SquareSet; turn: Color; ep: Square|undefined; half: number; full: number; position: Board96|null; destinations?:Int32Array;firstFrom?:number;firstLo?:number;firstHi?:number };


export class Castles {
  castlingRights: SquareSet;
  path: ByColor<ByCastlingSide<SquareSet>>;
  rook: ByColor<ByCastlingSide<Square | undefined>>;

  private constructor(castlingRights: SquareSet, path?:ByColor<ByCastlingSide<SquareSet>>, rook?:ByColor<ByCastlingSide<Square|undefined>>) {
    this.castlingRights=castlingRights;
    this.path=path??{white:{a:SquareSet.empty(),h:SquareSet.empty()},black:{a:SquareSet.empty(),h:SquareSet.empty()}};
    this.rook=rook??{white:{a:undefined,h:undefined},black:{a:undefined,h:undefined}};
  }

  static default(): Castles {
    return new Castles(new SquareSet(0x81,0x81000000),
      {white:{a:new SquareSet(START_CASTLE_A_PATH,0),h:new SquareSet(START_CASTLE_H_PATH,0)},
       black:{a:new SquareSet(0,START_CASTLE_A_PATH<<24),h:new SquareSet(0,START_CASTLE_H_PATH<<24)}},
      {white:{a:0,h:7},black:{a:56,h:63}});
  }
  /** Reconcile the native rights only when they change. The public mutable
   * container stays stable; discarded sides retain their original path, just
   * as canonical chessops-shaped clients expect. Native legality is sole
   * authority for whether those rights still exist. */
  reconcileNative(native:Board96):void {
    this.castlingRights=nativeRights(native);
    for(let i=0;i<4;i++){
      const sq=native.castleRookSquare(i),white=i<2,color=white?"white":"black",side=i%2?"a":"h";
      if(sq!==undefined&&this.rook[color][side]!==sq)this.path[color][side]=between(native.kingSquare(white?1:0),sq);
      this.rook[color][side]=sq;
    }
  }

  static empty(): Castles {
    return new Castles(SquareSet.empty());
  }

  clone(): Castles {
    const c = new Castles(this.castlingRights);
    c.rook = {
      white: { a: this.rook.white.a, h: this.rook.white.h },
      black: { a: this.rook.black.a, h: this.rook.black.h },
    };
    c.path = {
      white: { a: this.path.white.a, h: this.path.white.h },
      black: { a: this.path.black.a, h: this.path.black.h },
    };
    return c;
  }

  static fromSetup(setup: Setup): Castles {
    const c = new Castles(setup.castlingRights);
    for (const color of ["white", "black"] as Color[]) {
      const king = setup.board.kingOf(color);
      for (const square of setup.castlingRights) {
        const piece = setup.board.get(square);
        if (!piece || piece.role !== "rook" || piece.color !== color) continue;
        const side: CastlingSide = king !== undefined && (square & 7) > (king & 7) ? "h" : "a";
        c.rook[color][side] = square;
        c.path[color][side] = king === undefined ? SquareSet.empty() : between(king, square);
      }
    }
    return c;
  }

  discardRook(square: Square): void {
    this.castlingRights = this.castlingRights.without(square);
    for (const color of ["white", "black"] as Color[]) {
      for (const side of ["a", "h"] as CastlingSide[]) {
        if (this.rook[color][side] === square) this.rook[color][side] = undefined;
      }
    }
  }

  discardColor(color: Color): void {
    for (const side of ["a", "h"] as CastlingSide[]) {
      const rook = this.rook[color][side];
      if (rook !== undefined) this.castlingRights = this.castlingRights.without(rook);
      this.rook[color][side] = undefined;
      this.path[color][side] = SquareSet.empty();
    }
  }
}

export abstract class Position {
  readonly rules: Rules;
  board: Board;
  pockets: undefined;
  turn: Color;
  castles: Castles;
  epSquare: Square | undefined;
  remainingChecks: undefined;
  halfmoves: number;
  fullmoves: number;

  private variantIdentity?: Variant;
  private _native: NativeSnapshot|undefined;
  private _context: {board:Board["_b"];turn:Color;king:Square|undefined;blockersLo:number;blockersHi:number;checkersLo:number;checkersHi:number}|undefined;

  protected constructor(rules: Rules, initial = false) {
    this.rules = rules;
    this.board = initial ? Board.default() : Board.empty();
    this.pockets = undefined;
    this.turn = "white";
    this.castles = initial ? Castles.default() : Castles.empty();
    this.epSquare = undefined;
    this.remainingChecks = undefined;
    this.halfmoves = 0;
    this.fullmoves = 1;
  }

  reset(): void {
    const d = Chess.default();
    this.variantIdentity = undefined;
    this.board = d.board.clone();
    this.turn = d.turn;
    this.castles = d.castles.clone();
    this.epSquare = d.epSquare;
    this.halfmoves = d.halfmoves;
    this.fullmoves = d.fullmoves;
    this.invalidate();
  }

  protected setupUnchecked(setup: Setup): void {
    this.variantIdentity = setup.variant;
    this.board = setup.board.clone();
    this.turn = setup.turn;
    this.castles = Castles.fromSetup(setup);
    this.epSquare = setup.epSquare;
    this.halfmoves = setup.halfmoves;
    this.fullmoves = setup.fullmoves;
    this.invalidate();
  }

  /** baseline keeps the RAW ep square on the position (toSetup() applies the
   * legalEpSquare filter); this internal view mirrors that. */
  private toSetupRaw(): Setup {
    return {
      ...(this.variantIdentity === undefined ? {} : { variant: this.variantIdentity }),
      board: this.board,
      pockets: undefined,
      turn: this.turn,
      castlingRights: this.castles.castlingRights,
      epSquare: this.epSquare,
      remainingChecks: undefined,
      halfmoves: this.halfmoves,
      fullmoves: this.fullmoves,
    };
  }
  private invalidate(): void {
    this._native = undefined;
    this._context = undefined;
  }

  private rememberNative(position: Board96):void {
    this._native={board:this.board._b,rights:this.castles.castlingRights,turn:this.turn,ep:this.epSquare,half:this.halfmoves,full:this.fullmoves,position,destinations:undefined,firstFrom:undefined,firstLo:undefined,firstHi:undefined};
  }

  private isCanonicalStart():boolean {
    return this.board.isDefaultSnapshot()&&this.turn==="white"&&this.epSquare===undefined&&this.halfmoves===0&&this.fullmoves===1&&
      (this.variantIdentity===undefined||this.variantIdentity==="standard")&&this.castles.castlingRights.lo===0x81&&this.castles.castlingRights.hi===(0x81000000|0);
  }
  private destinationProjection():Int32Array|undefined {
    // Canonical start is the only shared immutable position projection.
    // Any board/rights/clock/turn edit uses normal generation ownership.
    if(this.isCanonicalStart())return initialDestinations??=projectDestinations(Board96.fromFen());
    const native=this[nativePosition]();if(!native)return undefined;
    const generation=this._native!;
    return generation.destinations??=projectDestinations(native);
  }

  /** Internal playable native projection. Public facade setters replace
   * board._b; metadata identities/values invalidate the projection too. */
  [nativePosition](): Board96|null {
    const prev=this._native;
    const board=this.board._b,rights=this.castles.castlingRights;
    if(prev&&prev.board===board&&prev.rights===rights&&prev.turn===this.turn&&prev.ep===this.epSquare&&prev.half===this.halfmoves&&prev.full===this.fullmoves)return prev.position;
    const position=this.isCanonicalStart()?Board96.fromFen():nativeFromSetup(this.toSetupRaw());
    if(position?.isChess960)this.variantIdentity="chess960";
    this._native={board,rights,turn:this.turn,ep:this.epSquare,half:this.halfmoves,full:this.fullmoves,position,destinations:undefined,firstFrom:undefined,firstLo:undefined,firstHi:undefined};
    return position;
  }

  toSetup(): Setup {
    return {
      ...(this.variantIdentity === undefined ? {} : { variant: this.variantIdentity }),
      board: this.board.clone(),
      pockets: undefined,
      turn: this.turn,
      castlingRights: this.castles.castlingRights,
      epSquare: this.legalEpSquare(),
      remainingChecks: undefined,
      halfmoves: Math.min(this.halfmoves, 150),
      fullmoves: Math.min(Math.max(this.fullmoves, 1), 9999),
    };
  }

  /** baseline legalEpSquare: the ep square survives into a Setup only when a
   * legal ep capture exists. */
  private legalEpSquare(): Square | undefined {
    if (this.epSquare === undefined) return undefined;
    const native=this[nativePosition]();if(native)return native.hasLegalEp()?this.epSquare:undefined;
    return undefined;
  }

  kingAttackers(square: Square, attacker: Color, occupied: SquareSet): SquareSet {
    const r = engineAttacks.attackersTo(
      boardToEngine(this.board),
      square,
      attacker === "white" ? (0 as never) : (1 as never),
      { lo: occupied.lo >>> 0, hi: occupied.hi >>> 0 },
    );
    return toFacadeSet(r);
  }

  ctx(): Context {
    const us=this.turn, state=this.board._b, cached=this._context;
    if(cached&&cached.board===state&&cached.turn===us)return {
      king:cached.king,blockers:new SquareSet(cached.blockersLo,cached.blockersHi),
      checkers:new SquareSet(cached.checkersLo,cached.checkersHi),variantEnd:false,mustCapture:false
    };
    const them:Color=us==="white"?"black":"white",king=this.board.kingOf(us),o=state.occupied;
    let bl=0,bh=0,cl=0,ch=0;
    if(king!==undefined){
      const enemy=state[them];
      const check=engineAttacks.attackersTo(boardToEngine(this.board),king,them==="white"?(0 as never):(1 as never),o);
      cl=check.lo;ch=check.hi;
      // Potential opposing sliders on empty rays, not occupied attacks.
      // A single intervening piece (either colour) is a context blocker.
      const r=engineAttacks.emptyRookRays[king],b=engineAttacks.emptyBishopRays[king];
      const sl=((r.lo&(state.rook.lo|state.queen.lo))|(b.lo&(state.bishop.lo|state.queen.lo)))&enemy.lo;
      const sh=((r.hi&(state.rook.hi|state.queen.hi))|(b.hi&(state.bishop.hi|state.queen.hi)))&enemy.hi;
      for(let h=0;h<2;h++){
        let bits=h?sh:sl;
        while(bits){const sq=h*32+31-Math.clz32(bits&-bits);bits&=bits-1;const ray=engineAttacks.between(king,sq),l=ray.lo&o.lo,k=ray.hi&o.hi;
          if((l===0||k===0)&&(l|k)!==0&&(((l|k)&((l|k)-1))===0)){bl|=l;bh|=k;}
        }
      }
    }
    this._context={board:state,turn:us,king,blockersLo:bl,blockersHi:bh,checkersLo:cl,checkersHi:ch};
    return {king,blockers:new SquareSet(bl,bh),checkers:new SquareSet(cl,ch),variantEnd:false,mustCapture:false};
  }

  clone(): Position {
    const c = Object.create(Object.getPrototypeOf(this)) as Position;
    this.copyInto(c);
    return c;
  }

  protected copyInto(target: Position): void {
    target.variantIdentity=this.variantIdentity;
    target.board = this.board.clone();
    target.turn = this.turn;
    target.castles = this.castles.clone();
    target.epSquare = this.epSquare;
    target.halfmoves = this.halfmoves;
    target.fullmoves = this.fullmoves;
    target.dropCache();
  }

  /** Internal: drop the cached engine position after any mutation. */
  dropCache(): void {
    this.invalidate();
  }

  dropDests(_ctx?: Context): SquareSet {
    return SquareSet.empty();
  }

  dests(square: Square, _ctx?: Context): SquareSet {
    if(!Number.isInteger(square)||square<0||square>=64)return SquareSet.empty();
    const own=this.board._b[this.turn],bit=1<<(square&31);
    if(!((square<32?own.lo:own.hi)&bit))return SquareSet.empty();
    if(this.isCanonicalStart()){
      const dest=initialDestinations??=projectDestinations(Board96.fromFen());
      return new SquareSet(dest[square<<1],dest[(square<<1)+1]);
    }
    const native=this[nativePosition]();if(!native)return SquareSet.empty();
    const g=this._native!;
    if(g.destinations)return new SquareSet(g.destinations[square<<1],g.destinations[(square<<1)+1]);
    if(g.firstFrom===square)return new SquareSet(g.firstLo!,g.firstHi!);
    // One-shot interaction after a move: generate only the requested origin.
    // A second different origin makes a full projection worthwhile.
    if(g.firstFrom!==undefined){const dest=g.destinations=projectDestinations(native);return new SquareSet(dest[square<<1],dest[(square<<1)+1]);}
    let lo=0,hi=0;const n=native.legalMovesFromInto(square,destinationScratch);
    for(let i=0;i<n;i++){const to=(destinationScratch[i]>>>6)&63;if(to<32)lo|=1<<to;else hi|=1<<(to-32);}
    g.firstFrom=square;g.firstLo=lo;g.firstHi=hi;
    return new SquareSet(lo,hi);
  }

  isVariantEnd(): boolean {
    return false;
  }

  variantOutcome(_ctx?: Context): { winner: Color | undefined } | undefined {
    return undefined;
  }

  hasInsufficientMaterial(color: Color): boolean {
    const own = (r: "pawn" | "knight" | "bishop" | "rook" | "queen" | "king") => this.board.pieces(color, r);
    if (own("pawn").nonEmpty() || own("rook").nonEmpty() || own("queen").nonEmpty()) return false;
    const knights = own("knight");
    const bishops = own("bishop");
    if (knights.isEmpty() && bishops.isEmpty()) return true; // bare king
    if (knights.size() + bishops.size() === 1) return true; // single minor
    if (bishops.isEmpty()) return false; // knights can mate with cooperation
    // only bishops: insufficient unless they cover both square colors
    let dark = false;
    let light = false;
    for (const s of bishops) {
      if (((s >> 3) + (s & 7)) % 2 === 1) dark = true;
      else light = true;
    }
    return !(dark && light);
  }

  isInsufficientMaterial(): boolean {
    return this[nativePosition]()?.isInsufficientMaterial()??false;
  }

  hasDests(_ctx?: Context): boolean {
    const native=this[nativePosition]();if(native)return native.countLegalMoves()>0;
    return false;
  }

  isLegal(move: Move, _ctx?: Context): boolean {
    if (isDrop(move)) return false;
    const word=nativeWord(move);
    if(this.isCanonicalStart())return canonicalStartLegal(word);
    const native=this[nativePosition]();if(native)return native.isLegal(word);
    return false;
  }

  isCheck(): boolean {
    return this[nativePosition]()?.inCheck()??false;
  }

  isEnd(_ctx?: Context): boolean {
    return this.isVariantEnd() || this.isCheckmate() || this.isStalemate();
  }

  isCheckmate(_ctx?: Context): boolean {
    return this[nativePosition]()?.isCheckmate()??false;
  }

  isStalemate(_ctx?: Context): boolean {
    return this[nativePosition]()?.isStalemate()??false;
  }

  outcome(_ctx?: Context): { winner: Color | undefined } | undefined {
    if (this.isVariantEnd()) return this.variantOutcome();
    if (this.isCheckmate()) return { winner: this.turn === "white" ? "black" : "white" };
    if (this.isStalemate() || this.isInsufficientMaterial()) return { winner: undefined };
    return undefined;
  }

  allDests(_ctx?: Context): Map<Square, SquareSet> {
    // One entry per own piece, including empty destinations. The internal
    // projection never escapes; callers own every returned SquareSet and Map.
    const dest=this.destinationProjection(),out=new Map<Square,SquareSet>();
    if(!dest)return out;
    const own=this.board._b[this.turn];
    for(let h=0;h<2;h++){let bits=h?own.hi:own.lo;while(bits){const sq=h*32+31-Math.clz32(bits&-bits);bits&=bits-1;out.set(sq,new SquareSet(dest[sq<<1],dest[(sq<<1)+1]));}}
    return out;
  }

  play(move: Move): void {
    if (isDrop(move)) throw new Error("Drops are not supported in standard chess");
    const word=nativeWord(move),start=this.isCanonicalStart();
    // The immutable canonical projection is generated by native legality,
    // so no second conversion or validation is needed for its 20 moves.
    const native=start?(canonicalStartLegal(word)?Board96.fromFen():null):this[nativePosition]();
    if(native&&(start||native.isLegal(word))){
      const rightsBefore=native.castlingRights;
      native.playTrusted(word);
      this.board._b=nativeBoardProjection(native,this.board._b);
      this.turn=native.turn?"white":"black";
      this.epSquare=native.epSquare??undefined;this.halfmoves=native.halfmove;this.fullmoves=native.fullmove;
      if(native.castlingRights!==rightsBefore)this.castles.reconcileNative(native);
      this.invalidate();
      this.rememberNative(native);
      return;
    }
    throw new PositionError("Illegal move or non-playable setup");
  }
}

export class Chess extends Position {
  private constructor(initial = false) {
    super("chess",initial);
  }

  static default(): Chess {
    return new Chess(true);
  }

  static fromSetup(setup: Setup): Result<Chess, PositionError> {
    const pos = new Chess();
    pos.setupUnchecked(setup);
    if(pos[nativePosition]())return Result.ok(pos);
    return Result.err(new PositionError("Invalid playable Board96 setup"));
  }

  clone(): Chess {
    const c = Object.create(Object.getPrototypeOf(this)) as Chess;
    this.copyInto(c);
    return c;
  }
}

export const pseudoDests = (pos: Position, square: Square, _ctx: Context): SquareSet => pos.dests(square);

export const equalsIgnoreMoves = (left: Position, right: Position): boolean =>
  boardEquals(left.board, right.board) &&
  left.turn === right.turn &&
  left.castles.castlingRights.equals(right.castles.castlingRights) &&
  left.epSquare === right.epSquare;

export const castlingSide = (pos: Position, move: Move): CastlingSide | undefined => {
  if (isDrop(move)) return undefined;
  const piece = pos.board.get(move.from);
  if (!piece || piece.role !== "king") return undefined;
  const df = (move.to & 7) - (move.from & 7);
  if (Math.abs(df) < 2) return undefined;
  return df > 0 ? "h" : "a";
};

export const normalizeMove = (pos: Position, move: Move): Move => {
  if (isDrop(move)) return move;
  const side = castlingSide(pos, move);
  if (side) {
    const rook = pos.castles.rook[pos.turn][side];
    if (rook !== undefined) return { from: move.from, to: rook, promotion: move.promotion };
  }
  return move;
};

export const isStandardMaterialSide = (board: Board, color: Color): boolean =>
  board.pieces(color, "pawn").isEmpty() &&
  board.pieces(color, "knight").isEmpty() &&
  board.pieces(color, "bishop").isEmpty() &&
  board.pieces(color, "rook").size() === 2 &&
  board.pieces(color, "queen").size() === 1 &&
  board.kingOf(color) !== undefined;

export const isStandardMaterial = (pos: Chess): boolean =>
  isStandardMaterialSide(pos.board, "white") && isStandardMaterialSide(pos.board, "black");
