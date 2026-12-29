# Matched workflow magnitude

Every distinct workload has equal weight. First take geometric mean of paired ratios over the same six configurations, then summarize unique workflows. All comparisons in a common-support group use exactly the native-applicable rows; adapter-only rows reported separately. Percentiles are linear interpolation over workflow geometric means, not confidence intervals or latency quantiles. Raw worst cell is separate; cold is separate. No pool across different peer versions or contracts.

## chess.js@1.4.0

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 9/9 | 9/9 | 54/54 (54 confirmed) | 44.112× | 51.919× | 8.622× | 217.908× | 7.199× | 6.260× |
| common: adapter_vs_reference | 9/9 | 9/9 | 54/54 (54 confirmed) | 23.995× | 16.679× | 6.966× | 81.116× | 4.568× | 3.794× |
| common: native_vs_adapter | 8/9 | 6/9 | 43/54 (35 confirmed) | 1.838× | 1.576× | 0.989× | 4.245× | 0.886× | 0.678× |
| adapter-all: adapter_vs_reference | 10/10 | 10/10 | 60/60 (60 confirmed) | 24.143× | 21.100× | 7.266× | 80.189× | 4.568× | 3.794× |

Native vs adapter categories:
- FEN roundtrip: 1.331× across 2 distinct workflows.
- SAN output and parse: 1.025× across 2 distinct workflows.
- Replay/history and first mutation: 3.617× across 2 distinct workflows.
- Construction/clone: 4.104× across 1 distinct workflows.
- Legality/status/perft: 1.549× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.837×.
- ubuntu-24.04-arm-node-24: 1.839×.
- ubuntu-latest-node-22: 1.663×.
- ubuntu-latest-node-24: 1.786×.
- windows-11-arm-node-24: 1.997×.
- windows-latest-node-24: 1.925×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 1/6 (1 confirmed) | 0.571× | 0.571× | 0.571× | 0.571× | 0.571× | 0.459× |
| common: adapter_vs_reference | 0/1 | 0/1 | 1/6 (1 confirmed) | 0.541× | 0.541× | 0.541× | 0.541× | 0.541× | 0.440× |
| common: native_vs_adapter | 1/1 | 1/1 | 6/6 (4 confirmed) | 1.055× | 1.055× | 1.055× | 1.055× | 1.055× | 1.028× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 1/6 (1 confirmed) | 0.541× | 0.541× | 0.541× | 0.541× | 0.541× | 0.440× |

## chessops@0.15.1

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 20/22 | 19/22 | 120/132 (119 confirmed) | 3.373× | 3.887× | 1.298× | 8.939× | 0.505× | 0.291× |
| common: adapter_vs_reference | 21/22 | 18/22 | 122/132 (116 confirmed) | 2.251× | 1.934× | 1.256× | 5.231× | 0.940× | 0.923× |
| common: native_vs_adapter | 18/22 | 16/22 | 107/132 (99 confirmed) | 1.498× | 1.592× | 0.486× | 3.143× | 0.250× | 0.162× |
| adapter-all: adapter_vs_reference | 23/24 | 18/24 | 132/144 (117 confirmed) | 2.107× | 1.605× | 1.012× | 5.078× | 0.940× | 0.923× |

Native vs adapter categories:
- FEN roundtrip: 3.955× across 2 distinct workflows.
- Construction/clone: 0.338× across 3 distinct workflows.
- Legal destinations/context: 1.978× across 8 distinct workflows.
- Replay/history and first mutation: 2.122× across 2 distinct workflows.
- Legality/status/perft: 0.994× across 3 distinct workflows.
- SAN output and parse: 1.233× across 2 distinct workflows.
- SquareSet primitives: 2.767× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.522×.
- ubuntu-24.04-arm-node-24: 1.595×.
- ubuntu-latest-node-22: 1.430×.
- ubuntu-latest-node-24: 1.466×.
- windows-11-arm-node-24: 1.551×.
- windows-latest-node-24: 1.432×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.567× | 0.567× | 0.567× | 0.567× | 0.567× | 0.534× |
| common: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.636× | 0.636× | 0.636× | 0.636× | 0.636× | 0.595× |
| common: native_vs_adapter | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.891× | 0.891× | 0.891× | 0.891× | 0.891× | 0.874× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.636× | 0.636× | 0.636× | 0.636× | 0.636× | 0.595× |

## chessops@0.15.2

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 20/22 | 19/22 | 119/132 (118 confirmed) | 3.204× | 3.659× | 1.192× | 8.684× | 0.330× | 0.168× |
| common: adapter_vs_reference | 20/22 | 19/22 | 121/132 (118 confirmed) | 2.211× | 1.845× | 1.188× | 4.980× | 0.933× | 0.778× |
| common: native_vs_adapter | 18/22 | 16/22 | 106/132 (100 confirmed) | 1.449× | 1.615× | 0.387× | 2.995× | 0.236× | 0.114× |
| adapter-all: adapter_vs_reference | 22/24 | 20/24 | 132/144 (123 confirmed) | 2.072× | 1.742× | 1.013× | 4.914× | 0.933× | 0.778× |

Native vs adapter categories:
- FEN roundtrip: 3.880× across 2 distinct workflows.
- Construction/clone: 0.270× across 3 distinct workflows.
- Legal destinations/context: 2.016× across 8 distinct workflows.
- Replay/history and first mutation: 2.049× across 2 distinct workflows.
- Legality/status/perft: 0.979× across 3 distinct workflows.
- SAN output and parse: 1.198× across 2 distinct workflows.
- SquareSet primitives: 2.771× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.546×.
- ubuntu-24.04-arm-node-24: 1.472×.
- ubuntu-latest-node-22: 1.351×.
- ubuntu-latest-node-24: 1.312×.
- windows-11-arm-node-24: 1.561×.
- windows-latest-node-24: 1.472×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.541× | 0.541× | 0.541× | 0.541× | 0.541× | 0.498× |
| common: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.604× | 0.604× | 0.604× | 0.604× | 0.604× | 0.557× |
| common: native_vs_adapter | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.895× | 0.895× | 0.895× | 0.895× | 0.895× | 0.880× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.604× | 0.604× | 0.604× | 0.604× | 0.604× | 0.557× |

