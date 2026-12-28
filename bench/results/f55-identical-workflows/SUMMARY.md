# Identical native / adapter / reference workflow comparison — FINAL (6 hosted configurations)

[Run 52394402677](https://github.com/forceply/gigachess/actions/runs/52394402677), all six passed including macOS. [Previous five-platform interim evidence](https://github.com/forceply/gigachess/tree/5d453df3aff2713463dd84abcf7fd3749ccad909/bench/results/f55-identical-workflows) remains immutable.

Exact runtime source tree: `b7abe3e4b8d0c0b191d39d73a77170fdfd84d97e`. Configurations: macos-15-node-24, ubuntu-24.04-arm-node-24, ubuntu-latest-node-22, ubuntu-latest-node-24, windows-11-arm-node-24, windows-latest-node-24.

Times are medians per useful operation; speedups are paired geometric ratios with 95% intervals, not quotients of medians. Higher is faster. A confidence interval crossing 1 is inconclusive. All listed cells passed output parity. Unequal API feature guarantees are separately described.

| Temperature | Peer | Comparison | Nominal wins | Conclusive wins | Conclusive losses | Inconclusive |
|---|---|---|---:|---:|---:|---:|
| warm | chess.js@1.4.0 | adapter_vs_reference | 60/60 | 60 | 0 | 0 |
| warm | chess.js@1.4.0 | native_vs_reference | 54/54 | 54 | 0 | 0 |
| warm | chess.js@1.4.0 | native_vs_adapter | 47/54 | 43 | 3 | 8 |
| warm | chessops@0.15.1 | adapter_vs_reference | 131/144 | 121 | 10 | 13 |
| warm | chessops@0.15.1 | native_vs_reference | 114/132 | 113 | 18 | 1 |
| warm | chessops@0.15.1 | native_vs_adapter | 100/132 | 93 | 29 | 10 |
| warm | chessops@0.15.2 | adapter_vs_reference | 128/144 | 119 | 12 | 13 |
| warm | chessops@0.15.2 | native_vs_reference | 113/132 | 111 | 18 | 3 |
| warm | chessops@0.15.2 | native_vs_adapter | 101/132 | 90 | 26 | 16 |
| cold | chess.js@1.4.0 | adapter_vs_reference | 1/6 | 0 | 5 | 1 |
| cold | chess.js@1.4.0 | native_vs_reference | 1/6 | 1 | 5 | 0 |
| cold | chess.js@1.4.0 | native_vs_adapter | 4/6 | 4 | 0 | 2 |
| cold | chessops@0.15.1 | adapter_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.1 | native_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.1 | native_vs_adapter | 6/6 | 6 | 0 | 0 |
| cold | chessops@0.15.2 | adapter_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.2 | native_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.2 | native_vs_adapter | 6/6 | 5 | 0 | 1 |

## Representative platform: ubuntu-latest-node-24

### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 13.542 | 2.700 | 0.982 | 5.39× [4.54, 6.39] | 11.63× [8.48, 15.93] | 2.16× [1.44, 3.23] | PASS |
| chessjs/fen-mixed | 9.279 | 2.470 | 1.329 | 2.98× [2.16, 4.12] | 6.55× [5.51, 7.79] | 2.20× [1.53, 3.15] | PASS |
| chessjs/moves-san | 103.826 | 6.189 | 6.606 | 16.07× [14.84, 17.41] | 15.63× [14.75, 16.58] | 0.97× [0.87, 1.08] | PASS |
| chessjs/moves-verbose | 1246.139 | 49.382 | N/A | 23.64× [21.00, 26.62] | N/A | N/A | PASS |
| chessjs/square-san | 3.478 | 0.938 | 0.374 | 3.41× [2.91, 4.01] | 8.89× [7.34, 10.77] | 2.60× [2.06, 3.29] | PASS |
| chessjs/san-replay | 660.646 | 20.889 | 4.743 | 28.33× [22.13, 36.28] | 108.07× [61.20, 190.85] | 3.81× [2.13, 6.82] | PASS |
| chessjs/history-undo | 1057.274 | 21.750 | 6.967 | 47.34× [41.32, 54.23] | 151.52× [139.32, 164.79] | 3.20× [2.77, 3.70] | PASS |
| chessjs/default | 14.409 | 1.666 | 0.274 | 8.61× [7.71, 9.62] | 50.43× [41.22, 61.69] | 5.86× [4.87, 7.05] | PASS |
| chessjs/status | 87.047 | 0.951 | 0.406 | 85.00× [74.94, 96.41] | 212.53× [192.11, 235.12] | 2.50× [2.31, 2.71] | PASS |
| chessjs/perft-d2 | 978.393 | 13.358 | 12.221 | 69.88× [62.20, 78.50] | 76.64× [72.73, 80.76] | 1.10× [0.95, 1.26] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 8.442 | 5.389 | 1.031 | 1.68× [1.58, 1.79] | 8.92× [7.14, 11.15] | 5.32× [4.33, 6.53] | PASS |
| chessops/fen-mixed | 5.526 | 5.048 | 1.663 | 1.14× [1.05, 1.23] | 3.14× [2.79, 3.54] | 2.77× [2.39, 3.21] | PASS |
| chessops/default-dest-count | 0.485 | 0.095 | 0.843 | 4.86× [4.60, 5.13] | 0.58× [0.55, 0.61] | 0.12× [0.11, 0.13] | PASS |
| chessops/default | 0.132 | 0.095 | 0.831 | 1.31× [1.22, 1.41] | 0.16× [0.15, 0.17] | 0.12× [0.11, 0.13] | PASS |
| chessops/dests-hot-e2 | 0.544 | 0.161 | 0.067 | 3.21× [2.90, 3.55] | 8.07× [7.99, 8.15] | 2.51× [2.27, 2.79] | PASS |
| chessops/dests-mixed | 0.507 | 0.104 | 0.053 | 4.79× [4.47, 5.12] | 9.58× [9.34, 9.82] | 2.00× [1.87, 2.14] | PASS |
| chessops/context | 0.528 | 0.158 | 0.150 | 3.33× [3.30, 3.36] | 3.29× [2.81, 3.86] | 0.99× [0.84, 1.15] | PASS |
| chessops/context-dests | 0.134 | 0.101 | 0.054 | 1.35× [1.31, 1.38] | 2.47× [2.28, 2.67] | 1.83× [1.70, 1.97] | PASS |
| chessops/all-dests | 3.589 | 1.639 | 1.348 | 2.19× [2.15, 2.23] | 2.81× [2.62, 3.03] | 1.28× [1.18, 1.39] | PASS |
| chessops/fresh-mixed-dests | 3.893 | 3.610 | 1.010 | 1.04× [0.96, 1.13] | 3.99× [3.73, 4.26] | 3.83× [3.48, 4.21] | PASS |
| chessops/fresh-mixed-all-dests | 7.156 | 6.265 | 2.563 | 1.13× [1.06, 1.20] | 2.83× [2.41, 3.32] | 2.50× [2.15, 2.91] | PASS |
| chessops/fresh-context | 3.895 | 3.780 | 1.268 | 1.04× [0.99, 1.09] | 3.05× [2.79, 3.33] | 2.93× [2.67, 3.22] | PASS |
| chessops/dests-after-play | 1.257 | 1.609 | 0.909 | 0.76× [0.70, 0.83] | 1.42× [1.26, 1.59] | 1.86× [1.58, 2.20] | PASS |
| chessops/perft-d2 | 63.970 | 12.639 | 12.561 | 4.93× [4.65, 5.22] | 5.01× [4.73, 5.31] | 1.02× [0.93, 1.12] | PASS |
| chessops/has-dests | 0.969 | 0.307 | 0.290 | 3.17× [3.14, 3.20] | 3.35× [3.34, 3.36] | 1.06× [1.05, 1.06] | PASS |
| chessops/is-legal | 0.442 | 0.042 | 0.042 | 10.49× [10.38, 10.59] | 10.71× [10.28, 11.17] | 1.02× [0.98, 1.07] | PASS |
| chessops/clone | 0.185 | 0.100 | 0.637 | 1.66× [1.43, 1.93] | 0.30× [0.29, 0.31] | 0.18× [0.16, 0.21] | PASS |
| chessops/san-render | 1.125 | 0.822 | 0.846 | 1.30× [1.08, 1.56] | 1.44× [1.19, 1.74] | 1.11× [0.90, 1.36] | PASS |
| chessops/san-parse | 0.614 | 0.295 | 0.271 | 2.09× [2.07, 2.11] | 2.27× [2.24, 2.29] | 1.09× [1.08, 1.09] | PASS |
| chessops/checked-replay | 8.228 | 5.259 | 2.110 | 1.60× [1.54, 1.66] | 3.95× [3.72, 4.19] | 2.46× [2.36, 2.57] | PASS |
| chessops/set-size | 0.030 | 0.030 | 0.023 | 0.98× [0.95, 1.00] | 1.28× [1.23, 1.32] | 1.31× [1.29, 1.34] | PASS |
| chessops/set-rbit | 0.032 | 0.033 | N/A | 0.98× [0.97, 1.00] | N/A | N/A | PASS |
| chessops/set-minus | 0.033 | 0.037 | N/A | 0.90× [0.89, 0.92] | N/A | N/A | PASS |
| chessops/set-reversed | 0.832 | 0.915 | 1.158 | 0.91× [0.91, 0.92] | 0.72× [0.72, 0.72] | 0.79× [0.78, 0.79] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 8.684 | 4.459 | 0.892 | 1.89× [1.57, 2.27] | 8.69× [7.33, 10.31] | 4.61× [3.58, 5.93] | PASS |
| chessops/fen-mixed | 5.659 | 4.240 | 1.181 | 1.36× [1.20, 1.54] | 4.38× [3.71, 5.17] | 3.22× [2.55, 4.08] | PASS |
| chessops/default-dest-count | 0.737 | 0.119 | 0.355 | 6.12× [5.88, 6.37] | 1.62× [1.25, 2.10] | 0.26× [0.21, 0.34] | PASS |
| chessops/default | 0.189 | 0.125 | 0.249 | 1.46× [1.30, 1.65] | 0.78× [0.74, 0.82] | 0.53× [0.49, 0.59] | PASS |
| chessops/dests-hot-e2 | 0.655 | 0.161 | 0.110 | 4.07× [3.99, 4.16] | 6.01× [5.88, 6.14] | 1.47× [1.44, 1.51] | PASS |
| chessops/dests-mixed | 0.636 | 0.102 | 0.059 | 6.20× [6.05, 6.35] | 10.39× [9.95, 10.84] | 1.68× [1.59, 1.76] | PASS |
| chessops/context | 0.693 | 0.191 | 0.216 | 3.65× [3.60, 3.70] | 3.21× [3.17, 3.25] | 0.88× [0.87, 0.89] | PASS |
| chessops/context-dests | 0.136 | 0.101 | 0.061 | 1.35× [1.32, 1.38] | 2.26× [2.22, 2.30] | 1.68× [1.67, 1.69] | PASS |
| chessops/all-dests | 3.929 | 1.850 | 1.013 | 2.12× [2.10, 2.15] | 3.56× [3.12, 4.06] | 1.67× [1.46, 1.92] | PASS |
| chessops/fresh-mixed-dests | 4.265 | 2.659 | 0.817 | 1.47× [1.24, 1.73] | 4.62× [3.83, 5.58] | 3.15× [2.51, 3.95] | PASS |
| chessops/fresh-mixed-all-dests | 7.753 | 5.604 | 1.755 | 1.36× [1.25, 1.48] | 4.19× [3.65, 4.82] | 3.08× [2.86, 3.32] | PASS |
| chessops/fresh-context | 4.237 | 3.200 | 0.952 | 1.28× [1.15, 1.43] | 4.18× [3.64, 4.80] | 3.26× [2.85, 3.74] | PASS |
| chessops/dests-after-play | 1.611 | 1.298 | 0.533 | 1.20× [1.04, 1.38] | 2.69× [2.18, 3.31] | 2.24× [1.86, 2.70] | PASS |
| chessops/perft-d2 | 69.012 | 12.536 | 12.110 | 5.43× [5.26, 5.61] | 5.59× [5.36, 5.85] | 1.03× [0.99, 1.08] | PASS |
| chessops/has-dests | 1.130 | 0.346 | 0.333 | 3.24× [3.18, 3.31] | 3.35× [3.25, 3.46] | 1.03× [1.00, 1.07] | PASS |
| chessops/is-legal | 0.641 | 0.042 | 0.041 | 15.17× [15.00, 15.34] | 15.52× [15.33, 15.72] | 1.02× [1.01, 1.04] | PASS |
| chessops/clone | 0.195 | 0.175 | 0.228 | 1.12× [1.09, 1.16] | 0.66× [0.48, 0.92] | 0.59× [0.43, 0.80] | PASS |
| chessops/san-render | 1.289 | 0.425 | 0.331 | 2.61× [2.13, 3.18] | 3.27× [2.32, 4.60] | 1.25× [1.02, 1.55] | PASS |
| chessops/san-parse | 0.761 | 0.314 | 0.294 | 2.41× [2.38, 2.44] | 2.59× [2.56, 2.62] | 1.07× [1.06, 1.09] | PASS |
| chessops/checked-replay | 9.418 | 5.514 | 1.960 | 1.73× [1.65, 1.82] | 4.70× [4.36, 5.08] | 2.72× [2.52, 2.94] | PASS |
| chessops/set-size | 0.030 | 0.030 | 0.023 | 1.02× [0.97, 1.07] | 1.34× [1.28, 1.41] | 1.32× [1.27, 1.36] | PASS |
| chessops/set-rbit | 0.033 | 0.032 | N/A | 1.02× [0.98, 1.05] | N/A | N/A | PASS |
| chessops/set-minus | 0.032 | 0.036 | N/A | 0.89× [0.88, 0.92] | N/A | N/A | PASS |
| chessops/set-reversed | 0.887 | 0.962 | 1.565 | 0.92× [0.91, 0.93] | 0.57× [0.56, 0.58] | 0.62× [0.61, 0.62] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 7.529 | 14.865 | 14.568 | 0.51× [0.50, 0.51] | 0.49× [0.45, 0.52] | 0.96× [0.90, 1.03] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 7.447 | 15.840 | 13.835 | 0.51× [0.43, 0.60] | 0.60× [0.52, 0.69] | 1.18× [1.12, 1.24] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 7.579 | 17.901 | 14.299 | 0.46× [0.43, 0.51] | 0.52× [0.48, 0.56] | 1.11× [1.03, 1.21] | PASS |

<details>
<summary>macos-15-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 18.566 | 2.941 | 0.783 | 6.77× [5.04, 9.10] | 19.08× [13.48, 27.01] | 2.82× [1.99, 3.99] | PASS |
| chessjs/fen-mixed | 14.150 | 3.244 | 1.357 | 3.81× [2.81, 5.18] | 9.00× [6.19, 13.08] | 2.36× [1.66, 3.35] | PASS |
| chessjs/moves-san | 117.852 | 4.906 | 5.596 | 23.80× [21.15, 26.78] | 18.48× [15.33, 22.29] | 0.78× [0.59, 1.02] | PASS |
| chessjs/moves-verbose | 1652.980 | 61.439 | N/A | 24.66× [18.81, 32.33] | N/A | N/A | PASS |
| chessjs/square-san | 5.269 | 0.845 | 0.295 | 6.55× [4.69, 9.16] | 17.10× [11.03, 26.52] | 2.61× [1.83, 3.72] | PASS |
| chessjs/san-replay | 954.974 | 26.991 | 3.668 | 33.24× [23.25, 47.52] | 275.17× [241.48, 313.55] | 8.28× [6.08, 11.27] | PASS |
| chessjs/history-undo | 1273.361 | 20.038 | 5.241 | 61.46× [54.68, 69.08] | 220.31× [165.67, 292.98] | 3.58× [2.72, 4.72] | PASS |
| chessjs/default | 14.649 | 1.501 | 0.183 | 8.70× [6.42, 11.78] | 71.20× [50.47, 100.44] | 8.18× [6.56, 10.21] | PASS |
| chessjs/status | 135.146 | 0.868 | 0.423 | 118.96× [96.66, 146.42] | 281.89× [232.19, 342.22] | 2.37× [1.87, 3.01] | PASS |
| chessjs/perft-d2 | 1135.403 | 11.324 | 14.989 | 89.69× [67.49, 119.20] | 83.07× [60.85, 113.40] | 0.93× [0.66, 1.30] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 12.120 | 5.605 | 0.955 | 2.22× [1.58, 3.12] | 12.35× [9.44, 16.16] | 5.56× [3.91, 7.90] | PASS |
| chessops/fen-mixed | 6.070 | 2.954 | 1.001 | 2.04× [1.51, 2.77] | 6.06× [4.79, 7.66] | 2.96× [2.40, 3.66] | PASS |
| chessops/default-dest-count | 0.530 | 0.088 | 0.259 | 5.85× [5.08, 6.74] | 2.01× [1.75, 2.31] | 0.34× [0.30, 0.40] | PASS |
| chessops/default | 0.117 | 0.095 | 0.235 | 1.23× [1.07, 1.41] | 0.52× [0.47, 0.58] | 0.42× [0.35, 0.51] | PASS |
| chessops/dests-hot-e2 | 0.623 | 0.181 | 0.098 | 3.80× [3.26, 4.44] | 7.05× [5.39, 9.24] | 1.85× [1.43, 2.41] | PASS |
| chessops/dests-mixed | 0.585 | 0.124 | 0.066 | 4.28× [3.48, 5.26] | 8.89× [6.98, 11.33] | 2.08× [1.58, 2.74] | PASS |
| chessops/context | 0.571 | 0.176 | 0.177 | 3.33× [2.86, 3.87] | 3.12× [2.72, 3.57] | 0.94× [0.80, 1.09] | PASS |
| chessops/context-dests | 0.157 | 0.119 | 0.062 | 1.37× [1.17, 1.61] | 2.45× [2.02, 2.97] | 1.78× [1.56, 2.04] | PASS |
| chessops/all-dests | 5.007 | 2.027 | 1.168 | 2.24× [1.62, 3.10] | 4.10× [3.07, 5.47] | 1.83× [1.40, 2.38] | PASS |
| chessops/fresh-mixed-dests | 4.707 | 2.948 | 0.700 | 1.62× [1.37, 1.90] | 6.27× [5.00, 7.86] | 3.88× [2.92, 5.15] | PASS |
| chessops/fresh-mixed-all-dests | 8.434 | 4.645 | 1.690 | 1.62× [1.25, 2.10] | 3.92× [2.78, 5.53] | 2.42× [1.90, 3.08] | PASS |
| chessops/fresh-context | 5.032 | 2.649 | 0.797 | 1.72× [1.49, 1.98] | 4.94× [3.89, 6.27] | 2.88× [2.24, 3.70] | PASS |
| chessops/dests-after-play | 1.328 | 0.880 | 0.647 | 1.49× [1.13, 1.97] | 2.23× [1.77, 2.81] | 1.50× [1.08, 2.08] | PASS |
| chessops/perft-d2 | 95.974 | 16.865 | 15.539 | 6.40× [4.66, 8.79] | 7.08× [4.99, 10.04] | 1.11× [1.04, 1.18] | PASS |
| chessops/has-dests | 1.526 | 0.301 | 0.271 | 4.68× [3.90, 5.62] | 4.70× [3.77, 5.86] | 1.00× [0.89, 1.14] | PASS |
| chessops/is-legal | 0.483 | 0.056 | 0.048 | 8.90× [7.44, 10.65] | 7.78× [5.42, 11.14] | 0.87× [0.66, 1.16] | PASS |
| chessops/clone | 0.278 | 0.117 | 0.249 | 2.13× [1.75, 2.58] | 1.04× [0.90, 1.19] | 0.49× [0.38, 0.62] | PASS |
| chessops/san-render | 1.262 | 0.487 | 0.443 | 2.88× [2.21, 3.75] | 3.24× [2.37, 4.44] | 1.13× [0.81, 1.57] | PASS |
| chessops/san-parse | 0.684 | 0.249 | 0.227 | 3.05× [2.50, 3.71] | 2.78× [1.93, 4.01] | 0.91× [0.71, 1.17] | PASS |
| chessops/checked-replay | 9.367 | 4.385 | 2.012 | 1.95× [1.61, 2.36] | 4.47× [3.75, 5.31] | 2.29× [1.68, 3.12] | PASS |
| chessops/set-size | 0.036 | 0.039 | 0.020 | 0.94× [0.71, 1.24] | 1.56× [1.12, 2.17] | 1.66× [1.08, 2.55] | PASS |
| chessops/set-rbit | 0.050 | 0.046 | N/A | 1.14× [0.98, 1.32] | N/A | N/A | PASS |
| chessops/set-minus | 0.051 | 0.058 | N/A | 0.88× [0.68, 1.13] | N/A | N/A | PASS |
| chessops/set-reversed | 0.993 | 1.170 | 2.020 | 0.90× [0.78, 1.04] | 0.52× [0.42, 0.65] | 0.58× [0.46, 0.73] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 8.206 | 3.073 | 0.643 | 2.59× [2.09, 3.21] | 12.64× [10.84, 14.73] | 4.88× [4.20, 5.66] | PASS |
| chessops/fen-mixed | 4.989 | 2.642 | 1.029 | 1.90× [1.78, 2.02] | 5.01× [4.55, 5.51] | 2.64× [2.51, 2.77] | PASS |
| chessops/default-dest-count | 0.536 | 0.087 | 0.315 | 5.79× [5.09, 6.59] | 1.74× [1.62, 1.88] | 0.30× [0.25, 0.36] | PASS |
| chessops/default | 0.128 | 0.112 | 0.245 | 1.23× [0.72, 2.10] | 0.50× [0.37, 0.69] | 0.41× [0.23, 0.74] | PASS |
| chessops/dests-hot-e2 | 0.540 | 0.166 | 0.116 | 3.09× [2.45, 3.90] | 4.46× [3.52, 5.65] | 1.44× [1.14, 1.83] | PASS |
| chessops/dests-mixed | 0.475 | 0.113 | 0.054 | 4.09× [3.88, 4.32] | 8.39× [7.36, 9.55] | 2.05× [1.78, 2.36] | PASS |
| chessops/context | 0.579 | 0.181 | 0.184 | 3.34× [3.02, 3.70] | 3.22× [2.91, 3.57] | 0.97× [0.89, 1.04] | PASS |
| chessops/context-dests | 0.152 | 0.122 | 0.058 | 1.23× [1.14, 1.33] | 2.56× [2.37, 2.77] | 2.09× [1.93, 2.26] | PASS |
| chessops/all-dests | 3.757 | 1.630 | 0.800 | 2.42× [2.14, 2.73] | 4.11× [3.47, 4.86] | 1.70× [1.29, 2.24] | PASS |
| chessops/fresh-mixed-dests | 3.775 | 1.898 | 0.701 | 2.00× [1.59, 2.52] | 5.76× [4.57, 7.27] | 2.88× [2.43, 3.41] | PASS |
| chessops/fresh-mixed-all-dests | 17.115 | 12.281 | 3.412 | 1.47× [1.01, 2.15] | 4.98× [3.66, 6.77] | 3.38× [2.65, 4.30] | PASS |
| chessops/fresh-context | 4.970 | 2.592 | 0.768 | 1.66× [1.36, 2.04] | 5.89× [4.65, 7.46] | 3.54× [2.83, 4.42] | PASS |
| chessops/dests-after-play | 1.532 | 0.927 | 0.514 | 1.48× [1.03, 2.12] | 2.68× [1.75, 4.12] | 1.81× [1.21, 2.70] | PASS |
| chessops/perft-d2 | 96.602 | 15.111 | 10.502 | 6.42× [4.79, 8.61] | 8.40× [6.87, 10.27] | 1.31× [1.02, 1.67] | PASS |
| chessops/has-dests | 1.315 | 0.292 | 0.278 | 3.26× [2.15, 4.93] | 4.03× [2.96, 5.48] | 1.24× [0.86, 1.78] | PASS |
| chessops/is-legal | 0.458 | 0.049 | 0.077 | 8.48× [5.86, 12.27] | 6.78× [4.57, 10.05] | 0.80× [0.54, 1.18] | PASS |
| chessops/clone | 0.284 | 0.103 | 0.224 | 2.54× [2.08, 3.10] | 1.15× [0.87, 1.53] | 0.45× [0.36, 0.57] | PASS |
| chessops/san-render | 1.207 | 0.399 | 0.276 | 2.76× [2.28, 3.34] | 3.56× [2.92, 4.32] | 1.29× [0.99, 1.68] | PASS |
| chessops/san-parse | 0.704 | 0.336 | 0.263 | 1.96× [1.57, 2.45] | 2.63× [2.33, 2.96] | 1.34× [1.16, 1.55] | PASS |
| chessops/checked-replay | 9.416 | 4.254 | 1.713 | 2.05× [1.61, 2.62] | 5.40× [4.81, 6.05] | 2.63× [2.23, 3.10] | PASS |
| chessops/set-size | 0.044 | 0.039 | 0.025 | 1.15× [0.83, 1.58] | 1.82× [1.36, 2.45] | 1.59× [1.37, 1.84] | PASS |
| chessops/set-rbit | 0.050 | 0.042 | N/A | 1.23× [0.92, 1.65] | N/A | N/A | PASS |
| chessops/set-minus | 0.052 | 0.051 | N/A | 0.98× [0.74, 1.29] | N/A | N/A | PASS |
| chessops/set-reversed | 1.298 | 1.432 | 2.061 | 0.96× [0.78, 1.18] | 0.62× [0.47, 0.82] | 0.64× [0.47, 0.87] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 8.071 | 16.752 | 16.230 | 0.49× [0.38, 0.65] | 0.47× [0.35, 0.63] | 0.95× [0.72, 1.24] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 5.938 | 15.146 | 12.873 | 0.45× [0.35, 0.59] | 0.49× [0.34, 0.69] | 1.08× [0.88, 1.32] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 7.505 | 20.785 | 16.079 | 0.41× [0.29, 0.58] | 0.52× [0.42, 0.65] | 1.27× [1.02, 1.59] | PASS |

</details>

<details>
<summary>ubuntu-24.04-arm-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 18.065 | 2.541 | 1.001 | 6.45× [5.04, 8.25] | 14.01× [8.43, 23.29] | 2.17× [1.44, 3.27] | PASS |
| chessjs/fen-mixed | 12.615 | 3.083 | 1.390 | 3.12× [2.30, 4.23] | 7.58× [5.24, 10.96] | 2.43× [1.50, 3.93] | PASS |
| chessjs/moves-san | 113.326 | 7.581 | 7.953 | 15.19× [14.66, 15.74] | 13.81× [12.41, 15.38] | 0.91× [0.83, 0.99] | PASS |
| chessjs/moves-verbose | 1453.730 | 54.913 | N/A | 26.64× [26.10, 27.19] | N/A | N/A | PASS |
| chessjs/square-san | 4.250 | 1.065 | 0.462 | 4.02× [3.87, 4.18] | 9.13× [8.83, 9.44] | 2.27× [2.23, 2.31] | PASS |
| chessjs/san-replay | 781.338 | 22.114 | 4.806 | 34.30× [32.05, 36.71] | 131.41× [82.85, 208.45] | 3.83× [2.38, 6.17] | PASS |
| chessjs/history-undo | 1236.182 | 22.072 | 7.516 | 51.26× [42.81, 61.37] | 161.99× [152.65, 171.90] | 3.16× [2.57, 3.88] | PASS |
| chessjs/default | 18.035 | 2.459 | 0.376 | 7.88× [6.73, 9.22] | 48.05× [43.18, 53.46] | 6.10× [5.41, 6.88] | PASS |
| chessjs/status | 98.463 | 1.066 | 0.473 | 83.26× [71.54, 96.91] | 211.43× [188.73, 236.86] | 2.54× [2.33, 2.77] | PASS |
| chessjs/perft-d2 | 1153.596 | 13.843 | 13.170 | 83.56× [80.58, 86.65] | 85.13× [80.58, 89.95] | 1.02× [0.96, 1.09] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.411 | 5.250 | 1.045 | 2.05× [1.99, 2.11] | 10.03× [9.29, 10.84] | 4.90× [4.55, 5.28] | PASS |
| chessops/fen-mixed | 6.513 | 4.916 | 1.548 | 1.36× [1.32, 1.41] | 4.29× [4.12, 4.46] | 3.15× [3.08, 3.22] | PASS |
| chessops/default-dest-count | 0.669 | 0.148 | 0.655 | 4.09× [3.70, 4.53] | 1.01× [0.97, 1.05] | 0.25× [0.22, 0.28] | PASS |
| chessops/default | 0.195 | 0.142 | 0.591 | 1.21× [1.05, 1.38] | 0.32× [0.28, 0.36] | 0.26× [0.24, 0.29] | PASS |
| chessops/dests-hot-e2 | 0.673 | 0.212 | 0.086 | 3.18× [3.17, 3.19] | 7.81× [7.79, 7.83] | 2.46× [2.45, 2.47] | PASS |
| chessops/dests-mixed | 0.647 | 0.151 | 0.075 | 4.31× [4.23, 4.39] | 8.42× [8.09, 8.76] | 1.95× [1.87, 2.04] | PASS |
| chessops/context | 0.667 | 0.220 | 0.214 | 3.03× [3.02, 3.04] | 3.12× [3.11, 3.13] | 1.03× [1.03, 1.03] | PASS |
| chessops/context-dests | 0.183 | 0.149 | 0.076 | 1.23× [1.23, 1.23] | 2.43× [2.40, 2.47] | 1.98× [1.95, 2.00] | PASS |
| chessops/all-dests | 4.381 | 1.905 | 1.455 | 2.27× [2.24, 2.30] | 3.02× [2.95, 3.08] | 1.33× [1.30, 1.35] | PASS |
| chessops/fresh-mixed-dests | 4.760 | 3.450 | 1.086 | 1.37× [1.34, 1.41] | 4.42× [4.22, 4.63] | 3.23× [3.10, 3.35] | PASS |
| chessops/fresh-mixed-all-dests | 9.033 | 7.224 | 2.837 | 1.24× [1.21, 1.28] | 3.23× [3.02, 3.45] | 2.59× [2.45, 2.75] | PASS |
| chessops/fresh-context | 4.750 | 3.763 | 1.303 | 1.24× [1.21, 1.27] | 3.63× [3.51, 3.76] | 2.93× [2.85, 3.00] | PASS |
| chessops/dests-after-play | 1.652 | 1.388 | 0.849 | 1.18× [1.13, 1.23] | 1.93× [1.83, 2.03] | 1.64× [1.55, 1.73] | PASS |
| chessops/perft-d2 | 80.084 | 14.905 | 14.764 | 5.38× [5.28, 5.47] | 5.50× [5.38, 5.63] | 1.02× [1.00, 1.05] | PASS |
| chessops/has-dests | 1.291 | 0.381 | 0.351 | 3.39× [3.36, 3.42] | 3.69× [3.68, 3.71] | 1.09× [1.08, 1.10] | PASS |
| chessops/is-legal | 0.558 | 0.052 | 0.063 | 10.88× [10.81, 10.95] | 8.91× [8.78, 9.05] | 0.82× [0.81, 0.83] | PASS |
| chessops/clone | 0.285 | 0.163 | 0.446 | 1.56× [1.33, 1.84] | 0.61× [0.57, 0.66] | 0.39× [0.32, 0.48] | PASS |
| chessops/san-render | 1.337 | 0.684 | 0.634 | 1.90× [1.77, 2.05] | 2.24× [2.03, 2.46] | 1.17× [1.08, 1.27] | PASS |
| chessops/san-parse | 0.753 | 0.369 | 0.335 | 2.04× [2.03, 2.06] | 2.25× [2.23, 2.26] | 1.10× [1.09, 1.11] | PASS |
| chessops/checked-replay | 9.556 | 6.181 | 2.459 | 1.56× [1.55, 1.57] | 3.94× [3.87, 4.00] | 2.53× [2.49, 2.56] | PASS |
| chessops/set-size | 0.034 | 0.034 | 0.026 | 1.00× [1.00, 1.01] | 1.30× [1.29, 1.30] | 1.29× [1.29, 1.30] | PASS |
| chessops/set-rbit | 0.045 | 0.044 | N/A | 1.01× [1.01, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.044 | 0.045 | N/A | 0.96× [0.96, 0.97] | N/A | N/A | PASS |
| chessops/set-reversed | 0.995 | 1.054 | 1.418 | 0.94× [0.94, 0.95] | 0.70× [0.70, 0.71] | 0.74× [0.74, 0.75] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.256 | 4.984 | 0.868 | 2.11× [1.94, 2.31] | 11.65× [10.14, 13.38] | 5.51× [4.96, 6.12] | PASS |
| chessops/fen-mixed | 6.751 | 4.378 | 1.301 | 1.52× [1.42, 1.63] | 4.94× [4.44, 5.50] | 3.25× [3.04, 3.48] | PASS |
| chessops/default-dest-count | 0.762 | 0.155 | 0.525 | 4.92× [4.68, 5.18] | 1.39× [1.18, 1.64] | 0.28× [0.24, 0.33] | PASS |
| chessops/default | 0.250 | 0.154 | 0.356 | 1.44× [1.26, 1.65] | 0.68× [0.61, 0.77] | 0.47× [0.38, 0.58] | PASS |
| chessops/dests-hot-e2 | 0.686 | 0.216 | 0.144 | 3.21× [3.17, 3.26] | 4.76× [4.70, 4.83] | 1.48× [1.45, 1.52] | PASS |
| chessops/dests-mixed | 0.657 | 0.155 | 0.070 | 4.28× [4.18, 4.37] | 9.42× [9.38, 9.46] | 2.20× [2.15, 2.25] | PASS |
| chessops/context | 0.671 | 0.217 | 0.219 | 3.13× [3.08, 3.18] | 3.09× [3.05, 3.14] | 0.99× [0.98, 1.00] | PASS |
| chessops/context-dests | 0.183 | 0.152 | 0.073 | 1.21× [1.19, 1.23] | 2.49× [2.43, 2.55] | 2.05× [2.01, 2.10] | PASS |
| chessops/all-dests | 4.605 | 1.978 | 1.191 | 2.33× [2.27, 2.39] | 3.87× [3.55, 4.23] | 1.66× [1.52, 1.81] | PASS |
| chessops/fresh-mixed-dests | 4.760 | 3.183 | 0.930 | 1.53× [1.45, 1.61] | 5.09× [4.72, 5.50] | 3.34× [3.04, 3.66] | PASS |
| chessops/fresh-mixed-all-dests | 8.949 | 6.320 | 2.312 | 1.43× [1.32, 1.55] | 3.72× [3.17, 4.38] | 2.60× [2.27, 2.99] | PASS |
| chessops/fresh-context | 4.795 | 3.552 | 1.106 | 1.37× [1.32, 1.42] | 4.35× [4.27, 4.44] | 3.18× [3.07, 3.30] | PASS |
| chessops/dests-after-play | 1.724 | 1.163 | 0.650 | 1.42× [1.32, 1.53] | 2.62× [2.54, 2.70] | 1.84× [1.70, 1.99] | PASS |
| chessops/perft-d2 | 81.430 | 13.351 | 13.074 | 6.06× [5.86, 6.27] | 6.20× [6.01, 6.40] | 1.02× [1.00, 1.04] | PASS |
| chessops/has-dests | 1.287 | 0.386 | 0.356 | 3.31× [3.28, 3.35] | 3.59× [3.55, 3.63] | 1.08× [1.06, 1.10] | PASS |
| chessops/is-legal | 0.564 | 0.050 | 0.061 | 11.32× [11.27, 11.37] | 9.21× [9.17, 9.25] | 0.81× [0.81, 0.82] | PASS |
| chessops/clone | 0.235 | 0.195 | 0.330 | 1.21× [1.07, 1.36] | 0.68× [0.59, 0.78] | 0.56× [0.46, 0.68] | PASS |
| chessops/san-render | 1.419 | 0.561 | 0.432 | 2.52× [2.38, 2.66] | 3.31× [3.16, 3.46] | 1.31× [1.23, 1.40] | PASS |
| chessops/san-parse | 0.774 | 0.377 | 0.347 | 2.04× [2.00, 2.08] | 2.22× [2.19, 2.26] | 1.09× [1.08, 1.10] | PASS |
| chessops/checked-replay | 9.869 | 5.833 | 2.193 | 1.71× [1.68, 1.74] | 4.49× [4.30, 4.70] | 2.62× [2.53, 2.72] | PASS |
| chessops/set-size | 0.034 | 0.034 | 0.026 | 1.00× [1.00, 1.00] | 1.31× [1.30, 1.31] | 1.31× [1.30, 1.31] | PASS |
| chessops/set-rbit | 0.043 | 0.043 | N/A | 1.03× [1.00, 1.06] | N/A | N/A | PASS |
| chessops/set-minus | 0.042 | 0.044 | N/A | 0.96× [0.94, 0.98] | N/A | N/A | PASS |
| chessops/set-reversed | 1.005 | 1.079 | 1.402 | 0.93× [0.93, 0.94] | 0.71× [0.71, 0.72] | 0.77× [0.76, 0.77] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 8.284 | 18.927 | 18.351 | 0.44× [0.43, 0.45] | 0.45× [0.45, 0.46] | 1.03× [1.01, 1.05] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 8.654 | 19.124 | 17.612 | 0.46× [0.45, 0.47] | 0.50× [0.48, 0.51] | 1.08× [1.07, 1.10] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 9.455 | 19.091 | 17.701 | 0.49× [0.49, 0.50] | 0.53× [0.53, 0.54] | 1.08× [1.07, 1.09] | PASS |

</details>

<details>
<summary>ubuntu-latest-node-22 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 9.025 | 1.770 | 0.587 | 5.14× [4.19, 6.31] | 12.58× [8.71, 18.17] | 2.45× [1.60, 3.75] | PASS |
| chessjs/fen-mixed | 6.417 | 1.781 | 0.898 | 3.51× [3.04, 4.05] | 6.22× [5.05, 7.67] | 1.77× [1.28, 2.45] | PASS |
| chessjs/moves-san | 63.724 | 4.101 | 4.523 | 14.31× [11.32, 18.08] | 12.42× [9.89, 15.60] | 0.87× [0.62, 1.22] | PASS |
| chessjs/moves-verbose | 820.250 | 31.572 | N/A | 26.23× [25.01, 27.51] | N/A | N/A | PASS |
| chessjs/square-san | 2.604 | 0.724 | 0.353 | 3.51× [3.18, 3.88] | 7.70× [6.71, 8.84] | 2.19× [2.01, 2.39] | PASS |
| chessjs/san-replay | 441.741 | 25.788 | 2.944 | 18.00× [14.03, 23.09] | 147.65× [138.49, 157.41] | 8.20× [6.05, 11.12] | PASS |
| chessjs/history-undo | 725.684 | 24.965 | 5.382 | 27.69× [24.12, 31.78] | 132.90× [126.34, 139.81] | 4.80× [4.06, 5.68] | PASS |
| chessjs/default | 9.579 | 1.065 | 0.174 | 8.15× [6.95, 9.55] | 54.95× [51.24, 58.91] | 6.74× [5.70, 7.97] | PASS |
| chessjs/status | 59.273 | 0.509 | 0.206 | 108.41× [94.61, 124.22] | 231.01× [174.50, 305.82] | 2.13× [1.70, 2.67] | PASS |
| chessjs/perft-d2 | 652.021 | 9.307 | 9.125 | 68.76× [65.41, 72.28] | 69.93× [66.42, 73.63] | 1.02× [0.94, 1.10] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 5.356 | 3.027 | 0.581 | 1.79× [1.71, 1.88] | 9.09× [7.56, 10.93] | 5.07× [4.27, 6.01] | PASS |
| chessops/fen-mixed | 3.709 | 2.985 | 0.988 | 1.26× [1.21, 1.31] | 3.83× [3.64, 4.03] | 3.04× [2.95, 3.13] | PASS |
| chessops/default-dest-count | 0.375 | 0.073 | 0.544 | 4.87× [4.50, 5.26] | 0.68× [0.66, 0.71] | 0.14× [0.13, 0.15] | PASS |
| chessops/default | 0.071 | 0.074 | 0.559 | 0.90× [0.82, 0.98] | 0.12× [0.10, 0.14] | 0.13× [0.12, 0.15] | PASS |
| chessops/dests-hot-e2 | 0.401 | 0.097 | 0.053 | 4.13× [4.08, 4.19] | 7.54× [7.45, 7.64] | 1.82× [1.81, 1.84] | PASS |
| chessops/dests-mixed | 0.396 | 0.068 | 0.040 | 5.86× [5.72, 6.01] | 10.20× [9.84, 10.56] | 1.74× [1.66, 1.82] | PASS |
| chessops/context | 0.402 | 0.105 | 0.111 | 3.85× [3.82, 3.88] | 3.60× [3.52, 3.68] | 0.94× [0.91, 0.96] | PASS |
| chessops/context-dests | 0.087 | 0.067 | 0.037 | 1.33× [1.31, 1.35] | 2.33× [2.31, 2.36] | 1.75× [1.72, 1.79] | PASS |
| chessops/all-dests | 2.753 | 1.115 | 0.910 | 2.44× [2.41, 2.47] | 2.98× [2.89, 3.07] | 1.22× [1.20, 1.25] | PASS |
| chessops/fresh-mixed-dests | 2.758 | 2.126 | 0.721 | 1.30× [1.25, 1.35] | 4.10× [3.68, 4.57] | 3.16× [2.80, 3.57] | PASS |
| chessops/fresh-mixed-all-dests | 5.378 | 4.254 | 1.836 | 1.27× [1.26, 1.28] | 2.96× [2.80, 3.13] | 2.34× [2.22, 2.46] | PASS |
| chessops/fresh-context | 2.948 | 2.431 | 0.967 | 1.21× [1.19, 1.22] | 3.04× [2.91, 3.16] | 2.52× [2.41, 2.62] | PASS |
| chessops/dests-after-play | 1.077 | 0.973 | 0.651 | 1.10× [1.08, 1.13] | 1.66× [1.62, 1.71] | 1.51× [1.47, 1.55] | PASS |
| chessops/perft-d2 | 51.130 | 9.456 | 9.282 | 5.41× [5.33, 5.50] | 5.47× [5.43, 5.51] | 1.01× [0.99, 1.03] | PASS |
| chessops/has-dests | 0.792 | 0.213 | 0.199 | 3.71× [3.69, 3.73] | 3.97× [3.93, 4.00] | 1.07× [1.06, 1.08] | PASS |
| chessops/is-legal | 0.353 | 0.027 | 0.030 | 13.08× [12.84, 13.33] | 12.02× [11.79, 12.25] | 0.92× [0.90, 0.94] | PASS |
| chessops/clone | 0.129 | 0.055 | 0.387 | 1.88× [1.47, 2.42] | 0.34× [0.31, 0.37] | 0.18× [0.13, 0.24] | PASS |
| chessops/san-render | 0.976 | 0.495 | 0.521 | 1.97× [1.81, 2.15] | 2.26× [1.60, 3.21] | 1.15× [0.80, 1.64] | PASS |
| chessops/san-parse | 0.593 | 0.206 | 0.201 | 2.89× [2.86, 2.92] | 2.96× [2.93, 3.00] | 1.03× [1.02, 1.03] | PASS |
| chessops/checked-replay | 6.302 | 3.597 | 1.351 | 1.76× [1.73, 1.78] | 4.71× [4.58, 4.84] | 2.68× [2.61, 2.75] | PASS |
| chessops/set-size | 0.018 | 0.018 | 0.015 | 1.01× [1.00, 1.01] | 1.20× [1.20, 1.21] | 1.20× [1.19, 1.20] | PASS |
| chessops/set-rbit | 0.028 | 0.025 | N/A | 1.10× [1.09, 1.11] | N/A | N/A | PASS |
| chessops/set-minus | 0.022 | 0.024 | N/A | 0.93× [0.92, 0.94] | N/A | N/A | PASS |
| chessops/set-reversed | 0.580 | 0.614 | 0.818 | 1.06× [0.79, 1.41] | 0.82× [0.68, 1.00] | 0.78× [0.59, 1.02] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 5.265 | 3.106 | 0.546 | 1.70× [1.62, 1.77] | 9.26× [8.09, 10.60] | 5.46× [4.89, 6.10] | PASS |
| chessops/fen-mixed | 3.692 | 3.187 | 1.049 | 1.18× [1.14, 1.23] | 3.64× [3.41, 3.89] | 3.08× [2.91, 3.25] | PASS |
| chessops/default-dest-count | 0.391 | 0.074 | 0.451 | 4.89× [4.45, 5.38] | 0.88× [0.82, 0.94] | 0.18× [0.16, 0.20] | PASS |
| chessops/default | 0.090 | 0.073 | 0.284 | 1.12× [0.91, 1.38] | 0.31× [0.21, 0.47] | 0.28× [0.20, 0.39] | PASS |
| chessops/dests-hot-e2 | 0.415 | 0.095 | 0.067 | 4.37× [4.31, 4.44] | 6.18× [6.08, 6.28] | 1.41× [1.38, 1.44] | PASS |
| chessops/dests-mixed | 0.376 | 0.068 | 0.037 | 5.66× [5.43, 5.91] | 10.64× [10.21, 11.08] | 1.88× [1.84, 1.92] | PASS |
| chessops/context | 0.376 | 0.103 | 0.108 | 3.62× [3.53, 3.72] | 3.48× [3.44, 3.52] | 0.96× [0.94, 0.98] | PASS |
| chessops/context-dests | 0.087 | 0.066 | 0.037 | 1.32× [1.31, 1.33] | 2.37× [2.34, 2.40] | 1.80× [1.79, 1.81] | PASS |
| chessops/all-dests | 2.816 | 1.169 | 0.925 | 2.39× [2.35, 2.44] | 3.07× [2.87, 3.28] | 1.28× [1.19, 1.39] | PASS |
| chessops/fresh-mixed-dests | 2.781 | 2.161 | 0.792 | 1.30× [1.27, 1.33] | 3.47× [3.24, 3.72] | 2.67× [2.47, 2.89] | PASS |
| chessops/fresh-mixed-all-dests | 5.145 | 4.092 | 1.783 | 1.26× [1.25, 1.27] | 2.93× [2.82, 3.04] | 2.33× [2.23, 2.43] | PASS |
| chessops/fresh-context | 2.753 | 2.390 | 0.997 | 1.16× [1.15, 1.17] | 2.80× [2.72, 2.89] | 2.42× [2.35, 2.49] | PASS |
| chessops/dests-after-play | 1.088 | 1.007 | 0.661 | 1.08× [1.05, 1.10] | 1.67× [1.55, 1.79] | 1.55× [1.44, 1.67] | PASS |
| chessops/perft-d2 | 47.278 | 9.095 | 9.024 | 5.16× [5.03, 5.30] | 5.24× [5.07, 5.41] | 1.01× [0.97, 1.06] | PASS |
| chessops/has-dests | 0.749 | 0.198 | 0.183 | 3.82× [3.77, 3.86] | 4.11× [4.07, 4.15] | 1.08× [1.07, 1.09] | PASS |
| chessops/is-legal | 0.339 | 0.029 | 0.031 | 12.01× [11.75, 12.28] | 11.01× [10.82, 11.20] | 0.92× [0.90, 0.93] | PASS |
| chessops/clone | 0.131 | 0.059 | 0.473 | 2.05× [1.79, 2.35] | 0.27× [0.26, 0.29] | 0.13× [0.11, 0.16] | PASS |
| chessops/san-render | 0.915 | 0.563 | 0.454 | 1.78× [1.38, 2.30] | 2.22× [1.57, 3.14] | 1.25× [0.89, 1.75] | PASS |
| chessops/san-parse | 0.520 | 0.215 | 0.192 | 2.44× [2.38, 2.51] | 2.73× [2.68, 2.79] | 1.12× [1.10, 1.14] | PASS |
| chessops/checked-replay | 6.158 | 3.567 | 1.345 | 1.73× [1.71, 1.75] | 4.59× [4.45, 4.72] | 2.66× [2.58, 2.73] | PASS |
| chessops/set-size | 0.018 | 0.017 | 0.015 | 1.01× [1.00, 1.01] | 1.21× [1.20, 1.22] | 1.20× [1.19, 1.21] | PASS |
| chessops/set-rbit | 0.025 | 0.023 | N/A | 1.05× [1.04, 1.07] | N/A | N/A | PASS |
| chessops/set-minus | 0.022 | 0.024 | N/A | 0.93× [0.92, 0.94] | N/A | N/A | PASS |
| chessops/set-reversed | 0.564 | 0.595 | 0.812 | 0.96× [0.94, 0.98] | 0.70× [0.69, 0.71] | 0.73× [0.72, 0.74] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 11.953 | 11.896 | 11.242 | 1.00× [0.94, 1.07] | 1.07× [1.01, 1.12] | 1.06× [1.02, 1.11] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 7.757 | 12.339 | 11.803 | 0.61× [0.57, 0.65] | 0.65× [0.61, 0.69] | 1.07× [1.05, 1.09] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 7.498 | 12.262 | 11.191 | 0.61× [0.60, 0.63] | 0.67× [0.65, 0.69] | 1.09× [1.06, 1.13] | PASS |

</details>

<details>
<summary>windows-11-arm-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 12.676 | 2.734 | 0.695 | 4.89× [4.23, 5.64] | 18.01× [16.04, 20.23] | 3.69× [3.07, 4.43] | PASS |
| chessjs/fen-mixed | 8.651 | 2.666 | 1.025 | 3.10× [2.55, 3.75] | 7.65× [6.09, 9.59] | 2.47× [2.32, 2.63] | PASS |
| chessjs/moves-san | 83.412 | 5.362 | 6.059 | 15.75× [15.04, 16.49] | 13.72× [13.28, 14.18] | 0.87× [0.84, 0.91] | PASS |
| chessjs/moves-verbose | 1038.884 | 53.405 | N/A | 19.33× [19.05, 19.61] | N/A | N/A | PASS |
| chessjs/square-san | 2.871 | 0.687 | 0.312 | 4.18× [4.07, 4.29] | 8.89× [8.26, 9.56] | 2.13× [1.97, 2.30] | PASS |
| chessjs/san-replay | 536.467 | 20.332 | 3.327 | 25.92× [22.05, 30.47] | 161.33× [151.17, 172.16] | 6.22× [5.28, 7.34] | PASS |
| chessjs/history-undo | 841.583 | 19.276 | 5.575 | 44.01× [38.58, 50.19] | 146.05× [131.82, 161.82] | 3.32× [2.86, 3.85] | PASS |
| chessjs/default | 11.943 | 1.928 | 0.302 | 6.38× [5.38, 7.57] | 41.64× [38.49, 45.05] | 6.52× [5.78, 7.36] | PASS |
| chessjs/status | 72.450 | 0.657 | 0.268 | 110.25× [107.80, 112.76] | 270.01× [264.55, 275.57] | 2.45× [2.38, 2.52] | PASS |
| chessjs/perft-d2 | 806.867 | 10.894 | 9.951 | 74.19× [70.95, 77.57] | 80.75× [78.86, 82.69] | 1.09× [1.04, 1.14] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 6.794 | 3.323 | 0.752 | 2.01× [1.92, 2.10] | 9.00× [8.46, 9.57] | 4.48× [4.29, 4.68] | PASS |
| chessops/fen-mixed | 4.425 | 3.327 | 1.061 | 1.34× [1.32, 1.37] | 4.08× [3.87, 4.30] | 3.04× [2.91, 3.18] | PASS |
| chessops/default-dest-count | 0.415 | 0.076 | 0.377 | 4.96× [4.45, 5.53] | 1.10× [1.04, 1.17] | 0.22× [0.20, 0.25] | PASS |
| chessops/default | 0.117 | 0.071 | 0.341 | 1.52× [1.39, 1.67] | 0.34× [0.31, 0.36] | 0.22× [0.20, 0.24] | PASS |
| chessops/dests-hot-e2 | 0.432 | 0.137 | 0.067 | 3.16× [3.13, 3.18] | 6.47× [6.41, 6.53] | 2.05× [2.02, 2.08] | PASS |
| chessops/dests-mixed | 0.413 | 0.096 | 0.051 | 4.35× [4.23, 4.47] | 8.25× [8.06, 8.45] | 1.90× [1.88, 1.92] | PASS |
| chessops/context | 0.437 | 0.147 | 0.135 | 2.97× [2.95, 2.98] | 3.23× [3.21, 3.25] | 1.09× [1.09, 1.09] | PASS |
| chessops/context-dests | 0.118 | 0.094 | 0.052 | 1.25× [1.24, 1.26] | 2.28× [2.25, 2.31] | 1.82× [1.80, 1.85] | PASS |
| chessops/all-dests | 3.095 | 1.456 | 0.919 | 2.12× [2.10, 2.14] | 3.40× [3.25, 3.56] | 1.60× [1.53, 1.68] | PASS |
| chessops/fresh-mixed-dests | 3.109 | 2.279 | 0.790 | 1.38× [1.35, 1.42] | 3.90× [3.74, 4.06] | 2.82× [2.71, 2.93] | PASS |
| chessops/fresh-mixed-all-dests | 6.079 | 4.623 | 1.734 | 1.31× [1.29, 1.33] | 3.50× [3.42, 3.59] | 2.68× [2.61, 2.75] | PASS |
| chessops/fresh-context | 3.075 | 2.500 | 0.920 | 1.25× [1.22, 1.28] | 3.29× [3.18, 3.41] | 2.64× [2.56, 2.72] | PASS |
| chessops/dests-after-play | 1.034 | 0.906 | 0.563 | 1.13× [1.10, 1.16] | 1.84× [1.80, 1.88] | 1.63× [1.56, 1.69] | PASS |
| chessops/perft-d2 | 57.954 | 9.793 | 9.795 | 5.88× [5.75, 6.01] | 5.93× [5.82, 6.05] | 1.01× [0.99, 1.03] | PASS |
| chessops/has-dests | 0.854 | 0.239 | 0.226 | 3.58× [3.55, 3.61] | 3.80× [3.76, 3.83] | 1.06× [1.05, 1.07] | PASS |
| chessops/is-legal | 0.361 | 0.045 | 0.040 | 8.05× [7.97, 8.14] | 8.89× [8.80, 8.99] | 1.10× [1.10, 1.11] | PASS |
| chessops/clone | 0.165 | 0.083 | 0.324 | 1.86× [1.70, 2.04] | 0.51× [0.49, 0.53] | 0.27× [0.25, 0.30] | PASS |
| chessops/san-render | 0.858 | 0.516 | 0.437 | 1.69× [1.62, 1.77] | 2.00× [1.94, 2.05] | 1.18× [1.13, 1.23] | PASS |
| chessops/san-parse | 0.496 | 0.219 | 0.199 | 2.26× [2.25, 2.27] | 2.50× [2.48, 2.52] | 1.11× [1.10, 1.11] | PASS |
| chessops/checked-replay | 6.548 | 3.748 | 1.582 | 1.76× [1.73, 1.79] | 4.15× [4.01, 4.30] | 2.36× [2.31, 2.41] | PASS |
| chessops/set-size | 0.030 | 0.030 | 0.021 | 1.00× [1.00, 1.00] | 1.42× [1.41, 1.42] | 1.42× [1.41, 1.43] | PASS |
| chessops/set-rbit | 0.035 | 0.035 | N/A | 1.01× [1.00, 1.01] | N/A | N/A | PASS |
| chessops/set-minus | 0.035 | 0.035 | N/A | 1.00× [1.00, 1.01] | N/A | N/A | PASS |
| chessops/set-reversed | 0.734 | 0.755 | 1.015 | 0.97× [0.97, 0.98] | 0.72× [0.72, 0.73] | 0.74× [0.74, 0.75] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 6.981 | 3.366 | 0.679 | 2.05× [1.81, 2.31] | 10.44× [9.40, 11.58] | 5.10× [4.44, 5.86] | PASS |
| chessops/fen-mixed | 4.482 | 3.032 | 1.012 | 1.48× [1.44, 1.52] | 4.36× [4.22, 4.51] | 2.95× [2.86, 3.04] | PASS |
| chessops/default-dest-count | 0.411 | 0.091 | 0.343 | 4.54× [4.42, 4.66] | 1.20× [1.15, 1.25] | 0.26× [0.25, 0.28] | PASS |
| chessops/default | 0.186 | 0.093 | 0.256 | 1.84× [1.67, 2.03] | 0.69× [0.64, 0.74] | 0.38× [0.33, 0.43] | PASS |
| chessops/dests-hot-e2 | 0.435 | 0.138 | 0.092 | 3.15× [3.13, 3.18] | 4.77× [4.71, 4.84] | 1.51× [1.49, 1.53] | PASS |
| chessops/dests-mixed | 0.412 | 0.096 | 0.053 | 4.20× [4.01, 4.40] | 7.77× [7.70, 7.85] | 1.85× [1.76, 1.94] | PASS |
| chessops/context | 0.429 | 0.150 | 0.139 | 2.87× [2.85, 2.89] | 3.09× [3.06, 3.11] | 1.08× [1.06, 1.09] | PASS |
| chessops/context-dests | 0.118 | 0.096 | 0.056 | 1.23× [1.22, 1.23] | 2.14× [2.13, 2.15] | 1.74× [1.73, 1.75] | PASS |
| chessops/all-dests | 3.185 | 1.501 | 0.880 | 2.12× [2.11, 2.13] | 3.67× [3.42, 3.94] | 1.73× [1.61, 1.86] | PASS |
| chessops/fresh-mixed-dests | 3.144 | 2.162 | 0.708 | 1.45× [1.40, 1.49] | 4.34× [4.14, 4.55] | 3.00× [2.89, 3.12] | PASS |
| chessops/fresh-mixed-all-dests | 6.599 | 4.689 | 1.555 | 1.41× [1.36, 1.46] | 4.06× [3.81, 4.34] | 2.88× [2.74, 3.03] | PASS |
| chessops/fresh-context | 3.152 | 2.367 | 0.834 | 1.32× [1.29, 1.36] | 3.70× [3.46, 3.94] | 2.79× [2.63, 2.96] | PASS |
| chessops/dests-after-play | 1.053 | 0.896 | 0.513 | 1.17× [1.13, 1.22] | 2.02× [1.93, 2.12] | 1.73× [1.62, 1.85] | PASS |
| chessops/perft-d2 | 58.909 | 9.776 | 9.168 | 6.11× [5.93, 6.31] | 6.40× [6.24, 6.57] | 1.05× [1.01, 1.08] | PASS |
| chessops/has-dests | 0.858 | 0.253 | 0.238 | 3.38× [3.34, 3.43] | 3.62× [3.58, 3.66] | 1.07× [1.06, 1.07] | PASS |
| chessops/is-legal | 0.359 | 0.045 | 0.042 | 8.00× [7.96, 8.05] | 8.57× [8.50, 8.64] | 1.07× [1.06, 1.08] | PASS |
| chessops/clone | 0.174 | 0.140 | 0.266 | 1.23× [1.19, 1.27] | 0.66× [0.63, 0.69] | 0.54× [0.50, 0.58] | PASS |
| chessops/san-render | 0.871 | 0.472 | 0.416 | 1.84× [1.74, 1.95] | 2.15× [1.92, 2.40] | 1.17× [1.02, 1.33] | PASS |
| chessops/san-parse | 0.500 | 0.242 | 0.219 | 2.07× [2.05, 2.09] | 2.28× [2.26, 2.30] | 1.10× [1.09, 1.11] | PASS |
| chessops/checked-replay | 6.614 | 3.870 | 1.560 | 1.71× [1.70, 1.72] | 4.20× [4.13, 4.28] | 2.46× [2.42, 2.51] | PASS |
| chessops/set-size | 0.029 | 0.029 | 0.021 | 1.00× [1.00, 1.00] | 1.39× [1.36, 1.42] | 1.39× [1.36, 1.43] | PASS |
| chessops/set-rbit | 0.036 | 0.036 | N/A | 1.02× [1.00, 1.03] | N/A | N/A | PASS |
| chessops/set-minus | 0.035 | 0.035 | N/A | 1.00× [0.99, 1.01] | N/A | N/A | PASS |
| chessops/set-reversed | 0.746 | 0.768 | 1.069 | 0.96× [0.93, 0.99] | 0.70× [0.69, 0.70] | 0.73× [0.71, 0.75] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 7.653 | 13.797 | 13.143 | 0.56× [0.54, 0.57] | 0.58× [0.58, 0.59] | 1.05× [1.03, 1.07] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 7.904 | 13.959 | 12.977 | 0.58× [0.55, 0.62] | 0.62× [0.59, 0.66] | 1.07× [1.05, 1.09] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 8.711 | 13.923 | 13.057 | 0.62× [0.61, 0.63] | 0.66× [0.65, 0.67] | 1.06× [1.04, 1.08] | PASS |

</details>

<details>
<summary>windows-latest-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 14.665 | 3.917 | 1.328 | 3.85× [3.15, 4.69] | 9.97× [7.13, 13.93] | 2.59× [1.96, 3.42] | PASS |
| chessjs/fen-mixed | 9.804 | 3.704 | 1.587 | 2.38× [1.92, 2.94] | 6.13× [5.39, 6.98] | 2.58× [1.96, 3.39] | PASS |
| chessjs/moves-san | 116.408 | 8.038 | 8.842 | 14.35× [13.84, 14.89] | 13.33× [12.64, 14.05] | 0.93× [0.88, 0.97] | PASS |
| chessjs/moves-verbose | 1380.367 | 56.081 | N/A | 24.65× [24.14, 25.17] | N/A | N/A | PASS |
| chessjs/square-san | 4.015 | 1.398 | 0.500 | 2.99× [2.67, 3.34] | 6.88× [5.43, 8.72] | 2.31× [1.87, 2.84] | PASS |
| chessjs/san-replay | 741.580 | 26.383 | 4.935 | 24.93× [19.58, 31.74] | 142.29× [125.27, 161.63] | 5.71× [4.35, 7.48] | PASS |
| chessjs/history-undo | 1183.347 | 25.243 | 9.128 | 46.06× [43.22, 49.08] | 118.44× [87.92, 159.56] | 2.57× [1.90, 3.48] | PASS |
| chessjs/default | 15.654 | 2.830 | 0.423 | 5.30× [4.70, 5.98] | 35.20× [31.70, 39.09] | 6.64× [6.27, 7.04] | PASS |
| chessjs/status | 97.247 | 1.028 | 0.441 | 85.00× [72.38, 99.81] | 223.08× [193.17, 257.63] | 2.62× [2.35, 2.93] | PASS |
| chessjs/perft-d2 | 1118.856 | 14.980 | 14.722 | 73.91× [70.22, 77.79] | 77.00× [75.03, 79.03] | 1.04× [0.97, 1.11] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 9.047 | 4.805 | 0.926 | 1.73× [1.50, 2.00] | 9.23× [8.11, 10.51] | 5.33× [4.66, 6.09] | PASS |
| chessops/fen-mixed | 6.041 | 4.237 | 1.559 | 1.41× [1.32, 1.51] | 3.74× [3.47, 4.03] | 2.65× [2.36, 2.97] | PASS |
| chessops/default-dest-count | 0.532 | 0.106 | 0.461 | 4.96× [4.56, 5.40] | 1.14× [1.04, 1.25] | 0.23× [0.20, 0.26] | PASS |
| chessops/default | 0.144 | 0.103 | 0.416 | 1.32× [1.21, 1.43] | 0.35× [0.32, 0.37] | 0.26× [0.24, 0.28] | PASS |
| chessops/dests-hot-e2 | 0.593 | 0.184 | 0.077 | 3.23× [3.19, 3.28] | 7.71× [7.59, 7.83] | 2.38× [2.34, 2.43] | PASS |
| chessops/dests-mixed | 0.557 | 0.120 | 0.058 | 4.49× [4.22, 4.78] | 9.46× [9.25, 9.66] | 2.11× [2.00, 2.21] | PASS |
| chessops/context | 0.580 | 0.184 | 0.166 | 3.24× [3.04, 3.44] | 3.59× [3.35, 3.84] | 1.11× [1.09, 1.13] | PASS |
| chessops/context-dests | 0.145 | 0.113 | 0.057 | 1.29× [1.26, 1.31] | 2.62× [2.46, 2.79] | 2.04× [1.90, 2.19] | PASS |
| chessops/all-dests | 3.937 | 1.820 | 1.218 | 2.19× [2.13, 2.24] | 3.21× [3.08, 3.34] | 1.47× [1.41, 1.53] | PASS |
| chessops/fresh-mixed-dests | 4.200 | 2.821 | 0.958 | 1.47× [1.42, 1.52] | 4.21× [3.82, 4.63] | 2.87× [2.66, 3.09] | PASS |
| chessops/fresh-mixed-all-dests | 7.892 | 5.711 | 2.211 | 1.38× [1.36, 1.40] | 3.57× [3.44, 3.71] | 2.59× [2.49, 2.69] | PASS |
| chessops/fresh-context | 4.209 | 3.050 | 1.109 | 1.37× [1.36, 1.39] | 3.81× [3.73, 3.89] | 2.77× [2.69, 2.85] | PASS |
| chessops/dests-after-play | 1.336 | 1.163 | 0.646 | 1.14× [1.13, 1.16] | 2.06× [2.03, 2.10] | 1.80× [1.77, 1.83] | PASS |
| chessops/perft-d2 | 69.742 | 14.382 | 14.203 | 4.76× [4.51, 5.03] | 4.83× [4.59, 5.08] | 1.01× [0.93, 1.10] | PASS |
| chessops/has-dests | 1.072 | 0.332 | 0.316 | 3.24× [3.16, 3.33] | 3.38× [3.36, 3.41] | 1.04× [1.02, 1.07] | PASS |
| chessops/is-legal | 0.472 | 0.048 | 0.046 | 10.28× [9.54, 11.07] | 10.52× [9.75, 11.35] | 1.02× [0.99, 1.06] | PASS |
| chessops/clone | 0.222 | 0.109 | 0.350 | 1.99× [1.79, 2.21] | 0.65× [0.62, 0.68] | 0.33× [0.30, 0.35] | PASS |
| chessops/san-render | 1.152 | 0.551 | 0.453 | 2.15× [2.01, 2.30] | 2.56× [2.41, 2.72] | 1.19× [1.11, 1.27] | PASS |
| chessops/san-parse | 0.641 | 0.319 | 0.305 | 2.04× [1.94, 2.15] | 2.17× [2.05, 2.29] | 1.06× [1.04, 1.08] | PASS |
| chessops/checked-replay | 8.671 | 5.468 | 2.221 | 1.61× [1.56, 1.66] | 4.01× [3.83, 4.21] | 2.49× [2.41, 2.58] | PASS |
| chessops/set-size | 0.031 | 0.031 | 0.024 | 1.01× [0.98, 1.04] | 1.30× [1.25, 1.35] | 1.28× [1.22, 1.36] | PASS |
| chessops/set-rbit | 0.036 | 0.036 | N/A | 1.04× [0.92, 1.18] | N/A | N/A | PASS |
| chessops/set-minus | 0.036 | 0.040 | N/A | 0.91× [0.88, 0.93] | N/A | N/A | PASS |
| chessops/set-reversed | 0.949 | 1.027 | 1.314 | 0.93× [0.91, 0.94] | 0.71× [0.70, 0.73] | 0.77× [0.75, 0.78] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.231 | 4.971 | 1.081 | 2.18× [2.01, 2.35] | 9.01× [7.92, 10.26] | 4.14× [3.55, 4.83] | PASS |
| chessops/fen-mixed | 6.033 | 4.311 | 1.431 | 1.43× [1.27, 1.60] | 4.26× [3.94, 4.61] | 2.99× [2.81, 3.18] | PASS |
| chessops/default-dest-count | 0.763 | 0.147 | 0.455 | 5.12× [4.89, 5.36] | 1.58× [1.47, 1.69] | 0.31× [0.28, 0.34] | PASS |
| chessops/default | 0.204 | 0.144 | 0.380 | 1.44× [1.40, 1.48] | 0.55× [0.51, 0.60] | 0.38× [0.36, 0.41] | PASS |
| chessops/dests-hot-e2 | 0.793 | 0.182 | 0.122 | 4.33× [4.23, 4.43] | 6.56× [6.38, 6.74] | 1.51× [1.46, 1.57] | PASS |
| chessops/dests-mixed | 0.751 | 0.119 | 0.070 | 6.31× [6.19, 6.44] | 10.46× [9.98, 10.98] | 1.66× [1.59, 1.73] | PASS |
| chessops/context | 0.806 | 0.224 | 0.243 | 3.61× [3.39, 3.83] | 3.36× [3.17, 3.57] | 0.93× [0.90, 0.97] | PASS |
| chessops/context-dests | 0.154 | 0.118 | 0.069 | 1.28× [1.19, 1.36] | 2.24× [2.19, 2.29] | 1.76× [1.65, 1.87] | PASS |
| chessops/all-dests | 4.383 | 2.064 | 1.261 | 2.16× [2.06, 2.27] | 3.32× [2.88, 3.83] | 1.54× [1.37, 1.72] | PASS |
| chessops/fresh-mixed-dests | 4.502 | 3.056 | 1.007 | 1.47× [1.43, 1.50] | 4.49× [4.32, 4.66] | 3.06× [2.97, 3.15] | PASS |
| chessops/fresh-mixed-all-dests | 8.476 | 6.105 | 2.203 | 1.35× [1.28, 1.42] | 3.81× [3.66, 3.97] | 2.82× [2.63, 3.02] | PASS |
| chessops/fresh-context | 4.514 | 3.291 | 1.167 | 1.36× [1.34, 1.39] | 3.78× [3.59, 3.98] | 2.78× [2.62, 2.94] | PASS |
| chessops/dests-after-play | 1.737 | 1.394 | 0.682 | 1.26× [1.18, 1.34] | 2.53× [2.31, 2.77] | 2.01× [1.92, 2.11] | PASS |
| chessops/perft-d2 | 76.968 | 13.802 | 13.664 | 5.48× [4.97, 6.05] | 5.69× [5.35, 6.04] | 1.04× [0.95, 1.13] | PASS |
| chessops/has-dests | 1.263 | 0.366 | 0.340 | 3.46× [3.31, 3.62] | 3.66× [3.50, 3.83] | 1.06× [1.02, 1.09] | PASS |
| chessops/is-legal | 0.664 | 0.049 | 0.045 | 13.59× [13.25, 13.93] | 14.77× [14.38, 15.18] | 1.09× [1.05, 1.12] | PASS |
| chessops/clone | 0.230 | 0.189 | 0.370 | 1.16× [1.03, 1.29] | 0.62× [0.55, 0.71] | 0.54× [0.45, 0.65] | PASS |
| chessops/san-render | 1.422 | 0.554 | 0.437 | 2.51× [2.38, 2.64] | 3.19× [3.02, 3.37] | 1.27× [1.19, 1.36] | PASS |
| chessops/san-parse | 0.854 | 0.355 | 0.340 | 2.44× [2.38, 2.49] | 2.55× [2.46, 2.64] | 1.05× [1.00, 1.09] | PASS |
| chessops/checked-replay | 9.979 | 5.778 | 2.223 | 1.69× [1.61, 1.78] | 4.34× [4.11, 4.57] | 2.56× [2.36, 2.78] | PASS |
| chessops/set-size | 0.032 | 0.031 | 0.024 | 0.98× [0.95, 1.02] | 1.33× [1.26, 1.39] | 1.35× [1.29, 1.42] | PASS |
| chessops/set-rbit | 0.039 | 0.038 | N/A | 1.09× [1.00, 1.18] | N/A | N/A | PASS |
| chessops/set-minus | 0.037 | 0.041 | N/A | 0.89× [0.87, 0.92] | N/A | N/A | PASS |
| chessops/set-reversed | 0.991 | 1.077 | 1.687 | 0.92× [0.90, 0.94] | 0.59× [0.58, 0.60] | 0.64× [0.63, 0.65] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 9.315 | 20.287 | 19.539 | 0.45× [0.44, 0.46] | 0.47× [0.46, 0.48] | 1.05× [1.02, 1.07] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 10.165 | 20.913 | 18.892 | 0.48× [0.45, 0.50] | 0.53× [0.52, 0.55] | 1.12× [1.06, 1.18] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 10.793 | 20.703 | 18.911 | 0.52× [0.50, 0.54] | 0.58× [0.56, 0.60] | 1.10× [1.07, 1.14] | PASS |

</details>

## Native applicability and semantics

- **chessjs/fen-start:** Board.fromFen + toFenWithLegalEp
- **chessjs/fen-mixed:** Board.fromFen + toFenWithLegalEp
- **chessjs/moves-san:** Board.legalMoves + Board.toSan; sorted owned SAN array
- **chessjs/moves-verbose:** No native chess.js VerboseMove DTO contract (flags/LAN/before/after); recreating facade is not native API
- **chessjs/square-san:** Board.legalMovesFromInto with private caller-owned scratch + Board.toSan; independent SAN array
- **chessjs/san-replay:** Board.parseSan (legal admission) + playTrusted + toFenWithLegalEp; no stateful history requested
- **chessjs/history-undo:** Caller-owned history of independent Board.clone states and canonical SAN, unmakeMove latest; no verbose DTO contract
- **chessjs/default:** Board.fromFen + turn observation; no stateful history object requested
- **chessjs/status:** Fresh positions only: inCheck, isCheckmate, isStalemate, isFiftyMoveDraw, isInsufficientMaterial; no earlier repetition history
- **chessjs/perft-d2:** Board.perft(2)
- **chessops/fen-start:** Board.fromFen + toFenWithLegalEp
- **chessops/fen-mixed:** Board.fromFen + toFenWithLegalEp
- **chessops/default-dest-count:** Board.fromFen + legalDestinations + native size
- **chessops/default:** Board.fromFen + turn and occupiedMask size; useful result, no facade snapshot requested
- **chessops/dests-hot-e2:** legalDestinations + full ascending numeric square array
- **chessops/dests-mixed:** legalDestinations + full ascending numeric square array
- **chessops/context:** Native kingSquare/checkersMask/singleBlockerLines; complete standard context DTO, either-colour blockers
- **chessops/context-dests:** Native has no reusable context argument: prepared context DTO outside time, actual legalDestinations query (equal end result)
- **chessops/all-dests:** legalDestinationsInto new caller-owned buffer + complete owned numeric-map projection incl empty own origins
- **chessops/fresh-mixed-dests:** Board.fromFen + legalDestinations + full numeric array
- **chessops/fresh-mixed-all-dests:** Board.fromFen + legalDestinationsInto new owned buffer + complete owned numeric-map projection
- **chessops/fresh-context:** Board.fromFen + full native context composition
- **chessops/dests-after-play:** Board.fromFen + isLegal + playTrusted + legalDestinations + full array
- **chessops/perft-d2:** Board.perft(2)
- **chessops/has-dests:** Board.countLegalMoves >0
- **chessops/is-legal:** Board.isLegal with native packMove
- **chessops/clone:** Board.clone + turn and occupiedMask size, independent native board
- **chessops/san-render:** Board.toSan native packed word
- **chessops/san-parse:** Board.parseSan + unpackMove; no promotion in this exact fixture
- **chessops/checked-replay:** Board.fromFen + packMove/isLegal/playTrusted + legal EP FEN
- **chessops/set-size:** Public native size(split32)
- **chessops/set-rbit:** No public native 64-bit bit-reversal primitive
- **chessops/set-minus:** No public native unsigned 64-bit arithmetic subtraction; native minus is set difference
- **chessops/set-reversed:** Public native iter + full array reverse; equivalent complete array, not native descending iterator

All raw samples, iteration counts, CPU and memory evidence, exact digest, configuration and result are in the artifact files and aggregate JSON. No universal fastest claim.
