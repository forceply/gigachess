# GigaChess 0.9.0 — published native API qualification

## Summary

The actual npm-distributed GigaChess 0.9.0 package completed a six-configuration
pure JavaScript/TypeScript standard-chess native public-API comparison with
chess.js 1.4.0 and chessops 0.15.2:
**120/120 matched output cells** (20 workloads × six configurations).
All timed final-output digests and sinks agree; all 20 parity digests agree
across platforms. Raw 3,240 arm observations and all 240 paired ratio estimates
were independently recomputed. This is separate from the 0.9.0 adapter matrix.

| Peer | Nominal wins | Conclusive wins | Conclusive losses |
|---|---:|---:|---:|
| chess.js 1.4.0 | **120/120** | **119/120** | 0 |
| chessops 0.15.2 | **104/120** | **100/120** | 12 |

Nominal: paired geometric point ratio >1×. Conclusive: point ≥1.05× and paired
95% CI lower bound >1×. A conclusive loss has point <1× and upper bound <1×.
Ranges below are minima/maxima of platform point estimates, not CI bounds.
A nonwin includes inconclusive point estimates or actual slower cases.

## Exact source and reproducibility

- Released source: [v0.9.0](https://github.com/forceply/gigachess/tree/3a2075257bc8754762f2c95639cba33cd4bcb47c).
- Benchmark revision: [f042b4e](https://github.com/forceply/gigachess/tree/f042b4ea3337db96d67ec7afbb5de303b902ffb8).
- [Hosted run 52369988091](https://github.com/forceply/gigachess/actions/runs/52369988091): six jobs successful.
- [Exact benchmark source](https://github.com/forceply/gigachess/blob/f042b4ea3337db96d67ec7afbb5de303b902ffb8/bench/bench-native-090-competition.mjs) · [Qualification specification](https://github.com/forceply/gigachess/tree/f042b4ea3337db96d67ec7afbb5de303b902ffb8/openspec/changes/qualify-native-090-competition) · [Machine-readable aggregate](../bench/results/native-090-hosted/aggregate.json).
- [ForcePly public benchmarks](https://forceply.com/benchmarks/gigachess).

Exact verified npm archive SHA-512 integrity:
- gigachess@0.9.0: `sha512-M6QYmBFTTVZm+1bQH8C7KwMfgK32YpRqYY/SDKbHago7bfbojfli+Lewt27MnQR3n8qZcN5hCSwP6OXqGeLFBQ==`
- chess.js@1.4.0: `sha512-BBJgrrtKQOzFLonR0l+k64A98NLemPwNsCskwb+29bRwobUa4iTm51E1kwGPbWXAcfdDa18nad6vpPPKPWarqw==`
- chessops@0.15.2: `sha512-hmszjYaj+ANrWja8NZdo9qEHP/CDMcfsrR6WDHaZ9qYdI+YIeE9HIydt9T/qMS9Sug1QZ3bpGleb+RB7lR8usA==`

Every archive and installed lockfile was verified. The harness imports public built
package modules, not source rebuilds or competitor source. Nine paired rotating
blocks, three warmups, separate persistent process per arm, same inputs and
complete output checks. Cold imports are nine fresh process samples per arm.
Node.js configuration receipts:
- ubuntu-24.04-arm-node-24: v24.24.0, linux/arm64
- ubuntu-latest-node-22: v22.24.0, linux/x64
- ubuntu-latest-node-24: v24.24.0, linux/x64
- windows-11-arm-node-24: v24.24.0, win32/arm64
- windows-latest-node-24: v24.24.0, win32/x64
- macos-15-node-24: v24.24.0, darwin/arm64

## Complete measured native matrix

Numbers compare complete logical end products. Each column reports nominal;
conclusive wins across the six configurations.

| Workload | vs chess.js | Wins; confirmed | vs chessops | Wins; confirmed |
|---|---:|---:|---:|---:|
| `construct` | 24.13–46.36× | 6/6; 6/6 | 12.69–22.26× | 6/6; 6/6 |
| `construct-to-fen` | 3.96–5.48× | 6/6; 6/6 | 2.59–3.74× | 6/6; 6/6 |
| `fen-render` | 1.58–2.53× | 6/6; 5/6 | 1.57–2.73× | 6/6; 5/6 |
| `legal-uci-list` | 274.70–416.85× | 6/6; 6/6 | 1.87–2.48× | 6/6; 6/6 |
| `legal-san-list` | 9.83–16.53× | 6/6; 6/6 | 3.12–4.44× | 6/6; 6/6 |
| `dests-hot-e2` | 46.91–67.03× | 6/6; 6/6 | 0.61–0.89× | 0/6; 0/6 |
| `all-dests` | 88.78–108.15× | 6/6; 6/6 | 0.63–0.80× | 0/6; 0/6 |
| `dests-mixed` | 19.53–30.63× | 6/6; 6/6 | 0.86–1.68× | 2/6; 1/6 |
| `fresh-dests` | 9.00–18.40× | 6/6; 6/6 | 1.61–3.03× | 6/6; 6/6 |
| `post-move-dests` | 61.87–119.39× | 6/6; 6/6 | 2.88–4.98× | 6/6; 6/6 |
| `san-parse-to-uci` | 205.87–286.94× | 6/6; 6/6 | 1.41–1.99× | 6/6; 5/6 |
| `san-render-from-uci` | 199.54–292.04× | 6/6; 6/6 | 2.34–4.03× | 6/6; 6/6 |
| `san-replay-8` | 92.82–107.01× | 6/6; 6/6 | 2.89–3.40× | 6/6; 6/6 |
| `clone-position` | 6.27–6.80× | 6/6; 6/6 | 1.19–1.37× | 6/6; 5/6 |
| `play-restore` | 63.02–90.18× | 6/6; 6/6 | 2.04–2.25× | 6/6; 6/6 |
| `status-rules` | 126.28–153.24× | 6/6; 6/6 | 6.13–7.46× | 6/6; 6/6 |
| `projection-64` | 2.07–2.22× | 6/6; 6/6 | 1.48–1.89× | 6/6; 6/6 |
| `perft-d2` | 62.89–74.60× | 6/6; 6/6 | 4.57–5.42× | 6/6; 6/6 |
| `real-replay-san` | 110.11–142.69× | 6/6; 6/6 | 2.58–3.19× | 6/6; 6/6 |
| `mixed-workflow` | 166.98–174.21× | 6/6; 6/6 | 2.51–2.98× | 6/6; 6/6 |

## Every non-conclusive cell

| Workload | Peer | Configuration | Point | Paired 95% CI |
|---|---|---|---:|---:|
| `fen-render` | chess.js 1.4.0 | macos-15-node-24 | 1.583× | 0.950–2.636× |
| `fen-render` | chessops 0.15.2 | macos-15-node-24 | 1.571× | 0.936–2.638× |
| `dests-hot-e2` | chessops 0.15.2 | ubuntu-24.04-arm-node-24 | 0.613× | 0.558–0.674× |
| `dests-hot-e2` | chessops 0.15.2 | ubuntu-latest-node-22 | 0.711× | 0.599–0.844× |
| `dests-hot-e2` | chessops 0.15.2 | ubuntu-latest-node-24 | 0.668× | 0.622–0.717× |
| `dests-hot-e2` | chessops 0.15.2 | windows-11-arm-node-24 | 0.679× | 0.618–0.746× |
| `dests-hot-e2` | chessops 0.15.2 | windows-latest-node-24 | 0.700× | 0.615–0.796× |
| `dests-hot-e2` | chessops 0.15.2 | macos-15-node-24 | 0.889× | 0.517–1.530× |
| `all-dests` | chessops 0.15.2 | ubuntu-24.04-arm-node-24 | 0.685× | 0.656–0.716× |
| `all-dests` | chessops 0.15.2 | ubuntu-latest-node-22 | 0.716× | 0.678–0.756× |
| `all-dests` | chessops 0.15.2 | ubuntu-latest-node-24 | 0.796× | 0.653–0.970× |
| `all-dests` | chessops 0.15.2 | windows-11-arm-node-24 | 0.631× | 0.568–0.703× |
| `all-dests` | chessops 0.15.2 | windows-latest-node-24 | 0.649× | 0.571–0.738× |
| `all-dests` | chessops 0.15.2 | macos-15-node-24 | 0.742× | 0.455–1.209× |
| `dests-mixed` | chessops 0.15.2 | ubuntu-24.04-arm-node-24 | 1.026× | 0.956–1.101× |
| `dests-mixed` | chessops 0.15.2 | ubuntu-latest-node-24 | 0.931× | 0.873–0.992× |
| `dests-mixed` | chessops 0.15.2 | windows-11-arm-node-24 | 0.864× | 0.814–0.918× |
| `dests-mixed` | chessops 0.15.2 | windows-latest-node-24 | 0.869× | 0.698–1.081× |
| `dests-mixed` | chessops 0.15.2 | macos-15-node-24 | 0.994× | 0.598–1.653× |
| `san-parse-to-uci` | chessops 0.15.2 | macos-15-node-24 | 1.406× | 0.968–2.042× |
| `clone-position` | chessops 0.15.2 | macos-15-node-24 | 1.369× | 0.945–1.982× |

## Cold import and memory

Per-configuration medians; range across the six configurations. Process
startup itself excluded, first valid FEN call measured after import.
Process RSS includes the Node runtime. Peak memory in warm process samples is
cumulative, not isolated bytes attributable to a specific lane.

| Package | Import ms | First valid FEN ms | Process RSS MiB |
|---|---:|---:|---:|
| GigaChess 0.9.0 | 14.96–27.24 | 0.50–0.61 | 43.89–59.02 |
| chess.js 1.4.0 | 5.25–7.80 | 0.83–1.85 | 42.06–56.37 |
| chessops 0.15.2 | 9.18–19.20 | 1.59–2.15 | 42.22–57.25 |

The native root package has slower cold import than both peers on these
runs; first FEN creation after import is faster. No claim of memory leadership.

## Scope and limitations

This is a standard-chess **end-product** comparison: complete FEN normalized
to legal en passant, sorted legal UCI including promotions and standard
castling king target, SAN lists, unique destination maps, exact depth-two
perft, check/mate/stalemate/material status, full square/colour projection,
and checked SAN replay. The real 256-game public CC0 Lichess corpus covers
16,113 plies, SHA-256
`e09e06dddab502d7607ffe5d109267c093a9cfa8888ee52bad464f2930707f36`,
with PGN extraction outside timed work. The compared outputs match; native
Board96 raw binary/packed-list performance is not compared with full
reference object output. Large chess.js ratios include unavoidable public
API overhead: verbose moves provide additional metadata; SAN parse/render
uses move+undo, clone uses FEN rebuild with no history claim, and stateful
replay maintains reference history. Chessops branch restoration uses clone
and discard, not an undo API. These are equivalent logical application
use-cases, not measurements of identical low-level algorithms.

No browser or nonstandard-variant performance claim from this native
matrix. Prior [adapter results](COMPATIBILITY-ADAPTER-QUALIFICATION.md) are
separate (including adapter browser evidence). The [0.8.0 historical native
report](BENCHMARKS-v0.8.0.md) contains historical pure JS and Rust/WebAssembly
comparisons (including UltraChess), not this 0.9.0 pure-JS/TS matrix. Chessops
is an independently installed GPL benchmark oracle, never copied into the MIT
runtime. No universal fastest claim; repeated destination and some startup
workloads remain opportunities for improvement.

## Raw artifacts

The gzip copies below reproduce the uncompressed hosted JSON SHA-256 and
remain accessible if hosted Actions artifacts expire. The original artifact
links preserve environment, lockfile and pack receipts.
- [native090-ubuntu-24.04-arm-node-24 raw archive](https://github.com/forceply/gigachess/actions/runs/52369988091/artifacts/18081756940) · [durable raw JSON gzip](../bench/results/native-090-hosted/native090-ubuntu-24.04-arm-node-24.json.gz) · uncompressed JSON SHA-256 `c5635c1fce13406f71e7e5b27f7342b824465047564843fb48b7fb849f4ab7ca`
- [native090-ubuntu-latest-node-22 raw archive](https://github.com/forceply/gigachess/actions/runs/52369988091/artifacts/18081936158) · [durable raw JSON gzip](../bench/results/native-090-hosted/native090-ubuntu-latest-node-22.json.gz) · uncompressed JSON SHA-256 `25fdfbc138928e7003ce48df25243c97443d6587cc10ad0cd401edbc5427bfcc`
- [native090-ubuntu-latest-node-24 raw archive](https://github.com/forceply/gigachess/actions/runs/52369988091/artifacts/18080473425) · [durable raw JSON gzip](../bench/results/native-090-hosted/native090-ubuntu-latest-node-24.json.gz) · uncompressed JSON SHA-256 `f3fe71ddbe7ea1d93baa2804f68db3b0f4d861346cef51885c93dbcc5a67b649`
- [native090-windows-11-arm-node-24 raw archive](https://github.com/forceply/gigachess/actions/runs/52369988091/artifacts/18082206276) · [durable raw JSON gzip](../bench/results/native-090-hosted/native090-windows-11-arm-node-24.json.gz) · uncompressed JSON SHA-256 `e4c797552de13c9a8bc2a1a2396a4e1eab22439ead9e7a7ada399664da28c257`
- [native090-windows-latest-node-24 raw archive](https://github.com/forceply/gigachess/actions/runs/52369988091/artifacts/18081561491) · [durable raw JSON gzip](../bench/results/native-090-hosted/native090-windows-latest-node-24.json.gz) · uncompressed JSON SHA-256 `5b3c347f7f24c88d98326f8a450146136a3f08f0781aca5f6e6ff49403168dd5`
- [native090-macos-15-node-24 raw archive](https://github.com/forceply/gigachess/actions/runs/52369988091/artifacts/18082102715) · [durable raw JSON gzip](../bench/results/native-090-hosted/native090-macos-15-node-24.json.gz) · uncompressed JSON SHA-256 `e9b239496fc5115486e07b1923d302be6830f8d130ca6d4a37e5ef54b685dd95`
