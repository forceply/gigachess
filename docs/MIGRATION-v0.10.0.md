# Migration from 0.9.0 to 0.10.0

The package keeps the native, core, fast, chess.js and chessops import
surfaces. No required runtime dependencies and no changes to the Board96
v1 wire layout, packed moves2 or Polyglot keys.

Native consumers can use `legalSanMoves(board, from?)` when they need a
complete independently owned SAN list, and direct descending coordinate
array projection instead of materializing an array and reversing it.
Use these additive helpers only for matching output contracts. Existing
caller-owned scratch APIs remain available; the new convenience helper
adds a reentrant borrow/exception guard.

The plain FEN parser now infers Chess960 only from **active** nonstandard
castling geometry, not a king that has moved and has no remaining castling
rights. If your application knows the authoritative variant, continue to
use explicit `Board96.fromFenWithVariant(fen, "chess960")` (or "standard").
Castling-free Chess960 identity cannot be recovered from FEN alone.

This release does not include the experimental bulk SAN token endpoint
or alternative packed backing prototypes. Existing checked/trusted replay
and per-move SAN APIs remain available. See qualification for bounded
performance evidence and remaining tradeoffs.
