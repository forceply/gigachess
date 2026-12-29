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
