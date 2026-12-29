# Matched workflow magnitude

Every distinct workload has equal weight. First take geometric mean of paired ratios over the same six configurations, then summarize unique workflows. All comparisons in a common-support group use exactly the native-applicable rows; adapter-only rows reported separately. Percentiles are linear interpolation over workflow geometric means, not confidence intervals or latency quantiles. Raw worst cell is separate; cold is separate. No pool across different peer versions or contracts.

## chess.js@1.4.0

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 9/9 | 9/9 | 54/54 (54 confirmed) | 43.812× | 44.664× | 8.426× | 229.586× | 6.637× | 5.941× |
| common: adapter_vs_reference | 9/9 | 9/9 | 54/54 (54 confirmed) | 23.413× | 15.305× | 7.585× | 79.284× | 4.252× | 2.889× |
| common: native_vs_adapter | 9/9 | 5/9 | 48/54 (33 confirmed) | 1.871× | 1.561× | 1.052× | 3.987× | 1.042× | 0.797× |
| adapter-all: adapter_vs_reference | 10/10 | 10/10 | 60/60 (60 confirmed) | 23.575× | 20.192× | 8.002× | 77.655× | 4.252× | 2.889× |

Native vs adapter categories:
- FEN roundtrip: 1.321× across 2 distinct workflows.
- SAN output and parse: 1.078× across 2 distinct workflows.
- Replay/history and first mutation: 3.862× across 2 distinct workflows.
- Construction/clone: 3.689× across 1 distinct workflows.
- Legality/status/perft: 1.588× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.863×.
- ubuntu-24.04-arm-node-24: 1.742×.
- ubuntu-latest-node-22: 1.844×.
- ubuntu-latest-node-24: 1.683×.
- windows-11-arm-node-24: 2.093×.
- windows-latest-node-24: 2.037×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 1/6 (1 confirmed) | 0.583× | 0.583× | 0.583× | 0.583× | 0.583× | 0.451× |
| common: adapter_vs_reference | 0/1 | 0/1 | 1/6 (1 confirmed) | 0.573× | 0.573× | 0.573× | 0.573× | 0.573× | 0.436× |
| common: native_vs_adapter | 1/1 | 0/1 | 5/6 (1 confirmed) | 1.018× | 1.018× | 1.018× | 1.018× | 1.018× | 0.914× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 1/6 (1 confirmed) | 0.573× | 0.573× | 0.573× | 0.573× | 0.573× | 0.436× |

## chessops@0.15.1

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 20/22 | 20/22 | 121/132 (120 confirmed) | 3.307× | 3.803× | 1.360× | 8.683× | 0.482× | 0.217× |
| common: adapter_vs_reference | 22/22 | 20/22 | 130/132 (123 confirmed) | 2.256× | 1.864× | 1.275× | 5.067× | 1.024× | 0.904× |
| common: native_vs_adapter | 17/22 | 16/22 | 105/132 (98 confirmed) | 1.466× | 1.517× | 0.497× | 3.096× | 0.268× | 0.174× |
| adapter-all: adapter_vs_reference | 22/24 | 20/24 | 138/144 (125 confirmed) | 2.107× | 1.657× | 1.044× | 5.005× | 0.986× | 0.874× |

Native vs adapter categories:
- FEN roundtrip: 3.870× across 2 distinct workflows.
- Construction/clone: 0.330× across 3 distinct workflows.
- Legal destinations/context: 1.929× across 8 distinct workflows.
- Replay/history and first mutation: 2.012× across 2 distinct workflows.
- Legality/status/perft: 0.995× across 3 distinct workflows.
- SAN output and parse: 1.313× across 2 distinct workflows.
- SquareSet primitives: 2.530× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.482×.
- ubuntu-24.04-arm-node-24: 1.497×.
- ubuntu-latest-node-22: 1.407×.
- ubuntu-latest-node-24: 1.483×.
- windows-11-arm-node-24: 1.541×.
- windows-latest-node-24: 1.392×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.583× | 0.583× | 0.583× | 0.583× | 0.583× | 0.524× |
| common: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.628× | 0.628× | 0.628× | 0.628× | 0.628× | 0.527× |
| common: native_vs_adapter | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.929× | 0.929× | 0.929× | 0.929× | 0.929× | 0.891× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.628× | 0.628× | 0.628× | 0.628× | 0.628× | 0.527× |

## chessops@0.15.2

### warm

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 20/22 | 19/22 | 117/132 (116 confirmed) | 3.094× | 3.631× | 1.102× | 8.634× | 0.286× | 0.148× |
| common: adapter_vs_reference | 22/22 | 19/22 | 127/132 (120 confirmed) | 2.192× | 1.751× | 1.092× | 5.278× | 1.002× | 0.790× |
| common: native_vs_adapter | 18/22 | 16/22 | 106/132 (99 confirmed) | 1.411× | 1.561× | 0.324× | 3.049× | 0.195× | 0.104× |
| adapter-all: adapter_vs_reference | 24/24 | 19/24 | 137/144 (126 confirmed) | 2.059× | 1.659× | 1.056× | 5.173× | 1.002× | 0.790× |

Native vs adapter categories:
- FEN roundtrip: 3.929× across 2 distinct workflows.
- Construction/clone: 0.220× across 3 distinct workflows.
- Legal destinations/context: 1.998× across 8 distinct workflows.
- Replay/history and first mutation: 2.089× across 2 distinct workflows.
- Legality/status/perft: 0.998× across 3 distinct workflows.
- SAN output and parse: 1.275× across 2 distinct workflows.
- SquareSet primitives: 2.589× across 2 distinct workflows.

Per-platform geometric mean native vs adapter:
- macos-15-node-24: 1.575×.
- ubuntu-24.04-arm-node-24: 1.354×.
- ubuntu-latest-node-22: 1.326×.
- ubuntu-latest-node-24: 1.342×.
- windows-11-arm-node-24: 1.502×.
- windows-latest-node-24: 1.386×.

### cold

| comparison | distinct workflow wins | all-config workflow wins | cells | geometric mean | median | p10 | p90 | worst workflow | worst cell |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| common: native_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.547× | 0.547× | 0.547× | 0.547× | 0.547× | 0.520× |
| common: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.600× | 0.600× | 0.600× | 0.600× | 0.600× | 0.569× |
| common: native_vs_adapter | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.910× | 0.910× | 0.910× | 0.910× | 0.910× | 0.884× |
| adapter-all: adapter_vs_reference | 0/1 | 0/1 | 0/6 (0 confirmed) | 0.600× | 0.600× | 0.600× | 0.600× | 0.600× | 0.569× |

