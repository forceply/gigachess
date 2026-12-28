# Local native SAN token screen — selected for qualification, not release

Exact parent f55b55dcef45418a159f2e1523ad1e2af5bbb9d9. Candidate changes only the native SAN spelling resolver, retaining the same legality gate and diagnostic ordering. No competitor source.

Linux x64 Node v24.13.0, 6 counterbalanced A/A/B fresh-process blocks pinned to one available CPU, 64 repository-pinned CC0 games, 605 sampled positions; fixture SHA-256 2cdbb85089e6055f843211ccc04342cb69ff369c5ec88d375569138a113d4a94. All exact full output digests and timed sinks agree; CPU ratios independently recorded in raw JSON. 853,960 strict/tolerant exact grammar and ordered candidate/diagnostic assertions passed across eight positions including Chess960.

| Workload | Parent A/A | A1/candidate | A2/candidate | Median ms A1 / A2 / B |
|---|---:|---:|---:|---:|
| real-san-unique | 1.005 [0.911, 1.109] | 1.854 [1.630, 2.109] | 1.845 [1.570, 2.168] | 200.24 / 200.21 / 108.07 |
| real-san-candidates | 0.984 [0.876, 1.106] | 1.906 [1.658, 2.191] | 1.937 [1.788, 2.098] | 128.91 / 121.87 / 62.09 |
| real-san-diagnostics | 1.135 [0.896, 1.437] | 2.207 [1.789, 2.724] | 1.945 [1.739, 2.176] | 148.00 / 118.33 / 63.87 |
| real-san-replay | 1.072 [0.981, 1.171] | 1.355 [1.239, 1.481] | 1.264 [1.106, 1.444] | 156.05 / 138.21 / 112.27 |
| real-san-render-replay | 1.050 [0.916, 1.203] | 1.470 [1.308, 1.651] | 1.400 [1.305, 1.502] | 118.91 / 116.98 / 84.88 |
| real-fen-guard | 1.052 [0.965, 1.148] | 1.118 [1.007, 1.241] | 1.062 [1.013, 1.113] | 107.63 / 102.83 / 95.72 |
| real-move-list-guard | 1.089 [0.945, 1.255] | 1.015 [0.911, 1.131] | 0.932 [0.779, 1.114] | 149.36 / 139.78 / 162.11 |
| real-san-list-guard | 1.083 [0.933, 1.257] | 1.050 [0.839, 1.314] | 0.970 [0.864, 1.088] | 213.10 / 209.95 / 213.79 |

Higher ratios are faster, paired log t interval 95%. Unique, all-candidate and diagnostics improved decisively against both independently executed parent arms, as did actual SAN replay and render/replay. FEN is unchanged and no adverse signal; untouched move-list and SAN-list guards remain inconclusive rather than claiming an improvement. All A/A CIs cross 1; no control loss used as a waiver.

Raw: local-aa-b.json SHA-256 1ffc34f7872fcfffc32428baf1918d38be26edc618659c14bc62f76c85da850d.

Hosted qualification and complete original guards required before integration. No merge/tag/publish.
