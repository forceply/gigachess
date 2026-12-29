# Independent complete-output screen disposition

2026-12-29. All comparisons below against exact v2 owned typed backing
`1c1de0a900d13a159f0bd9b4f3c0411bec8480c4`, source
`7af11d75af608bcd9730a3a86712033f4a9b5049`.
Raw Actions artifacts immutable at linked runs; manifests hash every downloaded member.
Recompute with bench/report-native-batch-and-packed-screen.py; ratios are paired
geometric times (baseline/candidate), duplicate arm geometric per block, 95% t interval.
Cold and ready memory are process snapshot RSS, not allocations. Timed CPU medians
and ratios separately retained where available. All timed output digests verified.
No publication or source admission implied by hosted correctness success.

## Checked SAN endpoint and owned Move2 compilation — PROVISIONAL

Source `2bd9c0d6ed15defd2ad5a267ed44076c454ec8f4`,
tree `9c1176b063b89a72ae065fea98a786adb51dd9b0`.
[Run 52418704101](https://github.com/forceply/gigachess/actions/runs/52418704101)
5/5, 256 CC0 games/16,113 plies Node, 64/4,091 browser. Full
correctness and fixture vectors passed. Endpoint-only checked SAN token replay
(no observable per-ply contract) and owned Move2 compile with second checked replay,
not PGN parsing or canonical SAN render. Preserve legacy outputs separately.

| Lane | Linux x64 Node22 | Linux x64 Node24 | Linux ARM64 Node24 |
|---|---:|---:|---:|
| Endpoint | 1.045 [1.004,1.087] | 1.119 [.940,1.332] | 1.132 [.957,1.340] |
| Compile + second checked replay | 1.070 [1.036,1.106] | 1.107 [.970,1.262] | 1.107 [1.001,1.223] |
| Legacy endpoint | 1.071 [.951,1.207] | 1.010 [.899,1.134] | 1.057 [.952,1.174] |
| Canonical output + checked replay | 1.008 [.965,1.052] | .951 [.862,1.049] | .990 [.893,1.097] |

Native endpoint 3.36–3.86x actual chessops and 93.93–120.32x
actual chess.js; owned compile+replay 3.47–3.69x chessops and 136.0–157.08x
chess.js, matched endpoint output/digest. Own adapters 2.35–2.69x endpoint
and 2.50–2.62x compile replay (chessops), 4.15–5.14x and 5.18–5.47x (Chess.js).
These are three selected workloads across Linux, not a new universal claim.
ARM old Chess.js replay .966 [.941,.991], x64 Node24 square iteration
.971 [.951,.991], below 5% material threshold with small adverse signal disclosed.
x64 Node24 cold root .959 [.919,1.001] (inconclusive), ready .986 [.962,1.012].
RSS within .2% across all cold arms. Browser endpoint 1.059 Chromium, 1.098 WebKit,
compile+checked replay 1.036/1.064, but insufficient timer floor in some
stage rows including zero WebKit FEN, invalid. Calibrated independent repeat
[52420561992](https://github.com/forceply/gigachess/actions/runs/52420561992)
same runtime, faster arm target >=35ms, all old/cold guards repeated. No admission
before repeat and integrated v3 successor certification.

## Trusted Move2 narrow transition — REJECT

Source `1781edfc548949bdf5d873fe89413a5fc9f5d3e0`,
tree `144a7b3287ebcf85768a178991090e9fd27762da`.
[52419226534](https://github.com/forceply/gigachess/actions/runs/52419226534)
5/5 correctness, 440 new fixture variants. Chromium trusted endpoint
1.086 [1.067,1.105], WebKit 1.143 [1.125,1.161] significant.
Node22 conversion-inclusive trusted replay .937 [.895,.980], baseline null
1.082 significant but candidate and both duplicates similarly adverse;
ARM .926 [.833,1.031], x64 Node24 .958 [.872,1.052].
Node24 trusted endpoint .926 nominal, ARM .936 nominal, no Node confirmed
gain. Worse x64 Node24 root cold .908 [.851,.969], ready .940 [.904,.977],
core cold .921 [.865,.981], RSS unchanged. Not a defensible cross-platform
default improvement. Keep baseline source. No engine sniff.

## Packed Number backing signed and signed-transfer — REJECT

[Calibrated stage repeat 52419320280](https://github.com/forceply/gigachess/actions/runs/52419320280)
2/2, same signed/transfer source as earlier screens; independent six browser
contexts, all real output digests equal. Transfer WebKit trusted Move2
.855 [.839,.872] relative v2, signed .852 [.828,.877]; clean A/A null .985.
Transfer word-play .878 [.857,.900], signed .936 [.909,.964]. Pure FEN now
valid nonzero, .929 inconclusive. Complete SAN endpoint .972 inconclusive
on WebKit, .969 significant on Chromium but duplicate skew; Chromium
canonical conversion+checked replay .960 [.941,.979], signed .966 [.948,.985].
Chromium history 1.658 [1.600,1.719] meaningful; WebKit 1.054 inconclusive.
Previous exact retained-state, cold and real workflow evidence remains linked at
https://github.com/forceply/gigachess/blob/7ccb9522be02233e63f3e904538c9b21a5b871d4/bench/results/signed-transfer-and-replay-stage/REVIEW.md.
The constructor/clone gains are genuine but not sufficient to justify a
confirmed Safari real Move2 regression. No source admission.

### Calibrated exact batch repeat: provisional integration ACCEPT (not release)

[52420561992](https://github.com/forceply/gigachess/actions/runs/52420561992)
5/5, evidence commit 8d26b2b9b63cd71edd1c962581e6a45aad27fc94, identical
runtime tree9c1176b. All output digest and raw hashes verified.

| Complete lane | Linux x64 Node22 | Linux x64 Node24 | Linux ARM64 Node24 |
|---|---:|---:|---:|
| Endpoint wall | .961 [.849,1.087] | 1.065 [.872,1.300] | 1.142 [.965,1.353] |
| Endpoint CPU | .930 [.779,1.111] | 1.089 [1.031,1.150] | 1.091 [1.046,1.139] |
| Compile + checked replay wall | 1.017 [.918,1.128] | 1.065 [.953,1.189] | 1.113 [.996,1.243] |
| Compile + checked replay CPU | .967 [.843,1.109] | 1.042 [.956,1.135] | 1.088 [1.049,1.128] |
| Legacy endpoint wall | 1.014 [.988,1.041] | 1.072 [.959,1.197] | 1.019 [.910,1.141] |
| Canonical + checked replay wall | .967 [.938,.998] | 1.006 [.894,1.131] | .979 [.885,1.083] |

Chromium real endpoint 1.055 [1.050,1.061], WebKit 1.054 [1.021,1.088];
compile+second checked replay 1.041 [1.031,1.051] and 1.033 [1.000,1.067].
All samples nonzero, calibrated up to 65,536 repetitions; pure FEN neutral
inconclusive. Chrome legacy endpoint .972 [.956,.988], canonical checked
.966 [.958,.973] (B/B null 1.064), other old lanes no material confirmed loss.
Node22 canonical output old lane ~3.3% slower wall, CPU neutral; peak RSS
83.59→87.63MiB (+4.8%), while new endpoint peak73.59→73.16MiB and compile
82.22→81.58MiB. Node24 cold root .971 [.948,.994] (~2.9% adverse), ready
.984 inconclusive; all other old hot/cold/ready guards lack confirmed ≥5% loss.
ARM endpoint p95 .106→.090ms and peak79.73→78.99MiB, compile p95 .148→.137 and
peak88.80→87.06MiB. Retained memory snapshots and absolute timing in raw archive.

Decision: recommend **provisional** integration only after exact v3 disposition,
with full integrated six-platform and two-browser correctness, raw matched
developer endpoints and standard old guards. Existing published contracts
remain unchanged; no claim of speedup on every workload/runtime and no silent
waiver of smaller observed adverse cells. A separate certified reverse-SAN
geometry experiment (e4c2322c6b11e2a6c581c094fa58b35fb30931f9,
[52421035031](https://github.com/forceply/gigachess/actions/runs/52421035031))
compares against this exact batch source; it is not yet admitted.

### Certified reverse geometry initial implementation — HOLD, not admitted

[52421035031](https://github.com/forceply/gigachess/actions/runs/52421035031)
5/5 passed, actual baseline exact checked-batch tree9c1176b, source e4c2322
tree71a65ab. Local 1,228,424 non-pawn prior and independent generation
queries, 208,404 pawn and 853,960 grammar, 104 batch cases passed.
Actual calibrated browser prepared positions parser +5.0% Chromium/+18.1%
WebKit (1.181 [1.133,1.231]); complete bulk endpoint1.073 [1.056,1.090]/
1.056 [1.032,1.080], existing legacy endpoint1.030/1.040 confirmed.
Native synthetic replay1.029–1.042 across Nodes confirmed. But ARM old
Chess.js replay .929 [.904,.956] vs exact batch, x64 Node22 bulk endpoint
.921 wall/.883 CPU inconclusive, ARM bulk .950 inconclusive. No robust
Node complete bulk gain. Do not select the sixth-argument implementation.
One bounded alternative restores exact prior public legal() body and uses
private SAN-only post-geometry gate sharing castling/attacked() rules,
source 5694b4284d020f71385f42a6d3138cf6609cca00,
tree9ffb3f0e234e267168d2eb4db3c0b7782354a15e, same complete local tests.
[52422525564](https://github.com/forceply/gigachess/actions/runs/52422525564)
pending exact batch comparison. No admission unless material gains and
old ARM Chess.js and general warm/cold/browser guard repaired.

### Shape-preserving private SAN-only geometry alternative — REJECT

[52422525564](https://github.com/forceply/gigachess/actions/runs/52422525564)
5/5 correctness green and all timed output parity exact; source5694b42.
Runtime unchanged since local 1.23M independent ordered non-pawn queries,
exact public legal() function restored. Browser confirmed complete
endpoint1.109 [1.088,1.131] Chromium,1.088 [1.065,1.111] WebKit;
legacy1.109/1.076, compile + checked replay1.068/1.056, prepared parser
1.147/1.186. Browser old warm no material adverse. Node complete bulk
wall .974/.989/.997 (x64 22/24/ARM24), CPU .975/.987/1.001; p95
.163→.163/.135→.131/.133→.130ms; peak RSS74.85→74.73/82.32→81.32/
78.87→79.15MiB. No robust Node bulk gain. Legacy Node24 x64 wall
1.111 [1.007,1.227], native synthetic replay1.036–1.049 confirmed.
ARM old Chess.js replay .948 [.917,.979] confirmed 5.2% adverse
(first candidate .929), Node24 .961 [.943,.980]; x64 Node24 ready root
.962 [.933,.991], cold root .958 inconclusive. Existing old regression
not remedied by preserving public function shape. Reject for integrated
default; retain provisional exact checked batch before geometry experiment.
No engine dispatch, no misleading browser-only performance claim.
