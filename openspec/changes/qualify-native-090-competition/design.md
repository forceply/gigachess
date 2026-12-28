# Design

Source baseline: released v0.9.0
`3a2075257bc8754762f2c95639cba33cd4bcb47c`. Direct tarball
registry SRI identities:
- gigachess@0.9.0: sha512-M6QYmBFTTVZm+1bQH8C7KwMfgK32YpRqYY/SDKbHago7bfbojfli+Lewt27MnQR3n8qZcN5hCSwP6OXqGeLFBQ==
- chess.js@1.4.0: sha512-BBJgrrtKQOzFLonR0l+k64A98NLemPwNsCskwb+29bRwobUa4iTm51E1kwGPbWXAcfdDa18nad6vpPPKPWarqw==
- chessops@0.15.2: sha512-hmszjYaj+ANrWja8NZdo9qEHP/CDMcfsrR6WDHaZ9qYdI+YIeE9HIydt9T/qMS9Sug1QZ3bpGleb+RB7lR8usA==

Use actual installed package exports, not rebuilt source; verify downloaded
archive bytes, installed lockfile and version. Import only public built
modules. Keep GPL oracle in independent benchmark process, no source
adaptation or runtime dependency. Follow AGENTS.md and ADR-021.

Common outputs: complete validated FEN (normalizing legal EP only as all
references do), full sorted legal UCI list including promotion and
standard castling king target, full SAN array, deduplicated origin
destination sets, complete origin map with own pieces including empty,
exact terminal-status booleans, 64-square piece projection, checked SAN
replay final FEN, depth-two perft. Include start, Kiwipete, endgames,
promotion, EP, pins and terminal mixed fixtures, cold construction,
warmed/fresh/post-transition queries. Native binary Board96/moves2,
raw count against a full reference map, native position-only replay vs
history API, Chess960 or unsupported variants do not establish comparable
generic API claims; they may be reported separately as native use-cases
with explicit output scope. Record reference limitations: chess.js SAN
parse/render using public move/undo, no native clone (FEN rebuild), chessops
no undo (branch clone then discard); these are equivalent logical use-cases
not direct identical API primitives. No manufactured winning work.

Real replay uses repository-pinned CC0 benchmark `bench/compact-core/real-256.pgn`
and independent reference extraction outside timed work; checked each SAN,
no timed PGN parsing or corpus I/O. Retain game/ply counts, fixture digest
and complete final FEN parity. Require stable result parity and timed output
checks before accepting timing. Include full 256-game lane; quick 16-game
smoke is not release qualification.

Nine rotating interleaved blocks, three warmups, seeded order randomization,
separate persistent process per arm, same count/input and output shape,
raw wall/CPU/RSS/heap and paired log ratio 95% CI; process peak RSS cumulative
not per-lane exclusive. Measure nine fresh package imports and first valid
start FEN calls per arm separately, record cold independently (not a warmed
claim). Compare identical complete result products, consume result shape
in timed sink and validate exact final result digest outside timed window.
Any parity discrepancy blocks claim in that cell. Conclusive competitive win
only >=1.05x and paired CI lower bound >1.00; no selective omission.
Calibrate sufficient duration and repeat inconclusive/tiny fast lanes on
same platform. Report raw timing uncertainty, not just best median.
Host matrix mirrors adapter qualification six configurations on Linux x64
Node22/24, ARM64 Node24, macOS ARM64 Node24, Windows x64/ARM64 Node24.
Browser qualification is separate: only claim tested Node configurations
until a browser runner and equivalent bundle benchmark are available.

No candidate optimization, no forced migration, no publication action.
Historical UltraChess remains disclosed in existing benchmark evidence,
not in this pure JS/TS primary matrix. Report actual package revisions,
methods and nonwins; no universal fastest claim or claim of output equality
outside exact executed workload. Existing native 24-gate tests and core
correctness evidence remain unchanged.
