## Context

Parent 384cdfa is combined destination and SquareSet optimization. Published 0.9 hosted aggregate 52369988091 reports import medians 14.96–27.24ms against chess.js 5.25–7.80 and chessops 9.18–19.20ms. SAN parsing wins six nominal/five conclusive configurations vs chessops; optimization is not a proven correctness or throughput regression.

## Goals / Non-Goals

Improve end-to-first-use and common SAN/FEN paths without changing packed output, public geometry semantics, checks, errors, explicit variants, EP or ownership. No restricted competitor source, no lazy-work shifting and no unmeasured superiority claim.

## Decisions

One directed walk populates interval rays and between masks; existing complete opposite cold rays populate line masks. All pair entries initialized synchronously and unsigned, including same-square singleton ray, empty between and empty complete line. Shared SAN resolver consumes existing normalization/grammar and legality; scalar sentinel rejects zero or multiple candidates without arrays, complete diagnostics still collect all in natural order. Explicit variant uses fresh privately-owned board and preserves rejection of incompatible rights; avoid redundant clone and validate only when changing identity. Legal-EP FEN uses same rendering without split and join; raw native FEN retains stored EP. Exact parent/release comparisons and same runtime checks before any candidate adoption.

## Risks / Trade-offs

JIT inlining, cold module parsing, ambiguity collection and extra method call cost require independent paired guards. Preserve previous implementation if objective benefit is absent or regressions are significant.
