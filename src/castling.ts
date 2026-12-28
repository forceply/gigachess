// src/castling.ts — Standard Chess 4-bit castling mask, O(1) clear table, and precomputed rights
import type { CastlingRights, Position } from "./types.js";
import { Color, Role } from "./types.js";
import { squareRank, squareFile } from "./util.js";

export type CastlingPlan = {
  side: "king" | "queen";
  kingFrom: number;
  kingTo: number; // normalized landing square (6/2/62/58)
  rookFrom: number;
  rookTo: number; // 5/3/61/59
};

import { CASTLE_WK, CASTLE_WQ, CASTLE_BK, CASTLE_BQ, getCastlingMask } from "./castlingClearance.js";
export { CASTLE_WK, CASTLE_WQ, CASTLE_BK, CASTLE_BQ, CASTLE_CLEAR_STD, CASTLE_PATH_LO, CASTLE_PATH_HI, getCastlingMask } from "./castlingClearance.js";

/** Standard castling plans (immutable/frozen singletons) */
export const PLAN_WHITE_K: CastlingPlan = Object.freeze({
  side: "king",
  kingFrom: 4,
  kingTo: 6,
  rookFrom: 7,
  rookTo: 5,
});

export const PLAN_WHITE_Q: CastlingPlan = Object.freeze({
  side: "queen",
  kingFrom: 4,
  kingTo: 2,
  rookFrom: 0,
  rookTo: 3,
});

export const PLAN_BLACK_K: CastlingPlan = Object.freeze({
  side: "king",
  kingFrom: 60,
  kingTo: 62,
  rookFrom: 63,
  rookTo: 61,
});

export const PLAN_BLACK_Q: CastlingPlan = Object.freeze({
  side: "queen",
  kingFrom: 60,
  kingTo: 58,
  rookFrom: 56,
  rookTo: 59,
});

/** Precomputed 16-entry FEN castling string lookup table */
export const CASTLING_FEN_STR: readonly string[] = [
  "-", "K", "Q", "KQ", "k", "Kk", "Qk", "KQk",
  "q", "Kq", "Qq", "KQq", "kq", "Kkq", "Qkq", "KQkq"
];

/** A genuinely immutable ReadonlySet: Object.freeze(new Set()) is NOT safe. */
export function fixedRookRights(squares: Iterable<number>): ReadonlySet<number> {
  const entries = Object.freeze(Array.from(squares));
  const rights: ReadonlySet<number> = Object.freeze({
    get size() { return entries.length; },
    has(square: number) { return entries.includes(square); },
    keys() { return entries.values(); },
    values() { return entries.values(); },
    entries() { return entries.map((square): [number, number] => [square, square]).values(); },
    forEach(callback: (value: number, key: number, set: ReadonlySet<number>) => void, thisArg?: unknown) {
      for (const square of entries) callback.call(thisArg, square, square, rights);
    },
    [Symbol.iterator]() { return entries.values(); },
    [Symbol.toStringTag]: "Set",
  });
  return rights;
}

const WHITE_SETS: readonly ReadonlySet<number>[] = [
  fixedRookRights([]), fixedRookRights([7]), fixedRookRights([0]), fixedRookRights([0, 7]),
];
const BLACK_SETS: readonly ReadonlySet<number>[] = [
  fixedRookRights([]), fixedRookRights([63]), fixedRookRights([56]), fixedRookRights([56, 63]),
];

/** Precomputed 16-entry CastlingRights table for standard chess (zero allocations) */
export const CASTLING_RIGHTS_TABLE: readonly CastlingRights[] = (() => {
  const table: CastlingRights[] = [];
  for (let mask = 0; mask < 16; mask++) {
    table.push(Object.freeze({
      white: WHITE_SETS[mask & 3],
      black: BLACK_SETS[(mask >> 2) & 3],
      whiteKing: (mask & CASTLE_WK) !== 0,
      whiteQueen: (mask & CASTLE_WQ) !== 0,
      blackKing: (mask & CASTLE_BK) !== 0,
      blackQueen: (mask & CASTLE_BQ) !== 0,
      mask,
    }));
  }
  return Object.freeze(table);
})();

// The editor/reference traversal lists are not needed by the native Board96
// clearance kernel; keep their existing initialization out of its import graph.
export const CASTLE_TRAVERSAL_WHITE: (readonly number[])[] = new Array(64);
export const CASTLE_TRAVERSAL_BLACK: (readonly number[])[] = new Array(64);
for (let kFile = 0; kFile < 8; kFile++) {
  for (let rFile = 0; rFile < 8; rFile++) {
    const idx = (kFile << 3) | rFile;
    const travW: number[] = [], travB: number[] = [];
    if (kFile !== rFile) {
      const kLanding = rFile > kFile ? 6 : 2;
      if (kLanding !== kFile) {
        const step = kLanding > kFile ? 1 : -1;
        for (let f = kFile + step; ; f += step) {
          travW.push(f); travB.push(56 + f);
          if (f === kLanding) break;
        }
      }
    }
    CASTLE_TRAVERSAL_WHITE[idx] = travW;
    CASTLE_TRAVERSAL_BLACK[idx] = travB;
  }
}

export function castlingPlanFor(color: Color, ks: number, rs: number): CastlingPlan {
  const rank = squareRank(ks);
  const isKingSide = squareFile(rs) > squareFile(ks);
  return {
    side: isKingSide ? "king" : "queen",
    kingFrom: ks,
    kingTo: isKingSide ? (rank << 3) | 6 : (rank << 3) | 2,
    rookFrom: rs,
    rookTo: isKingSide ? (rank << 3) | 5 : (rank << 3) | 3,
  };
}

export function planForDest(plans: CastlingPlan[], to: number): CastlingPlan | null {
  for (let i = 0; i < plans.length; i++) {
    const p = plans[i];
    if (p.rookFrom === to || p.kingTo === to) return p;
  }
  return null;
}

function pieceRoleAndColorAt(b: Position["board"], sqIdx: number): { color: Color; role: Role } | undefined {
  const bit = sqIdx < 32 ? (1 << sqIdx) >>> 0 : (1 << (sqIdx - 32)) >>> 0;
  const occ = sqIdx < 32 ? b.occupied.lo : b.occupied.hi;
  if (((occ & bit) >>> 0) === 0) return undefined;
  const whiteW = sqIdx < 32 ? b.white.lo : b.white.hi;
  const color = ((whiteW & bit) >>> 0) !== 0 ? Color.White : Color.Black;
  const rookW = sqIdx < 32 ? b.rook.lo : b.rook.hi;
  if (((rookW & bit) >>> 0) !== 0) return { color, role: Role.Rook };
  const kingW = sqIdx < 32 ? b.king.lo : b.king.hi;
  if (((kingW & bit) >>> 0) !== 0) return { color, role: Role.King };
  return { color, role: Role.Pawn };
}

export function detectCastling(pos: Position, from: number, to: number): CastlingPlan | null {
  if (!pos.isChess960) {
    const mask = pos.castlingMask ?? getCastlingMask(pos);
    if (mask === 0) return null;
    if (pos.turn === Color.White) {
      if ((mask & (CASTLE_WK | CASTLE_WQ)) === 0 || from !== 4) return null;
      if (to === 7 || to === 6) {
        if ((mask & CASTLE_WK) === 0) return null;
        if (to === 6 && pieceRoleAndColorAt(pos.board, 6)) return null;
        const rp = pieceRoleAndColorAt(pos.board, 7);
        if (rp && rp.color === Color.White && rp.role === Role.Rook) return PLAN_WHITE_K;
      } else if (to === 0 || to === 2) {
        if ((mask & CASTLE_WQ) === 0) return null;
        if (to === 2 && pieceRoleAndColorAt(pos.board, 2)) return null;
        const rp = pieceRoleAndColorAt(pos.board, 0);
        if (rp && rp.color === Color.White && rp.role === Role.Rook) return PLAN_WHITE_Q;
      }
      return null;
    } else {
      if ((mask & (CASTLE_BK | CASTLE_BQ)) === 0 || from !== 60) return null;
      if (to === 63 || to === 62) {
        if ((mask & CASTLE_BK) === 0) return null;
        if (to === 62 && pieceRoleAndColorAt(pos.board, 62)) return null;
        const rp = pieceRoleAndColorAt(pos.board, 63);
        if (rp && rp.color === Color.Black && rp.role === Role.Rook) return PLAN_BLACK_K;
      } else if (to === 56 || to === 58) {
        if ((mask & CASTLE_BQ) === 0) return null;
        if (to === 58 && pieceRoleAndColorAt(pos.board, 58)) return null;
        const rp = pieceRoleAndColorAt(pos.board, 56);
        if (rp && rp.color === Color.Black && rp.role === Role.Rook) return PLAN_BLACK_Q;
      }
      return null;
    }
  }

  // Chess960 fallback
  if (pos.castling.white.size === 0 && pos.castling.black.size === 0) return null;
  const piece = pieceRoleAndColorAt(pos.board, from);
  if (!piece || piece.role !== Role.King || piece.color !== pos.turn) return null;
  const rights = piece.color === Color.White ? pos.castling.white : pos.castling.black;
  if (rights.size === 0) return null;
  const rank = squareRank(from);
  // Input form 1: king captures own rook on its origin square (baseline/960).
  if (rights.has(to) && squareRank(to) === rank) {
    const target = pieceRoleAndColorAt(pos.board, to);
    if (target && target.color === piece.color && target.role === Role.Rook) {
      return castlingPlanFor(piece.color, from, to);
    }
  }
  // Input form 2: normalized landing square — a two-file step on the same rank.
  if (squareRank(to) === rank && Math.abs(squareFile(to) - squareFile(from)) === 2) {
    // The landing square must be empty for castling.
    if (!pieceRoleAndColorAt(pos.board, to)) {
      for (const rs of rights) {
        const plan = castlingPlanFor(piece.color, from, rs);
        if (plan.kingTo !== to) continue;
        // The right's rook must actually be present on its origin square.
        const rp = pieceRoleAndColorAt(pos.board, rs);
        if (rp && rp.color === piece.color && rp.role === Role.Rook) return plan;
      }
    }
  }
  return null;
}

