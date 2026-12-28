# Exact f55 candidate head-to-head

Runtime tree b7abe3e4b8d0c0b191d39d73a77170fdfd84d97e, selected f55b55dcef45418a159f2e1523ad1e2af5bbb9d9. Benchmark-only cda6d51758dd0a9f1eb193cf7382ac18e38bae84. [Hosted adapter/new-native matrix 52392623974](https://github.com/forceply/gigachess/actions/runs/52392623974) succeeded **6/6** including Mac. Exact reference archives verified (chess.js 1.4.0, chessops 0.15.2) plus locked chessops 0.15.1. Full parity: 348/348 warm adapter cells, 30/30 new native projection cells, 12/12 cold cells. Prior exact candidate native old API run [52385023101](https://github.com/forceply/gigachess/actions/runs/52385023101) five hosted and supplemental physical M1 Max; Mac-only hosted supplement [52392755374](https://github.com/forceply/gigachess/actions/runs/52392755374) pending. Aggregate explicitly labels physical Mac as noisy supplement rather than hosted. All raw referenced artifacts retained in adjacent evidence directory.

| Comparable warm workload family | Nominal wins | Confirmed wins | Confirmed losses |
|---|---:|---:|---:|
| chess.js 1.4.0 adapter | 60/60 | 60 | 0 |
| chessops 0.15.1 adapter | 125/144 | 123 | 15 |
| chessops 0.15.2 adapter | 124/144 | 123 | 18 |
| Native new complete destination maps/sets vs chessops 0.15.2 | 30/30 | 30 | 0 |
| Native existing API vs chess.js 1.4.0 (five hosted + physical Mac) | 120/120 | 120 | 0 |
| Native existing API vs chessops 0.15.2 (five hosted + physical Mac) | 105/120 | 102 | 13 |

Nominal win = paired geometric time ratio >1; confirmed = 95% paired log-ratio interval entirely >1. Faster is >1. Do not pool configurations with median-only browser results or cold with warm. Cold: native loses all six cells against each peer; adapter chess.js 1/6 nominal, 0 confirmed, chessops 0.15.1 loses all six. No universal fastest claim.

Latest chessops adapter: every nonwin is concentrated in default construction+occupied size (Linux Node22 .828, Node24 .913), SquareSet.size .885–.962, rbit64 Linux22 .659, minus64 .900–1.016 and reversed array .902–.982. Remaining 19 warm workload types win all 114 cells. Native new full destination output 3.182–11.133× vs chessops, measured separately from existing public APIs, which remain slower in destination materialization cases. Existing native warm wins include FEN construction/render, SAN replay, perft, mixed workflows; cold import overhead still loses. New APIs do not erase legacy losses or guarantee all workloads.

Aggregate JSON retains every cell and individual interval including nonwins, with raw hashes in manifest. Actual candidate raw ratios recomputed directly from candidate arm; original native guard stored peer ratios use published reference arm, not candidate. Browser prior exact f55 separate 12/12 nominal median wins; not added to paired CI counts.
