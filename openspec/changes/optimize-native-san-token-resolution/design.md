## Context

Exact parent `f55b55dcef45418a159f2e1523ad1e2af5bbb9d9`. Do not duplicate move generation, modify native cold geometry, or shift work to the caller. The lexical recognizer works from the fixed destination suffix: trim as before, inspect and logically remove suffix punctuation, recognize castling/null spellings, consume promotion, destination, capture marker and optional rank/file hints, then the optional piece. Every character must be consumed, with the same grammar constraints. Reuse unchanged reverse attacks, legality and candidate collection. Explicit out-of-contract malformed SAN is rejected exactly as before, and tolerant capture admission is not changed.

## Qualification

Independent grammar oracle projects the previous accepted spelling regex over ordered legal moves, including exceptional castling/null, en passant, ambiguous, promotion and Chess960 positions, both strict/tolerant modes. `san-origin-parity.mjs` includes the bounded exhaustive grammar matrix. Separate real CC0 fixture generates each SAN from the immutable parent checked legal moves2 replay; compare all outputs and timed sink in separately spawned counterbalanced A1 (parent), A2 (same binary), B (candidate) arms. Use paired log 95% confidence intervals and CPU/wall time; record A/A, both A/B, medians, fixture checksum. Validate actual repeated unique, candidate, diagnostic, replay and render/replay paths. Guard legal list, SAN list and raw FEN; independently run native public API benchmark and existing quick gates against exact released package. A/A variation is disclosed, not used as a silent waiver. Browser parity remains separately exercised.

## Scope

No semantics or API ownership shift, no restricted-source reuse. Unproven and adverse changes are rejected. This change is only the targeted lexical scanner; other optimization candidates remain independent. No automatic publication.
