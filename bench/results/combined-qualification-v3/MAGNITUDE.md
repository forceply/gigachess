# Matched workflow magnitude

Every distinct workload has equal weight. First take geometric mean of paired ratios over the same six configurations, then summarize unique workflows. All comparisons in a common-support group use exactly the native-applicable rows; adapter-only rows reported separately. Percentiles are linear interpolation over workflow geometric means, not confidence intervals or latency quantiles. Raw worst cell is separate; cold is separate. No pool across different peer versions or contracts.

## chess.js@1.4.0

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 9/9 | 9/9 | 54/54 (54 confirmed) | 43.369× | 46.900× | 8.190× | 221.275× | 6.739× | 5.659× |
| common: adapter_vs_reference | 9/9 | 9/9 | 54/54 (54 confirmed) | 23.222× | 15.325× | 7.038× | 81.323× | 4.450× | 3.513× |
| common: native_vs_adapter | 9/9 | 6/9 | 49/54 (31 confirmed) | 1.868× | 1.515× | 1.035× | 4.121× | 1.019× | 0.897× |
| adapter-all: adapter_vs_reference | 10/10 | 10/10 | 60/60 (60 confirmed) | 23.502× | 20.753× | 7.362× | 79.664× | 4.450× | 3.513× |

Native vs adapter categories:
- FEN roundtrip: 1.345× across 2 distinct workflows.
- SAN output and parse: 1.076× across 2 distinct workflows.
- Replay/history and first mutation: 3.854× across 2 distinct workflows.
- Construction/clone: 3.851× across 1 distinct workflows.
- Legality/status/perft: 1.519× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.908×.
- ubuntu-24.04-arm-node-24: 1.804×.
- ubuntu-latest-node-22: 1.750×.
- ubuntu-latest-node-24: 1.767×.
- windows-11-arm-node-24: 2.058×.
- windows-latest-node-24: 1.937×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 1/6 (1 confirmed) | 0.578× | 0.578× | 0.578× | 0.578× | 0.578× | 0.464× |
| common: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.545× | 0.545× | 0.545× | 0.545× | 0.545× | 0.444× |
| common: native_vs_adapter | 1/1 | 1/1 | 6/6 (4 confirmed) | 1.062× | 1.062× | 1.062× | 1.062× | 1.062× | 1.027× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.545× | 0.545× | 0.545× | 0.545× | 0.545× | 0.444× |

## chessops@0.15.1

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 20/22 | 19/22 | 119/132 (118 confirmed) | 3.333× | 3.685× | 1.254× | 8.881× | 0.484× | 0.282× |
| common: adapter_vs_reference | 22/22 | 20/22 | 130/132 (127 confirmed) | 2.291× | 1.847× | 1.257× | 5.038× | 1.015× | 0.869× |
| common: native_vs_adapter | 18/22 | 16/22 | 107/132 (96 confirmed) | 1.455× | 1.493× | 0.417× | 3.003× | 0.246× | 0.137× |
| adapter-all: adapter_vs_reference | 24/24 | 21/24 | 141/144 (132 confirmed) | 2.142× | 1.655× | 1.046× | 4.978× | 1.014× | 0.869× |

Native vs adapter categories:
- FEN roundtrip: 3.907× across 2 distinct workflows.
- Construction/clone: 0.306× across 3 distinct workflows.
- Legal destinations/context: 1.907× across 8 distinct workflows.
- Replay/history and first mutation: 2.143× across 2 distinct workflows.
- Legality/status/perft: 1.010× across 3 distinct workflows.
- SAN output and parse: 1.235× across 2 distinct workflows.
- SquareSet primitives: 2.630× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.493×.
- ubuntu-24.04-arm-node-24: 1.482×.
- ubuntu-latest-node-22: 1.365×.
- ubuntu-latest-node-24: 1.350×.
- windows-11-arm-node-24: 1.548×.
- windows-latest-node-24: 1.503×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.581× | 0.581× | 0.581× | 0.581× | 0.581× | 0.536× |
| common: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.650× | 0.650× | 0.650× | 0.650× | 0.650× | 0.602× |
| common: native_vs_adapter | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.895× | 0.895× | 0.895× | 0.895× | 0.895× | 0.786× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.650× | 0.650× | 0.650× | 0.650× | 0.650× | 0.602× |

## chessops@0.15.2

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 20/22 | 19/22 | 117/132 (117 confirmed) | 3.159× | 3.617× | 1.092× | 8.524× | 0.277× | 0.109× |
| common: adapter_vs_reference | 22/22 | 22/22 | 132/132 (129 confirmed) | 2.263× | 1.850× | 1.260× | 5.422× | 1.025× | 1.010× |
| common: native_vs_adapter | 18/22 | 17/22 | 110/132 (100 confirmed) | 1.396× | 1.551× | 0.331× | 2.917× | 0.194× | 0.085× |
| adapter-all: adapter_vs_reference | 24/24 | 24/24 | 144/144 (136 confirmed) | 2.117× | 1.780× | 1.047× | 5.309× | 1.013× | 1.003× |

Native vs adapter categories:
- FEN roundtrip: 3.831× across 2 distinct workflows.
- Construction/clone: 0.216× across 3 distinct workflows.
- Legal destinations/context: 1.968× across 8 distinct workflows.
- Replay/history and first mutation: 2.030× across 2 distinct workflows.
- Legality/status/perft: 1.020× across 3 distinct workflows.
- SAN output and parse: 1.243× across 2 distinct workflows.
- SquareSet primitives: 2.608× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.536×.
- ubuntu-24.04-arm-node-24: 1.363×.
- ubuntu-latest-node-22: 1.295×.
- ubuntu-latest-node-24: 1.209×.
- windows-11-arm-node-24: 1.535×.
- windows-latest-node-24: 1.471×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.540× | 0.540× | 0.540× | 0.540× | 0.540× | 0.501× |
| common: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.596× | 0.596× | 0.596× | 0.596× | 0.596× | 0.559× |
| common: native_vs_adapter | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.906× | 0.906× | 0.906× | 0.906× | 0.906× | 0.893× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.596× | 0.596× | 0.596× | 0.596× | 0.596× | 0.559× |

