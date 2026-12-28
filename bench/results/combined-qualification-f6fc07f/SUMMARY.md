# Combined candidate f6fc07f — identical-workflow results (6 hosted configs)

[Run 52400294392](https://github.com/forceply/gigachess/actions/runs/52400294392) complete, all 8 jobs passed. Performance disposition remains HOLD; see [REVIEW.md](REVIEW.md).

Exact runtime source tree: `d2f74bdf31495f6ffc849548fa3e8f50f65bc555`. Configurations: macos-15-node-24, ubuntu-24.04-arm-node-24, ubuntu-latest-node-22, ubuntu-latest-node-24, windows-11-arm-node-24, windows-latest-node-24.

Times are medians per useful operation; speedups are paired geometric ratios with 95% intervals, not quotients of medians. Higher is faster. A confidence interval crossing 1 is inconclusive. All listed cells passed output parity. Unequal API feature guarantees are separately described.

| Temperature | Peer | Comparison | Nominal wins | Conclusive wins | Conclusive losses | Inconclusive |
|---|---|---|---:|---:|---:|---:|
| warm | chess.js@1.4.0 | adapter_vs_reference | 60/60 | 60 | 0 | 0 |
| warm | chess.js@1.4.0 | native_vs_reference | 54/54 | 54 | 0 | 0 |
| warm | chess.js@1.4.0 | native_vs_adapter | 45/54 | 35 | 5 | 14 |
| warm | chessops@0.15.1 | adapter_vs_reference | 138/144 | 124 | 5 | 15 |
| warm | chessops@0.15.1 | native_vs_reference | 113/132 | 110 | 16 | 6 |
| warm | chessops@0.15.1 | native_vs_adapter | 98/132 | 86 | 30 | 16 |
| warm | chessops@0.15.2 | adapter_vs_reference | 136/144 | 128 | 4 | 12 |
| warm | chessops@0.15.2 | native_vs_reference | 111/132 | 110 | 21 | 1 |
| warm | chessops@0.15.2 | native_vs_adapter | 103/132 | 90 | 27 | 15 |
| cold | chess.js@1.4.0 | adapter_vs_reference | 0/6 | 0 | 5 | 1 |
| cold | chess.js@1.4.0 | native_vs_reference | 1/6 | 0 | 5 | 1 |
| cold | chess.js@1.4.0 | native_vs_adapter | 5/6 | 2 | 0 | 4 |
| cold | chessops@0.15.1 | adapter_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.1 | native_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.1 | native_vs_adapter | 0/6 | 0 | 5 | 1 |
| cold | chessops@0.15.2 | adapter_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.2 | native_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.2 | native_vs_adapter | 0/6 | 0 | 5 | 1 |

## Representative platform: ubuntu-latest-node-24

### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 16.532 | 1.135 | 1.183 | 12.33× [9.34, 16.27] | 13.19× [9.85, 17.66] | 1.07× [0.85, 1.34] | PASS |
| chessjs/fen-mixed | 12.649 | 2.347 | 2.417 | 4.79× [3.99, 5.75] | 5.94× [4.57, 7.72] | 1.24× [0.92, 1.66] | PASS |
| chessjs/moves-san | 125.462 | 7.689 | 8.282 | 16.52× [16.22, 16.83] | 14.98× [14.54, 15.44] | 0.91× [0.89, 0.93] | PASS |
| chessjs/moves-verbose | 1480.050 | 58.624 | N/A | 25.29× [24.55, 26.06] | N/A | N/A | PASS |
| chessjs/square-san | 4.446 | 0.596 | 0.489 | 6.67× [5.73, 7.76] | 8.42× [6.98, 10.15] | 1.26× [1.00, 1.59] | PASS |
| chessjs/san-replay | 793.127 | 16.493 | 3.773 | 48.77× [47.25, 50.34] | 198.13× [168.53, 232.92] | 4.06× [3.51, 4.69] | PASS |
| chessjs/history-undo | 1250.657 | 16.265 | 7.441 | 76.85× [76.01, 77.71] | 150.78× [114.42, 198.70] | 1.96× [1.48, 2.60] | PASS |
| chessjs/default | 17.303 | 1.144 | 0.341 | 15.11× [13.59, 16.80] | 51.68× [46.67, 57.22] | 3.42× [3.11, 3.76] | PASS |
| chessjs/status | 106.263 | 1.451 | 0.573 | 69.24× [56.80, 84.39] | 160.02× [125.39, 204.22] | 2.31× [2.08, 2.57] | PASS |
| chessjs/perft-d2 | 1182.960 | 17.682 | 17.012 | 66.64× [64.82, 68.52] | 69.26× [68.46, 70.07] | 1.04× [1.01, 1.07] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.059 | 6.033 | 1.107 | 1.63× [1.44, 1.84] | 9.51× [8.01, 11.30] | 5.84× [5.28, 6.45] | PASS |
| chessops/fen-mixed | 6.721 | 5.589 | 1.791 | 1.22× [1.13, 1.32] | 3.85× [3.49, 4.25] | 3.15× [2.97, 3.34] | PASS |
| chessops/default-dest-count | 0.682 | 0.118 | 0.755 | 5.39× [4.98, 5.83] | 0.90× [0.82, 0.99] | 0.17× [0.15, 0.19] | PASS |
| chessops/default | 0.153 | 0.114 | 0.803 | 1.29× [1.21, 1.38] | 0.19× [0.18, 0.20] | 0.15× [0.14, 0.15] | PASS |
| chessops/dests-hot-e2 | 0.751 | 0.205 | 0.093 | 3.67× [3.66, 3.69] | 8.12× [7.96, 8.28] | 2.21× [2.17, 2.25] | PASS |
| chessops/dests-mixed | 0.697 | 0.136 | 0.073 | 5.49× [4.76, 6.33] | 9.39× [8.17, 10.79] | 1.71× [1.51, 1.94] | PASS |
| chessops/context | 0.718 | 0.214 | 0.211 | 3.36× [3.31, 3.41] | 3.40× [3.35, 3.44] | 1.01× [1.00, 1.02] | PASS |
| chessops/context-dests | 0.175 | 0.134 | 0.073 | 1.32× [1.29, 1.35] | 2.46× [2.33, 2.59] | 1.86× [1.80, 1.93] | PASS |
| chessops/all-dests | 4.853 | 2.113 | 1.560 | 2.32× [2.18, 2.45] | 3.20× [2.81, 3.63] | 1.38× [1.25, 1.53] | PASS |
| chessops/fresh-mixed-dests | 5.063 | 3.984 | 1.300 | 1.31× [1.25, 1.36] | 3.87× [3.58, 4.17] | 2.96× [2.69, 3.26] | PASS |
| chessops/fresh-mixed-all-dests | 9.263 | 7.320 | 3.061 | 1.28× [1.25, 1.31] | 2.94× [2.66, 3.25] | 2.30× [2.08, 2.55] | PASS |
| chessops/fresh-context | 5.168 | 4.225 | 1.681 | 1.24× [1.22, 1.25] | 3.19× [3.02, 3.36] | 2.58× [2.44, 2.73] | PASS |
| chessops/dests-after-play | 1.798 | 1.682 | 1.097 | 1.07× [1.04, 1.10] | 1.71× [1.60, 1.83] | 1.60× [1.50, 1.70] | PASS |
| chessops/perft-d2 | 88.463 | 17.818 | 18.622 | 4.86× [4.45, 5.32] | 4.88× [4.69, 5.08] | 1.00× [0.93, 1.08] | PASS |
| chessops/has-dests | 1.369 | 0.444 | 0.412 | 3.16× [3.05, 3.28] | 3.35× [3.24, 3.47] | 1.06× [1.03, 1.09] | PASS |
| chessops/is-legal | 0.609 | 0.050 | 0.058 | 12.03× [11.89, 12.17] | 10.34× [10.18, 10.50] | 0.86× [0.85, 0.87] | PASS |
| chessops/clone | 0.242 | 0.132 | 0.654 | 1.81× [1.63, 2.01] | 0.38× [0.36, 0.41] | 0.21× [0.18, 0.24] | PASS |
| chessops/san-render | 1.572 | 0.743 | 0.977 | 1.88× [1.56, 2.25] | 1.93× [1.50, 2.48] | 1.03× [0.79, 1.35] | PASS |
| chessops/san-parse | 0.845 | 0.176 | 0.143 | 4.77× [4.73, 4.82] | 5.89× [5.81, 5.97] | 1.23× [1.22, 1.25] | PASS |
| chessops/checked-replay | 10.614 | 6.563 | 2.795 | 1.59× [1.53, 1.65] | 3.82× [3.72, 3.93] | 2.40× [2.31, 2.50] | PASS |
| chessops/set-size | 0.032 | 0.032 | 0.026 | 1.00× [0.98, 1.02] | 1.23× [1.21, 1.25] | 1.23× [1.22, 1.24] | PASS |
| chessops/set-rbit | 0.046 | 0.044 | N/A | 1.05× [1.04, 1.06] | N/A | N/A | PASS |
| chessops/set-minus | 0.042 | 0.041 | N/A | 1.02× [1.00, 1.04] | N/A | N/A | PASS |
| chessops/set-reversed | 1.050 | 1.161 | 1.517 | 0.91× [0.90, 0.92] | 0.69× [0.68, 0.70] | 0.76× [0.75, 0.77] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.694 | 5.787 | 0.955 | 1.75× [1.57, 1.96] | 9.95× [7.92, 12.49] | 5.67× [4.44, 7.23] | PASS |
| chessops/fen-mixed | 7.060 | 4.621 | 1.613 | 1.47× [1.34, 1.61] | 4.43× [3.98, 4.93] | 3.01× [2.65, 3.42] | PASS |
| chessops/default-dest-count | 0.755 | 0.155 | 0.423 | 5.06× [4.88, 5.25] | 1.62× [1.33, 1.99] | 0.32× [0.27, 0.39] | PASS |
| chessops/default | 0.186 | 0.141 | 0.338 | 1.32× [1.19, 1.47] | 0.48× [0.35, 0.66] | 0.36× [0.27, 0.49] | PASS |
| chessops/dests-hot-e2 | 0.798 | 0.203 | 0.159 | 3.83× [3.65, 4.02] | 4.96× [4.80, 5.12] | 1.30× [1.22, 1.38] | PASS |
| chessops/dests-mixed | 0.761 | 0.135 | 0.074 | 5.68× [5.58, 5.77] | 10.25× [10.10, 10.41] | 1.81× [1.78, 1.83] | PASS |
| chessops/context | 0.832 | 0.233 | 0.236 | 3.62× [3.54, 3.70] | 3.46× [3.39, 3.54] | 0.96× [0.93, 0.98] | PASS |
| chessops/context-dests | 0.172 | 0.133 | 0.077 | 1.27× [1.22, 1.33] | 2.25× [2.22, 2.29] | 1.77× [1.71, 1.82] | PASS |
| chessops/all-dests | 4.997 | 2.295 | 1.350 | 2.20× [2.15, 2.26] | 3.45× [3.09, 3.85] | 1.56× [1.41, 1.73] | PASS |
| chessops/fresh-mixed-dests | 5.148 | 3.658 | 1.165 | 1.42× [1.32, 1.51] | 4.31× [4.04, 4.60] | 3.04× [2.72, 3.41] | PASS |
| chessops/fresh-mixed-all-dests | 9.475 | 6.244 | 2.360 | 1.45× [1.37, 1.53] | 3.54× [3.00, 4.18] | 2.45× [2.02, 2.97] | PASS |
| chessops/fresh-context | 5.224 | 3.428 | 1.350 | 1.51× [1.47, 1.55] | 3.71× [3.27, 4.21] | 2.46× [2.15, 2.82] | PASS |
| chessops/dests-after-play | 1.972 | 1.320 | 0.711 | 1.29× [1.07, 1.55] | 2.41× [1.85, 3.13] | 1.87× [1.47, 2.37] | PASS |
| chessops/perft-d2 | 89.136 | 17.155 | 16.440 | 5.14× [4.97, 5.31] | 5.39× [5.30, 5.48] | 1.05× [1.03, 1.07] | PASS |
| chessops/has-dests | 1.459 | 0.467 | 0.443 | 3.13× [3.11, 3.16] | 3.28× [3.22, 3.34] | 1.05× [1.03, 1.06] | PASS |
| chessops/is-legal | 0.675 | 0.051 | 0.059 | 13.22× [13.10, 13.34] | 11.47× [11.38, 11.56] | 0.87× [0.86, 0.88] | PASS |
| chessops/clone | 0.241 | 0.157 | 0.330 | 1.62× [1.39, 1.89] | 0.70× [0.48, 1.02] | 0.43× [0.32, 0.59] | PASS |
| chessops/san-render | 1.567 | 0.688 | 0.443 | 2.23× [1.96, 2.53] | 3.62× [3.45, 3.79] | 1.62× [1.43, 1.83] | PASS |
| chessops/san-parse | 0.920 | 0.196 | 0.169 | 4.64× [4.54, 4.74] | 5.39× [5.29, 5.49] | 1.16× [1.13, 1.20] | PASS |
| chessops/checked-replay | 11.445 | 6.781 | 2.570 | 1.69× [1.62, 1.76] | 4.39× [4.21, 4.57] | 2.60× [2.46, 2.74] | PASS |
| chessops/set-size | 0.032 | 0.032 | 0.026 | 1.01× [1.00, 1.03] | 1.25× [1.23, 1.27] | 1.24× [1.23, 1.24] | PASS |
| chessops/set-rbit | 0.046 | 0.044 | N/A | 1.05× [1.03, 1.08] | N/A | N/A | PASS |
| chessops/set-minus | 0.041 | 0.041 | N/A | 1.00× [0.98, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 1.092 | 1.157 | 1.600 | 0.94× [0.93, 0.96] | 0.68× [0.68, 0.69] | 0.73× [0.72, 0.73] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 8.836 | 18.004 | 17.478 | 0.54× [0.48, 0.60] | 0.55× [0.49, 0.61] | 1.02× [0.98, 1.07] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 8.524 | 14.730 | 16.671 | 0.59× [0.53, 0.65] | 0.52× [0.47, 0.58] | 0.89× [0.83, 0.95] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 9.478 | 15.461 | 16.903 | 0.60× [0.56, 0.63] | 0.54× [0.52, 0.56] | 0.91× [0.85, 0.98] | PASS |

<details>
<summary>macos-15-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 16.053 | 1.058 | 0.785 | 15.57× [10.32, 23.48] | 20.02× [11.95, 33.54] | 1.29× [0.77, 2.15] | PASS |
| chessjs/fen-mixed | 10.989 | 1.707 | 1.114 | 5.93× [4.58, 7.68] | 8.32× [6.17, 11.23] | 1.40× [1.19, 1.66] | PASS |
| chessjs/moves-san | 113.789 | 6.218 | 5.733 | 19.31× [15.08, 24.73] | 18.73× [14.68, 23.91] | 0.97× [0.82, 1.15] | PASS |
| chessjs/moves-verbose | 1458.071 | 41.259 | N/A | 34.89× [30.57, 39.82] | N/A | N/A | PASS |
| chessjs/square-san | 3.950 | 0.348 | 0.319 | 11.35× [9.35, 13.77] | 8.88× [4.07, 19.37] | 0.78× [0.32, 1.94] | PASS |
| chessjs/san-replay | 892.736 | 13.289 | 2.771 | 59.38× [44.56, 79.15] | 301.64× [212.11, 428.95] | 5.08× [3.01, 8.58] | PASS |
| chessjs/history-undo | 1352.031 | 11.089 | 3.681 | 100.37× [75.52, 133.40] | 351.12× [288.07, 427.97] | 3.50× [2.68, 4.57] | PASS |
| chessjs/default | 17.164 | 0.860 | 0.264 | 15.44× [10.47, 22.76] | 46.22× [19.18, 111.41] | 2.99× [1.31, 6.82] | PASS |
| chessjs/status | 134.149 | 1.124 | 0.389 | 109.78× [83.87, 143.70] | 296.98× [193.82, 455.06] | 2.71× [1.88, 3.90] | PASS |
| chessjs/perft-d2 | 1294.639 | 13.637 | 19.091 | 89.78× [70.02, 115.12] | 75.81× [52.54, 109.38] | 0.84× [0.58, 1.22] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.339 | 7.154 | 1.067 | 1.87× [1.27, 2.73] | 10.43× [6.89, 15.80] | 5.59× [3.83, 8.15] | PASS |
| chessops/fen-mixed | 7.305 | 5.322 | 1.031 | 1.42× [1.10, 1.83] | 5.25× [3.89, 7.09] | 3.69× [2.50, 5.46] | PASS |
| chessops/default-dest-count | 0.502 | 0.096 | 0.340 | 4.50× [3.63, 5.57] | 1.27× [0.89, 1.83] | 0.28× [0.19, 0.42] | PASS |
| chessops/default | 0.118 | 0.100 | 0.305 | 1.06× [0.78, 1.45] | 0.39× [0.31, 0.49] | 0.37× [0.28, 0.48] | PASS |
| chessops/dests-hot-e2 | 0.503 | 0.151 | 0.077 | 3.01× [2.61, 3.47] | 6.36× [5.81, 6.96] | 2.11× [1.86, 2.41] | PASS |
| chessops/dests-mixed | 0.604 | 0.126 | 0.068 | 3.79× [2.76, 5.21] | 8.73× [7.09, 10.75] | 2.30× [1.65, 3.21] | PASS |
| chessops/context | 0.762 | 0.240 | 0.186 | 3.16× [2.39, 4.18] | 3.26× [2.37, 4.50] | 1.03× [0.80, 1.34] | PASS |
| chessops/context-dests | 0.143 | 0.109 | 0.062 | 1.15× [0.91, 1.45] | 2.18× [1.71, 2.78] | 1.89× [1.52, 2.35] | PASS |
| chessops/all-dests | 3.552 | 1.640 | 1.133 | 2.01× [1.68, 2.41] | 3.13× [2.80, 3.50] | 1.56× [1.34, 1.80] | PASS |
| chessops/fresh-mixed-dests | 5.334 | 2.775 | 0.980 | 1.88× [1.56, 2.27] | 5.60× [4.46, 7.02] | 2.98× [2.42, 3.67] | PASS |
| chessops/fresh-mixed-all-dests | 8.930 | 6.090 | 2.129 | 1.39× [1.15, 1.69] | 4.04× [3.31, 4.93] | 2.90× [2.16, 3.88] | PASS |
| chessops/fresh-context | 4.378 | 3.439 | 1.173 | 1.40× [1.11, 1.76] | 3.90× [3.07, 4.94] | 2.79× [2.03, 3.85] | PASS |
| chessops/dests-after-play | 1.524 | 1.100 | 0.454 | 1.55× [1.24, 1.93] | 3.25× [2.25, 4.71] | 2.10× [1.49, 2.97] | PASS |
| chessops/perft-d2 | 79.122 | 11.491 | 11.151 | 5.76× [4.40, 7.54] | 6.12× [4.53, 8.27] | 1.06× [0.76, 1.49] | PASS |
| chessops/has-dests | 1.290 | 0.322 | 0.301 | 3.77× [3.01, 4.72] | 3.83× [3.17, 4.63] | 1.02× [0.78, 1.31] | PASS |
| chessops/is-legal | 0.617 | 0.051 | 0.051 | 9.40× [6.21, 14.22] | 10.50× [8.23, 13.40] | 1.12× [0.87, 1.43] | PASS |
| chessops/clone | 0.203 | 0.085 | 0.313 | 1.93× [1.47, 2.52] | 0.69× [0.61, 0.78] | 0.36× [0.28, 0.45] | PASS |
| chessops/san-render | 1.149 | 0.443 | 0.312 | 2.78× [2.34, 3.30] | 3.78× [2.91, 4.92] | 1.36× [1.08, 1.71] | PASS |
| chessops/san-parse | 0.615 | 0.128 | 0.102 | 4.20× [2.93, 6.02] | 5.25× [3.91, 7.05] | 1.25× [0.84, 1.86] | PASS |
| chessops/checked-replay | 8.782 | 4.296 | 1.728 | 1.90× [1.48, 2.43] | 4.73× [4.07, 5.49] | 2.49× [1.90, 3.26] | PASS |
| chessops/set-size | 0.029 | 0.030 | 0.021 | 1.03× [0.87, 1.23] | 1.39× [1.07, 1.81] | 1.35× [1.15, 1.58] | PASS |
| chessops/set-rbit | 0.041 | 0.042 | N/A | 0.94× [0.86, 1.03] | N/A | N/A | PASS |
| chessops/set-minus | 0.051 | 0.057 | N/A | 0.98× [0.75, 1.26] | N/A | N/A | PASS |
| chessops/set-reversed | 0.990 | 1.024 | 1.582 | 1.01× [0.87, 1.18] | 0.63× [0.51, 0.79] | 0.62× [0.56, 0.70] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.803 | 4.893 | 0.864 | 2.35× [1.53, 3.59] | 10.82× [7.98, 14.66] | 4.61× [2.95, 7.20] | PASS |
| chessops/fen-mixed | 5.769 | 3.100 | 1.111 | 1.74× [1.36, 2.23] | 4.73× [3.12, 7.18] | 2.71× [1.78, 4.14] | PASS |
| chessops/default-dest-count | 0.493 | 0.118 | 0.275 | 3.96× [3.05, 5.15] | 1.82× [1.59, 2.10] | 0.46× [0.34, 0.63] | PASS |
| chessops/default | 0.155 | 0.128 | 0.247 | 1.35× [1.03, 1.78] | 0.63× [0.49, 0.82] | 0.47× [0.40, 0.55] | PASS |
| chessops/dests-hot-e2 | 0.931 | 0.163 | 0.135 | 4.24× [2.87, 6.26] | 6.21× [4.50, 8.57] | 1.47× [0.95, 2.27] | PASS |
| chessops/dests-mixed | 0.664 | 0.132 | 0.061 | 4.85× [3.64, 6.46] | 8.29× [6.22, 11.05] | 1.71× [1.30, 2.26] | PASS |
| chessops/context | 0.716 | 0.261 | 0.199 | 2.83× [2.26, 3.56] | 3.34× [2.80, 3.99] | 1.18× [0.97, 1.44] | PASS |
| chessops/context-dests | 0.171 | 0.137 | 0.058 | 1.25× [1.04, 1.50] | 2.34× [1.81, 3.03] | 1.87× [1.48, 2.37] | PASS |
| chessops/all-dests | 3.772 | 1.927 | 0.965 | 2.07× [1.68, 2.55] | 3.56× [2.44, 5.19] | 1.72× [1.12, 2.64] | PASS |
| chessops/fresh-mixed-dests | 4.223 | 2.769 | 0.662 | 1.43× [1.09, 1.87] | 5.14× [3.84, 6.89] | 3.60× [2.81, 4.60] | PASS |
| chessops/fresh-mixed-all-dests | 9.674 | 7.426 | 1.446 | 1.35× [0.94, 1.93] | 6.12× [4.39, 8.54] | 4.54× [3.30, 6.23] | PASS |
| chessops/fresh-context | 6.378 | 2.954 | 1.608 | 1.94× [1.51, 2.50] | 4.62× [3.55, 6.02] | 2.38× [1.59, 3.57] | PASS |
| chessops/dests-after-play | 2.626 | 2.691 | 0.870 | 1.38× [0.71, 2.65] | 4.38× [2.47, 7.78] | 3.19× [1.91, 5.30] | PASS |
| chessops/perft-d2 | 101.549 | 21.087 | 20.820 | 5.67× [4.21, 7.64] | 5.08× [3.69, 7.00] | 0.90× [0.64, 1.26] | PASS |
| chessops/has-dests | 1.191 | 0.285 | 0.254 | 4.26× [3.44, 5.29] | 3.65× [2.35, 5.67] | 0.86× [0.62, 1.18] | PASS |
| chessops/is-legal | 0.634 | 0.056 | 0.074 | 8.47× [6.00, 11.97] | 7.79× [5.64, 10.78] | 0.92× [0.73, 1.16] | PASS |
| chessops/clone | 0.298 | 0.156 | 0.264 | 2.03× [1.63, 2.53] | 1.30× [0.96, 1.75] | 0.64× [0.49, 0.83] | PASS |
| chessops/san-render | 1.357 | 0.529 | 0.397 | 2.74× [2.03, 3.69] | 3.62× [2.53, 5.18] | 1.32× [0.93, 1.86] | PASS |
| chessops/san-parse | 0.770 | 0.197 | 0.236 | 3.56× [1.88, 6.73] | 3.60× [2.28, 5.69] | 1.01× [0.73, 1.40] | PASS |
| chessops/checked-replay | 9.636 | 7.129 | 1.620 | 1.60× [1.13, 2.28] | 4.81× [3.57, 6.48] | 3.00× [2.41, 3.73] | PASS |
| chessops/set-size | 0.054 | 0.036 | 0.043 | 1.31× [0.94, 1.82] | 1.31× [0.77, 2.25] | 1.00× [0.69, 1.46] | PASS |
| chessops/set-rbit | 0.063 | 0.054 | N/A | 1.21× [0.84, 1.75] | N/A | N/A | PASS |
| chessops/set-minus | 0.040 | 0.040 | N/A | 0.94× [0.75, 1.18] | N/A | N/A | PASS |
| chessops/set-reversed | 1.148 | 1.069 | 1.747 | 1.17× [0.90, 1.53] | 0.74× [0.55, 0.99] | 0.63× [0.52, 0.76] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 6.597 | 13.569 | 14.011 | 0.53× [0.45, 0.61] | 0.46× [0.36, 0.59] | 0.88× [0.74, 1.04] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 5.998 | 10.978 | 14.766 | 0.59× [0.48, 0.72] | 0.45× [0.36, 0.56] | 0.77× [0.61, 0.97] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 8.780 | 11.544 | 14.276 | 0.71× [0.54, 0.93] | 0.65× [0.57, 0.76] | 0.92× [0.71, 1.21] | PASS |

</details>

<details>
<summary>ubuntu-24.04-arm-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 10.416 | 0.837 | 0.775 | 11.05× [8.59, 14.21] | 11.64× [9.17, 14.77] | 1.05× [0.71, 1.56] | PASS |
| chessjs/fen-mixed | 8.167 | 1.712 | 1.029 | 4.18× [3.67, 4.77] | 6.23× [4.66, 8.32] | 1.49× [1.06, 2.10] | PASS |
| chessjs/moves-san | 73.590 | 4.664 | 5.550 | 15.32× [13.92, 16.88] | 13.21× [12.33, 14.15] | 0.86× [0.80, 0.92] | PASS |
| chessjs/moves-verbose | 953.192 | 35.793 | N/A | 26.67× [26.38, 26.96] | N/A | N/A | PASS |
| chessjs/square-san | 2.759 | 0.368 | 0.300 | 7.50× [6.69, 8.40] | 8.77× [7.67, 10.04] | 1.17× [0.99, 1.39] | PASS |
| chessjs/san-replay | 507.612 | 10.203 | 2.056 | 49.16× [46.69, 51.77] | 244.07× [229.85, 259.16] | 4.96× [4.69, 5.25] | PASS |
| chessjs/history-undo | 808.919 | 10.837 | 4.605 | 74.48× [72.04, 77.02] | 166.92× [134.25, 207.53] | 2.24× [1.80, 2.79] | PASS |
| chessjs/default | 10.041 | 0.926 | 0.287 | 10.25× [8.81, 11.93] | 34.48× [30.91, 38.46] | 3.36× [3.01, 3.76] | PASS |
| chessjs/status | 66.002 | 0.645 | 0.270 | 101.46× [97.21, 105.89] | 240.05× [228.61, 252.05] | 2.37× [2.32, 2.42] | PASS |
| chessjs/perft-d2 | 768.920 | 8.917 | 8.720 | 84.19× [80.32, 88.25] | 88.17× [87.09, 89.26] | 1.05× [1.01, 1.09] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 6.210 | 3.757 | 0.844 | 1.65× [1.62, 1.68] | 7.78× [7.19, 8.42] | 4.71× [4.37, 5.08] | PASS |
| chessops/fen-mixed | 4.173 | 3.678 | 1.256 | 1.12× [1.10, 1.14] | 3.33× [3.25, 3.42] | 2.98× [2.90, 3.05] | PASS |
| chessops/default-dest-count | 0.449 | 0.078 | 0.507 | 5.08× [4.44, 5.80] | 0.88× [0.84, 0.92] | 0.17× [0.15, 0.20] | PASS |
| chessops/default | 0.140 | 0.074 | 0.483 | 1.59× [1.37, 1.85] | 0.28× [0.24, 0.31] | 0.17× [0.15, 0.20] | PASS |
| chessops/dests-hot-e2 | 0.446 | 0.139 | 0.067 | 3.21× [3.18, 3.23] | 6.59× [6.57, 6.61] | 2.06× [2.04, 2.07] | PASS |
| chessops/dests-mixed | 0.428 | 0.097 | 0.053 | 4.42× [4.38, 4.45] | 8.05× [7.96, 8.14] | 1.82× [1.79, 1.85] | PASS |
| chessops/context | 0.437 | 0.149 | 0.139 | 2.94× [2.92, 2.96] | 3.15× [3.13, 3.18] | 1.07× [1.07, 1.08] | PASS |
| chessops/context-dests | 0.118 | 0.096 | 0.054 | 1.24× [1.23, 1.25] | 2.23× [2.20, 2.25] | 1.80× [1.78, 1.82] | PASS |
| chessops/all-dests | 2.995 | 1.323 | 1.095 | 2.26× [2.21, 2.30] | 2.78× [2.65, 2.92] | 1.23× [1.18, 1.29] | PASS |
| chessops/fresh-mixed-dests | 2.969 | 2.483 | 0.937 | 1.20× [1.17, 1.23] | 3.16× [2.88, 3.47] | 2.64× [2.44, 2.86] | PASS |
| chessops/fresh-mixed-all-dests | 5.790 | 5.243 | 2.177 | 1.08× [1.05, 1.12] | 2.60× [2.42, 2.81] | 2.41× [2.30, 2.52] | PASS |
| chessops/fresh-context | 2.955 | 2.703 | 1.089 | 1.09× [1.06, 1.12] | 2.74× [2.63, 2.85] | 2.51× [2.44, 2.60] | PASS |
| chessops/dests-after-play | 1.061 | 0.997 | 0.671 | 1.04× [1.01, 1.08] | 1.57× [1.50, 1.64] | 1.50× [1.47, 1.53] | PASS |
| chessops/perft-d2 | 53.520 | 9.968 | 9.683 | 5.38× [5.18, 5.58] | 5.51× [5.36, 5.68] | 1.03× [0.98, 1.07] | PASS |
| chessops/has-dests | 0.887 | 0.247 | 0.230 | 3.60× [3.58, 3.63] | 3.86× [3.84, 3.89] | 1.07× [1.06, 1.08] | PASS |
| chessops/is-legal | 0.363 | 0.043 | 0.041 | 8.42× [8.40, 8.44] | 8.81× [8.72, 8.90] | 1.05× [1.04, 1.06] | PASS |
| chessops/clone | 0.193 | 0.088 | 0.407 | 1.91× [1.65, 2.21] | 0.47× [0.44, 0.51] | 0.25× [0.21, 0.30] | PASS |
| chessops/san-render | 0.884 | 0.595 | 0.520 | 1.50× [1.41, 1.60] | 1.78× [1.64, 1.94] | 1.19× [1.08, 1.30] | PASS |
| chessops/san-parse | 0.486 | 0.111 | 0.091 | 4.37× [4.35, 4.39] | 5.33× [5.29, 5.36] | 1.22× [1.21, 1.23] | PASS |
| chessops/checked-replay | 6.335 | 4.242 | 1.764 | 1.50× [1.47, 1.53] | 3.63× [3.57, 3.69] | 2.42× [2.38, 2.47] | PASS |
| chessops/set-size | 0.029 | 0.029 | 0.021 | 1.01× [1.01, 1.01] | 1.40× [1.39, 1.41] | 1.39× [1.38, 1.40] | PASS |
| chessops/set-rbit | 0.036 | 0.036 | N/A | 1.00× [0.99, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.035 | 0.036 | N/A | 1.00× [0.99, 1.01] | N/A | N/A | PASS |
| chessops/set-reversed | 0.757 | 0.772 | 1.049 | 0.98× [0.97, 0.98] | 0.72× [0.72, 0.73] | 0.74× [0.73, 0.75] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 6.325 | 3.272 | 0.700 | 1.92× [1.85, 2.00] | 9.25× [8.71, 9.83] | 4.82× [4.53, 5.12] | PASS |
| chessops/fen-mixed | 4.182 | 3.140 | 1.080 | 1.32× [1.26, 1.39] | 3.82× [3.56, 4.09] | 2.89× [2.59, 3.22] | PASS |
| chessops/default-dest-count | 0.444 | 0.090 | 0.385 | 4.87× [4.66, 5.09] | 1.12× [0.95, 1.32] | 0.23× [0.19, 0.27] | PASS |
| chessops/default | 0.175 | 0.088 | 0.285 | 1.94× [1.73, 2.17] | 0.58× [0.50, 0.67] | 0.30× [0.25, 0.36] | PASS |
| chessops/dests-hot-e2 | 0.433 | 0.135 | 0.091 | 3.20× [3.18, 3.21] | 4.75× [4.70, 4.80] | 1.49× [1.47, 1.50] | PASS |
| chessops/dests-mixed | 0.412 | 0.095 | 0.051 | 4.29× [4.25, 4.34] | 7.97× [7.87, 8.06] | 1.86× [1.82, 1.89] | PASS |
| chessops/context | 0.424 | 0.149 | 0.135 | 2.85× [2.82, 2.88] | 3.15× [3.13, 3.16] | 1.10× [1.10, 1.11] | PASS |
| chessops/context-dests | 0.122 | 0.096 | 0.055 | 1.27× [1.27, 1.28] | 2.24× [2.23, 2.25] | 1.77× [1.76, 1.77] | PASS |
| chessops/all-dests | 2.958 | 1.308 | 0.880 | 2.26× [2.22, 2.31] | 3.39× [3.11, 3.68] | 1.50× [1.37, 1.63] | PASS |
| chessops/fresh-mixed-dests | 2.886 | 2.215 | 0.747 | 1.31× [1.27, 1.34] | 3.93× [3.80, 4.07] | 3.01× [2.90, 3.13] | PASS |
| chessops/fresh-mixed-all-dests | 5.731 | 4.315 | 1.700 | 1.33× [1.25, 1.42] | 3.30× [2.85, 3.81] | 2.48× [2.16, 2.84] | PASS |
| chessops/fresh-context | 2.896 | 2.518 | 0.892 | 1.18× [1.12, 1.24] | 3.26× [3.04, 3.49] | 2.77× [2.54, 3.03] | PASS |
| chessops/dests-after-play | 1.063 | 0.853 | 0.466 | 1.24× [1.22, 1.26] | 2.24× [2.03, 2.47] | 1.80× [1.64, 1.99] | PASS |
| chessops/perft-d2 | 51.804 | 9.157 | 8.738 | 5.60× [5.36, 5.86] | 5.83× [5.56, 6.12] | 1.04× [0.99, 1.09] | PASS |
| chessops/has-dests | 0.839 | 0.247 | 0.231 | 3.39× [3.37, 3.40] | 3.63× [3.61, 3.64] | 1.07× [1.06, 1.08] | PASS |
| chessops/is-legal | 0.350 | 0.044 | 0.042 | 7.91× [7.88, 7.93] | 8.41× [8.39, 8.43] | 1.06× [1.06, 1.07] | PASS |
| chessops/clone | 0.168 | 0.159 | 0.239 | 1.09× [0.98, 1.20] | 0.61× [0.52, 0.72] | 0.56× [0.47, 0.67] | PASS |
| chessops/san-render | 0.878 | 0.465 | 0.348 | 1.82× [1.56, 2.13] | 2.12× [1.62, 2.77] | 1.16× [0.89, 1.53] | PASS |
| chessops/san-parse | 0.474 | 0.123 | 0.103 | 3.84× [3.82, 3.86] | 4.60× [4.56, 4.63] | 1.20× [1.19, 1.21] | PASS |
| chessops/checked-replay | 6.348 | 3.603 | 1.630 | 1.75× [1.69, 1.81] | 3.96× [3.79, 4.13] | 2.26× [2.20, 2.33] | PASS |
| chessops/set-size | 0.029 | 0.029 | 0.021 | 1.02× [1.02, 1.02] | 1.42× [1.41, 1.42] | 1.39× [1.39, 1.39] | PASS |
| chessops/set-rbit | 0.036 | 0.035 | N/A | 1.00× [0.98, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.035 | 0.035 | N/A | 1.02× [1.00, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 0.730 | 0.760 | 1.021 | 0.96× [0.96, 0.96] | 0.71× [0.71, 0.72] | 0.74× [0.74, 0.75] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 5.298 | 10.214 | 9.685 | 0.52× [0.52, 0.53] | 0.55× [0.54, 0.55] | 1.05× [1.04, 1.06] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 4.711 | 8.370 | 9.340 | 0.57× [0.56, 0.59] | 0.51× [0.50, 0.53] | 0.89× [0.89, 0.90] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 5.101 | 8.353 | 9.337 | 0.61× [0.61, 0.62] | 0.55× [0.54, 0.55] | 0.89× [0.89, 0.90] | PASS |

</details>

<details>
<summary>ubuntu-latest-node-22 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 9.775 | 0.590 | 0.750 | 15.02× [12.57, 17.94] | 13.12× [10.90, 15.78] | 0.87× [0.70, 1.08] | PASS |
| chessjs/fen-mixed | 7.385 | 1.559 | 1.205 | 4.71× [4.14, 5.36] | 4.98× [3.50, 7.09] | 1.06× [0.72, 1.56] | PASS |
| chessjs/moves-san | 70.788 | 5.173 | 5.699 | 13.38× [11.85, 15.10] | 11.31× [9.64, 13.27] | 0.85× [0.72, 1.00] | PASS |
| chessjs/moves-verbose | 861.346 | 34.600 | N/A | 25.38× [24.68, 26.11] | N/A | N/A | PASS |
| chessjs/square-san | 2.765 | 0.448 | 0.394 | 6.60× [5.93, 7.35] | 7.22× [6.31, 8.26] | 1.09× [0.89, 1.34] | PASS |
| chessjs/san-replay | 460.059 | 10.771 | 1.853 | 37.53× [28.92, 48.70] | 257.94× [239.62, 277.66] | 6.87× [5.29, 8.93] | PASS |
| chessjs/history-undo | 721.913 | 9.871 | 3.496 | 63.23× [50.97, 78.42] | 204.27× [195.65, 213.27] | 3.23× [2.61, 4.00] | PASS |
| chessjs/default | 9.237 | 0.589 | 0.163 | 14.40× [11.98, 17.31] | 53.54× [48.13, 59.57] | 3.72× [3.43, 4.03] | PASS |
| chessjs/status | 60.250 | 0.654 | 0.251 | 92.62× [83.16, 103.15] | 206.93× [154.28, 277.54] | 2.23× [1.82, 2.74] | PASS |
| chessjs/perft-d2 | 703.684 | 10.491 | 10.103 | 68.03× [64.92, 71.29] | 70.16× [68.37, 71.99] | 1.03× [0.98, 1.08] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 5.559 | 3.240 | 0.760 | 1.74× [1.71, 1.77] | 7.55× [7.03, 8.12] | 4.35× [4.03, 4.69] | PASS |
| chessops/fen-mixed | 3.909 | 3.231 | 1.064 | 1.21× [1.18, 1.24] | 3.75× [3.55, 3.97] | 3.10× [2.97, 3.23] | PASS |
| chessops/default-dest-count | 0.456 | 0.049 | 0.575 | 8.82× [8.16, 9.53] | 0.79× [0.76, 0.83] | 0.09× [0.08, 0.10] | PASS |
| chessops/default | 0.074 | 0.049 | 0.628 | 1.36× [1.21, 1.53] | 0.11× [0.10, 0.13] | 0.08× [0.07, 0.10] | PASS |
| chessops/dests-hot-e2 | 0.498 | 0.102 | 0.056 | 4.86× [4.81, 4.91] | 8.68× [8.08, 9.33] | 1.79× [1.65, 1.93] | PASS |
| chessops/dests-mixed | 0.424 | 0.071 | 0.043 | 6.00× [5.89, 6.12] | 10.15× [9.25, 11.12] | 1.69× [1.54, 1.86] | PASS |
| chessops/context | 0.433 | 0.108 | 0.106 | 4.07× [3.97, 4.16] | 4.13× [4.02, 4.24] | 1.02× [1.00, 1.03] | PASS |
| chessops/context-dests | 0.094 | 0.073 | 0.040 | 1.29× [1.28, 1.30] | 2.36× [2.33, 2.39] | 1.83× [1.81, 1.85] | PASS |
| chessops/all-dests | 2.838 | 1.172 | 0.974 | 2.42× [2.40, 2.45] | 2.95× [2.87, 3.04] | 1.22× [1.18, 1.26] | PASS |
| chessops/fresh-mixed-dests | 2.914 | 2.301 | 0.743 | 1.28× [1.25, 1.31] | 3.98× [3.70, 4.28] | 3.11× [2.84, 3.41] | PASS |
| chessops/fresh-mixed-all-dests | 5.192 | 4.196 | 1.773 | 1.22× [1.19, 1.26] | 2.91× [2.83, 2.99] | 2.37× [2.26, 2.49] | PASS |
| chessops/fresh-context | 2.860 | 2.395 | 1.061 | 1.20× [1.18, 1.21] | 2.75× [2.67, 2.83] | 2.30× [2.22, 2.37] | PASS |
| chessops/dests-after-play | 1.206 | 1.017 | 0.688 | 1.19× [1.16, 1.22] | 1.75× [1.71, 1.80] | 1.47× [1.43, 1.51] | PASS |
| chessops/perft-d2 | 52.907 | 10.963 | 10.648 | 4.79× [4.71, 4.86] | 4.92× [4.63, 5.22] | 1.03× [0.96, 1.10] | PASS |
| chessops/has-dests | 0.840 | 0.222 | 0.210 | 3.80× [3.76, 3.83] | 4.04× [4.00, 4.08] | 1.06× [1.05, 1.08] | PASS |
| chessops/is-legal | 0.418 | 0.029 | 0.031 | 14.49× [14.27, 14.71] | 13.14× [12.77, 13.52] | 0.91× [0.89, 0.93] | PASS |
| chessops/clone | 0.141 | 0.062 | 0.495 | 2.13× [1.94, 2.34] | 0.28× [0.27, 0.30] | 0.13× [0.12, 0.15] | PASS |
| chessops/san-render | 1.005 | 0.481 | 0.571 | 1.94× [1.70, 2.22] | 1.93× [1.58, 2.35] | 0.99× [0.84, 1.17] | PASS |
| chessops/san-parse | 0.562 | 0.081 | 0.069 | 6.92× [6.78, 7.06] | 8.18× [8.02, 8.35] | 1.18× [1.18, 1.19] | PASS |
| chessops/checked-replay | 6.628 | 3.785 | 1.416 | 1.76× [1.74, 1.78] | 4.79× [4.65, 4.92] | 2.72× [2.64, 2.80] | PASS |
| chessops/set-size | 0.019 | 0.018 | 0.016 | 1.03× [1.03, 1.04] | 1.20× [1.20, 1.21] | 1.16× [1.16, 1.17] | PASS |
| chessops/set-rbit | 0.026 | 0.024 | N/A | 1.06× [1.04, 1.07] | N/A | N/A | PASS |
| chessops/set-minus | 0.023 | 0.022 | N/A | 1.04× [1.03, 1.05] | N/A | N/A | PASS |
| chessops/set-reversed | 0.582 | 0.612 | 0.829 | 0.96× [0.95, 0.97] | 0.70× [0.67, 0.73] | 0.73× [0.70, 0.76] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 5.629 | 3.562 | 0.490 | 1.58× [1.55, 1.61] | 9.61× [7.60, 12.14] | 6.09× [4.79, 7.73] | PASS |
| chessops/fen-mixed | 3.930 | 3.592 | 1.125 | 1.10× [0.91, 1.33] | 3.97× [3.47, 4.53] | 3.60× [2.95, 4.39] | PASS |
| chessops/default-dest-count | 0.441 | 0.053 | 0.447 | 6.90× [5.63, 8.45] | 1.00× [0.93, 1.06] | 0.14× [0.12, 0.17] | PASS |
| chessops/default | 0.108 | 0.051 | 0.282 | 1.47× [1.13, 1.91] | 0.32× [0.22, 0.46] | 0.22× [0.15, 0.31] | PASS |
| chessops/dests-hot-e2 | 0.414 | 0.102 | 0.072 | 4.08× [4.03, 4.13] | 5.76× [5.70, 5.82] | 1.41× [1.38, 1.44] | PASS |
| chessops/dests-mixed | 0.401 | 0.071 | 0.040 | 5.71× [5.59, 5.84] | 10.25× [9.96, 10.56] | 1.80× [1.76, 1.83] | PASS |
| chessops/context | 0.397 | 0.112 | 0.167 | 3.53× [3.46, 3.60] | 2.38× [2.35, 2.41] | 0.68× [0.66, 0.69] | PASS |
| chessops/context-dests | 0.089 | 0.069 | 0.039 | 1.29× [1.28, 1.31] | 2.31× [2.28, 2.34] | 1.79× [1.77, 1.80] | PASS |
| chessops/all-dests | 3.039 | 1.258 | 0.949 | 2.31× [2.12, 2.52] | 3.14× [2.89, 3.40] | 1.36× [1.17, 1.57] | PASS |
| chessops/fresh-mixed-dests | 2.887 | 2.259 | 0.725 | 1.27× [1.24, 1.30] | 3.99× [3.62, 4.40] | 3.13× [2.83, 3.47] | PASS |
| chessops/fresh-mixed-all-dests | 5.347 | 4.289 | 1.695 | 1.24× [1.22, 1.27] | 3.06× [2.90, 3.22] | 2.46× [2.31, 2.61] | PASS |
| chessops/fresh-context | 2.960 | 2.483 | 1.038 | 1.18× [1.15, 1.21] | 2.86× [2.72, 3.00] | 2.43× [2.30, 2.57] | PASS |
| chessops/dests-after-play | 1.112 | 0.967 | 0.635 | 1.14× [1.10, 1.18] | 1.70× [1.60, 1.82] | 1.49× [1.36, 1.63] | PASS |
| chessops/perft-d2 | 50.370 | 10.396 | 10.417 | 4.79× [4.65, 4.93] | 4.87× [4.69, 5.05] | 1.02× [0.97, 1.07] | PASS |
| chessops/has-dests | 0.795 | 0.256 | 0.231 | 3.12× [3.08, 3.15] | 3.45× [3.43, 3.47] | 1.11× [1.10, 1.12] | PASS |
| chessops/is-legal | 0.368 | 0.030 | 0.033 | 12.08× [11.99, 12.16] | 10.94× [10.71, 11.18] | 0.91× [0.89, 0.93] | PASS |
| chessops/clone | 0.135 | 0.061 | 0.478 | 2.03× [1.72, 2.38] | 0.28× [0.26, 0.30] | 0.14× [0.11, 0.17] | PASS |
| chessops/san-render | 0.958 | 0.571 | 0.395 | 1.67× [1.36, 2.06] | 2.18× [1.47, 3.22] | 1.30× [0.95, 1.78] | PASS |
| chessops/san-parse | 0.559 | 0.094 | 0.080 | 6.03× [5.98, 6.09] | 6.97× [6.89, 7.04] | 1.16× [1.14, 1.17] | PASS |
| chessops/checked-replay | 6.732 | 3.968 | 1.384 | 1.69× [1.66, 1.72] | 4.89× [4.69, 5.10] | 2.89× [2.77, 3.02] | PASS |
| chessops/set-size | 0.019 | 0.018 | 0.016 | 1.05× [1.01, 1.08] | 1.23× [1.19, 1.27] | 1.17× [1.17, 1.18] | PASS |
| chessops/set-rbit | 0.026 | 0.024 | N/A | 1.06× [1.05, 1.07] | N/A | N/A | PASS |
| chessops/set-minus | 0.023 | 0.023 | N/A | 1.04× [1.02, 1.05] | N/A | N/A | PASS |
| chessops/set-reversed | 0.602 | 0.629 | 0.846 | 0.95× [0.94, 0.96] | 0.71× [0.70, 0.72] | 0.74× [0.74, 0.75] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 12.451 | 12.539 | 12.212 | 0.99× [0.96, 1.03] | 1.02× [0.98, 1.06] | 1.02× [0.97, 1.07] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 8.190 | 11.664 | 12.590 | 0.70× [0.67, 0.73] | 0.65× [0.62, 0.68] | 0.93× [0.89, 0.97] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 7.856 | 10.324 | 11.863 | 0.76× [0.71, 0.80] | 0.67× [0.64, 0.70] | 0.89× [0.85, 0.93] | PASS |

</details>

<details>
<summary>windows-11-arm-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 18.650 | 1.762 | 0.946 | 10.04× [8.44, 11.95] | 17.45× [13.77, 22.10] | 1.74× [1.27, 2.38] | PASS |
| chessjs/fen-mixed | 13.682 | 2.927 | 1.429 | 4.23× [3.40, 5.27] | 8.71× [6.91, 10.97] | 2.06× [1.57, 2.70] | PASS |
| chessjs/moves-san | 124.640 | 7.981 | 8.487 | 16.08× [15.26, 16.94] | 14.76× [13.96, 15.59] | 0.92× [0.87, 0.97] | PASS |
| chessjs/moves-verbose | 1509.911 | 74.974 | N/A | 19.97× [19.53, 20.42] | N/A | N/A | PASS |
| chessjs/square-san | 4.302 | 0.553 | 0.483 | 7.69× [7.45, 7.94] | 8.87× [8.19, 9.61] | 1.15× [1.05, 1.26] | PASS |
| chessjs/san-replay | 778.773 | 16.663 | 3.150 | 48.97× [45.48, 52.72] | 249.33× [235.52, 263.96] | 5.09× [4.83, 5.37] | PASS |
| chessjs/history-undo | 1242.420 | 17.470 | 5.855 | 70.26× [61.57, 80.18] | 205.55× [191.65, 220.47] | 2.93× [2.52, 3.40] | PASS |
| chessjs/default | 18.181 | 1.736 | 0.348 | 10.44× [10.01, 10.89] | 49.96× [47.40, 52.66] | 4.79× [4.63, 4.95] | PASS |
| chessjs/status | 105.031 | 1.207 | 0.512 | 84.21× [72.20, 98.22] | 208.33× [180.34, 240.68] | 2.47× [2.11, 2.90] | PASS |
| chessjs/perft-d2 | 1175.011 | 14.404 | 14.072 | 79.58× [76.23, 83.09] | 83.55× [82.27, 84.85] | 1.05× [1.01, 1.09] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 16.957 | 8.479 | 1.391 | 1.97× [1.55, 2.50] | 12.03× [9.82, 14.75] | 6.11× [4.66, 8.02] | PASS |
| chessops/fen-mixed | 6.992 | 4.844 | 1.525 | 1.42× [1.33, 1.51] | 4.63× [4.44, 4.82] | 3.26× [3.05, 3.48] | PASS |
| chessops/default-dest-count | 0.672 | 0.116 | 0.466 | 5.46× [4.70, 6.34] | 1.43× [1.36, 1.51] | 0.26× [0.22, 0.31] | PASS |
| chessops/default | 0.234 | 0.111 | 0.387 | 1.74× [1.52, 2.00] | 0.55× [0.48, 0.64] | 0.32× [0.27, 0.37] | PASS |
| chessops/dests-hot-e2 | 0.710 | 0.212 | 0.089 | 3.32× [3.26, 3.38] | 8.06× [7.95, 8.18] | 2.43× [2.37, 2.49] | PASS |
| chessops/dests-mixed | 0.677 | 0.162 | 0.077 | 4.17× [4.03, 4.33] | 8.87× [8.52, 9.23] | 2.13× [2.03, 2.22] | PASS |
| chessops/context | 0.685 | 0.228 | 0.215 | 2.77× [2.29, 3.35] | 3.21× [3.07, 3.35] | 1.16× [0.95, 1.41] | PASS |
| chessops/context-dests | 0.189 | 0.154 | 0.075 | 1.56× [0.88, 2.77] | 2.66× [1.25, 5.68] | 1.70× [1.12, 2.59] | PASS |
| chessops/all-dests | 4.864 | 2.230 | 1.321 | 2.19× [2.15, 2.23] | 3.66× [3.55, 3.77] | 1.67× [1.62, 1.72] | PASS |
| chessops/fresh-mixed-dests | 5.107 | 3.284 | 1.049 | 1.52× [1.47, 1.57] | 4.77× [4.64, 4.90] | 3.13× [3.06, 3.21] | PASS |
| chessops/fresh-mixed-all-dests | 9.659 | 6.743 | 2.415 | 1.44× [1.42, 1.46] | 4.01× [3.92, 4.11] | 2.79× [2.73, 2.86] | PASS |
| chessops/fresh-context | 5.005 | 3.539 | 1.306 | 1.41× [1.38, 1.44] | 3.83× [3.73, 3.94] | 2.71× [2.63, 2.80] | PASS |
| chessops/dests-after-play | 1.595 | 1.177 | 0.720 | 1.36× [1.34, 1.39] | 2.26× [2.19, 2.33] | 1.66× [1.60, 1.72] | PASS |
| chessops/perft-d2 | 90.462 | 15.762 | 14.430 | 5.69× [5.54, 5.84] | 6.26× [6.14, 6.38] | 1.10× [1.08, 1.12] | PASS |
| chessops/has-dests | 1.273 | 0.382 | 0.350 | 3.35× [3.29, 3.40] | 3.63× [3.57, 3.68] | 1.08× [1.07, 1.10] | PASS |
| chessops/is-legal | 0.559 | 0.052 | 0.062 | 10.91× [10.78, 11.03] | 9.03× [8.86, 9.20] | 0.83× [0.81, 0.84] | PASS |
| chessops/clone | 0.236 | 0.174 | 0.392 | 1.32× [1.17, 1.48] | 0.61× [0.59, 0.63] | 0.46× [0.41, 0.52] | PASS |
| chessops/san-render | 1.305 | 0.629 | 0.518 | 2.05× [2.00, 2.11] | 2.53× [2.48, 2.58] | 1.23× [1.20, 1.26] | PASS |
| chessops/san-parse | 0.787 | 0.188 | 0.157 | 4.16× [4.13, 4.20] | 5.03× [4.97, 5.09] | 1.21× [1.19, 1.23] | PASS |
| chessops/checked-replay | 10.112 | 5.793 | 2.323 | 1.75× [1.73, 1.77] | 4.37× [4.31, 4.43] | 2.50× [2.46, 2.54] | PASS |
| chessops/set-size | 0.034 | 0.033 | 0.026 | 1.00× [0.99, 1.02] | 1.30× [1.30, 1.30] | 1.29× [1.28, 1.31] | PASS |
| chessops/set-rbit | 0.044 | 0.043 | N/A | 1.01× [1.00, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.043 | 0.043 | N/A | 1.02× [1.01, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 1.012 | 1.099 | 1.412 | 0.92× [0.92, 0.92] | 0.71× [0.71, 0.72] | 0.78× [0.77, 0.78] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 11.014 | 4.599 | 0.942 | 2.39× [2.29, 2.49] | 12.22× [10.89, 13.71] | 5.11× [4.61, 5.66] | PASS |
| chessops/fen-mixed | 6.852 | 4.468 | 1.388 | 1.53× [1.48, 1.58] | 4.98× [4.80, 5.17] | 3.25× [3.15, 3.37] | PASS |
| chessops/default-dest-count | 0.681 | 0.143 | 0.451 | 4.77× [4.21, 5.41] | 1.57× [1.38, 1.79] | 0.33× [0.31, 0.35] | PASS |
| chessops/default | 0.257 | 0.141 | 0.369 | 1.82× [1.57, 2.12] | 0.68× [0.57, 0.82] | 0.38× [0.33, 0.42] | PASS |
| chessops/dests-hot-e2 | 0.712 | 0.210 | 0.147 | 3.38× [3.32, 3.44] | 4.80× [4.69, 4.91] | 1.42× [1.38, 1.46] | PASS |
| chessops/dests-mixed | 0.697 | 0.158 | 0.073 | 4.38× [4.12, 4.66] | 9.73× [9.29, 10.19] | 2.22× [2.06, 2.40] | PASS |
| chessops/context | 0.698 | 0.215 | 0.223 | 3.15× [2.95, 3.35] | 3.07× [2.92, 3.22] | 0.97× [0.88, 1.08] | PASS |
| chessops/context-dests | 0.182 | 0.154 | 0.075 | 1.12× [0.96, 1.31] | 2.43× [2.34, 2.52] | 2.17× [1.91, 2.47] | PASS |
| chessops/all-dests | 4.866 | 2.216 | 1.275 | 2.14× [2.05, 2.23] | 3.69× [3.31, 4.12] | 1.73× [1.51, 1.97] | PASS |
| chessops/fresh-mixed-dests | 5.125 | 3.167 | 1.040 | 1.62× [1.54, 1.71] | 5.05× [4.61, 5.52] | 3.11× [2.96, 3.27] | PASS |
| chessops/fresh-mixed-all-dests | 9.533 | 6.600 | 2.235 | 1.44× [1.42, 1.47] | 4.21× [4.10, 4.33] | 2.92× [2.85, 2.99] | PASS |
| chessops/fresh-context | 5.026 | 3.442 | 1.204 | 1.46× [1.44, 1.48] | 4.14× [4.09, 4.19] | 2.84× [2.81, 2.87] | PASS |
| chessops/dests-after-play | 1.671 | 1.168 | 0.652 | 1.45× [1.40, 1.49] | 2.46× [2.30, 2.64] | 1.71× [1.58, 1.84] | PASS |
| chessops/perft-d2 | 90.534 | 14.259 | 13.810 | 6.39× [6.21, 6.57] | 6.50× [6.34, 6.66] | 1.02× [0.98, 1.05] | PASS |
| chessops/has-dests | 1.317 | 0.388 | 0.361 | 3.36× [3.31, 3.40] | 3.63× [3.58, 3.68] | 1.08× [1.06, 1.10] | PASS |
| chessops/is-legal | 0.575 | 0.050 | 0.062 | 11.43× [11.28, 11.57] | 9.25× [9.14, 9.37] | 0.81× [0.80, 0.82] | PASS |
| chessops/clone | 0.235 | 0.202 | 0.353 | 1.20× [1.14, 1.27] | 0.66× [0.61, 0.70] | 0.54× [0.51, 0.58] | PASS |
| chessops/san-render | 1.388 | 0.590 | 0.469 | 2.28× [2.12, 2.45] | 2.91× [2.77, 3.06] | 1.28× [1.16, 1.40] | PASS |
| chessops/san-parse | 0.811 | 0.207 | 0.170 | 3.88× [3.79, 3.98] | 4.65× [4.45, 4.85] | 1.20× [1.14, 1.26] | PASS |
| chessops/checked-replay | 10.336 | 5.646 | 2.219 | 1.90× [1.79, 2.03] | 4.77× [4.43, 5.14] | 2.51× [2.43, 2.59] | PASS |
| chessops/set-size | 0.034 | 0.033 | 0.026 | 1.03× [1.02, 1.04] | 1.30× [1.29, 1.32] | 1.27× [1.26, 1.28] | PASS |
| chessops/set-rbit | 0.045 | 0.043 | N/A | 1.01× [0.99, 1.04] | N/A | N/A | PASS |
| chessops/set-minus | 0.044 | 0.043 | N/A | 1.01× [0.96, 1.06] | N/A | N/A | PASS |
| chessops/set-reversed | 1.021 | 1.092 | 1.416 | 0.94× [0.91, 0.97] | 0.72× [0.70, 0.74] | 0.77× [0.76, 0.78] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 12.341 | 28.075 | 27.352 | 0.44× [0.42, 0.45] | 0.45× [0.45, 0.46] | 1.04× [1.00, 1.09] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 15.022 | 23.647 | 26.742 | 0.59× [0.52, 0.68] | 0.57× [0.54, 0.60] | 0.96× [0.82, 1.11] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 15.826 | 23.375 | 26.349 | 0.68× [0.67, 0.69] | 0.60× [0.58, 0.61] | 0.88× [0.86, 0.89] | PASS |

</details>

<details>
<summary>windows-latest-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 12.276 | 1.597 | 0.933 | 6.34× [4.74, 8.48] | 11.86× [9.44, 14.90] | 1.87× [1.30, 2.69] | PASS |
| chessjs/fen-mixed | 8.839 | 3.119 | 1.471 | 2.97× [2.37, 3.73] | 5.31× [3.66, 7.71] | 1.79× [1.36, 2.36] | PASS |
| chessjs/moves-san | 93.401 | 7.413 | 8.139 | 12.74× [11.78, 13.79] | 11.50× [10.69, 12.37] | 0.90× [0.85, 0.96] | PASS |
| chessjs/moves-verbose | 1176.627 | 46.881 | N/A | 24.88× [24.39, 25.39] | N/A | N/A | PASS |
| chessjs/square-san | 3.613 | 0.546 | 0.482 | 6.68× [6.22, 7.18] | 7.53× [6.98, 8.12] | 1.13× [0.98, 1.29] | PASS |
| chessjs/san-replay | 634.171 | 14.859 | 2.812 | 41.00× [35.37, 47.52] | 230.19× [212.09, 249.84] | 5.61× [4.72, 6.68] | PASS |
| chessjs/history-undo | 997.257 | 14.895 | 6.184 | 62.10× [49.72, 77.58] | 159.43× [142.78, 178.03] | 2.57× [2.00, 3.30] | PASS |
| chessjs/default | 11.590 | 1.825 | 0.440 | 6.23× [5.48, 7.08] | 28.76× [25.70, 32.19] | 4.62× [3.98, 5.36] | PASS |
| chessjs/status | 80.453 | 0.873 | 0.370 | 90.21× [84.69, 96.09] | 224.45× [212.18, 237.43] | 2.49× [2.32, 2.66] | PASS |
| chessjs/perft-d2 | 925.035 | 14.058 | 13.361 | 63.14× [56.17, 70.98] | 68.19× [66.57, 69.84] | 1.08× [0.95, 1.23] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 7.833 | 4.387 | 0.790 | 1.79× [1.59, 2.01] | 9.27× [7.29, 11.79] | 5.19× [4.37, 6.15] | PASS |
| chessops/fen-mixed | 5.245 | 3.799 | 1.358 | 1.40× [1.28, 1.53] | 3.97× [3.73, 4.21] | 2.83× [2.67, 3.00] | PASS |
| chessops/default-dest-count | 0.468 | 0.083 | 0.386 | 5.30× [4.81, 5.83] | 1.16× [1.03, 1.30] | 0.22× [0.18, 0.26] | PASS |
| chessops/default | 0.092 | 0.078 | 0.322 | 1.15× [1.10, 1.19] | 0.28× [0.26, 0.30] | 0.24× [0.22, 0.26] | PASS |
| chessops/dests-hot-e2 | 0.543 | 0.150 | 0.076 | 3.60× [3.58, 3.62] | 7.13× [7.09, 7.18] | 1.98× [1.96, 2.00] | PASS |
| chessops/dests-mixed | 0.514 | 0.104 | 0.057 | 4.60× [4.21, 5.03] | 8.99× [8.56, 9.45] | 1.96× [1.85, 2.07] | PASS |
| chessops/context | 0.526 | 0.162 | 0.153 | 3.22× [3.16, 3.27] | 3.43× [3.41, 3.44] | 1.07× [1.05, 1.09] | PASS |
| chessops/context-dests | 0.126 | 0.099 | 0.057 | 1.28× [1.25, 1.31] | 2.17× [2.11, 2.24] | 1.70× [1.61, 1.79] | PASS |
| chessops/all-dests | 3.837 | 1.609 | 1.229 | 2.42× [2.35, 2.49] | 3.13× [3.07, 3.20] | 1.30× [1.26, 1.33] | PASS |
| chessops/fresh-mixed-dests | 3.933 | 2.765 | 0.930 | 1.42× [1.39, 1.45] | 4.24× [4.18, 4.29] | 2.98× [2.92, 3.04] | PASS |
| chessops/fresh-mixed-all-dests | 7.195 | 5.410 | 2.250 | 1.33× [1.29, 1.37] | 3.21× [3.06, 3.36] | 2.41× [2.35, 2.47] | PASS |
| chessops/fresh-context | 3.957 | 2.956 | 1.157 | 1.33× [1.32, 1.35] | 3.39× [3.31, 3.47] | 2.54× [2.48, 2.60] | PASS |
| chessops/dests-after-play | 1.364 | 1.145 | 0.617 | 1.20× [1.19, 1.20] | 2.22× [2.19, 2.25] | 1.86× [1.83, 1.88] | PASS |
| chessops/perft-d2 | 66.852 | 13.274 | 13.036 | 5.05× [4.92, 5.19] | 5.09× [4.94, 5.23] | 1.01× [0.97, 1.05] | PASS |
| chessops/has-dests | 1.123 | 0.315 | 0.289 | 3.49× [3.38, 3.60] | 3.68× [3.23, 4.19] | 1.05× [0.93, 1.19] | PASS |
| chessops/is-legal | 0.423 | 0.040 | 0.044 | 10.76× [10.06, 11.51] | 8.89× [6.96, 11.36] | 0.83× [0.64, 1.06] | PASS |
| chessops/clone | 0.187 | 0.079 | 0.318 | 2.30× [2.22, 2.38] | 0.58× [0.57, 0.59] | 0.25× [0.24, 0.26] | PASS |
| chessops/san-render | 1.198 | 0.506 | 0.405 | 2.36× [2.31, 2.40] | 2.99× [2.91, 3.09] | 1.27× [1.23, 1.31] | PASS |
| chessops/san-parse | 0.659 | 0.117 | 0.098 | 5.60× [5.57, 5.63] | 6.61× [6.31, 6.92] | 1.18× [1.13, 1.24] | PASS |
| chessops/checked-replay | 8.469 | 4.969 | 1.872 | 1.75× [1.66, 1.84] | 4.65× [4.39, 4.92] | 2.66× [2.62, 2.70] | PASS |
| chessops/set-size | 0.028 | 0.027 | 0.021 | 1.03× [1.02, 1.04] | 1.35× [1.34, 1.36] | 1.31× [1.30, 1.32] | PASS |
| chessops/set-rbit | 0.038 | 0.037 | N/A | 1.03× [1.00, 1.05] | N/A | N/A | PASS |
| chessops/set-minus | 0.036 | 0.034 | N/A | 1.04× [1.03, 1.05] | N/A | N/A | PASS |
| chessops/set-reversed | 0.847 | 0.910 | 1.212 | 0.96× [0.88, 1.04] | 0.71× [0.64, 0.78] | 0.74× [0.70, 0.78] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 7.831 | 4.693 | 0.831 | 1.78× [1.62, 1.95] | 9.55× [8.40, 10.85] | 5.36× [4.97, 5.79] | PASS |
| chessops/fen-mixed | 5.286 | 4.051 | 1.341 | 1.38× [1.24, 1.53] | 4.07× [3.67, 4.51] | 2.94× [2.66, 3.26] | PASS |
| chessops/default-dest-count | 0.467 | 0.081 | 0.488 | 5.74× [5.46, 6.04] | 0.98× [0.96, 1.01] | 0.17× [0.16, 0.18] | PASS |
| chessops/default | 0.113 | 0.078 | 0.357 | 1.59× [1.12, 2.26] | 0.35× [0.25, 0.50] | 0.22× [0.21, 0.23] | PASS |
| chessops/dests-hot-e2 | 0.529 | 0.147 | 0.105 | 3.53× [3.40, 3.66] | 5.11× [4.93, 5.30] | 1.45× [1.36, 1.55] | PASS |
| chessops/dests-mixed | 0.505 | 0.103 | 0.056 | 4.89× [4.77, 5.02] | 8.77× [8.44, 9.11] | 1.79× [1.71, 1.88] | PASS |
| chessops/context | 0.528 | 0.156 | 0.151 | 3.42× [3.35, 3.50] | 3.49× [3.46, 3.53] | 1.02× [1.00, 1.04] | PASS |
| chessops/context-dests | 0.132 | 0.100 | 0.059 | 1.29× [1.22, 1.37] | 2.20× [2.10, 2.31] | 1.70× [1.68, 1.73] | PASS |
| chessops/all-dests | 3.792 | 1.586 | 1.237 | 2.40× [2.37, 2.43] | 3.08× [2.97, 3.19] | 1.28× [1.23, 1.33] | PASS |
| chessops/fresh-mixed-dests | 3.879 | 2.870 | 0.927 | 1.35× [1.33, 1.38] | 4.21× [4.10, 4.32] | 3.11× [3.04, 3.18] | PASS |
| chessops/fresh-mixed-all-dests | 7.080 | 5.207 | 2.093 | 1.38× [1.34, 1.42] | 3.41× [3.22, 3.60] | 2.47× [2.39, 2.55] | PASS |
| chessops/fresh-context | 3.898 | 3.003 | 1.139 | 1.30× [1.29, 1.32] | 3.44× [3.39, 3.48] | 2.64× [2.60, 2.69] | PASS |
| chessops/dests-after-play | 1.358 | 1.204 | 0.692 | 1.13× [1.10, 1.17] | 1.98× [1.95, 2.02] | 1.76× [1.72, 1.79] | PASS |
| chessops/perft-d2 | 66.661 | 13.437 | 13.225 | 4.97× [4.83, 5.10] | 5.01× [4.87, 5.16] | 1.01× [0.97, 1.05] | PASS |
| chessops/has-dests | 1.124 | 0.323 | 0.300 | 3.23× [2.75, 3.80] | 3.72× [3.66, 3.78] | 1.15× [0.97, 1.36] | PASS |
| chessops/is-legal | 0.425 | 0.040 | 0.043 | 10.74× [10.65, 10.83] | 9.85× [9.75, 9.96] | 0.92× [0.91, 0.92] | PASS |
| chessops/clone | 0.184 | 0.082 | 0.325 | 2.25× [2.20, 2.30] | 0.57× [0.55, 0.58] | 0.25× [0.25, 0.26] | PASS |
| chessops/san-render | 1.242 | 0.550 | 0.442 | 2.23× [2.12, 2.35] | 2.84× [2.64, 3.05] | 1.27× [1.21, 1.34] | PASS |
| chessops/san-parse | 0.658 | 0.132 | 0.112 | 4.64× [3.99, 5.38] | 5.80× [5.68, 5.92] | 1.25× [1.08, 1.44] | PASS |
| chessops/checked-replay | 8.354 | 5.084 | 1.979 | 1.65× [1.63, 1.66] | 4.19× [4.06, 4.32] | 2.54× [2.48, 2.61] | PASS |
| chessops/set-size | 0.028 | 0.027 | 0.021 | 1.03× [1.02, 1.03] | 1.32× [1.32, 1.33] | 1.28× [1.28, 1.29] | PASS |
| chessops/set-rbit | 0.036 | 0.035 | N/A | 1.04× [1.01, 1.07] | N/A | N/A | PASS |
| chessops/set-minus | 0.034 | 0.033 | N/A | 1.03× [1.01, 1.06] | N/A | N/A | PASS |
| chessops/set-reversed | 0.846 | 0.904 | 1.202 | 0.91× [0.85, 0.98] | 0.71× [0.70, 0.71] | 0.78× [0.72, 0.83] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 7.918 | 17.684 | 16.956 | 0.44× [0.41, 0.46] | 0.47× [0.45, 0.48] | 1.07× [1.01, 1.13] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 8.654 | 14.828 | 16.616 | 0.58× [0.56, 0.60] | 0.52× [0.51, 0.53] | 0.90× [0.88, 0.92] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 9.472 | 14.692 | 16.468 | 0.64× [0.61, 0.67] | 0.57× [0.55, 0.60] | 0.90× [0.86, 0.93] | PASS |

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
