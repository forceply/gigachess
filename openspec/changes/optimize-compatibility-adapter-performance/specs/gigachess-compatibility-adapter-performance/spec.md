## ADDED Requirements

### Requirement: Compatibility performance SHALL be measured on equivalent public contracts
Both documented adapter entry points SHALL be benchmarked against pinned
published chess.js and chessops packages using identical inputs, output
semantics, validation, state tracking and cache lifecycle, covering fresh
and warmed paths and independent native baselines. Unsupported cells SHALL
be explicitly identified; no native-vs-adapter comparison MAY masquerade
as matched compatibility performance.

#### Scenario: Destination queries consume equivalent outputs
- **WHEN** a fresh or repeated position is queried through dests or allDests
- **THEN** origin sets and full destination bitsets/maps including empty own-piece entries match the reference and timing includes construction of the equivalent result
- **AND** cache/context reuse is measured only against the equivalently warmed reference and separately from cold or invalidated state.

#### Scenario: Compare SAN, FEN and history
- **WHEN** chess.js-style APIs load a FEN, play moves, return SAN/verbose history, and undo
- **THEN** both libraries perform equivalent validation and state changes and all documented output fields, order and errors match the applicable contract.

### Requirement: Adapter acceleration SHALL preserve correctness and ownership
Optimization SHALL preserve documented adapter contracts, independent
native engine correctness, split32, zero runtime dependency and portable
Board96/moves2 contracts. Mutable facade objects and contexts SHALL not
permit stale results or expose writable internal buffers.

#### Scenario: Invalidate derived state
- **GIVEN** optimized cached destination or notation data and a mutable facade, clone or supplied context
- **WHEN** a supported mutation occurs or calls interleave across positions
- **THEN** subsequent queries agree with independent uncached results, prior returned values retain their promised ownership, and unrelated objects are not corrupted.

#### Scenario: Edge and variant parity
- **WHEN** the differential suite exercises shared Standard/Chess960 features, legal and pinned EP, castling, promotion, invalid notation, undo and terminal outcomes
- **THEN** all advertised behavior and shared Board96/moves2/hash fixtures match and unsupported reference features remain clearly scoped.

### Requirement: Adapter optimization SHALL not degrade native product quality
The candidate SHALL meet existing native benchmark and correctness gates
against exact published 0.8.0 and any later selected baseline, with no
confirmed native or adapter regression. It SHALL not impose mandatory
adapter state, new runtime dependencies or WASM on native callers.

#### Scenario: Native performance and API remain protected
- **WHEN** the selected adapter changes are included in the release candidate
- **THEN** native tests and existing 24 workload gates remain green, and representative perft, replay, movegen, memory, cold-start and package comparisons show no confirmed regression
- **AND** inconclusive comparisons are calibrated and rerun rather than counted as improvement.

### Requirement: Competitive claims SHALL be bounded and independently qualified
The release candidate SHALL maximize conclusive equivalent-work adapter wins
without compromising correctness; the chessops destination-count deficit
SHALL be investigated and improved with evidence. Each claim SHALL identify
exact package/platform/API/workload and uncertainty, retain all raw positive
and negative cells, and pass independent review. Unavoidable real tradeoffs
or unavailable qualification cells SHALL receive explicit owner disposition.

#### Scenario: Determine a competitive win
- **GIVEN** at least nine paired interleaved rounds with equivalent output and frozen comparison settings
- **WHEN** the geometric speedup is at least 1.05 and its paired 95% lower confidence bound exceeds parity
- **THEN** the cell is a conclusive win; all other cells are reported as nonwins or inconclusive, without a universal fastest claim.

#### Scenario: Close the program
- **WHEN** a consolidated candidate has passed correctness, compatibility, provenance, native safeguards and independent packaged-artifact review on the documented platform matrix
- **THEN** its evidence, residual limits and migration notes are submitted for owner acceptance, with no automatic release, merge, tag or publication.
