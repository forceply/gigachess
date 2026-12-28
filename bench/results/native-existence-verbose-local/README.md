# Bounded existence/verbose experiment screening

Baseline: exact `fdcb461ec25208ba5b51588b334a9d2409442111` plus published 0.9.0 archive SHA-512 `M6QYmBFTTVZm+1bQH8C7KwMfgK32YpRqYY/SDKbHago7bfbojfli+Lewt27MnQR3n8qZcN5hCSwP6OXqGeLFBQ==`. Cloud Linux x64, Node v24.24.0. Fresh processes per arm, nine rotating-order blocks; exact independent output digests and timed sinks across all arms. Isolated guard uses one workload per process and byte-identical parent A/A2. Stage A2/B1 experimental patches preserved as base64 (decode to apply) but not selected as runtime. This is bounded engineering evidence, not a universal marketing claim.

| Trial | Evidence and disposition |
|---|---|
| A1 | Same-generator early-exit mode. Status 2.019×, check suffix 1.396× vs parent; mate replay 0.879× (0.796–0.969), count vs published 0.746× (0.685–0.812). **Rejected.** |
| A2 | Original generator unchanged; king-origin call before full count only if plausible. Status 1.158×, suffix 1.300× vs parent, mate replay neutral in this trial. Combined B1/B2 repeated mixed count regression. **Not selected.** |
| B1 | A2 plus private scratch/shared pre-FEN, filtered origin for both plain and verbose, and pre-sized packed history. Verbose full 1.777×, square 1.333×, but packed history 0.492× (0.431–0.561). **Rejected packed-history change.** |
| B2 | Original packed history restored. Verbose full 1.747×, square 1.345×; repeated adverse mixed native count 0.919× (0.874–0.966), isolated plain-square 0.764× (0.700–0.834). **Rejected existence and plain-square changes.** |
| C | Only verbose branch, shared pre-FEN and private scratch clone/copy; original generator, Board96, packed history and plain-square full list restored. Tested exact outputs and full native guards. **Selected for hosted review.** |

## C direct result

| Lane | vs parent | Paired interval | vs published |
|---|---:|---:|---:|
| Verbose complete list | 1.863 | 1.787–1.942 | 2.005 |
| Verbose single square | 1.381 | 1.313–1.452 | 1.394 |
| Native count | 1.015 | 0.960–1.074 | 0.996 |
| Native legal list | 1.000 | 0.914–1.095 | 1.011 |
| Native origin list | 0.905 | 0.795–1.031 | 0.943 |
| Native status | 1.010 | 0.954–1.070 | 1.032 |
| Native mate replay | 1.085 | 0.964–1.222 | 1.257 |
| Perft d3 | 1.142 | 0.994–1.312 | 1.120 |
| Plain list | 0.994 | 0.966–1.022 | 0.994 |
| Packed history | 1.031 | 0.915–1.162 | 1.032 |

All 12 lanes matched exact normalized DTOs and timed sinks; no conclusive adverse cell in C main matrix. Independent focused status and SAN suffix parity spans 928 positions, 25,189 legal moves and 11 exceptional fixtures in cold/loaded and 64 real games. Verbose output complete and square filtered order, field parity and result-object ownership tested. The C raw/isolated and hosted artifacts are the authority. No release.

## C isolated A/A2 controls

| Lane | A/A2 same binary | C/parent throughput | Paired interval |
|---|---:|---:|---:|
| Native count | 1.048 | 1.039 | 0.971–1.112 |
| Native list | 0.992 | 1.002 | 0.951–1.056 |
| Native SAN replay | 0.989 | 0.975 | 0.926–1.027 |
| Actual chess.js facade replay | 1.013 | 1.019 | 0.964–1.076 |
| Nonverbose single square | 1.087 | 1.046 | 0.840–1.304 |
| Perft d3 | 0.931 | 0.939 | 0.795–1.109 |

All isolated exact digest/sink checks matched; no confirmed adverse C cell. Perft variation falls inside same-binary control. These results supersede B2's confirmed plain-square and mixed count adverse findings, while rejecting those changes rather than waiving a regression. Full-suite and hosted evidence remain mandatory for consolidation.
