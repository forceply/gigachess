# Combined adapter residual isolation — castling path component

Provisional source-only fix `48e5b89b8796a94c02d599f8395917d53a3e04b2` (one file, shared native between path in Castles.default). Frozen combined input f6fc07f source tree d2f74bdf31495f6ffc849548fa3e8f50f65bc555; exact f55b55d source baseline. This is not a release or a final integrated performance acceptance. The source fix removes unused literal constants as well as reinstating the measured candidate path; the exact final integrated package requires fresh raw/normalized/cold and full correctness gates.

## Scope and method

Reference chess.js 1.4.0 and chessops 0.15.2 used only as package APIs. Five isolated worker arms, randomized paired order, 12 blocks, full normalized output parity, duplicate controls, exact independently compiled sources. Ratios >1 favor candidate; two duplicate arms per version are combined by geometric mean per paired block; 95% paired log confidence intervals use t=2.201. A/A and B/B differences identify unstable JIT/timing configurations. Raw workflow warms FEN start/mixed before default+dest with original 200k ceiling; normalized isolated workflow uses 2M ceiling and does not include preceding FEN lanes. Different contexts are not interchangeable. See evidence-only branches at 94aab2e, 3f5b612 and 5a892ed for exact experiment scripts.

Runs: [normalized component screen](https://github.com/forceply/gigachess/actions/runs/52404612125) 3/3 success; [raw predecessor screen](https://github.com/forceply/gigachess/actions/runs/52405394575) Linux x64+ARM green, macOS runner outstanding at initial receipt; [castling-path refinement](https://github.com/forceply/gigachess/actions/runs/52406350259) 3/3 success. Raw data snapshots retained below, with SHA256SUMS. Full artifacts retain cold, environment, package locks, variant patches and all rejected alternatives. No comparator source distributed.

## Findings

- Exact combined normalized default+dest improves 1.23–1.33× on first three hosted configurations, but raw FEN-predecessor sequence reproduces the earlier actual regression: x64 0.807 [0.801,0.813], ARM 0.902 [0.886,0.918], with clean duplicate controls. Board/property-order/destination reverts do not repair it; popcount revert partially helps but loses its random/sparse win. Canonical-first does not fix default+dest and can penalize mixed destinations.
- Castles.default native-between path alone recovers the largest raw loss (x64 1.052 [1.043,1.060], ARM 0.979 [0.928,1.032] in raw predecessor run). Alternative shared allocation factory and unified mask branch/switch do not reliably repair x64 and ARM and are rejected.
- Final refinement confirms x64 current literal .909 vs old native path 1.024. ARM .871 vs .958 (remaining ~4% deficit in this sample; other ARM run .979); Node22 .931 old path while A/A0.862 makes this comparison unstable, and raw combined wins isolated there. We do not claim universal performance repair. Retain stronger cross-platform raw behavior and disclose isolated constructor throughput tradeoff.
- Cold first useful output is substantially retained: 11.815 ms x64 (combined 11.876, f55 14.067); ARM 15.935 (combined 15.797, f55 18.873); Node22 11.687 (combined 11.581, f55 13.165). Board template must stay generated.
- Chess.js perft has no causal class layout reversion benefit: normalized targeted Node22 combined 0.989 [0.970,1.009], nativeChess old class 0.987 [0.974,1.000]. Preserve all Chess.js gains; earlier raw/isolated perft residual remains a separate final integration guard.
- Selected source local build, adapter mutation/ownership, exhaustive canonical first-move stale validation, Board96 16,113 plies/1,833 positions, 101,331 low-level checks, initial template ownership, packed Node cold entry, generated canonical start check passed.

## Refinement results (duplicate-mean paired ratios vs f55)

| Config | Mode | Variant | Default+dests+size | Default | Mixed destinations |
|---|---|---|---|---|---|
| x64-22 | raw | combined | 1.337 [1.326,1.348] (A/A 0.987, B/B 0.910) | 1.587 [1.566,1.609] (A/A 0.995, B/B 0.655) | 0.983 [0.972,0.995] (A/A 0.994, B/B 0.975) |
| x64-22 | raw | castle-revert | 0.931 [0.920,0.942] (A/A 0.862, B/B 1.047) | 0.956 [0.943,0.968] (A/A 0.927, B/B 1.024) | 1.006 [0.996,1.017] (A/A 0.973, B/B 1.009) |
| x64-22 | raw | castle-shared-site | 1.206 [1.195,1.217] (A/A 1.002, B/B 1.365) | 1.368 [1.312,1.427] (A/A 0.997, B/B 1.736) | 0.935 [0.867,1.010] (A/A 1.001, B/B 1.028) |
| x64-22 | raw | castle-unified-between | 1.052 [1.035,1.068] (A/A 0.987, B/B 0.981) | 1.032 [1.022,1.042] (A/A 1.012, B/B 0.979) | 1.020 [1.004,1.037] (A/A 1.062, B/B 1.012) |
| x64-22 | raw | castle-unified-switch | 1.001 [0.986,1.017] (A/A 0.902, B/B 0.861) | 1.196 [1.124,1.273] (A/A 1.006, B/B 0.682) | 0.975 [0.914,1.041] (A/A 0.953, B/B 1.007) |
| x64-22 | normalized | combined | 1.265 [1.231,1.300] (A/A 1.205, B/B 1.021) | 1.404 [1.381,1.427] (A/A 0.991, B/B 0.993) | 1.002 [0.992,1.013] (A/A 0.999, B/B 1.005) |
| x64-22 | normalized | castle-revert | 0.984 [0.970,0.998] (A/A 1.059, B/B 0.905) | 1.186 [1.171,1.202] (A/A 1.040, B/B 1.170) | 1.003 [0.998,1.008] (A/A 0.988, B/B 1.016) |
| x64-22 | normalized | castle-shared-site | 1.151 [1.129,1.174] (A/A 1.089, B/B 1.017) | 1.098 [1.087,1.108] (A/A 1.157, B/B 0.952) | 1.014 [1.007,1.022] (A/A 0.968, B/B 1.019) |
| x64-22 | normalized | castle-unified-between | 1.070 [1.041,1.101] (A/A 1.135, B/B 1.019) | 1.178 [1.168,1.188] (A/A 1.205, B/B 1.140) | 0.999 [0.991,1.008] (A/A 0.976, B/B 0.982) |
| x64-22 | normalized | castle-unified-switch | 1.041 [1.018,1.065] (A/A 0.989, B/B 1.062) | 1.220 [1.205,1.235] (A/A 1.003, B/B 1.000) | 1.014 [1.004,1.025] (A/A 0.993, B/B 1.022) |
| x64-24 | raw | combined | 0.909 [0.893,0.925] (A/A 0.991, B/B 1.006) | 0.922 [0.897,0.948] (A/A 1.022, B/B 0.976) | 0.993 [0.980,1.006] (A/A 1.039, B/B 1.014) |
| x64-24 | raw | castle-revert | 1.024 [1.002,1.047] (A/A 1.004, B/B 0.997) | 0.964 [0.919,1.010] (A/A 0.999, B/B 0.991) | 0.989 [0.982,0.995] (A/A 0.984, B/B 0.968) |
| x64-24 | raw | castle-shared-site | 0.926 [0.905,0.948] (A/A 1.031, B/B 1.003) | 0.887 [0.861,0.914] (A/A 1.004, B/B 1.002) | 0.993 [0.982,1.004] (A/A 0.996, B/B 1.016) |
| x64-24 | raw | castle-unified-between | 0.840 [0.818,0.862] (A/A 1.017, B/B 1.005) | 0.885 [0.863,0.908] (A/A 1.056, B/B 1.012) | 0.984 [0.953,1.016] (A/A 1.006, B/B 0.966) |
| x64-24 | raw | castle-unified-switch | 0.833 [0.817,0.850] (A/A 1.005, B/B 1.008) | 0.877 [0.855,0.899] (A/A 1.015, B/B 1.020) | 0.995 [0.952,1.041] (A/A 1.066, B/B 0.992) |
| x64-24 | normalized | combined | 1.213 [1.178,1.248] (A/A 0.973, B/B 0.991) | 1.224 [1.219,1.229] (A/A 0.997, B/B 0.986) | 0.994 [0.983,1.005] (A/A 1.007, B/B 0.990) |
| x64-24 | normalized | castle-revert | 1.005 [0.981,1.031] (A/A 1.000, B/B 0.993) | 1.037 [1.029,1.045] (A/A 1.000, B/B 0.979) | 0.988 [0.971,1.006] (A/A 1.017, B/B 0.993) |
| x64-24 | normalized | castle-shared-site | 1.208 [1.175,1.242] (A/A 1.001, B/B 0.988) | 1.227 [1.223,1.231] (A/A 0.975, B/B 1.000) | 0.991 [0.980,1.001] (A/A 1.003, B/B 0.982) |
| x64-24 | normalized | castle-unified-between | 1.027 [1.001,1.053] (A/A 1.009, B/B 0.994) | 1.053 [1.050,1.057] (A/A 1.001, B/B 1.024) | 0.990 [0.971,1.009] (A/A 1.008, B/B 0.982) |
| x64-24 | normalized | castle-unified-switch | 1.020 [0.998,1.043] (A/A 1.004, B/B 1.004) | 1.039 [1.034,1.045] (A/A 1.000, B/B 0.997) | 0.993 [0.983,1.004] (A/A 0.983, B/B 0.998) |
| arm-24 | raw | combined | 0.871 [0.850,0.892] (A/A 1.003, B/B 0.996) | 0.899 [0.888,0.910] (A/A 0.996, B/B 1.002) | 1.000 [0.990,1.010] (A/A 1.009, B/B 0.988) |
| arm-24 | raw | castle-revert | 0.958 [0.933,0.984] (A/A 0.987, B/B 0.992) | 1.028 [1.017,1.040] (A/A 0.955, B/B 1.020) | 0.982 [0.976,0.987] (A/A 0.971, B/B 1.051) |
| arm-24 | raw | castle-shared-site | 0.880 [0.866,0.894] (A/A 1.014, B/B 1.012) | 0.827 [0.818,0.837] (A/A 1.007, B/B 1.016) | 1.025 [1.020,1.030] (A/A 0.990, B/B 1.022) |
| arm-24 | raw | castle-unified-between | 0.802 [0.788,0.816] (A/A 1.044, B/B 0.970) | 0.756 [0.749,0.763] (A/A 1.002, B/B 1.042) | 1.001 [0.995,1.007] (A/A 0.997, B/B 0.985) |
| arm-24 | raw | castle-unified-switch | 0.768 [0.753,0.783] (A/A 1.012, B/B 1.049) | 0.779 [0.773,0.786] (A/A 1.086, B/B 0.990) | 0.990 [0.985,0.994] (A/A 0.993, B/B 1.048) |
| arm-24 | normalized | combined | 1.236 [1.182,1.292] (A/A 0.994, B/B 0.975) | 1.242 [1.231,1.252] (A/A 1.002, B/B 0.948) | 0.954 [0.951,0.956] (A/A 1.017, B/B 0.993) |
| arm-24 | normalized | castle-revert | 1.015 [1.002,1.028] (A/A 0.992, B/B 1.006) | 1.011 [1.008,1.014] (A/A 0.992, B/B 1.007) | 0.961 [0.958,0.963] (A/A 0.976, B/B 0.996) |
| arm-24 | normalized | castle-shared-site | 1.089 [1.073,1.106] (A/A 1.313, B/B 1.001) | 1.089 [1.084,1.095] (A/A 1.407, B/B 1.008) | 1.072 [1.069,1.076] (A/A 0.977, B/B 1.020) |
| arm-24 | normalized | castle-unified-between | 0.989 [0.948,1.032] (A/A 1.016, B/B 1.004) | 1.003 [0.997,1.008] (A/A 1.009, B/B 1.015) | 1.022 [1.018,1.027] (A/A 1.002, B/B 1.080) |
| arm-24 | normalized | castle-unified-switch | 0.958 [0.921,0.996] (A/A 0.999, B/B 0.976) | 0.980 [0.976,0.984] (A/A 1.004, B/B 0.989) | 1.040 [1.034,1.046] (A/A 0.977, B/B 0.961) |
