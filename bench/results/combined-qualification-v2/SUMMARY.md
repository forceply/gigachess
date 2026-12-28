# Identical native / adapter / reference workflow comparison

Exact runtime source tree: `7af11d75af608bcd9730a3a86712033f4a9b5049`. Configurations: macos-15-node-24, ubuntu-24.04-arm-node-24, ubuntu-latest-node-22, ubuntu-latest-node-24, windows-11-arm-node-24, windows-latest-node-24.

Times are medians per useful operation; speedups are paired geometric ratios with 95% intervals, not quotients of medians. Higher is faster. A confidence interval crossing 1 is inconclusive. All listed cells passed output parity. Unequal API feature guarantees are separately described.

| Temperature | Peer | Comparison | Nominal wins | Conclusive wins | Conclusive losses | Inconclusive |
|---|---|---|---:|---:|---:|---:|
| warm | chess.js@1.4.0 | adapter_vs_reference | 60/60 | 60 | 0 | 0 |
| warm | chess.js@1.4.0 | native_vs_reference | 54/54 | 54 | 0 | 0 |
| warm | chess.js@1.4.0 | native_vs_adapter | 43/54 | 35 | 6 | 13 |
| warm | chessops@0.15.1 | adapter_vs_reference | 132/144 | 117 | 7 | 20 |
| warm | chessops@0.15.1 | native_vs_reference | 120/132 | 119 | 12 | 1 |
| warm | chessops@0.15.1 | native_vs_adapter | 107/132 | 99 | 23 | 10 |
| warm | chessops@0.15.2 | adapter_vs_reference | 132/144 | 123 | 8 | 13 |
| warm | chessops@0.15.2 | native_vs_reference | 119/132 | 118 | 13 | 1 |
| warm | chessops@0.15.2 | native_vs_adapter | 106/132 | 100 | 22 | 10 |
| cold | chess.js@1.4.0 | adapter_vs_reference | 1/6 | 1 | 5 | 0 |
| cold | chess.js@1.4.0 | native_vs_reference | 1/6 | 1 | 5 | 0 |
| cold | chess.js@1.4.0 | native_vs_adapter | 6/6 | 4 | 0 | 2 |
| cold | chessops@0.15.1 | adapter_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.1 | native_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.1 | native_vs_adapter | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.2 | adapter_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.2 | native_vs_reference | 0/6 | 0 | 6 | 0 |
| cold | chessops@0.15.2 | native_vs_adapter | 0/6 | 0 | 5 | 1 |

## Representative platform: ubuntu-latest-node-24

### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 11.590 | 0.768 | 0.724 | 13.84× [10.40, 18.41] | 13.59× [9.17, 20.14] | 0.98× [0.71, 1.37] | PASS |
| chessjs/fen-mixed | 8.494 | 1.707 | 1.029 | 4.52× [3.69, 5.55] | 6.48× [4.69, 8.96] | 1.43× [0.97, 2.11] | PASS |
| chessjs/moves-san | 89.667 | 4.836 | 5.285 | 18.43× [17.66, 19.23] | 16.61× [15.98, 17.26] | 0.90× [0.86, 0.95] | PASS |
| chessjs/moves-verbose | 1041.034 | 37.472 | N/A | 26.18× [24.46, 28.03] | N/A | N/A | PASS |
| chessjs/square-san | 3.018 | 0.336 | 0.278 | 7.14× [5.35, 9.53] | 8.24× [5.54, 12.24] | 1.15× [0.67, 1.99] | PASS |
| chessjs/san-replay | 554.284 | 10.356 | 2.140 | 50.74× [44.91, 57.33] | 253.84× [236.36, 272.61] | 5.00× [4.40, 5.68] | PASS |
| chessjs/history-undo | 878.698 | 10.903 | 4.014 | 74.25× [62.02, 88.89] | 219.66× [203.26, 237.37] | 2.96× [2.52, 3.47] | PASS |
| chessjs/default | 11.118 | 0.826 | 0.215 | 13.96× [12.64, 15.41] | 50.95× [41.27, 62.91] | 3.65× [3.20, 4.16] | PASS |
| chessjs/status | 73.817 | 0.704 | 0.287 | 104.96× [98.63, 111.69] | 249.98× [224.55, 278.30] | 2.38× [2.17, 2.61] | PASS |
| chessjs/perft-d2 | 836.043 | 10.387 | 10.261 | 79.29× [75.12, 83.69] | 77.96× [70.06, 86.76] | 0.98× [0.93, 1.04] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 7.725 | 4.188 | 0.789 | 1.81× [1.64, 1.98] | 9.61× [8.05, 11.48] | 5.32× [4.62, 6.13] | PASS |
| chessops/fen-mixed | 4.901 | 4.242 | 1.386 | 1.21× [1.15, 1.28] | 3.52× [3.21, 3.86] | 2.90× [2.68, 3.14] | PASS |
| chessops/default-dest-count | 0.414 | 0.066 | 0.574 | 5.91× [5.48, 6.38] | 0.71× [0.69, 0.73] | 0.12× [0.11, 0.13] | PASS |
| chessops/default | 0.103 | 0.064 | 0.610 | 1.48× [1.38, 1.59] | 0.17× [0.16, 0.18] | 0.11× [0.11, 0.12] | PASS |
| chessops/dests-hot-e2 | 0.477 | 0.142 | 0.061 | 3.38× [3.33, 3.42] | 7.72× [7.17, 8.30] | 2.28× [2.13, 2.45] | PASS |
| chessops/dests-mixed | 0.447 | 0.095 | 0.048 | 4.71× [4.67, 4.76] | 9.19× [8.81, 9.57] | 1.95× [1.86, 2.04] | PASS |
| chessops/context | 0.466 | 0.146 | 0.126 | 3.19× [3.18, 3.20] | 3.71× [3.68, 3.74] | 1.16× [1.15, 1.17] | PASS |
| chessops/context-dests | 0.115 | 0.090 | 0.046 | 1.28× [1.27, 1.30] | 2.51× [2.45, 2.56] | 1.96× [1.91, 2.00] | PASS |
| chessops/all-dests | 3.193 | 1.488 | 1.107 | 2.15× [2.14, 2.17] | 2.87× [2.69, 3.05] | 1.33× [1.25, 1.42] | PASS |
| chessops/fresh-mixed-dests | 3.446 | 2.786 | 0.902 | 1.22× [1.15, 1.30] | 3.73× [3.39, 4.10] | 3.05× [2.76, 3.37] | PASS |
| chessops/fresh-mixed-all-dests | 6.470 | 5.124 | 2.167 | 1.25× [1.22, 1.28] | 3.03× [2.64, 3.48] | 2.43× [2.10, 2.81] | PASS |
| chessops/fresh-context | 3.446 | 2.836 | 1.013 | 1.22× [1.16, 1.29] | 3.36× [3.14, 3.59] | 2.74× [2.51, 3.00] | PASS |
| chessops/dests-after-play | 1.066 | 1.104 | 0.787 | 0.95× [0.88, 1.02] | 1.35× [1.23, 1.49] | 1.42× [1.34, 1.50] | PASS |
| chessops/perft-d2 | 56.579 | 10.979 | 10.865 | 5.19× [5.10, 5.29] | 5.12× [4.85, 5.42] | 0.99× [0.94, 1.04] | PASS |
| chessops/has-dests | 0.877 | 0.263 | 0.250 | 3.32× [3.30, 3.34] | 3.48× [3.40, 3.55] | 1.05× [1.03, 1.07] | PASS |
| chessops/is-legal | 0.382 | 0.038 | 0.036 | 10.12× [9.99, 10.26] | 10.70× [10.54, 10.87] | 1.06× [1.04, 1.07] | PASS |
| chessops/clone | 0.164 | 0.077 | 0.435 | 2.00× [1.81, 2.20] | 0.39× [0.34, 0.44] | 0.19× [0.16, 0.23] | PASS |
| chessops/san-render | 0.923 | 0.673 | 0.675 | 1.40× [1.22, 1.61] | 1.50× [1.19, 1.88] | 1.07× [0.86, 1.32] | PASS |
| chessops/san-parse | 0.520 | 0.098 | 0.083 | 5.30× [5.27, 5.34] | 6.29× [6.22, 6.37] | 1.19× [1.18, 1.20] | PASS |
| chessops/checked-replay | 7.062 | 4.485 | 1.844 | 1.59× [1.56, 1.63] | 3.91× [3.71, 4.13] | 2.45× [2.35, 2.56] | PASS |
| chessops/set-size | 0.024 | 0.024 | 0.019 | 1.01× [1.00, 1.01] | 1.29× [1.28, 1.30] | 1.28× [1.27, 1.28] | PASS |
| chessops/set-rbit | 0.029 | 0.029 | N/A | 1.00× [0.99, 1.01] | N/A | N/A | PASS |
| chessops/set-minus | 0.029 | 0.029 | N/A | 1.00× [0.99, 1.02] | N/A | N/A | PASS |
| chessops/set-reversed | 0.738 | 0.825 | 0.145 | 0.90× [0.89, 0.90] | 5.14× [5.09, 5.19] | 5.73× [5.66, 5.80] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 7.760 | 3.139 | 0.646 | 2.26× [1.91, 2.69] | 9.57× [6.81, 13.46] | 4.23× [3.09, 5.78] | PASS |
| chessops/fen-mixed | 4.769 | 3.369 | 1.020 | 1.45× [1.34, 1.56] | 4.70× [4.54, 4.88] | 3.25× [2.93, 3.61] | PASS |
| chessops/default-dest-count | 0.384 | 0.078 | 0.458 | 4.86× [4.69, 5.04] | 0.79× [0.73, 0.85] | 0.16× [0.15, 0.18] | PASS |
| chessops/default | 0.088 | 0.079 | 0.316 | 1.08× [0.98, 1.20] | 0.29× [0.21, 0.40] | 0.27× [0.19, 0.37] | PASS |
| chessops/dests-hot-e2 | 0.453 | 0.142 | 0.087 | 3.18× [3.14, 3.21] | 5.18× [5.11, 5.24] | 1.63× [1.60, 1.66] | PASS |
| chessops/dests-mixed | 0.418 | 0.091 | 0.044 | 4.48× [4.21, 4.77] | 9.44× [9.22, 9.67] | 2.11× [1.96, 2.27] | PASS |
| chessops/context | 0.435 | 0.133 | 0.118 | 3.26× [3.23, 3.29] | 3.68× [3.66, 3.71] | 1.13× [1.12, 1.14] | PASS |
| chessops/context-dests | 0.115 | 0.088 | 0.046 | 1.31× [1.27, 1.35] | 2.54× [2.46, 2.63] | 1.94× [1.93, 1.95] | PASS |
| chessops/all-dests | 3.150 | 1.465 | 0.747 | 2.16× [2.11, 2.21] | 3.97× [3.58, 4.40] | 1.84× [1.66, 2.04] | PASS |
| chessops/fresh-mixed-dests | 3.356 | 2.006 | 0.693 | 1.50× [1.28, 1.77] | 4.58× [4.21, 4.98] | 3.05× [2.54, 3.66] | PASS |
| chessops/fresh-mixed-all-dests | 6.315 | 4.532 | 1.442 | 1.44× [1.34, 1.54] | 3.74× [3.02, 4.63] | 2.60× [1.98, 3.41] | PASS |
| chessops/fresh-context | 3.357 | 2.245 | 0.772 | 1.38× [1.24, 1.55] | 3.91× [3.26, 4.70] | 2.83× [2.56, 3.12] | PASS |
| chessops/dests-after-play | 1.048 | 1.080 | 0.422 | 0.98× [0.78, 1.23] | 2.32× [2.04, 2.63] | 2.36× [1.79, 3.12] | PASS |
| chessops/perft-d2 | 55.451 | 10.103 | 9.902 | 5.40× [5.20, 5.60] | 5.43× [5.17, 5.71] | 1.01× [0.96, 1.06] | PASS |
| chessops/has-dests | 0.846 | 0.271 | 0.256 | 3.12× [3.11, 3.14] | 3.30× [3.27, 3.34] | 1.06× [1.05, 1.07] | PASS |
| chessops/is-legal | 0.374 | 0.039 | 0.037 | 9.57× [9.45, 9.70] | 10.26× [10.17, 10.35] | 1.07× [1.05, 1.09] | PASS |
| chessops/clone | 0.163 | 0.082 | 0.260 | 1.88× [1.72, 2.05] | 0.56× [0.40, 0.79] | 0.30× [0.21, 0.43] | PASS |
| chessops/san-render | 0.936 | 0.369 | 0.285 | 2.15× [1.61, 2.87] | 2.88× [2.15, 3.84] | 1.34× [1.21, 1.48] | PASS |
| chessops/san-parse | 0.505 | 0.114 | 0.101 | 4.39× [4.36, 4.43] | 4.97× [4.91, 5.04] | 1.13× [1.11, 1.15] | PASS |
| chessops/checked-replay | 6.936 | 4.121 | 1.565 | 1.65× [1.56, 1.73] | 4.40× [4.28, 4.51] | 2.67× [2.52, 2.83] | PASS |
| chessops/set-size | 0.024 | 0.024 | 0.019 | 1.01× [1.00, 1.01] | 1.29× [1.28, 1.30] | 1.28× [1.27, 1.29] | PASS |
| chessops/set-rbit | 0.029 | 0.028 | N/A | 1.01× [0.99, 1.03] | N/A | N/A | PASS |
| chessops/set-minus | 0.028 | 0.028 | N/A | 1.02× [0.99, 1.05] | N/A | N/A | PASS |
| chessops/set-reversed | 0.745 | 0.806 | 0.138 | 0.93× [0.92, 0.93] | 5.41× [5.38, 5.44] | 5.85× [5.81, 5.88] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 6.381 | 12.807 | 12.273 | 0.51× [0.45, 0.57] | 0.54× [0.49, 0.60] | 1.07× [1.00, 1.14] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 6.119 | 10.860 | 11.871 | 0.60× [0.51, 0.70] | 0.55× [0.47, 0.64] | 0.91× [0.83, 1.01] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 6.516 | 10.614 | 11.973 | 0.59× [0.55, 0.65] | 0.53× [0.50, 0.57] | 0.90× [0.82, 0.99] | PASS |

<details>
<summary>macos-15-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 12.309 | 0.606 | 0.643 | 18.60× [15.83, 21.85] | 17.87× [15.30, 20.88] | 0.96× [0.82, 1.12] | PASS |
| chessjs/fen-mixed | 8.756 | 1.483 | 0.935 | 5.47× [4.77, 6.27] | 7.98× [6.54, 9.74] | 1.46× [1.13, 1.89] | PASS |
| chessjs/moves-san | 90.165 | 4.210 | 4.668 | 21.59× [20.81, 22.39] | 19.09× [18.46, 19.74] | 0.88× [0.86, 0.91] | PASS |
| chessjs/moves-verbose | 1081.824 | 37.832 | N/A | 28.68× [28.23, 29.13] | N/A | N/A | PASS |
| chessjs/square-san | 3.100 | 0.300 | 0.245 | 10.03× [8.95, 11.24] | 12.03× [11.20, 12.92] | 1.20× [1.05, 1.37] | PASS |
| chessjs/san-replay | 581.429 | 9.706 | 1.924 | 58.83× [51.51, 67.19] | 298.75× [276.03, 323.34] | 5.08× [4.43, 5.82] | PASS |
| chessjs/history-undo | 971.175 | 10.106 | 3.114 | 92.45× [85.78, 99.65] | 296.17× [272.57, 321.82] | 3.20× [2.80, 3.67] | PASS |
| chessjs/default | 11.410 | 0.628 | 0.153 | 18.74× [15.86, 22.15] | 77.63× [68.49, 87.99] | 4.14× [3.57, 4.80] | PASS |
| chessjs/status | 73.428 | 0.750 | 0.289 | 107.90× [101.46, 114.75] | 258.37× [240.80, 277.23] | 2.39× [2.17, 2.64] | PASS |
| chessjs/perft-d2 | 917.917 | 9.285 | 9.048 | 99.57× [92.25, 107.46] | 98.82× [87.69, 111.37] | 0.99× [0.88, 1.11] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 6.208 | 2.333 | 0.565 | 2.50× [2.24, 2.80] | 11.15× [10.89, 11.42] | 4.45× [3.96, 5.00] | PASS |
| chessops/fen-mixed | 4.226 | 2.292 | 0.875 | 1.85× [1.79, 1.90] | 4.82× [4.69, 4.95] | 2.61× [2.54, 2.68] | PASS |
| chessops/default-dest-count | 0.400 | 0.073 | 0.192 | 5.48× [5.41, 5.56] | 2.08× [2.04, 2.12] | 0.38× [0.37, 0.38] | PASS |
| chessops/default | 0.091 | 0.073 | 0.177 | 1.24× [1.20, 1.27] | 0.52× [0.50, 0.54] | 0.42× [0.40, 0.44] | PASS |
| chessops/dests-hot-e2 | 0.450 | 0.155 | 0.071 | 2.46× [1.68, 3.62] | 6.38× [6.03, 6.75] | 2.59× [1.86, 3.60] | PASS |
| chessops/dests-mixed | 0.427 | 0.099 | 0.051 | 4.30× [4.21, 4.40] | 8.33× [8.13, 8.53] | 1.94× [1.90, 1.97] | PASS |
| chessops/context | 0.438 | 0.150 | 0.131 | 2.90× [2.84, 2.97] | 3.28× [3.20, 3.36] | 1.13× [1.10, 1.16] | PASS |
| chessops/context-dests | 0.123 | 0.099 | 0.054 | 1.22× [1.19, 1.26] | 2.29× [2.25, 2.33] | 1.87× [1.83, 1.92] | PASS |
| chessops/all-dests | 3.168 | 1.502 | 0.792 | 2.07× [1.98, 2.18] | 4.06× [3.86, 4.27] | 1.96× [1.86, 2.06] | PASS |
| chessops/fresh-mixed-dests | 3.070 | 1.654 | 0.584 | 1.86× [1.76, 1.97] | 5.30× [4.98, 5.64] | 2.85× [2.72, 2.98] | PASS |
| chessops/fresh-mixed-all-dests | 6.001 | 3.762 | 1.347 | 1.64× [1.54, 1.74] | 4.52× [4.22, 4.84] | 2.76× [2.61, 2.91] | PASS |
| chessops/fresh-context | 3.722 | 1.934 | 0.738 | 1.98× [1.42, 2.77] | 5.57× [4.37, 7.09] | 2.80× [2.39, 3.29] | PASS |
| chessops/dests-after-play | 1.106 | 0.632 | 0.341 | 1.68× [1.39, 2.04] | 3.42× [2.84, 4.11] | 2.03× [1.71, 2.41] | PASS |
| chessops/perft-d2 | 58.058 | 9.168 | 8.833 | 6.34× [6.05, 6.63] | 6.49× [6.07, 6.94] | 1.02× [0.94, 1.11] | PASS |
| chessops/has-dests | 0.996 | 0.276 | 0.262 | 3.55× [3.27, 3.86] | 3.62× [3.09, 4.23] | 1.02× [0.87, 1.20] | PASS |
| chessops/is-legal | 0.522 | 0.062 | 0.083 | 10.00× [5.02, 19.92] | 6.73× [3.47, 13.06] | 0.67× [0.56, 0.80] | PASS |
| chessops/clone | 0.202 | 0.085 | 0.181 | 2.27× [2.10, 2.45] | 1.12× [0.98, 1.28] | 0.49× [0.43, 0.56] | PASS |
| chessops/san-render | 0.969 | 0.311 | 0.257 | 3.06× [2.90, 3.23] | 3.94× [3.81, 4.08] | 1.29× [1.21, 1.37] | PASS |
| chessops/san-parse | 0.524 | 0.116 | 0.096 | 4.53× [4.38, 4.68] | 5.53× [5.22, 5.85] | 1.22× [1.16, 1.29] | PASS |
| chessops/checked-replay | 7.136 | 3.460 | 1.501 | 2.08× [1.98, 2.17] | 4.76× [4.51, 5.02] | 2.29× [2.21, 2.38] | PASS |
| chessops/set-size | 0.028 | 0.028 | 0.019 | 0.95× [0.86, 1.04] | 1.40× [1.33, 1.47] | 1.48× [1.39, 1.57] | PASS |
| chessops/set-rbit | 0.036 | 0.035 | N/A | 1.01× [0.97, 1.05] | N/A | N/A | PASS |
| chessops/set-minus | 0.037 | 0.037 | N/A | 1.00× [0.97, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 0.788 | 0.819 | 0.178 | 0.95× [0.93, 0.98] | 4.36× [4.06, 4.68] | 4.57× [4.22, 4.95] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 7.048 | 2.679 | 0.603 | 2.53× [2.11, 3.03] | 10.82× [6.82, 17.16] | 4.28× [2.64, 6.94] | PASS |
| chessops/fen-mixed | 4.567 | 2.477 | 0.943 | 1.83× [1.78, 1.89] | 4.82× [4.70, 4.95] | 2.63× [2.53, 2.73] | PASS |
| chessops/default-dest-count | 0.437 | 0.078 | 0.237 | 5.55× [5.45, 5.66] | 1.82× [1.76, 1.88] | 0.33× [0.32, 0.34] | PASS |
| chessops/default | 0.101 | 0.075 | 0.178 | 1.49× [1.21, 1.84] | 0.62× [0.53, 0.74] | 0.42× [0.40, 0.44] | PASS |
| chessops/dests-hot-e2 | 0.488 | 0.156 | 0.109 | 2.75× [2.00, 3.78] | 3.84× [2.63, 5.61] | 1.40× [0.80, 2.43] | PASS |
| chessops/dests-mixed | 0.461 | 0.112 | 0.053 | 4.11× [4.03, 4.20] | 8.61× [8.48, 8.75] | 2.09× [2.05, 2.14] | PASS |
| chessops/context | 0.480 | 0.156 | 0.141 | 3.01× [2.93, 3.10] | 3.36× [3.26, 3.47] | 1.12× [1.08, 1.15] | PASS |
| chessops/context-dests | 0.129 | 0.106 | 0.057 | 1.20× [1.16, 1.25] | 2.30× [2.22, 2.39] | 1.91× [1.83, 2.00] | PASS |
| chessops/all-dests | 2.980 | 1.420 | 0.665 | 2.11× [2.08, 2.15] | 4.45× [4.26, 4.66] | 2.11× [1.99, 2.23] | PASS |
| chessops/fresh-mixed-dests | 3.811 | 2.181 | 0.668 | 1.67× [0.85, 3.28] | 5.04× [2.66, 9.56] | 3.02× [1.84, 4.96] | PASS |
| chessops/fresh-mixed-all-dests | 6.146 | 3.746 | 1.298 | 1.64× [1.58, 1.70] | 4.67× [4.47, 4.87] | 2.84× [2.66, 3.04] | PASS |
| chessops/fresh-context | 3.286 | 1.798 | 0.745 | 1.83× [1.79, 1.86] | 4.52× [4.39, 4.65] | 2.47× [2.37, 2.58] | PASS |
| chessops/dests-after-play | 1.064 | 0.612 | 0.359 | 1.73× [1.71, 1.75] | 2.96× [2.92, 3.01] | 1.71× [1.68, 1.75] | PASS |
| chessops/perft-d2 | 57.060 | 8.798 | 8.616 | 6.46× [6.35, 6.57] | 6.47× [6.17, 6.79] | 1.00× [0.96, 1.05] | PASS |
| chessops/has-dests | 0.852 | 0.255 | 0.229 | 3.33× [3.27, 3.40] | 3.70× [3.63, 3.77] | 1.11× [1.09, 1.13] | PASS |
| chessops/is-legal | 0.407 | 0.049 | 0.050 | 8.19× [7.76, 8.65] | 7.93× [7.65, 8.22] | 0.97× [0.91, 1.03] | PASS |
| chessops/clone | 0.179 | 0.077 | 0.155 | 2.27× [2.14, 2.41] | 1.15× [1.11, 1.19] | 0.50× [0.47, 0.54] | PASS |
| chessops/san-render | 0.847 | 0.287 | 0.214 | 2.99× [2.92, 3.06] | 3.95× [3.72, 4.20] | 1.32× [1.27, 1.38] | PASS |
| chessops/san-parse | 0.507 | 0.129 | 0.105 | 3.93× [3.85, 4.01] | 4.79× [4.69, 4.88] | 1.22× [1.20, 1.24] | PASS |
| chessops/checked-replay | 6.442 | 3.266 | 1.391 | 1.98× [1.94, 2.03] | 4.61× [4.45, 4.79] | 2.33× [2.27, 2.39] | PASS |
| chessops/set-size | 0.026 | 0.027 | 0.018 | 0.97× [0.96, 0.99] | 1.45× [1.43, 1.46] | 1.49× [1.47, 1.51] | PASS |
| chessops/set-rbit | 0.034 | 0.033 | N/A | 1.00× [0.96, 1.05] | N/A | N/A | PASS |
| chessops/set-minus | 0.035 | 0.035 | N/A | 1.01× [0.99, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 0.733 | 0.764 | 0.166 | 0.95× [0.93, 0.98] | 4.43× [4.27, 4.61] | 4.65× [4.51, 4.78] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 5.127 | 11.208 | 9.769 | 0.52× [0.42, 0.64] | 0.58× [0.44, 0.77] | 1.12× [0.99, 1.26] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 4.476 | 8.190 | 9.310 | 0.57× [0.52, 0.61] | 0.50× [0.45, 0.55] | 0.88× [0.82, 0.94] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 4.906 | 8.046 | 9.006 | 0.62× [0.59, 0.65] | 0.54× [0.51, 0.58] | 0.87× [0.84, 0.91] | PASS |

</details>

<details>
<summary>ubuntu-24.04-arm-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 16.851 | 1.170 | 1.035 | 12.86× [10.15, 16.29] | 14.84× [11.17, 19.71] | 1.15× [0.92, 1.44] | PASS |
| chessjs/fen-mixed | 11.934 | 2.314 | 1.596 | 4.84× [4.10, 5.72] | 6.26× [4.66, 8.41] | 1.29× [0.91, 1.83] | PASS |
| chessjs/moves-san | 113.315 | 7.749 | 8.930 | 13.83× [11.93, 16.03] | 12.77× [12.29, 13.26] | 0.92× [0.80, 1.07] | PASS |
| chessjs/moves-verbose | 1452.465 | 51.886 | N/A | 28.02× [27.64, 28.41] | N/A | N/A | PASS |
| chessjs/square-san | 4.197 | 0.549 | 0.465 | 7.45× [6.72, 8.26] | 8.70× [7.90, 9.58] | 1.17× [1.02, 1.33] | PASS |
| chessjs/san-replay | 765.289 | 14.241 | 3.145 | 51.20× [46.36, 56.54] | 244.41× [229.06, 260.79] | 4.77× [4.36, 5.23] | PASS |
| chessjs/history-undo | 1231.205 | 15.150 | 6.230 | 77.45× [71.12, 84.34] | 200.03× [187.27, 213.66] | 2.58× [2.28, 2.92] | PASS |
| chessjs/default | 15.998 | 1.637 | 0.371 | 10.21× [8.54, 12.21] | 46.78× [42.74, 51.22] | 4.58× [3.80, 5.52] | PASS |
| chessjs/status | 99.357 | 1.182 | 0.495 | 81.30× [71.36, 92.63] | 209.84× [188.75, 233.29] | 2.58× [2.40, 2.77] | PASS |
| chessjs/perft-d2 | 1144.448 | 13.988 | 13.555 | 81.64× [78.64, 84.75] | 83.70× [80.23, 87.33] | 1.03× [0.98, 1.08] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.409 | 5.228 | 1.054 | 2.08× [2.03, 2.13] | 10.33× [9.62, 11.09] | 4.96× [4.64, 5.31] | PASS |
| chessops/fen-mixed | 6.583 | 4.878 | 1.548 | 1.36× [1.33, 1.40] | 4.31× [4.14, 4.48] | 3.16× [3.09, 3.24] | PASS |
| chessops/default-dest-count | 0.668 | 0.118 | 0.560 | 5.34× [4.65, 6.12] | 1.22× [1.14, 1.31] | 0.23× [0.20, 0.26] | PASS |
| chessops/default | 0.199 | 0.110 | 0.512 | 1.49× [1.29, 1.73] | 0.37× [0.33, 0.42] | 0.25× [0.21, 0.29] | PASS |
| chessops/dests-hot-e2 | 0.673 | 0.214 | 0.087 | 3.14× [3.13, 3.15] | 7.80× [7.76, 7.83] | 2.48× [2.47, 2.50] | PASS |
| chessops/dests-mixed | 0.654 | 0.152 | 0.078 | 4.34× [4.19, 4.50] | 8.37× [8.09, 8.67] | 1.93× [1.86, 2.00] | PASS |
| chessops/context | 0.666 | 0.218 | 0.207 | 3.05× [3.05, 3.06] | 3.21× [3.20, 3.22] | 1.05× [1.05, 1.06] | PASS |
| chessops/context-dests | 0.180 | 0.147 | 0.073 | 1.22× [1.22, 1.23] | 2.47× [2.45, 2.49] | 2.01× [2.00, 2.03] | PASS |
| chessops/all-dests | 4.434 | 1.905 | 1.400 | 2.31× [2.29, 2.33] | 3.17× [3.09, 3.25] | 1.37× [1.34, 1.40] | PASS |
| chessops/fresh-mixed-dests | 4.760 | 3.269 | 1.094 | 1.46× [1.44, 1.48] | 4.34× [4.22, 4.47] | 2.98× [2.91, 3.05] | PASS |
| chessops/fresh-mixed-all-dests | 8.957 | 6.702 | 2.669 | 1.30× [1.27, 1.34] | 3.39× [3.26, 3.52] | 2.60× [2.51, 2.70] | PASS |
| chessops/fresh-context | 4.741 | 3.490 | 1.243 | 1.35× [1.32, 1.37] | 3.81× [3.74, 3.88] | 2.83× [2.80, 2.85] | PASS |
| chessops/dests-after-play | 1.585 | 1.197 | 0.785 | 1.29× [1.26, 1.33] | 2.10× [2.01, 2.19] | 1.63× [1.56, 1.69] | PASS |
| chessops/perft-d2 | 80.201 | 14.790 | 14.514 | 5.45× [5.35, 5.56] | 5.45× [5.32, 5.59] | 1.00× [0.96, 1.04] | PASS |
| chessops/has-dests | 1.282 | 0.381 | 0.360 | 3.37× [3.35, 3.38] | 3.57× [3.55, 3.59] | 1.06× [1.05, 1.07] | PASS |
| chessops/is-legal | 0.554 | 0.050 | 0.061 | 11.04× [10.99, 11.09] | 9.06× [8.97, 9.16] | 0.82× [0.81, 0.83] | PASS |
| chessops/clone | 0.279 | 0.147 | 0.427 | 1.63× [1.37, 1.95] | 0.61× [0.58, 0.65] | 0.38× [0.31, 0.46] | PASS |
| chessops/san-render | 1.352 | 0.678 | 0.571 | 1.93× [1.81, 2.05] | 2.38× [2.23, 2.54] | 1.23× [1.17, 1.29] | PASS |
| chessops/san-parse | 0.766 | 0.193 | 0.158 | 3.98× [3.97, 3.99] | 4.88× [4.82, 4.94] | 1.23× [1.21, 1.24] | PASS |
| chessops/checked-replay | 9.601 | 5.860 | 2.317 | 1.64× [1.63, 1.65] | 4.14× [4.07, 4.21] | 2.52× [2.48, 2.57] | PASS |
| chessops/set-size | 0.034 | 0.033 | 0.026 | 1.01× [1.01, 1.01] | 1.29× [1.29, 1.30] | 1.28× [1.28, 1.28] | PASS |
| chessops/set-rbit | 0.044 | 0.044 | N/A | 1.01× [1.00, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.044 | 0.043 | N/A | 1.02× [1.01, 1.02] | N/A | N/A | PASS |
| chessops/set-reversed | 0.987 | 1.058 | 0.152 | 0.93× [0.93, 0.94] | 6.54× [6.47, 6.62] | 7.01× [6.93, 7.09] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.406 | 4.952 | 0.844 | 2.16× [2.00, 2.33] | 12.38× [11.60, 13.21] | 5.73× [5.40, 6.07] | PASS |
| chessops/fen-mixed | 6.500 | 4.653 | 1.361 | 1.43× [1.33, 1.54] | 4.74× [4.26, 5.28] | 3.32× [3.01, 3.66] | PASS |
| chessops/default-dest-count | 0.689 | 0.132 | 0.475 | 5.50× [4.49, 6.75] | 1.60× [1.34, 1.91] | 0.29× [0.24, 0.35] | PASS |
| chessops/default | 0.230 | 0.141 | 0.321 | 1.46× [1.25, 1.71] | 0.71× [0.69, 0.73] | 0.49× [0.42, 0.57] | PASS |
| chessops/dests-hot-e2 | 0.692 | 0.213 | 0.145 | 3.22× [3.16, 3.28] | 4.75× [4.66, 4.84] | 1.47× [1.43, 1.52] | PASS |
| chessops/dests-mixed | 0.647 | 0.155 | 0.071 | 4.17× [4.15, 4.19] | 8.99× [8.74, 9.25] | 2.16× [2.10, 2.22] | PASS |
| chessops/context | 0.665 | 0.213 | 0.204 | 3.09× [3.06, 3.13] | 3.24× [3.23, 3.25] | 1.05× [1.04, 1.06] | PASS |
| chessops/context-dests | 0.182 | 0.149 | 0.074 | 1.21× [1.19, 1.22] | 2.46× [2.41, 2.51] | 2.04× [2.00, 2.09] | PASS |
| chessops/all-dests | 4.607 | 1.997 | 1.146 | 2.31× [2.25, 2.37] | 3.81× [3.45, 4.20] | 1.65× [1.51, 1.81] | PASS |
| chessops/fresh-mixed-dests | 4.704 | 3.222 | 0.925 | 1.48× [1.42, 1.54] | 4.86× [4.34, 5.45] | 3.29× [2.88, 3.75] | PASS |
| chessops/fresh-mixed-all-dests | 9.286 | 6.626 | 2.273 | 1.42× [1.34, 1.51] | 3.96× [3.67, 4.26] | 2.78× [2.47, 3.14] | PASS |
| chessops/fresh-context | 4.750 | 3.427 | 1.139 | 1.38× [1.34, 1.43] | 4.25× [4.07, 4.44] | 3.08× [3.01, 3.14] | PASS |
| chessops/dests-after-play | 1.698 | 1.120 | 0.642 | 1.47× [1.35, 1.59] | 2.46× [2.27, 2.67] | 1.68× [1.48, 1.89] | PASS |
| chessops/perft-d2 | 80.202 | 13.659 | 13.096 | 5.87× [5.61, 6.14] | 5.99× [5.57, 6.44] | 1.02× [0.96, 1.08] | PASS |
| chessops/has-dests | 1.297 | 0.397 | 0.364 | 3.27× [3.24, 3.29] | 3.55× [3.51, 3.59] | 1.09× [1.07, 1.10] | PASS |
| chessops/is-legal | 0.568 | 0.050 | 0.061 | 11.29× [11.24, 11.33] | 9.35× [9.30, 9.40] | 0.83× [0.83, 0.83] | PASS |
| chessops/clone | 0.235 | 0.248 | 0.318 | 1.02× [0.89, 1.15] | 0.71× [0.65, 0.77] | 0.70× [0.58, 0.84] | PASS |
| chessops/san-render | 1.428 | 0.572 | 0.529 | 2.26× [1.92, 2.65] | 2.58× [2.13, 3.12] | 1.14× [0.93, 1.40] | PASS |
| chessops/san-parse | 0.774 | 0.200 | 0.167 | 3.85× [3.79, 3.92] | 4.66× [4.62, 4.69] | 1.21× [1.19, 1.22] | PASS |
| chessops/checked-replay | 10.018 | 5.734 | 2.165 | 1.75× [1.72, 1.77] | 4.51× [4.27, 4.76] | 2.58× [2.48, 2.70] | PASS |
| chessops/set-size | 0.034 | 0.033 | 0.026 | 1.02× [1.01, 1.02] | 1.31× [1.30, 1.31] | 1.29× [1.29, 1.29] | PASS |
| chessops/set-rbit | 0.043 | 0.043 | N/A | 1.02× [0.99, 1.05] | N/A | N/A | PASS |
| chessops/set-minus | 0.043 | 0.042 | N/A | 1.01× [0.99, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 1.003 | 1.066 | 0.152 | 0.94× [0.94, 0.95] | 6.51× [6.38, 6.63] | 6.90× [6.74, 7.06] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 8.290 | 18.839 | 17.998 | 0.44× [0.44, 0.45] | 0.46× [0.46, 0.47] | 1.05× [1.03, 1.06] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 8.507 | 15.282 | 16.966 | 0.56× [0.55, 0.57] | 0.50× [0.50, 0.51] | 0.91× [0.89, 0.92] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 9.228 | 15.270 | 17.227 | 0.60× [0.59, 0.62] | 0.54× [0.53, 0.54] | 0.89× [0.87, 0.91] | PASS |

</details>

<details>
<summary>ubuntu-latest-node-22 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 14.770 | 0.829 | 1.198 | 18.12× [17.54, 18.72] | 12.29× [8.97, 16.84] | 0.68× [0.48, 0.95] | PASS |
| chessjs/fen-mixed | 11.596 | 2.746 | 1.472 | 4.46× [3.54, 5.63] | 7.48× [6.12, 9.15] | 1.68× [1.22, 2.30] | PASS |
| chessjs/moves-san | 117.246 | 7.220 | 8.046 | 16.16× [15.14, 17.24] | 13.46× [11.81, 15.34] | 0.83× [0.71, 0.97] | PASS |
| chessjs/moves-verbose | 1415.527 | 53.925 | N/A | 26.15× [25.57, 26.74] | N/A | N/A | PASS |
| chessjs/square-san | 4.146 | 0.469 | 0.399 | 7.02× [5.42, 9.09] | 8.31× [6.39, 10.80] | 1.18× [0.95, 1.47] | PASS |
| chessjs/san-replay | 775.992 | 16.018 | 2.969 | 45.62× [39.34, 52.90] | 205.86× [118.76, 356.83] | 4.51× [2.50, 8.15] | PASS |
| chessjs/history-undo | 1230.963 | 14.124 | 5.020 | 83.96× [75.72, 93.11] | 236.00× [221.48, 251.47] | 2.81× [2.48, 3.18] | PASS |
| chessjs/default | 15.460 | 0.894 | 0.262 | 16.34× [14.70, 18.16] | 56.07× [51.64, 60.89] | 3.43× [3.12, 3.77] | PASS |
| chessjs/status | 96.880 | 1.168 | 0.613 | 80.04× [68.11, 94.06] | 153.36× [122.22, 192.44] | 1.92× [1.77, 2.07] | PASS |
| chessjs/perft-d2 | 1145.276 | 14.909 | 14.416 | 74.78× [70.51, 79.30] | 77.91× [74.65, 81.32] | 1.04× [0.96, 1.13] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 9.722 | 6.128 | 1.136 | 1.56× [1.46, 1.66] | 8.01× [6.41, 10.00] | 5.14× [4.05, 6.53] | PASS |
| chessops/fen-mixed | 6.335 | 5.806 | 1.594 | 1.14× [1.07, 1.22] | 3.88× [3.44, 4.38] | 3.40× [3.00, 3.85] | PASS |
| chessops/default-dest-count | 0.652 | 0.118 | 0.918 | 4.98× [4.48, 5.53] | 0.73× [0.67, 0.81] | 0.15× [0.13, 0.17] | PASS |
| chessops/default | 0.206 | 0.118 | 0.760 | 1.39× [1.17, 1.64] | 0.25× [0.21, 0.30] | 0.18× [0.15, 0.22] | PASS |
| chessops/dests-hot-e2 | 0.688 | 0.179 | 0.092 | 3.83× [3.79, 3.86] | 7.47× [7.41, 7.53] | 1.95× [1.92, 1.98] | PASS |
| chessops/dests-mixed | 0.637 | 0.115 | 0.066 | 5.36× [4.97, 5.78] | 9.62× [9.10, 10.18] | 1.80× [1.64, 1.97] | PASS |
| chessops/context | 0.652 | 0.180 | 0.254 | 3.62× [3.60, 3.65] | 2.57× [2.54, 2.59] | 0.71× [0.70, 0.72] | PASS |
| chessops/context-dests | 0.149 | 0.112 | 0.062 | 1.33× [1.32, 1.34] | 2.42× [2.40, 2.44] | 1.82× [1.80, 1.84] | PASS |
| chessops/all-dests | 4.351 | 1.920 | 1.305 | 2.25× [2.21, 2.29] | 3.14× [2.78, 3.56] | 1.40× [1.24, 1.58] | PASS |
| chessops/fresh-mixed-dests | 4.551 | 4.299 | 1.244 | 1.07× [0.93, 1.22] | 3.46× [2.87, 4.16] | 3.24× [2.59, 4.05] | PASS |
| chessops/fresh-mixed-all-dests | 8.544 | 7.202 | 2.388 | 1.18× [1.12, 1.24] | 3.38× [3.07, 3.71] | 2.86× [2.55, 3.21] | PASS |
| chessops/fresh-context | 4.517 | 4.009 | 1.964 | 1.08× [1.00, 1.18] | 2.56× [2.12, 3.10] | 2.37× [1.99, 2.81] | PASS |
| chessops/dests-after-play | 1.576 | 1.963 | 1.219 | 0.78× [0.68, 0.88] | 1.31× [1.20, 1.43] | 1.69× [1.51, 1.88] | PASS |
| chessops/perft-d2 | 74.571 | 15.253 | 15.115 | 4.89× [4.79, 4.99] | 4.98× [4.85, 5.11] | 1.02× [0.99, 1.05] | PASS |
| chessops/has-dests | 1.182 | 0.351 | 0.325 | 3.38× [3.36, 3.39] | 3.64× [3.62, 3.67] | 1.08× [1.07, 1.08] | PASS |
| chessops/is-legal | 0.544 | 0.045 | 0.046 | 12.24× [11.32, 13.23] | 12.15× [10.47, 14.11] | 0.99× [0.90, 1.10] | PASS |
| chessops/clone | 0.236 | 0.135 | 0.636 | 1.61× [1.20, 2.15] | 0.49× [0.33, 0.73] | 0.31× [0.21, 0.44] | PASS |
| chessops/san-render | 1.323 | 1.048 | 0.989 | 1.14× [0.92, 1.40] | 1.28× [1.07, 1.53] | 1.12× [0.88, 1.43] | PASS |
| chessops/san-parse | 0.743 | 0.139 | 0.120 | 5.35× [5.31, 5.40] | 6.22× [6.14, 6.30] | 1.16× [1.15, 1.17] | PASS |
| chessops/checked-replay | 9.383 | 6.132 | 2.604 | 1.54× [1.52, 1.55] | 3.62× [3.43, 3.82] | 2.35× [2.22, 2.49] | PASS |
| chessops/set-size | 0.030 | 0.030 | 0.025 | 0.98× [0.96, 1.00] | 1.20× [1.16, 1.24] | 1.22× [1.19, 1.25] | PASS |
| chessops/set-rbit | 0.037 | 0.037 | N/A | 1.02× [1.01, 1.03] | N/A | N/A | PASS |
| chessops/set-minus | 0.037 | 0.035 | N/A | 1.03× [1.03, 1.04] | N/A | N/A | PASS |
| chessops/set-reversed | 0.957 | 1.005 | 0.186 | 0.95× [0.94, 0.96] | 5.16× [5.08, 5.24] | 5.41× [5.33, 5.50] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 9.584 | 5.104 | 0.904 | 1.78× [1.55, 2.04] | 9.87× [7.89, 12.34] | 5.54× [4.49, 6.84] | PASS |
| chessops/fen-mixed | 6.327 | 5.842 | 1.421 | 1.12× [0.96, 1.30] | 3.97× [3.31, 4.76] | 3.55× [2.72, 4.62] | PASS |
| chessops/default-dest-count | 0.609 | 0.118 | 0.701 | 4.95× [4.35, 5.62] | 1.03× [0.72, 1.48] | 0.21× [0.14, 0.32] | PASS |
| chessops/default | 0.217 | 0.115 | 0.495 | 1.50× [1.20, 1.87] | 0.43× [0.28, 0.66] | 0.29× [0.20, 0.42] | PASS |
| chessops/dests-hot-e2 | 0.635 | 0.174 | 0.116 | 3.64× [3.59, 3.70] | 5.47× [5.42, 5.52] | 1.50× [1.48, 1.52] | PASS |
| chessops/dests-mixed | 0.597 | 0.114 | 0.060 | 5.14× [4.73, 5.60] | 10.07× [9.91, 10.23] | 1.96× [1.79, 2.14] | PASS |
| chessops/context | 0.606 | 0.176 | 0.235 | 3.48× [3.41, 3.56] | 2.57× [2.53, 2.61] | 0.74× [0.73, 0.75] | PASS |
| chessops/context-dests | 0.146 | 0.112 | 0.061 | 1.30× [1.29, 1.31] | 2.40× [2.37, 2.43] | 1.84× [1.82, 1.86] | PASS |
| chessops/all-dests | 4.237 | 1.894 | 1.248 | 2.20× [2.12, 2.28] | 3.30× [3.00, 3.62] | 1.50× [1.40, 1.61] | PASS |
| chessops/fresh-mixed-dests | 4.539 | 4.290 | 1.310 | 1.07× [0.99, 1.16] | 3.31× [2.68, 4.09] | 3.09× [2.52, 3.80] | PASS |
| chessops/fresh-mixed-all-dests | 8.509 | 6.995 | 2.541 | 1.19× [1.12, 1.26] | 3.07× [2.49, 3.78] | 2.58× [2.16, 3.09] | PASS |
| chessops/fresh-context | 4.583 | 4.804 | 1.528 | 0.96× [0.89, 1.04] | 2.92× [2.55, 3.34] | 3.04× [2.73, 3.38] | PASS |
| chessops/dests-after-play | 1.630 | 1.831 | 1.273 | 0.94× [0.83, 1.06] | 1.53× [1.16, 2.01] | 1.63× [1.16, 2.28] | PASS |
| chessops/perft-d2 | 75.044 | 14.588 | 14.381 | 5.07× [4.87, 5.27] | 5.01× [4.62, 5.44] | 0.99× [0.89, 1.11] | PASS |
| chessops/has-dests | 1.172 | 0.363 | 0.338 | 3.21× [3.19, 3.23] | 3.47× [3.43, 3.51] | 1.08× [1.07, 1.09] | PASS |
| chessops/is-legal | 0.527 | 0.044 | 0.046 | 12.12× [11.83, 12.40] | 11.44× [11.22, 11.67] | 0.94× [0.92, 0.97] | PASS |
| chessops/clone | 0.235 | 0.161 | 0.682 | 1.50× [1.34, 1.67] | 0.47× [0.30, 0.74] | 0.32× [0.21, 0.47] | PASS |
| chessops/san-render | 1.379 | 0.519 | 0.371 | 2.01× [1.37, 2.94] | 3.03× [2.19, 4.19] | 1.51× [0.85, 2.70] | PASS |
| chessops/san-parse | 0.723 | 0.141 | 0.130 | 5.10× [5.03, 5.16] | 5.64× [5.53, 5.76] | 1.11× [1.07, 1.14] | PASS |
| chessops/checked-replay | 9.484 | 6.506 | 2.353 | 1.44× [1.38, 1.50] | 3.78× [3.49, 4.09] | 2.63× [2.41, 2.86] | PASS |
| chessops/set-size | 0.030 | 0.030 | 0.025 | 1.01× [0.99, 1.03] | 1.23× [1.20, 1.26] | 1.21× [1.19, 1.24] | PASS |
| chessops/set-rbit | 0.037 | 0.036 | N/A | 1.01× [1.00, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.036 | 0.036 | N/A | 1.02× [1.00, 1.04] | N/A | N/A | PASS |
| chessops/set-reversed | 0.983 | 1.012 | 0.183 | 0.97× [0.96, 0.98] | 5.34× [5.25, 5.44] | 5.52× [5.41, 5.62] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 18.987 | 18.118 | 17.506 | 1.07× [1.03, 1.12] | 1.11× [1.05, 1.18] | 1.04× [1.00, 1.07] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 10.236 | 14.911 | 17.121 | 0.68× [0.65, 0.71] | 0.61× [0.59, 0.63] | 0.89× [0.86, 0.93] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 10.918 | 15.827 | 17.316 | 0.70× [0.68, 0.72] | 0.64× [0.62, 0.66] | 0.91× [0.88, 0.95] | PASS |

</details>

<details>
<summary>windows-11-arm-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 19.074 | 1.649 | 0.918 | 10.93× [9.19, 13.02] | 18.25× [14.70, 22.66] | 1.67× [1.23, 2.27] | PASS |
| chessjs/fen-mixed | 13.797 | 2.750 | 1.415 | 4.48× [3.65, 5.51] | 8.81× [7.02, 11.05] | 1.97× [1.50, 2.58] | PASS |
| chessjs/moves-san | 121.639 | 7.451 | 8.264 | 16.26× [15.32, 17.27] | 14.58× [14.14, 15.03] | 0.90× [0.84, 0.96] | PASS |
| chessjs/moves-verbose | 1503.682 | 71.994 | N/A | 20.62× [20.16, 21.10] | N/A | N/A | PASS |
| chessjs/square-san | 4.284 | 0.543 | 0.466 | 7.77× [7.45, 8.10] | 9.15× [8.98, 9.32] | 1.18× [1.14, 1.21] | PASS |
| chessjs/san-replay | 771.717 | 15.762 | 3.032 | 50.52× [47.46, 53.77] | 251.13× [232.86, 270.84] | 4.97× [4.64, 5.33] | PASS |
| chessjs/history-undo | 1236.837 | 16.385 | 6.196 | 78.02× [73.72, 82.58] | 187.07× [149.03, 234.82] | 2.40× [1.95, 2.95] | PASS |
| chessjs/default | 18.574 | 1.686 | 0.363 | 11.06× [10.75, 11.38] | 50.28× [47.90, 52.78] | 4.54× [4.35, 4.75] | PASS |
| chessjs/status | 104.312 | 1.156 | 0.495 | 84.28× [71.92, 98.75] | 216.78× [193.82, 242.46] | 2.57× [2.32, 2.86] | PASS |
| chessjs/perft-d2 | 1177.434 | 14.768 | 14.131 | 78.89× [75.50, 82.44] | 82.60× [80.69, 84.57] | 1.05× [1.01, 1.09] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 11.201 | 5.177 | 1.033 | 2.33× [2.20, 2.46] | 11.95× [10.93, 13.08] | 5.14× [4.80, 5.51] | PASS |
| chessops/fen-mixed | 6.852 | 4.618 | 1.481 | 1.51× [1.45, 1.58] | 4.69× [4.59, 4.80] | 3.10× [2.98, 3.23] | PASS |
| chessops/default-dest-count | 0.666 | 0.146 | 0.435 | 3.93× [3.24, 4.76] | 1.53× [1.37, 1.70] | 0.39× [0.33, 0.46] | PASS |
| chessops/default | 0.195 | 0.136 | 0.411 | 1.23× [1.03, 1.46] | 0.46× [0.39, 0.53] | 0.37× [0.32, 0.43] | PASS |
| chessops/dests-hot-e2 | 0.658 | 0.209 | 0.085 | 3.15× [3.10, 3.20] | 7.78× [7.66, 7.91] | 2.47× [2.45, 2.49] | PASS |
| chessops/dests-mixed | 0.619 | 0.148 | 0.071 | 4.20× [4.11, 4.29] | 8.67× [8.45, 8.90] | 2.06× [2.01, 2.12] | PASS |
| chessops/context | 0.641 | 0.214 | 0.195 | 3.00× [2.96, 3.04] | 3.27× [3.18, 3.36] | 1.09× [1.07, 1.11] | PASS |
| chessops/context-dests | 0.179 | 0.151 | 0.073 | 1.19× [1.18, 1.20] | 2.47× [2.40, 2.53] | 2.07× [2.02, 2.12] | PASS |
| chessops/all-dests | 4.700 | 2.107 | 1.236 | 2.21× [2.16, 2.25] | 3.73× [3.65, 3.82] | 1.69× [1.64, 1.75] | PASS |
| chessops/fresh-mixed-dests | 4.859 | 3.240 | 1.079 | 1.51× [1.48, 1.55] | 4.53× [4.38, 4.69] | 2.99× [2.88, 3.11] | PASS |
| chessops/fresh-mixed-all-dests | 9.294 | 6.554 | 2.409 | 1.40× [1.37, 1.42] | 3.89× [3.74, 4.04] | 2.78× [2.69, 2.88] | PASS |
| chessops/fresh-context | 4.912 | 3.426 | 1.270 | 1.42× [1.40, 1.45] | 3.88× [3.75, 4.03] | 2.73× [2.63, 2.82] | PASS |
| chessops/dests-after-play | 1.503 | 1.225 | 0.725 | 1.24× [1.21, 1.28] | 2.11× [2.04, 2.19] | 1.70× [1.66, 1.74] | PASS |
| chessops/perft-d2 | 85.473 | 14.434 | 14.181 | 5.90× [5.81, 6.00] | 6.03× [5.87, 6.19] | 1.02× [1.00, 1.05] | PASS |
| chessops/has-dests | 1.259 | 0.373 | 0.347 | 3.39× [3.36, 3.41] | 3.63× [3.61, 3.66] | 1.07× [1.06, 1.08] | PASS |
| chessops/is-legal | 0.544 | 0.050 | 0.061 | 10.84× [10.71, 10.97] | 8.97× [8.87, 9.07] | 0.83× [0.82, 0.84] | PASS |
| chessops/clone | 0.241 | 0.126 | 0.421 | 1.76× [1.49, 2.07] | 0.58× [0.54, 0.61] | 0.33× [0.28, 0.39] | PASS |
| chessops/san-render | 1.255 | 0.625 | 0.517 | 1.98× [1.91, 2.06] | 2.44× [2.37, 2.51] | 1.23× [1.18, 1.28] | PASS |
| chessops/san-parse | 0.749 | 0.185 | 0.150 | 4.05× [3.99, 4.12] | 5.02× [4.94, 5.10] | 1.24× [1.23, 1.24] | PASS |
| chessops/checked-replay | 9.782 | 5.851 | 2.248 | 1.68× [1.64, 1.72] | 4.33× [4.23, 4.44] | 2.58× [2.56, 2.60] | PASS |
| chessops/set-size | 0.034 | 0.033 | 0.026 | 1.02× [1.01, 1.02] | 1.30× [1.30, 1.30] | 1.28× [1.28, 1.28] | PASS |
| chessops/set-rbit | 0.044 | 0.043 | N/A | 1.01× [1.00, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.043 | 0.043 | N/A | 1.00× [0.99, 1.01] | N/A | N/A | PASS |
| chessops/set-reversed | 0.986 | 1.059 | 0.152 | 0.93× [0.93, 0.93] | 6.43× [6.27, 6.59] | 6.91× [6.73, 7.09] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.664 | 4.639 | 0.879 | 2.39× [2.26, 2.53] | 12.30× [10.43, 14.50] | 5.15× [4.46, 5.94] | PASS |
| chessops/fen-mixed | 6.781 | 4.465 | 1.374 | 1.53× [1.46, 1.60] | 4.98× [4.81, 5.16] | 3.26× [3.16, 3.37] | PASS |
| chessops/default-dest-count | 0.661 | 0.134 | 0.438 | 5.08× [4.76, 5.44] | 1.51× [1.40, 1.64] | 0.30× [0.29, 0.31] | PASS |
| chessops/default | 0.233 | 0.133 | 0.357 | 1.75× [1.71, 1.80] | 0.64× [0.60, 0.69] | 0.37× [0.35, 0.39] | PASS |
| chessops/dests-hot-e2 | 0.687 | 0.211 | 0.146 | 3.25× [3.20, 3.30] | 4.69× [4.62, 4.77] | 1.44× [1.41, 1.47] | PASS |
| chessops/dests-mixed | 0.641 | 0.153 | 0.070 | 4.14× [4.09, 4.18] | 9.00× [8.75, 9.25] | 2.18× [2.11, 2.24] | PASS |
| chessops/context | 0.672 | 0.218 | 0.212 | 3.08× [3.04, 3.12] | 3.17× [3.15, 3.19] | 1.03× [1.02, 1.04] | PASS |
| chessops/context-dests | 0.180 | 0.151 | 0.072 | 1.20× [1.19, 1.21] | 2.47× [2.43, 2.52] | 2.07× [2.03, 2.11] | PASS |
| chessops/all-dests | 4.787 | 2.211 | 1.195 | 2.18× [2.16, 2.19] | 3.97× [3.87, 4.07] | 1.82× [1.77, 1.88] | PASS |
| chessops/fresh-mixed-dests | 4.832 | 3.175 | 0.979 | 1.53× [1.51, 1.55] | 4.88× [4.78, 4.99] | 3.19× [3.13, 3.26] | PASS |
| chessops/fresh-mixed-all-dests | 9.234 | 6.431 | 2.178 | 1.43× [1.41, 1.45] | 4.09× [3.88, 4.31] | 2.86× [2.68, 3.04] | PASS |
| chessops/fresh-context | 4.879 | 3.348 | 1.155 | 1.47× [1.44, 1.49] | 4.25× [4.15, 4.35] | 2.90× [2.82, 2.98] | PASS |
| chessops/dests-after-play | 1.629 | 1.093 | 0.663 | 1.47× [1.42, 1.52] | 2.41× [2.31, 2.51] | 1.64× [1.56, 1.73] | PASS |
| chessops/perft-d2 | 86.838 | 13.711 | 13.430 | 6.24× [6.03, 6.46] | 6.40× [6.27, 6.55] | 1.03× [0.98, 1.07] | PASS |
| chessops/has-dests | 1.268 | 0.393 | 0.362 | 3.21× [3.18, 3.25] | 3.49× [3.44, 3.54] | 1.09× [1.07, 1.10] | PASS |
| chessops/is-legal | 0.556 | 0.051 | 0.061 | 10.93× [10.83, 11.02] | 9.01× [8.97, 9.05] | 0.82× [0.82, 0.83] | PASS |
| chessops/clone | 0.234 | 0.190 | 0.351 | 1.22× [1.18, 1.26] | 0.65× [0.62, 0.69] | 0.53× [0.49, 0.58] | PASS |
| chessops/san-render | 1.301 | 0.604 | 0.499 | 2.15× [2.10, 2.21] | 2.65× [2.46, 2.86] | 1.23× [1.15, 1.32] | PASS |
| chessops/san-parse | 0.786 | 0.201 | 0.169 | 3.88× [3.81, 3.94] | 4.59× [4.50, 4.68] | 1.18× [1.15, 1.21] | PASS |
| chessops/checked-replay | 9.974 | 5.595 | 2.164 | 1.78× [1.75, 1.81] | 4.62× [4.57, 4.68] | 2.59× [2.57, 2.61] | PASS |
| chessops/set-size | 0.034 | 0.033 | 0.026 | 1.01× [1.00, 1.02] | 1.30× [1.29, 1.30] | 1.29× [1.28, 1.30] | PASS |
| chessops/set-rbit | 0.043 | 0.043 | N/A | 1.00× [0.98, 1.02] | N/A | N/A | PASS |
| chessops/set-minus | 0.043 | 0.042 | N/A | 1.01× [0.99, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 0.995 | 1.078 | 0.155 | 0.92× [0.92, 0.93] | 6.27× [6.06, 6.48] | 6.79× [6.60, 6.99] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 11.697 | 26.131 | 25.282 | 0.45× [0.43, 0.46] | 0.46× [0.45, 0.47] | 1.03× [1.00, 1.06] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 14.274 | 21.925 | 24.707 | 0.64× [0.62, 0.66] | 0.57× [0.55, 0.58] | 0.89× [0.86, 0.91] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 15.099 | 22.306 | 24.851 | 0.68× [0.67, 0.70] | 0.60× [0.58, 0.62] | 0.88× [0.85, 0.92] | PASS |

</details>

<details>
<summary>windows-latest-node-24 per-platform rows</summary>


### chess.js@1.4.0 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/fen-start | 18.836 | 1.946 | 1.304 | 7.99× [6.09, 10.49] | 13.09× [10.44, 16.42] | 1.64× [1.28, 2.10] | PASS |
| chessjs/fen-mixed | 11.891 | 3.214 | 1.796 | 3.79× [3.27, 4.41] | 6.52× [4.99, 8.51] | 1.72× [1.36, 2.17] | PASS |
| chessjs/moves-san | 123.863 | 8.366 | 9.561 | 14.90× [14.36, 15.46] | 13.09× [12.58, 13.61] | 0.88× [0.86, 0.90] | PASS |
| chessjs/moves-verbose | 1533.343 | 61.222 | N/A | 24.35× [22.63, 26.20] | N/A | N/A | PASS |
| chessjs/square-san | 4.557 | 0.659 | 0.557 | 6.45× [5.68, 7.32] | 7.99× [7.28, 8.77] | 1.24× [1.08, 1.43] | PASS |
| chessjs/san-replay | 822.704 | 17.449 | 3.832 | 45.07× [41.59, 48.84] | 205.18× [185.50, 226.94] | 4.55× [4.03, 5.14] | PASS |
| chessjs/history-undo | 1276.476 | 17.767 | 7.845 | 64.54× [55.41, 75.18] | 158.47× [148.20, 169.45] | 2.46× [2.09, 2.89] | PASS |
| chessjs/default | 16.331 | 1.914 | 0.439 | 8.50× [7.67, 9.42] | 37.54× [33.07, 42.62] | 4.42× [3.86, 5.06] | PASS |
| chessjs/status | 106.096 | 1.508 | 0.589 | 77.52× [67.53, 88.99] | 186.15× [165.19, 209.77] | 2.40× [2.06, 2.79] | PASS |
| chessjs/perft-d2 | 1207.721 | 18.217 | 18.151 | 65.22× [62.61, 67.93] | 65.35× [60.26, 70.88] | 1.00× [0.91, 1.10] | PASS |

### chessops@0.15.2 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 11.133 | 5.820 | 1.065 | 1.96× [1.82, 2.11] | 10.24× [8.66, 12.10] | 5.22× [4.64, 5.87] | PASS |
| chessops/fen-mixed | 6.852 | 4.876 | 1.720 | 1.39× [1.30, 1.49] | 3.95× [3.43, 4.56] | 2.84× [2.44, 3.31] | PASS |
| chessops/default-dest-count | 0.706 | 0.144 | 0.519 | 4.69× [4.40, 5.00] | 1.35× [1.31, 1.39] | 0.29× [0.27, 0.31] | PASS |
| chessops/default | 0.159 | 0.130 | 0.438 | 1.13× [1.07, 1.20] | 0.35× [0.33, 0.37] | 0.31× [0.29, 0.33] | PASS |
| chessops/dests-hot-e2 | 0.758 | 0.200 | 0.100 | 3.78× [3.69, 3.87] | 7.48× [7.16, 7.82] | 1.98× [1.86, 2.10] | PASS |
| chessops/dests-mixed | 0.703 | 0.133 | 0.075 | 5.34× [4.88, 5.85] | 8.83× [7.63, 10.21] | 1.65× [1.39, 1.97] | PASS |
| chessops/context | 0.724 | 0.210 | 0.204 | 3.44× [3.39, 3.50] | 3.53× [3.48, 3.58] | 1.02× [1.02, 1.03] | PASS |
| chessops/context-dests | 0.165 | 0.129 | 0.073 | 1.29× [1.15, 1.44] | 2.29× [2.07, 2.53] | 1.78× [1.74, 1.82] | PASS |
| chessops/all-dests | 5.021 | 2.205 | 1.477 | 2.27× [2.18, 2.36] | 3.44× [3.32, 3.58] | 1.52× [1.42, 1.62] | PASS |
| chessops/fresh-mixed-dests | 5.112 | 3.349 | 1.187 | 1.50× [1.46, 1.55] | 4.33× [4.22, 4.44] | 2.88× [2.76, 3.00] | PASS |
| chessops/fresh-mixed-all-dests | 9.413 | 6.699 | 2.603 | 1.38× [1.33, 1.44] | 3.49× [3.36, 3.62] | 2.52× [2.45, 2.59] | PASS |
| chessops/fresh-context | 5.142 | 3.610 | 1.352 | 1.43× [1.41, 1.45] | 3.81× [3.71, 3.92] | 2.66× [2.59, 2.73] | PASS |
| chessops/dests-after-play | 1.827 | 1.354 | 0.750 | 1.35× [1.31, 1.39] | 2.43× [2.36, 2.49] | 1.80× [1.77, 1.83] | PASS |
| chessops/perft-d2 | 89.791 | 19.333 | 18.057 | 4.60× [4.48, 4.72] | 4.91× [4.82, 5.01] | 1.07× [1.03, 1.11] | PASS |
| chessops/has-dests | 1.421 | 0.442 | 0.421 | 3.13× [3.04, 3.22] | 3.35× [3.30, 3.39] | 1.07× [1.04, 1.10] | PASS |
| chessops/is-legal | 0.632 | 0.050 | 0.057 | 12.04× [10.99, 13.19] | 10.90× [10.52, 11.29] | 0.91× [0.81, 1.01] | PASS |
| chessops/clone | 0.250 | 0.154 | 0.386 | 1.69× [1.57, 1.83] | 0.64× [0.63, 0.66] | 0.38× [0.34, 0.42] | PASS |
| chessops/san-render | 1.525 | 0.636 | 0.527 | 2.36× [2.28, 2.45] | 2.92× [2.84, 3.00] | 1.23× [1.20, 1.28] | PASS |
| chessops/san-parse | 0.848 | 0.175 | 0.145 | 4.87× [4.76, 4.98] | 5.77× [5.56, 5.99] | 1.19× [1.13, 1.25] | PASS |
| chessops/checked-replay | 10.485 | 6.517 | 2.547 | 1.57× [1.50, 1.64] | 4.12× [4.07, 4.18] | 2.63× [2.52, 2.74] | PASS |
| chessops/set-size | 0.031 | 0.033 | 0.027 | 0.95× [0.95, 0.96] | 1.18× [1.17, 1.19] | 1.24× [1.22, 1.25] | PASS |
| chessops/set-rbit | 0.045 | 0.043 | N/A | 1.05× [1.03, 1.06] | N/A | N/A | PASS |
| chessops/set-minus | 0.041 | 0.041 | N/A | 1.02× [1.00, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 1.074 | 1.161 | 0.184 | 0.93× [0.91, 0.95] | 5.89× [5.79, 5.99] | 6.33× [6.19, 6.48] | PASS |

### chessops@0.15.1 — warm (µs/useful operation)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/fen-start | 10.770 | 5.374 | 1.076 | 1.98× [1.91, 2.06] | 10.09× [9.34, 10.91] | 5.09× [4.65, 5.57] | PASS |
| chessops/fen-mixed | 6.743 | 4.812 | 1.606 | 1.52× [1.27, 1.82] | 4.51× [3.76, 5.40] | 2.97× [2.87, 3.06] | PASS |
| chessops/default-dest-count | 0.781 | 0.129 | 0.505 | 5.98× [5.65, 6.33] | 1.53× [1.47, 1.59] | 0.26× [0.24, 0.27] | PASS |
| chessops/default | 0.189 | 0.130 | 0.420 | 1.44× [1.40, 1.48] | 0.47× [0.44, 0.49] | 0.32× [0.31, 0.34] | PASS |
| chessops/dests-hot-e2 | 0.817 | 0.202 | 0.154 | 4.03× [3.96, 4.11] | 5.24× [5.09, 5.39] | 1.30× [1.26, 1.34] | PASS |
| chessops/dests-mixed | 0.745 | 0.137 | 0.078 | 5.38× [4.94, 5.85] | 9.75× [9.23, 10.31] | 1.81× [1.71, 1.92] | PASS |
| chessops/context | 0.850 | 0.229 | 0.236 | 3.43× [2.88, 4.07] | 3.51× [3.24, 3.80] | 1.02× [0.92, 1.14] | PASS |
| chessops/context-dests | 0.172 | 0.133 | 0.078 | 1.29× [1.27, 1.31] | 2.18× [2.10, 2.26] | 1.69× [1.63, 1.76] | PASS |
| chessops/all-dests | 4.946 | 2.220 | 1.431 | 2.32× [2.15, 2.50] | 3.55× [3.39, 3.71] | 1.53× [1.46, 1.61] | PASS |
| chessops/fresh-mixed-dests | 5.083 | 3.384 | 1.138 | 1.52× [1.48, 1.56] | 4.39× [4.24, 4.55] | 2.89× [2.79, 3.00] | PASS |
| chessops/fresh-mixed-all-dests | 9.455 | 6.596 | 2.473 | 1.43× [1.39, 1.47] | 3.83× [3.76, 3.90] | 2.68× [2.61, 2.74] | PASS |
| chessops/fresh-context | 5.097 | 3.544 | 1.344 | 1.42× [1.39, 1.46] | 3.84× [3.69, 4.00] | 2.70× [2.54, 2.86] | PASS |
| chessops/dests-after-play | 1.927 | 1.312 | 0.784 | 1.48× [1.46, 1.50] | 2.44× [2.36, 2.52] | 1.65× [1.60, 1.71] | PASS |
| chessops/perft-d2 | 88.283 | 17.519 | 17.139 | 5.01× [4.95, 5.08] | 5.13× [5.06, 5.20] | 1.02× [1.01, 1.04] | PASS |
| chessops/has-dests | 1.495 | 0.481 | 0.459 | 3.09× [3.00, 3.18] | 3.25× [3.16, 3.33] | 1.05× [1.02, 1.09] | PASS |
| chessops/is-legal | 0.668 | 0.052 | 0.060 | 12.81× [11.99, 13.69] | 10.14× [8.24, 12.49] | 0.79× [0.65, 0.97] | PASS |
| chessops/clone | 0.248 | 0.163 | 0.384 | 1.53× [1.49, 1.56] | 0.62× [0.56, 0.70] | 0.41× [0.37, 0.46] | PASS |
| chessops/san-render | 1.692 | 0.651 | 0.507 | 2.60× [2.47, 2.74] | 3.30× [3.03, 3.60] | 1.27× [1.19, 1.36] | PASS |
| chessops/san-parse | 0.882 | 0.196 | 0.167 | 4.43× [4.35, 4.52] | 5.27× [5.12, 5.42] | 1.19× [1.15, 1.23] | PASS |
| chessops/checked-replay | 10.923 | 6.618 | 2.605 | 1.63× [1.59, 1.67] | 4.16× [4.04, 4.28] | 2.55× [2.46, 2.65] | PASS |
| chessops/set-size | 0.031 | 0.031 | 0.025 | 1.02× [1.00, 1.03] | 1.21× [1.16, 1.26] | 1.19× [1.14, 1.25] | PASS |
| chessops/set-rbit | 0.047 | 0.042 | N/A | 1.10× [1.08, 1.12] | N/A | N/A | PASS |
| chessops/set-minus | 0.041 | 0.041 | N/A | 0.99× [0.96, 1.03] | N/A | N/A | PASS |
| chessops/set-reversed | 1.081 | 1.167 | 0.184 | 0.93× [0.91, 0.94] | 5.84× [5.67, 6.02] | 6.30× [6.16, 6.43] | PASS |

### chess.js@1.4.0 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessjs/cold-first-san-list | 9.757 | 21.460 | 20.824 | 0.45× [0.45, 0.46] | 0.47× [0.46, 0.47] | 1.03× [1.02, 1.05] | PASS |

### chessops@0.15.2 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 10.457 | 17.946 | 20.101 | 0.59× [0.57, 0.61] | 0.53× [0.51, 0.54] | 0.89× [0.88, 0.90] | PASS |

### chessops@0.15.1 — cold (ms/first use)

| Workload | Ref | Adapter | Native | Adapter/ref | Native/ref | Native/adapter | Parity |
|---|---:|---:|---:|---|---|---|---|
| chessops/cold-first-all-dests | 10.863 | 17.807 | 19.800 | 0.62× [0.60, 0.63] | 0.55× [0.53, 0.57] | 0.89× [0.87, 0.91] | PASS |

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
- **chessops/set-reversed:** Public native toArrayDescending; same complete independently owned descending numeric array

All raw samples, iteration counts, CPU and memory evidence, exact digest, configuration and result are in the artifact files and aggregate JSON. No universal fastest claim.
