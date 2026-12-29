# 0.10.0 release candidate qualification

Selected immutable production runtime: e0c434768273ac9f776a8bb8214c1286686c06c2,
tree e42845150c1a88b21f24ab16c85e5ca9c24db08b. Exact source is unchanged
by version stamping. Final package identity requires independent
rehearsal, not inferred from previous archive hashes.

- [Integrated qualification](https://github.com/forceply/gigachess/actions/runs/52418029334), six Node configurations and two browsers, all8 passed with 144/144 official quick gates.
- [Complete audited raw evidence](https://github.com/forceply/gigachess/blob/adf89b09f66dfc39eb61a36ed5d621c77a16f5a7/bench/results/combined-qualification-v3/REVIEW.md).
- [Independent exact v3 residual replay](https://github.com/forceply/gigachess/actions/runs/52422632110), all7 completed including actual Mac runner; prior material mixed default, rbit, native replay timing context signals not stably reproduced.
- [Exact six-platform practical workflow evidence](https://github.com/forceply/gigachess/blob/36da6750651be2fa775a5d8a2a7247a836554a3c/bench/results/combined-qualification-v3/paired-developer-final/REVIEW.md). The v3 source-compiled baseline processes were measured independently against actual pinned peers in the same paired blocks of the later v4 run. Installed v3 archive identity separately qualified. Original five equal-weight warm developer workflows, 256 CC0 games/16,113 plies where relevant, no PGN parser throughput claim. All 30/30 native wins vs each peer and own adapter confirmed.
- Standard warm latest chessops adapter144/144 nominal,136 confirmed; native117/132 nominal117 confirmed. Chess.js adapter60/60 and native54/54 all confirmed. Distinct workload counts and platform replicas not conflated.

Against actual published 0.9.0, 36/36 cold total and 18/18 ready measurements
were confirmed improvements (1.063–1.601×, 1.588–2.184×).
The standalone Chessops SquareSet cold entrypoint is 7–9% slower than
unreleased v2 on four configurations, equivalent to ~0.06–0.13ms absolute
median overhead; still faster than published across measured platforms.
Node24 fast-entry ready time had one isolated adverse v2 signal
(.901 [.856,.948]); do not claim literal no regression versus intermediate
candidates. Direct reverse full-output iteration improved 13.6–19.0%
against v2 on all six Node configs, and 15.5% Chromium/8.8% WebKit.
Owned fresh mutable Board96 construction/cloning remains a measured
tradeoff versus cheaper peer objects; cold import not universally faster.
No copied restricted comparator source, benchmark reference is external.

This document describes the frozen runtime evidence. Release requires
owner disposition of bounded intermediate cold tradeoffs and successful
nonpublishing qualification of the actual version-stamped archive.
