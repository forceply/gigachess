# Exact v4 complete developer workflows

6/6 configuration coverage, exact source 486c554b458482ebf6d656de14bcb283f7373906. Five primary matched workflows have equal unique weight; extra owned conversion lane reported separately. PGN tokenization and ready table init outside warm timing; full output digests checked. Fresh process startup separately qualified. RSS is cumulative process peak, not allocation count.

## chessjs 1.4.0

| Unique workflow | Native vs reference | Native vs adapter | Native vs exact v3 native | Adapter vs exact v3 adapter |
|---|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 19.003–37.238×; 6/6 confirmed wins | 1.895–2.580×; 6/6 confirmed wins | 0.892–1.033×; 0/6 confirmed wins | 0.980–1.164×; 1/6 confirmed wins |
| logical-mask-admission-and-processing | 26.057–41.046×; 6/6 confirmed wins | 2.909–3.300×; 6/6 confirmed wins | 0.934–1.031×; 0/6 confirmed wins | 0.991–1.050×; 0/6 confirmed wins |
| real-complete-san-replay | 79.353–115.916×; 6/6 confirmed wins | 3.801–5.644×; 6/6 confirmed wins | 0.986–1.127×; 0/6 confirmed wins | 0.976–1.055×; 0/6 confirmed wins |
| real-convert-and-replay-twice | 97.770–128.527×; 6/6 confirmed wins | 3.989–4.814×; 6/6 confirmed wins | 0.998–1.105×; 0/6 confirmed wins | 0.986–1.116×; 1/6 confirmed wins |
| real-convert-owned-moves-replay-twice | 124.170–159.905×; 6/6 confirmed wins | 5.079–5.831×; 6/6 confirmed wins | 1.035–1.094×; 4/6 confirmed wins | 0.932–1.057×; 0/6 confirmed wins |
| real-history-navigation-branch | 23.063–28.851×; 6/6 confirmed wins | 1.544–1.820×; 6/6 confirmed wins | 0.967–1.030×; 0/6 confirmed wins | 0.859–1.003×; 0/6 confirmed wins |

### Representative Linux x64 Node24 absolute medians

| Workflow | Native ops/s | Own adapter | Ref | v3 native | v3 adapter | Native p95 ms | v3 native p95 ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 18,029 | 7,268 | 549 | 17,994 | 6,893 | 0.128 | 0.152 |
| real-complete-san-replay | 13,439 | 2,962 | 156 | 12,926 | 2,901 | 0.193 | 0.202 |
| real-convert-owned-moves-replay-twice | 9,539 | 1,794 | 74 | 9,035 | 1,899 | 0.263 | 0.285 |
| real-convert-and-replay-twice | 7,246 | 1,749 | 73 | 7,021 | 1,748 | 0.351 | 0.356 |
| real-history-navigation-branch | 3,068 | 1,756 | 118 | 3,160 | 1,886 | 0.780 | 0.679 |
| logical-mask-admission-and-processing | 22,869 | 6,889 | 573 | 23,392 | 6,852 | 0.099 | 0.096 |

## chessops 0.15.2

| Unique workflow | Native vs reference | Native vs adapter | Native vs exact v3 native | Adapter vs exact v3 adapter |
|---|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 3.521–3.977×; 6/6 confirmed wins | 2.194–2.364×; 6/6 confirmed wins | 0.785–1.089×; 0/6 confirmed wins | 0.922–1.006×; 0/6 confirmed wins |
| logical-mask-admission-and-processing | 3.503–4.276×; 6/6 confirmed wins | 2.101–2.455×; 6/6 confirmed wins | 0.821–1.141×; 0/6 confirmed wins | 0.861–0.989×; 0/6 confirmed wins |
| real-complete-san-replay | 2.943–3.661×; 6/6 confirmed wins | 2.095–2.371×; 6/6 confirmed wins | 0.958–1.086×; 0/6 confirmed wins | 0.988–1.088×; 0/6 confirmed wins |
| real-convert-and-replay-twice | 3.575–4.174×; 6/6 confirmed wins | 2.386–2.627×; 6/6 confirmed wins | 1.019–1.097×; 0/6 confirmed wins | 0.952–1.027×; 0/6 confirmed wins |
| real-convert-owned-moves-replay-twice | 3.106–3.672×; 6/6 confirmed wins | 2.317–2.792×; 6/6 confirmed wins | 1.038–1.172×; 2/6 confirmed wins | 0.992–1.107×; 0/6 confirmed wins |
| real-history-navigation-branch | 2.830–3.514×; 6/6 confirmed wins | 2.168–2.508×; 6/6 confirmed wins | 0.966–1.178×; 1/6 confirmed wins | 0.991–1.028×; 1/6 confirmed wins |

### Representative Linux x64 Node24 absolute medians

| Workflow | Native ops/s | Own adapter | Ref | v3 native | v3 adapter | Native p95 ms | v3 native p95 ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| interactive-import-dests-play-restore | 19,009 | 8,572 | 4,965 | 18,236 | 8,542 | 0.122 | 0.125 |
| real-complete-san-replay | 14,198 | 6,267 | 4,373 | 13,234 | 6,222 | 0.190 | 0.175 |
| real-convert-owned-moves-replay-twice | 10,099 | 3,741 | 2,941 | 9,307 | 3,702 | 0.235 | 0.265 |
| real-convert-and-replay-twice | 8,002 | 3,165 | 2,145 | 7,317 | 3,127 | 0.290 | 0.305 |
| real-history-navigation-branch | 3,627 | 1,636 | 1,107 | 3,899 | 1,655 | 0.467 | 0.436 |
| logical-mask-admission-and-processing | 23,308 | 10,043 | 5,252 | 23,924 | 10,269 | 0.098 | 0.105 |

