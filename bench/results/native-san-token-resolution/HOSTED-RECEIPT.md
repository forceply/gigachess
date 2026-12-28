# Native SAN spelling scanner — independent qualification receipt

Runtime candidate `cecdf4b8f34af39006b80b3e510c23f2093b3205`, immutable parent `f55b55dcef45418a159f2e1523ad1e2af5bbb9d9`. Source: scalar SAN token lexical recognizer only; no API, move ordering, legality or dependency changes.

Primary [52396465426](https://github.com/forceply/gigachess/actions/runs/52396465426) **8/8 success**, six native configurations and Chromium/WebKit. Local complete npm test, board96, focused native/adapter regression checks and legacy quick 24/24 passed. Independent strict/tolerant grammar oracle: 853,960 ordered candidate, unique resolution and diagnostic assertions. Local A/A/B results preserved separately.

## Real pinned CC0 corpus: A/A and primary candidate

64 games, 605 sampled positions, exact corpus digest `2cdbb85089e6055f843211ccc04342cb69ff369c5ec88d375569138a113d4a94`; all parity digests and timed sinks equal. Ratios are paired wall baseline/candidate 95% intervals, with both independently executed identical parent arms. CPU data in raw.

| Config | Lane | A/A | A1/B | A2/B |
|---|---|---:|---:|---:|
| macos-15-node-24 | real-san-unique | 1.055 [0.956,1.164] | 1.858 [1.417,2.437] | 1.762 [1.396,2.225] |
| macos-15-node-24 | real-san-candidates | 1.036 [0.834,1.288] | 1.816 [1.583,2.084] | 1.753 [1.494,2.056] |
| macos-15-node-24 | real-san-diagnostics | 0.950 [0.702,1.286] | 1.773 [1.420,2.215] | 1.866 [1.361,2.559] |
| macos-15-node-24 | real-san-replay | 1.115 [0.847,1.469] | 1.367 [1.024,1.824] | 1.226 [0.880,1.707] |
| macos-15-node-24 | real-san-render-replay | 1.291 [0.898,1.857] | 1.585 [1.163,2.159] | 1.227 [0.997,1.510] |
| macos-15-node-24 | real-fen-guard | 1.066 [0.862,1.319] | 1.018 [0.830,1.249] | 0.955 [0.837,1.090] |
| macos-15-node-24 | real-move-list-guard | 1.057 [0.858,1.304] | 1.036 [0.769,1.396] | 0.980 [0.775,1.238] |
| macos-15-node-24 | real-san-list-guard | 1.095 [0.905,1.325] | 1.129 [0.975,1.306] | 1.031 [0.857,1.241] |
| ubuntu-24.04-arm-node-24 | real-san-unique | 1.004 [0.991,1.017] | 2.040 [2.005,2.075] | 2.032 [2.001,2.063] |
| ubuntu-24.04-arm-node-24 | real-san-candidates | 1.001 [0.988,1.015] | 1.817 [1.794,1.840] | 1.814 [1.795,1.834] |
| ubuntu-24.04-arm-node-24 | real-san-diagnostics | 1.004 [0.991,1.018] | 1.819 [1.799,1.839] | 1.811 [1.796,1.826] |
| ubuntu-24.04-arm-node-24 | real-san-replay | 0.996 [0.984,1.008] | 1.416 [1.392,1.441] | 1.422 [1.394,1.450] |
| ubuntu-24.04-arm-node-24 | real-san-render-replay | 0.994 [0.980,1.009] | 1.358 [1.348,1.368] | 1.366 [1.350,1.382] |
| ubuntu-24.04-arm-node-24 | real-fen-guard | 1.001 [0.995,1.008] | 1.017 [1.010,1.025] | 1.016 [1.011,1.020] |
| ubuntu-24.04-arm-node-24 | real-move-list-guard | 1.003 [0.988,1.018] | 1.007 [0.995,1.020] | 1.004 [0.997,1.012] |
| ubuntu-24.04-arm-node-24 | real-san-list-guard | 0.990 [0.980,1.001] | 0.994 [0.979,1.008] | 1.003 [0.992,1.014] |
| ubuntu-latest-node-22 | real-san-unique | 1.007 [0.977,1.038] | 2.091 [2.014,2.170] | 2.076 [1.980,2.176] |
| ubuntu-latest-node-22 | real-san-candidates | 1.001 [0.992,1.011] | 2.019 [1.994,2.044] | 2.016 [1.999,2.032] |
| ubuntu-latest-node-22 | real-san-diagnostics | 0.998 [0.989,1.007] | 1.899 [1.851,1.949] | 1.904 [1.852,1.957] |
| ubuntu-latest-node-22 | real-san-replay | 1.007 [0.980,1.034] | 1.683 [1.637,1.730] | 1.672 [1.625,1.720] |
| ubuntu-latest-node-22 | real-san-render-replay | 0.992 [0.927,1.063] | 1.347 [1.234,1.471] | 1.358 [1.250,1.475] |
| ubuntu-latest-node-22 | real-fen-guard | 1.013 [0.936,1.096] | 1.040 [0.986,1.097] | 1.027 [0.985,1.070] |
| ubuntu-latest-node-22 | real-move-list-guard | 1.002 [0.991,1.013] | 0.993 [0.977,1.010] | 0.991 [0.978,1.005] |
| ubuntu-latest-node-22 | real-san-list-guard | 1.003 [0.993,1.013] | 1.005 [0.996,1.015] | 1.003 [0.991,1.014] |
| ubuntu-latest-node-24 | real-san-unique | 1.001 [0.980,1.023] | 1.956 [1.890,2.023] | 1.954 [1.881,2.029] |
| ubuntu-latest-node-24 | real-san-candidates | 1.005 [0.966,1.045] | 1.767 [1.659,1.882] | 1.759 [1.632,1.895] |
| ubuntu-latest-node-24 | real-san-diagnostics | 0.998 [0.964,1.032] | 1.681 [1.611,1.754] | 1.685 [1.608,1.766] |
| ubuntu-latest-node-24 | real-san-replay | 1.012 [0.966,1.061] | 1.319 [1.252,1.389] | 1.303 [1.219,1.393] |
| ubuntu-latest-node-24 | real-san-render-replay | 0.992 [0.959,1.025] | 1.354 [1.286,1.426] | 1.366 [1.321,1.411] |
| ubuntu-latest-node-24 | real-fen-guard | 1.034 [0.986,1.084] | 0.946 [0.887,1.010] | 0.915 [0.871,0.962] |
| ubuntu-latest-node-24 | real-move-list-guard | 0.998 [0.929,1.074] | 1.045 [0.972,1.124] | 1.047 [1.001,1.095] |
| ubuntu-latest-node-24 | real-san-list-guard | 0.966 [0.911,1.025] | 0.970 [0.926,1.016] | 1.004 [0.946,1.066] |
| windows-11-arm-node-24 | real-san-unique | 1.000 [0.980,1.020] | 2.014 [1.981,2.048] | 2.014 [1.975,2.054] |
| windows-11-arm-node-24 | real-san-candidates | 1.010 [0.991,1.030] | 1.830 [1.773,1.889] | 1.812 [1.780,1.844] |
| windows-11-arm-node-24 | real-san-diagnostics | 1.001 [0.959,1.044] | 1.955 [1.918,1.994] | 1.954 [1.893,2.016] |
| windows-11-arm-node-24 | real-san-replay | 1.000 [0.928,1.077] | 1.316 [1.272,1.361] | 1.316 [1.216,1.425] |
| windows-11-arm-node-24 | real-san-render-replay | 1.011 [0.928,1.101] | 1.411 [1.348,1.477] | 1.397 [1.309,1.491] |
| windows-11-arm-node-24 | real-fen-guard | 0.958 [0.852,1.078] | 1.023 [1.010,1.037] | 1.068 [0.946,1.205] |
| windows-11-arm-node-24 | real-move-list-guard | 1.006 [0.987,1.025] | 0.995 [0.980,1.011] | 0.989 [0.974,1.004] |
| windows-11-arm-node-24 | real-san-list-guard | 0.996 [0.968,1.024] | 1.005 [0.984,1.027] | 1.010 [0.985,1.035] |
| windows-latest-node-24 | real-san-unique | 0.991 [0.973,1.010] | 2.197 [2.145,2.250] | 2.217 [2.154,2.281] |
| windows-latest-node-24 | real-san-candidates | 1.012 [0.969,1.057] | 1.906 [1.751,2.074] | 1.884 [1.719,2.064] |
| windows-latest-node-24 | real-san-diagnostics | 1.012 [0.967,1.059] | 2.022 [1.900,2.152] | 1.999 [1.925,2.075] |
| windows-latest-node-24 | real-san-replay | 0.949 [0.899,1.002] | 1.399 [1.331,1.470] | 1.474 [1.383,1.572] |
| windows-latest-node-24 | real-san-render-replay | 1.038 [0.957,1.126] | 1.535 [1.427,1.652] | 1.479 [1.425,1.535] |
| windows-latest-node-24 | real-fen-guard | 1.020 [0.981,1.060] | 1.014 [0.973,1.057] | 0.995 [0.966,1.024] |
| windows-latest-node-24 | real-move-list-guard | 0.986 [0.926,1.050] | 1.033 [0.971,1.100] | 1.048 [1.003,1.095] |
| windows-latest-node-24 | real-san-list-guard | 1.064 [1.004,1.128] | 1.012 [0.935,1.095] | 0.951 [0.910,0.994] |

All six configurations show strong lexical gains against both parents. Real replay/render-replay are positive in every platform; macOS A2 replay/render-replay intervals are inconclusive. Unchanged-code targeted FEN guard had one-sided Linux x64 Node24 A2 adverse result, and Windows x64 SAN-list A2 against significant A/A difference; do not misreport those as unequivocally clean. Old published comparison exposed apparent destination deficits; isolate exact parent to establish causality.

## Original-workload isolated native calibration

[52398208410](https://github.com/forceply/gigachess/actions/runs/52398208410): five finished success, macOS runner still queued at this receipt. Exact original public API benchmark worker, one fresh process per workload and arm, two warmups + three timed samples. Runtime source identical to primary candidate. Differences against released 0.9.0 are not attributed to scanner without exact f55 comparator.

| Config | Lane | A/A | A1/B | A2/B |
|---|---|---:|---:|---:|
| ubuntu-24.04-arm-node-24 | dests-mixed | 0.992 [0.963,1.021] | 0.999 [0.978,1.019] | 1.007 [0.979,1.036] |
| ubuntu-24.04-arm-node-24 | dests-hot-e2 | 1.012 [0.989,1.036] | 0.996 [0.975,1.017] | 0.984 [0.954,1.015] |
| ubuntu-24.04-arm-node-24 | fen-render | 0.996 [0.985,1.007] | 0.993 [0.985,1.001] | 0.997 [0.988,1.006] |
| ubuntu-24.04-arm-node-24 | legal-uci-list | 0.997 [0.988,1.006] | 0.999 [0.994,1.004] | 1.002 [0.994,1.010] |
| ubuntu-24.04-arm-node-24 | legal-san-list | 0.999 [0.985,1.013] | 1.009 [0.998,1.021] | 1.011 [0.994,1.028] |
| ubuntu-latest-node-22 | dests-mixed | 0.996 [0.978,1.014] | 0.989 [0.970,1.008] | 0.993 [0.984,1.002] |
| ubuntu-latest-node-22 | dests-hot-e2 | 0.990 [0.968,1.012] | 0.991 [0.975,1.007] | 1.001 [0.983,1.019] |
| ubuntu-latest-node-22 | fen-render | 0.994 [0.969,1.019] | 0.996 [0.949,1.045] | 1.002 [0.959,1.047] |
| ubuntu-latest-node-22 | legal-uci-list | 1.000 [0.984,1.018] | 1.008 [0.991,1.025] | 1.007 [1.002,1.012] |
| ubuntu-latest-node-22 | legal-san-list | 1.007 [0.972,1.043] | 1.013 [0.983,1.044] | 1.006 [0.980,1.033] |
| ubuntu-latest-node-24 | dests-mixed | 1.024 [0.956,1.098] | 0.996 [0.912,1.088] | 0.972 [0.868,1.090] |
| ubuntu-latest-node-24 | dests-hot-e2 | 1.008 [0.966,1.052] | 1.020 [0.971,1.070] | 1.011 [0.975,1.049] |
| ubuntu-latest-node-24 | fen-render | 1.001 [0.972,1.031] | 0.992 [0.950,1.036] | 0.991 [0.939,1.044] |
| ubuntu-latest-node-24 | legal-uci-list | 1.020 [1.000,1.040] | 1.011 [0.987,1.035] | 0.991 [0.981,1.001] |
| ubuntu-latest-node-24 | legal-san-list | 0.991 [0.966,1.018] | 1.011 [0.988,1.035] | 1.020 [0.978,1.064] |
| windows-11-arm-node-24 | dests-mixed | 1.000 [0.984,1.017] | 1.006 [0.985,1.028] | 1.006 [0.988,1.024] |
| windows-11-arm-node-24 | dests-hot-e2 | 1.001 [0.983,1.020] | 0.989 [0.945,1.036] | 0.988 [0.951,1.026] |
| windows-11-arm-node-24 | fen-render | 0.910 [0.735,1.127] | 0.978 [0.867,1.105] | 1.075 [0.963,1.199] |
| windows-11-arm-node-24 | legal-uci-list | 0.988 [0.961,1.016] | 0.983 [0.952,1.016] | 0.995 [0.968,1.023] |
| windows-11-arm-node-24 | legal-san-list | 1.007 [0.996,1.018] | 1.014 [0.996,1.033] | 1.008 [0.995,1.020] |
| windows-latest-node-24 | dests-mixed | 0.995 [0.946,1.046] | 1.033 [0.970,1.101] | 1.039 [0.989,1.091] |
| windows-latest-node-24 | dests-hot-e2 | 0.997 [0.963,1.031] | 1.019 [0.993,1.045] | 1.022 [0.991,1.054] |
| windows-latest-node-24 | fen-render | 1.030 [0.984,1.077] | 1.019 [0.963,1.079] | 0.990 [0.961,1.020] |
| windows-latest-node-24 | legal-uci-list | 1.010 [0.975,1.046] | 1.001 [0.960,1.045] | 0.991 [0.953,1.031] |
| windows-latest-node-24 | legal-san-list | 1.018 [0.990,1.047] | 1.042 [0.989,1.097] | 1.023 [0.977,1.071] |

No consistent adverse scanner-induced signal in the five completed configurations. Former apparent ARM destination decline vs published disappears under exact f55 A/A/B, including ARM64 Node24 mixed destinations 0.999x [0.978,1.019] and 1.007x [0.979,1.036]. **macOS residual calibration remains pending**, separate from fully passed primary macOS.

## Standalone browser calibration

[52398874973](https://github.com/forceply/gigachess/actions/runs/52398874973) **2/2 success**. Independent minified bundle per arm, two identical parent arms, fresh page per block/lane, two warmups and three timed samples. All exact normalized outputs match. Earlier shared bundle nominal published FEN/default deficits vanish with this matched exact parent.

| Browser | Lane | A/A | A1/B | A2/B |
|---|---|---:|---:|---:|
| chromium | chessjs/fen | 0.991 [0.962,1.020] | 0.981 [0.949,1.013] | 0.990 [0.953,1.028] |
| chromium | chessjs/san-replay | 1.042 [0.918,1.183] | 1.121 [0.992,1.268] | 1.076 [0.928,1.248] |
| chromium | chessops/default-dest-count | 1.035 [0.941,1.138] | 0.995 [0.887,1.116] | 0.962 [0.902,1.026] |
| chromium | chessops/hot-dests | 1.178 [1.015,1.368] | 0.968 [0.841,1.113] | 0.821 [0.725,0.930] |
| chromium | chessops/after-play | 0.982 [0.951,1.014] | 0.998 [0.968,1.029] | 1.017 [0.980,1.054] |
| chromium | chessops/all-dests | 0.997 [0.979,1.015] | 0.998 [0.987,1.008] | 1.001 [0.981,1.021] |
| webkit | chessjs/fen | 1.009 [0.979,1.040] | 0.990 [0.955,1.027] | 0.982 [0.953,1.012] |
| webkit | chessjs/san-replay | 0.999 [0.987,1.011] | 1.122 [1.100,1.144] | 1.123 [1.110,1.137] |
| webkit | chessops/default-dest-count | 1.027 [0.872,1.210] | 1.099 [1.012,1.192] | 1.070 [0.958,1.194] |
| webkit | chessops/hot-dests | 1.047 [0.924,1.185] | 1.138 [0.994,1.302] | 1.087 [0.935,1.264] |
| webkit | chessops/after-play | 1.001 [0.957,1.047] | 1.019 [0.984,1.055] | 1.018 [0.997,1.039] |
| webkit | chessops/all-dests | 1.112 [0.952,1.298] | 1.032 [0.860,1.237] | 0.928 [0.830,1.037] |

Chromium hot-dest A2/B decline occurs with significant same-binary A/A instability; A1/B inconclusive. No consistent adverse browser signal; retain explicit instability, repeat combined candidate. WebKit SAN replay decisively improves vs both arms.

## Rejected follow-up

Scalar reverse-pawn mask / deferred occupancy scratch candidate failed to show additional conclusive gains and had nominal adverse diagnostic/replay lanes. Rejected; no production source change. Raw+diff in `rejected-scalar-mask/`.

## Evidence

All listed raw JSONs archived as deterministic gzip with uncompressed SHA-256 and gzip SHA-256 in `hosted/manifest.json`; primary and calibration workflows/artifacts are independently linked above. No production merge, tag or publication. Final combined candidate has independent qualification obligations.
