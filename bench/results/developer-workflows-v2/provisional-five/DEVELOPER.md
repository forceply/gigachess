# Complete developer workflow results

Exact runtime tree: `7af11d75af608bcd9730a3a86712033f4a9b5049`; 5/6 configurations. **Provisional, incomplete; missing runner(s) not claimed.**

Warm initialized standard chess, CC0 256 games / 16,113 plies; PGN tokenization outside timing. Equal complete logical outputs on every timed block. Paired geometric ratios with 95% intervals. Absolute medians separately; individual latency p50/p95 are median of per-block p50/p95. Process memory snapshots and cumulative per-lane peak RSS, not exact allocation counts.

## chessjs 1.4.0

| Unique workflow | Native/adapter range | Native/reference range | Config wins native/adapter | Config wins native/ref |
|---|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 2.15–2.47× | 20.14–36.16× | 5/5 confirmed | 5/5 confirmed |
| logical-mask-admission-and-processing | 2.84–3.16× | 25.64–40.54× | 5/5 confirmed | 5/5 confirmed |
| real-complete-san-replay | 3.61–4.75× | 78.49–104.60× | 5/5 confirmed | 5/5 confirmed |
| real-convert-and-replay-twice | 4.27–4.96× | 103.19–125.27× | 5/5 confirmed | 5/5 confirmed |
| real-history-navigation-branch | 1.51–1.90× | 23.68–29.68× | 5/5 confirmed | 5/5 confirmed |

### Representative Linux x64 Node24 (absolute measured)

| Workflow | Workflows/s native | adapter | reference | p95 ms native | adapter | reference |
|---|---:|---:|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 21,568 | 8,550 | 629 | 0.115 | 0.328 | 5.052 |
| real-complete-san-replay | 17,417 | 3,524 | 192 | 0.155 | 0.589 | 10.089 |
| real-convert-and-replay-twice | 9,906 | 2,138 | 91 | 0.265 | 1.111 | 20.545 |
| real-history-navigation-branch | 3,925 | 2,150 | 136 | 0.473 | 0.835 | 13.324 |
| logical-mask-admission-and-processing | 28,365 | 8,745 | 755 | 0.084 | 0.333 | 4.705 |

## chessops 0.15.2

| Unique workflow | Native/adapter range | Native/reference range | Config wins native/adapter | Config wins native/ref |
|---|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 2.18–2.27× | 3.15–4.08× | 5/5 confirmed | 5/5 confirmed |
| logical-mask-admission-and-processing | 2.15–2.38× | 4.06–4.67× | 5/5 confirmed | 5/5 confirmed |
| real-complete-san-replay | 1.95–2.13× | 3.08–3.36× | 5/5 confirmed | 5/5 confirmed |
| real-convert-and-replay-twice | 2.51–2.65× | 3.86–4.33× | 5/5 confirmed | 5/5 confirmed |
| real-history-navigation-branch | 2.27–2.72× | 3.17–4.29× | 5/5 confirmed | 5/5 confirmed |

### Representative Linux x64 Node24 (absolute measured)

| Workflow | Workflows/s native | adapter | reference | p95 ms native | adapter | reference |
|---|---:|---:|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 24,321 | 11,015 | 6,107 | 0.095 | 0.183 | 0.417 |
| real-complete-san-replay | 17,616 | 8,746 | 5,888 | 0.139 | 0.271 | 0.397 |
| real-convert-and-replay-twice | 9,966 | 4,102 | 2,779 | 0.220 | 0.553 | 0.859 |
| real-history-navigation-branch | 4,958 | 2,032 | 1,490 | 0.327 | 0.793 | 1.226 |
| logical-mask-admission-and-processing | 27,011 | 13,379 | 6,937 | 0.089 | 0.167 | 0.428 |

