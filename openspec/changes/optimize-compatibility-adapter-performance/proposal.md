# Optimize chess.js and chessops compatibility adapters

## Why
GigaChess 0.8.0 is optimized around the native Board96 and packed moves2 API.
Many developers instead migrate via the documented chess.js and chessops
drop-in entry points. Native benchmark results do not establish competitive
performance for these compatibility contracts. A local preliminary synthetic
smoke exercise indicates both important wins and a serious chessops
destination-count deficit; adapter-specific optimization is therefore justified.

## What Changes
- Establish a version-pinned, equivalent-work adapter benchmark and differential
  oracle suite; measure public calls with real return objects and state semantics.
- Profile adapter boundaries; optimize as many comparable operations as possible,
  prioritizing the chessops destination path, without degrading native API
  performance, correctness, compatibility or ownership.
- Retain independent chess.js and chessops surfaces over a single native engine.
  No required WASM, duplicate rules engine, new runtime dependency or change to
  Board96/moves2, hash, variant or native API contracts.
- Qualify cold/warm, mutation-sensitive, GC and consumer workloads across
  supported platforms; document wins, losses, exclusions and uncertainty.
- Deliver an independently qualified release candidate and migration notes
  for a future minor release; do not publish or tag without owner approval.

## Capabilities
### New Capabilities
- `gigachess-compatibility-adapter-performance`: matched public adapter APIs,
  independent correctness, native regression gates and bounded public claims.

### Modified Capabilities
None. Existing API/rules contracts and ADR-021 remain binding; scope includes
documented compatibility only, not every feature of either reference library.

## Impact
`src/nativeChess.ts`, `src/chessjs.ts`, `src/chessops/*`, tests, bench lab,
qualification and public documentation. Native source may change only for
measured shared improvements preserving the native-first gates. Coordinate
with `close-pure-typescript-performance-gaps` (separate proposal at b913f758),
`compact-core-rust-parity-v0.7.0` and `explicit-board96-variant`; do not
silently absorb, archive, overwrite or fork their requirements.
