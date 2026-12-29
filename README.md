<p align="center">
  <img src="https://raw.githubusercontent.com/forceply/gigachess/main/assets/logo.png" width="220" alt="GigaChess logo" />
</p>

<h1 align="center">GigaChess</h1>

<p align="center">
  <strong>One of the fastest tested pure JavaScript/TypeScript chess libraries.</strong><br />
  Native Board96 · moves2 · legal moves · high-throughput checked and trusted replay. Zero runtime dependencies. No WebAssembly.
</p>

<p align="center">
  <a href="https://github.com/forceply/gigachess/actions/workflows/ci.yml"><img src="https://github.com/forceply/gigachess/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/gigachess"><img src="https://img.shields.io/npm/v/gigachess?style=flat-square&color=blue" alt="npm version"></a>
  <a href="https://bundlephobia.com/package/gigachess"><img src="https://img.shields.io/bundlephobia/minzip/gigachess?style=flat-square" alt="Bundle size"></a>
  <a href="https://github.com/forceply/gigachess/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://forceply.com/libraries/gigachess"><strong>Project website</strong></a> · <a href="https://forceply.com/developers">Developer recipes</a> · <a href="https://forceply.com/benchmarks/gigachess">Benchmarks</a>
</p>

---

## GigaChess 0.10.1: lossless PGN writer correction

The patch corrects black-first and nested variation move numbering from the
replaced move's context, including FEN setup side and fullmove. It also
preserves parsed semicolon comments containing a literal closing brace
instead of producing invalid brace-delimited PGN. The core and ChessTree
writers share the formatting rules. Unrepresentable manually constructed
multiline or untrimmed comments containing a closing brace are rejected.

Install the patch with `npm install gigachess@0.10.1`. The Board96 rules engine,
moves2 wire contract and compatibility adapters are unchanged. The new
writer is verified against PgnVault's independent strict parser and the
existing self-roundtrip tests. Annotation-only writing can incur up to
5.5% measured overhead; ordinary mainline processing remains close to
0.10.0. See [patch qualification](docs/QUALIFICATION-v0.10.1.md).

## GigaChess 0.10.0: native-first complete workflows

The native API is designed for full chess application work: game replay,
history navigation, interactive position/move queries and logical position
processing. Use familiar compatibility adapters when migrating existing
applications, and native Board96 APIs for new code.

Across five complete matched workflows on six Node 22/24 configurations
(Linux, Windows, macOS; x64/ARM64), the exact 0.10.0 candidate's native
source won all 30 comparisons with 95% confidence against each external reference and its own
adapter. Equal-workflow geometric mean:

| Reference | Native vs reference | Native vs compatible adapter |
|---|---:|---:|
| chess.js 1.4.0 | **50.44×** | **3.02×** |
| chessops 0.15.2 | **3.49×** | **2.26×** |

For 256 real chess games, the representative Linux x64 Node24 run replayed
approximately 13,000 games/s with native Board96. The tested workload
includes checked SAN replay and the complete final logical position,
with PGN tokenization and table initialization outside warm timing.

The compatible chessops facade also won 144/144 nominal matched warm
cells (136 confirmed). Cold import, independent mutable board construction,
and specific primitives remain distinct tradeoffs; see the
[full qualification](docs/QUALIFICATION-v0.10.0.md) and
[migration guide](docs/MIGRATION-v0.10.0.md). No universal fastest claim.

## Historical GigaChess 0.9.0: native speed, familiar APIs

Build chess apps with familiar APIs, exceptional throughput and no required
WebAssembly or native binaries. GigaChess is MIT-licensed and ships **zero
runtime dependencies**, so it is straightforward to integrate in open-source
and commercial applications. Pick the native Board96 API for maximum control,
or one of the two compatibility adapters for supported existing workflows.

### Native Board96: measured competitive performance

On six completed Linux, Windows and macOS Node.js 22/24 configurations
(x64/ARM64), the **published GigaChess 0.9.0** native API matched all
**120/120** workload/configuration output checks against chess.js 1.4.0 and
chessops 0.15.2. Across these 20 standard-chess end-product workloads:

- **120/120 nominal wins against chess.js** (119 conclusive).
- **104/120 nominal wins against chessops** (100 conclusive).

| Matched logical end product | vs chess.js 1.4.0 | vs chessops 0.15.2 |
|---|---:|---:|
| Construct + render FEN | **3.96–5.48×** | **2.59–3.74×** |
| Complete legal SAN list | **9.83–16.53×** | **3.12–4.44×** |
| Checked eight-ply SAN replay + FEN | **92.82–107.01×** | **2.89–3.40×** |
| Checked real-game SAN replay (256 games) | **110.11–142.69×** | **2.58–3.19×** |
| Exact perft depth 2 | **62.89–74.60×** | **4.57–5.42×** |
| Mixed move/FEN/status/projection workflow | **166.98–174.21×** | **2.51–2.98×** |

Ranges are minimum–maximum paired geometric point ratios across the six
configurations, not confidence intervals. A nominal win exceeds 1×; a
conclusive win is ≥1.05× with paired 95% lower confidence bound >1×.
The comparison uses complete logical outputs, not packed counts against
object lists. Reference API overhead is part of these end-product
measurements (e.g., chess.js history and verbose move objects); they are
not isolated algorithm benchmarks. Chessops is faster in repeated
single-origin and all-destination output workloads; cold root import is
slower than either reference. Browser and nonstandard-variant native
performance are not established by this matrix.

[Complete native 0.9.0 report, limitations and raw evidence](docs/BENCHMARKS-v0.9.0.md) · [Hosted six-configuration run](https://github.com/forceply/gigachess/actions/runs/52369988091) · [ForcePly benchmarks](https://forceply.com/benchmarks/gigachess)

### Faster in the vast majority of matched adapter benchmarks

The 0.9.0 adapter candidate outperformed the pinned reference libraries in
**185 of 204** matched workload/platform cells (181 conclusive wins). Across
six Node 22/24 configurations on Linux, Windows and macOS (x64/ARM64):

| Same public API workload | Peer | Observed speedup range |
|---|---|---:|
| Mixed FEN round trip | chess.js 1.4.0 | **2.78–4.08×** |
| SAN replay | chess.js 1.4.0 | **17.14–37.00×** |
| Verbose legal-move list | chess.js 1.4.0 | **37.83–47.82×** |
| Fresh default + destination count | chessops 0.15.2 | **5.19–8.22×** |
| Repeated e2 destinations | chessops 0.15.2 | **18.73–27.66×** |
| All destinations map | chessops 0.15.2 | **6.19–12.26×** |
| Fresh mixed-position destinations | chessops 0.15.2 | **1.25–1.58×** |
| Checked eight-move replay | chessops 0.15.2 | **1.63–2.17×** |

All 60 chess.js cells were conclusive wins; chessops 0.15.1 contributed
125/144 nominal wins. In a separate comparison against chessops 0.15.2,
GigaChess won 125/144 measured cells (123 conclusive). Chromium and WebKit
won all 12/12 measured adapter cells, with equivalent checked outputs.
All official quick gates passed across the six configurations (144/144).

Ranges are paired geometric speed ratios for identical API outputs, not native
packed-list versus object-list comparisons. A conclusive win requires at least
1.05× and a paired 95% confidence interval above 1. Small SquareSet operations,
some cold-start and borderline cells remain slower; the native ARM64 perft
control also showed a small adverse timing signal. Read the [complete qualification,
including limitations and raw receipt links](docs/COMPATIBILITY-ADAPTER-QUALIFICATION.md).
No blanket claim of fastest across every chess workload or platform.

- [Installation and drop-in examples](#-installation) · [Migration guide](docs/MIGRATION-v0.9.0.md)
- [Detailed adapter results](docs/COMPATIBILITY-ADAPTER-QUALIFICATION.md)
- [Previous 0.8.0 native replay qualification](docs/BENCHMARKS-v0.8.0.md)

### Native Board96 for demanding applications

Native Board96 supports validated replay records, prepared starts, event and
logical-position projections, exact SEE, geometry and conservative reachability.
It uses a checked 96-byte little-endian interchange format shared with
[GigaChess Rust](https://github.com/forceply/gigachess-rs); canonical moves2
store moves in two bytes. JS object overhead is additional. Neither library
requires the other. The independently qualified earlier 0.8.0 native replay and
WASM startup comparisons remain available in the [historical report](docs/BENCHMARKS-v0.8.0.md);
they are not 0.9.0 adapter results.

- **Pure TypeScript:** synchronous use without downloading a WASM runtime.
- **Chess rules:** standard chess, Chess960, SAN, UCI, FEN, PGN and annotated trees.
- **One engine:** native Board96 and the two compatibility adapters.
- **MIT licensed:** open-source or commercial integration.

### Optimized pure-JavaScript Board

The optional `gigachess/fast` entry delivers an independently minified ESM
Board with the same public rules and move encoding. Load the compact attack
and hash tables for peak throughput:

~~~ts
import { Board, ensureMagicTablesLoaded, ensureZobristLoaded } from "gigachess/fast";
await Promise.all([ensureMagicTablesLoaded(), ensureZobristLoaded()]);
const board = Board.fromFen();
~~~

Import the table-loading hooks from the SAME /fast entry: the ordinary
/core module has separate module-local caches. Specialized perft uses its
own reversible, clock-independent internal move path; makeMove/unmakeMove
still fully maintain Zobrist, castling, clocks, and move validation.
Both entry points work without awaiting attack tables; the synchronous fallback is exact. Await hash readiness before using Polyglot keys.

## 📦 Installation

Install from npm. This README documents version 0.9.0; older benchmark reports remain version-specific.

```bash
npm install gigachess@0.9.0
```

---

## 🚀 Quick Start

```ts
import { Board } from "gigachess";

// Initialize starting position
const board = Board.fromFen();

// Parse SAN and execute a legal move
const move = board.parseSan("e4");
if (move === null) throw new Error("Illegal move");
const undo = board.clone();
board.makeMove(move, undo);

console.log(board.toFen());    // 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'
console.log(board.inCheck());  // false

// Instant O(1) reversible unmake
board.unmakeMove(undo);
console.log(board.toFen());    // startpos restored
```

---

## Performance comparisons

The [0.9.0 native public-API benchmark report](docs/BENCHMARKS-v0.9.0.md)
compares the actual released package against pure JS/TS references across
six Node.js configurations. The [0.9.0 equivalent adapter benchmark qualification](docs/COMPATIBILITY-ADAPTER-QUALIFICATION.md)
includes corresponding reference versions, platform-specific methodology, exact
output checks, raw evidence and nonwins. The [0.8.0 native benchmark report](docs/BENCHMARKS-v0.8.0.md)
retains separate native pure-JS and Rust/WASM comparisons, including unfavorable
cells. These are different API workloads; don't combine their measurements.

---

## 🔄 Drop-in `chess.js` Compatibility

For supported `chess.js` APIs, switch the import:

```ts
// Simply replace your import:
// import { Chess } from "chess.js";
import { Chess } from "gigachess/chessjs";

const chess = new Chess();
chess.move("e4");
chess.move("e5");
console.log(chess.fen());     // 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2'
console.log(chess.history()); // ['e4', 'e5']
```

---

## Drop-in `chessops` Compatibility

For supported chessops-style APIs, change the package import (including supported
subpaths such as `gigachess/chessops/chess`, `gigachess/chessops/fen` and
`gigachess/chessops/san`):

```ts
import { Chess, parseSan, makeFen } from "gigachess/chessops";

const position = Chess.default();
const move = parseSan(position, "e4");
if (!move) throw new Error("Illegal move");
position.play(move);
console.log(makeFen(position.toSetup()));
```

The adapters support the documented interfaces, not every optional API or
variant of either upstream project. The native API remains the best route to
packed moves, buffer reuse and replay throughput. Both adapters are independently
implemented under MIT; chessops is used only as a development oracle.

---

## 💡 Common Recipes

### 1. Legal Move Generation
```ts
import { Board } from "gigachess";

const board = Board.fromFen();

// Visit an independently owned list (callbacks may reenter):
board.forEachLegalMove((move) => {
  console.log(board.toSan(move));
});

// Or write into a reusable caller-owned buffer without list allocation:
const buffer = new Uint16Array(256);
const count = board.legalMovesInto(buffer);
```

### 2. Game State & Terminal Checks
```ts
const board = Board.fromFen();

board.inCheck();               // false
board.isCheckmate();           // false
board.isStalemate();           // false
board.isSeventyFiveMoveDraw(); // false
board.isInsufficientMaterial();// false
board.turn;                    // 0 = Black, 1 = White
```

### 3. Incremental Polyglot Zobrist Hashing
```ts
import { Board, ensureZobristLoaded } from "gigachess";

// The compact Zobrist data is loaded on demand; no wait is needed for normal
// movegen, but await readiness before asking for a meaningful position key.
await ensureZobristLoaded();
const board = Board.fromFen();

// Fast 64-bit Polyglot key updated in O(1) during moves:
const hash = board.zobrist(); // { lo: number, hi: number }
console.log(board.zobristHex()); // "463b96181691fc9c"

// FIDE repetition equivalence ignores en-passant when the capture is illegal.
// Polyglot hashing intentionally retains its pseudo-legal EP rule; don't
// substitute the repetition key in opening-book or interoperable database keys.
const fideKey = board.repetitionKeyHex();
```

### 4. Chess960 (Fischer Random)
```ts
import { Board } from "gigachess";

// Load any of the 960 starting positions:
const board = Board.fromFen("rnqbbknr/pppppppp/8/8/8/8/PPPPPPPP/RNQBBKNR w KQkq - 0 1", true);
console.log(board.toFen());
```

### 5. Binary Move Stream Replay (`moves2`)
```ts
import { Board } from "gigachess";

// Replay full games from compact 16-bit buffers:
const moves = new Uint16Array([ /* packed 16-bit moves */ ]);
const board = Board.fromMoves2Trusted(moves); // trusted, already-validated data

// Files, network input and imported bytes should use the checked API:
const safeBoard = Board.fromMoves2Checked(moves);
// It rejects illegal moves (and truncated byte words) rather than mutating
// the board into an invalid position. Little-endian Uint8Array views with an
// odd byte offset are supported, too.
```

---

## 🔬 Under the Hood: Why GigaChess is Fast

1. **In-Place Bitboard Mutation**: Unlike engines that clone full state on every move, `Board` mutates bitboards in-place and uses a caller-owned Board96 snapshot for instant $O(1)$ rollback.
2. **32-bit integer pairs**: Bitboards use unsigned low/high words and typed lookup tables, avoiding BigInt arithmetic in hot move-generation loops.
3. **Stockfish Single-Pass Pin Analysis (`CheckContext`)**: Checkers and pin lines are computed once per position, turning legal move validation into fast bitwise intersections.
4. **Compact packed moves**: Independent Uint16Array results and caller-owned buffer APIs reduce allocation; no internal move-list cache.
5. **Compact sliding tables and perft state**: Split-half occupancy lookups, exact cold ray fallback, and independent compact perft state.
6. **Reusable canonical initial position**: Independent mutable state per board, plus less allocation in FEN and SAN hot paths.

---

## ForcePly ecosystem

Build the rest of your chess app around the rules engine.

- [GigaChess Rust](https://github.com/forceply/gigachess-rs) — The native Rust sibling with the shared Board96 and moves2 wire format.
- [GigaBoard](https://github.com/forceply/gigaboard) — React chessboard UI using GigaChess for synchronous rules and moves.

The JS/TS and Rust engines are separate implementations; neither requires the other. Board96 is a checked wire format, not a promise about native object memory layout.

[Explore ForcePly](https://forceply.com/libraries) · [Architecture and compatibility](https://forceply.com/developers#compatibility)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development and testing. Bug reports with a FEN, move sequence, expected result and package version are particularly useful. For performance changes, include reproducible benchmark evidence.

## 📜 License

MIT © [Itshak](https://github.com/itshak) & [GigaChess Contributors](https://github.com/forceply/gigachess/graphs/contributors).

---

## Cross-language correctness and maintenance

The pure-TypeScript engine and [gigachess-rs](https://github.com/forceply/gigachess-rs)
are separate implementations. JavaScript has **no WebAssembly startup or
runtime dependency**. Both share the canonical 96-byte Board96 v1 binary format and 16-bit moves2, king-to-rook
castling, null sentinel `0xffff`, Polyglot vectors and Chess960 rook-file hash
seed. See the [mirrored core contract](openspec/changes/compact-core-rust-parity-v0.7.0/specs/mirrored-core-contract/spec.md)
and the shared `tests/position-keys-v1.tsv` / `tests/moves2-v1.tsv` fixtures.

Benchmark numbers above describe specific workloads on specific hardware; they
are not a universal ranking across every JavaScript/WASM chess engine. For an
apples-to-apples pure TypeScript comparison and planned performance experiments,
see the [maintenance research](docs/research/superseded-openspec/dual-engine-hardening-20261123/research.md).
