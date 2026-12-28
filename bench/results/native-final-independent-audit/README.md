# Independent qualification snapshot (combined native candidate fdcb461)

Exact runtime candidate: fdcb461ec25208ba5b51588b334a9d2409442111.
Broad [run 52378077180](https://github.com/forceply/gigachess/actions/runs/52378077180):
five Node configurations and Chromium/WebKit green, macOS original
runner cancelled without steps, rerun queued at this snapshot. No Mac
performance/correctness claim yet. Residual calibration-only branch
1ed4f876ab9dff1093071b017867fdde4d0b4710 has identical runtime tree and
[run 52382960940](https://github.com/forceply/gigachess/actions/runs/52382960940)
4/4 green. All JSON/raw pack and lock receipts and benchmark logs are
retained compressed, with uncompressed SHA256 manifest. No publication
authorization.

All five completed Node configurations: 120/120 existing quick gates,
100/100 original native output cells, 290/290 adapter output cells
(34+24 per platform), 25/25 target destination outputs, 90/90 isolated
calibration outputs. Startup/notation and browser startup exact digest
checks; 12 browser adapter parity cells. Independently recomputed the
stored paired CIs/ratios, browser medians, exact pack SRI and lock identity.

## Demonstrated improvements (five completed configurations)
- complete normalized destination products vs chessops: hot e2 3.30–5.46x,
  mixed origin 7.56–10.28x, all origins 4.30–4.94x, fresh origin
  2.64–4.44x and post-move 4.92–8.92x; all 25 conclusive.
  Standalone API is more convenient and far faster than original-style
  materialization, but efficient released manual scratch remains faster
  on several lanes; no claim of a faster underlying packed generator.
- End-to-end cold root 1.085–1.227x, core 1.074–1.233x, fast 1.208–1.484x
  versus released; all 15 conclusive. Same first-use outputs.
- SAN unique 1.245–1.402x, eight-ply replay 1.198–1.303x,
  explicit variant FEN 1.301–1.495x, legal-EP FEN 1.156–1.311x,
  chess.js FEN 1.179–1.303x, all five per lane conclusive.
- Browser startup median improvements Chromium root/core/fast
  1.083/1.216/1.338x and WebKit 1.085/1.068/1.167x. Browser
  loopback decoded bytes modestly higher (+1,226 root/core, +210 fast).
  No real network or universally fastest claim.

## Bounded regression disposition
Broad original-harness strong timing losses did not reproduce in
properly warmed independent process A/A+B/B calibration. Published
SquareSet source and generated module are byte-exact candidate, yet
some original full-import adapter arithmetic timing losses varied
between identical code arms. Residual Windows x64 minus B/A 1.006
[.960,1.054], candidate duplicate C/A1.042 (prior .757); Windows ARM
minus .998 [.984,1.012]. Windows x64 parent perft-d3 B/P .998
[.972,1.025], C/P .988 [.975,1.000], B/P2 1.022; ARM B/A1.001.
Chromium and WebKit independent ESM duplicate context FEN/default
destination/hot destination comparisons show no confirmed material
regression; same-page browser median signals do not reproduce.
Windows x64 fresh destination B/A .974 [.945,1.004] but candidate
duplicate C/A .887, C/B .910 indicates process variation; ARM B/A .987,
C/A1.003. Raw FEN has a small repeated Windows ARM 1% penalty vs
released (B/A .991 [.988,.995], C/A .990 [.987,.994]) and ~2% vs
pre-SAN parent; explicitly disclose/accept this minor tradeoff rather
than falsely claim every single cell improved. All other material
suspect changed-path losses cleared or fell within duplicate-arm
variation. This is a bounded engineering recommendation, not acceptance
of unqualified absolute zero-regression or publication.

Recompute Mac artifact after rerun, then final owner decision. No runtime
changes on evidence branch.
