# Exact integrated v3 independent release disposition

Frozen source commit e0c434768273ac9f776a8bb8214c1286686c06c2, runtime
tree e42845150c1a88b21f24ab16c85e5ca9c24db08b, hosted
[52418029334](https://github.com/forceply/gigachess/actions/runs/52418029334)
all 8/8 completed, six Node environments incl actual hosted macOS ARM,
Chromium and WebKit. Correctness ACCEPT, performance HOLD for bounded
residual calibration, no merge/tag/publication. Six official quick 24/24
and independent Board96/fixture tests, 348 warm and 18 cold standard
matched digest rows, all independent guard output parity and raw ratios
verified. Candidate package metadata remains unpublished 0.9.0 with
148 installed files and no runtime dependencies; SHA256 Unix/Mac/browser
f6a1f9c384ec6cb26b2bf9d7f5b3786cb81803f28bea57f2d2998a57e54198d4,
Windows e47801e413957b7fe8c50d1cd99d60c21810a9635ca5661dea680e7a95826962.
Installed identity and archive SRI checked; OS-specific archive hashes not
equated. Reference archives and package lock pins verified.

## Matched warm scope and magnitude

| Reference | Native wins / configurations | Adapter wins / configurations | Native / own adapter |
|---|---:|---:|---:|
| chess.js 1.4.0 | 54/54 (54 confirmed) | 60/60 (60 confirmed) | 49/54 (31 confirmed) |
| chessops 0.15.1 | 119/132 (118 confirmed) | 141/144 (132 confirmed) | 107/132 (96 confirmed) |
| chessops 0.15.2 | 117/132 (117 confirmed) | 144/144 (136 confirmed) | 110/132 (100 confirmed) |

Actual latest Chessops facade wins all 24 distinct tested warm workflows
on all six configs *nominally*. Eight cells' intervals straddle equality,
none confirmed losses. Native wins 20/22 unique workflows geo-mean,
19/22 on all six configs. Latest native 15 nonwins:
default all6 .109–.504; clone six .262–.971 (Mac inconclusive);
default+dest-count three Linux .549–.877. They are owned construction/copy
costs, not evidence of inferior real-game processing. v2 latest native
119/132, 118 confirmed, facade132/144,123 confirmed. Do not infer a causal
2-cell native regression from separate-host peer ratios. Same-workload
matched direct native vs latest peer 3.159x geometric unique workload
mean (v2 3.204x); facade2.263x matched common support (v2 2.211x);
native/own adapter1.396x (v2 1.449x). Chess.js warm native43.369x and
own facade1.868x. Cold competitor import+first useful remains mostly
slower, latest ops native .540x, facade .596x; no universal fastest claim.

The separate v2 complete developer workflow report is more representative
of real application work, and is not evidence for v3 until rerun exact
selected package. No count of identical OS replicas masquerades as
distinct workflows.

## Candidate source changes and exact old guards

The sole new source features are the safe public full SAN-list projection
and the Chessops reverse iterator. Direct full-list native vs v2
1.066–1.213x, confirmed 5/6 (Node22 broad), Mac1.177 [1.111,1.247].
Origin-specific row instead compares new public safe scratch borrowing
and reentrancy/exception guard to old caller-owned scratch allocated
outside timing. ARM .948 [.931,.964], Win x64 .937 [.924,.951], other
smaller; reject calling that an old API regression. Old API remains
unchanged and exact existing semantics retained. Do not add a benchmark
artificial scratch simply to improve the comparison.

Reverse isolated complete output vs v2 all6 confirmed 1.136–1.190x,
Chromium1.155 [1.146,1.164], WebKit1.088 [1.074,1.103]. Six independent
v2 warm legal count/list, native and Chess.js replay, plain square,
perft (36 cells) no confirmed >=5% adverse. f55 warm package same controls
34/36 nominal wins,30 confirmed, no confirmed adverse. Original full
shared-process native 120 rows vs f55 has 4 material adverse incl
fresh/mixed destinations recurring across earlier v2/f55 qualification,
cannot establish cause from that harness; independent calibration 108
rows shows 2 material adverse, all retained in independent-guards.json.
Full f55 and published adapter raw/isolated controls show losses as well
as gains (not selected claims); exact randomized controls and residual
contexts are separate.

## Residual performance HOLD

- Win x64 latest mixed Chessops default .865 [.853,.877] vs v2,
  A/A .952, B/B .997, both cross pairs .845/.886; genuine signal in
  this context. Locked exact mixed same-workload1.009 inconclusive,
  latest f55 normalized1.093 and raw .976; no source reason established.
  Need independent repeated context comparing same exact v2 and v3.
- Mac latest mixed rbit .931 [.910,.954] vs v2, tight A/A and B/B,
  cross .927/.936; exact reverse-only context .996 [.980,1.013],
  locked mixed1.007. Context-dependent, not global rbit penalty.
  Raw FEN-predecessor f55 Mac default .830 [.733,.940], normalized
  1.024 inconclusive; same setup two contexts must be compared.
- Native owned vs v2 default+dest Node22 .894 [.841,.950], Mac
  .855 [.735,.995], nulls broad; Node22 default+play .929 [.905,.954]
  with B/B1.051, both cross .917/.942. More evidence required.
- ARM raw FEN-predecessor f55 hot-e2 .929 [.921,.938], mixed .946
  [.940,.952], set-size .940 [.936,.943], tight controls, v2 hot mixed
  not material; distinguish previous f55 vs v2 differences from v3.
- Chromium published shared-bundle default+dest-count .838 [.822,.853],
  f55 browser warm has no adverse confirmed. New exact separate-context
  measurement uses same count and independently emitted normalized outputs
  for map/set lanes (not compare raw conventional map timing).
- Cold v2 current root/core mostly sub5% adverse, standalone Chessops
  squareSet.js four Linux/Win .910–.926 (~.06–.13ms absolute), x64 Node24
  fast/index ready .901 [.856,.948]. Existing release/f55 cold/ready
  still improved: all36/36 total and18/18 ready vs actual published;
  f55 total32/36 nominal22 confirmed, no confirmed loss >=5%;
  f55 ready18/18 confirmed. Relative v2 no blanket waiver.
  Separate agent tests bounded source cold initialization improvements
  with total first useful result (not moving cost to first operation).

Exact same-source [independent residual run 52422632110](https://github.com/forceply/gigachess/actions/runs/52422632110)
commit77b3ddd0ae51aa75cc8d2aa24658e672f09cc9d7, five relevant Node
platforms and two browsers, randomized exact duplicate v2/v3 contexts
with two seeds and normalized/lone raw, native owned A/A B/B, browser
separate duplicate v2/v3/published. No runtime change. Wait actual result
before disposition. Calibrated checked SAN bulk additive separately
provisional; no v4 integration until this exact v3 decision. Full raw
archived and hashes verified; no release authorization.
