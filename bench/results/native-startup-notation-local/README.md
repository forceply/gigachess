# Local startup and notation paired screening

Parent: 384cdfa945c8807d2060da83f5e6728300d18a42; independently installed published 0.9.0; Linux x64 Node 24.13.0. Nine counterbalanced separate-process warm trials; twelve cold trials per root/core/fast entry. Cold end-to-first result includes two validated boards, FEN, legal lists and SAN parsing (process spawn excluded); warm digest and timed sink are exact across all three arms. See raw JSON, not marketing claims; positive ratio means faster.

V1 (74f1ea0) reduced scalar allocations and startup but full candidate SAN collection regressed against parent (0.943, CI 0.912–0.975). V2 preserves scalar return and creates a candidate array only upon second legal origin, retaining complete ordered diagnostics. V2 local results (ratio versus parent, log-paired CI):

| Lane | Ratio | Interval |
|---|---:|---:|
| root cold total | 1.131 | 1.055–1.212 |
| core cold total | 1.172 | 1.057–1.301 |
| fast cold total | 1.220 | 1.166–1.277 |
| scalar SAN | 1.495 | 1.357–1.648 |
| SAN candidates | 1.154 | 0.999–1.334 |
| SAN replay 8 | 1.324 | 1.243–1.410 |
| explicit variant FEN | 1.258 | 1.169–1.355 |
| raw FEN | 0.988 | 0.928–1.052 |
| legal EP FEN | 1.289 | 1.241–1.339 |
| chessjs FEN | 1.247 | 1.180–1.318 |
| legal move list | 0.957 | 0.870–1.053 |
| perft d3 | 0.862 | 0.653–1.139 |

V2 cold root/core/fast medians 25.522/23.037/11.429 ms against parent 28.433/26.156/14.215 ms. No work shifted to first operation. V1 perft d3 vs parent 0.994 (0.949–1.041); V2 control is numerically adverse but inconclusive and noisy, not waived. V2 diagnostics vs published 1.130 (1.067–1.196). Require hosted broader guard before consolidation. Focused independent 4,096 geometry pairs and 47,042 SAN/FEN/variant assertions pass. No new dependencies or third-party code. Both screening receipts retained. No release.
