// MIT GigaChess — shared native and reference castling clearance masks.
import type { Position } from "./types.js";

export const CASTLE_WK = 1; // 0b0001
export const CASTLE_WQ = 2; // 0b0010
export const CASTLE_BK = 4; // 0b0100
export const CASTLE_BQ = 8; // 0b1000

/**
 * Precomputed 64-entry lookup table for single-cycle rights clearing.
 * Clears rights when king or rook moves or is captured on standard squares.
 */
export const CASTLE_CLEAR_STD = new Uint8Array(64);
CASTLE_CLEAR_STD.fill(0x0F);
CASTLE_CLEAR_STD[4] = 0x0C;  // e1 (White King) -> clears WK | WQ (12)
CASTLE_CLEAR_STD[60] = 0x03; // e8 (Black King) -> clears BK | BQ (3)
CASTLE_CLEAR_STD[7] = 0x0E;  // h1 (White King Rook) -> clears WK (14)
CASTLE_CLEAR_STD[0] = 0x0D;  // a1 (White Queen Rook) -> clears WQ (13)
CASTLE_CLEAR_STD[63] = 0x0B; // h8 (Black King Rook) -> clears BK (11)
CASTLE_CLEAR_STD[56] = 0x07; // a8 (Black Queen Rook) -> clears BQ (7)

export function getCastlingMask(pos: Position): number {
  if (pos.castlingMask !== undefined) return pos.castlingMask;
  let mask = 0;
  if (pos.castling.white.has(7)) mask |= CASTLE_WK;
  if (pos.castling.white.has(0)) mask |= CASTLE_WQ;
  if (pos.castling.black.has(63)) mask |= CASTLE_BK;
  if (pos.castling.black.has(56)) mask |= CASTLE_BQ;
  return mask;
}

/**
 * Precomputed 128-entry tables for rank-0 (White: 0..63) and rank-7 (Black: 64..127)
 * castling path clearance in Chess960 and standard chess.
 * Single-cycle check: ((CASTLE_PATH_LO[idx] & occ.lo) | (CASTLE_PATH_HI[idx] & occ.hi)) === 0
 */
export const CASTLE_PATH_LO = new Uint32Array(128);
export const CASTLE_PATH_HI = new Uint32Array(128);

for (let kFile = 0; kFile < 8; kFile++) {
  for (let rFile = 0; rFile < 8; rFile++) {
    const idx = (kFile << 3) | rFile;
    if (kFile === rFile) continue;
    const isKingSide = rFile > kFile;
    const kLanding = isKingSide ? 6 : 2;
    const rLanding = isKingSide ? 5 : 3;
    // Clearance excludes initial king and rook, includes both travel intervals.
    let rank0Mask = 0;
    const minK = Math.min(kFile, kLanding);
    const maxK = Math.max(kFile, kLanding);
    const minR = Math.min(rFile, rLanding);
    const maxR = Math.max(rFile, rLanding);
    for (let f = 0; f < 8; f++) {
      if (f === kFile || f === rFile) continue;
      if ((f >= minK && f <= maxK) || (f >= minR && f <= maxR)) rank0Mask |= (1 << f) >>> 0;
    }
    CASTLE_PATH_LO[idx] = rank0Mask >>> 0;
    CASTLE_PATH_HI[64 + idx] = (rank0Mask << 24) >>> 0;
  }
}
