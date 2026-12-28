## ADDED Requirements
### Requirement: Native destination projection SHALL expose independent unique destination masks
Native-core helpers SHALL provide per-origin unique legal destination masks and
caller-owned full per-origin projection using the existing legal generator,
without changing Board96, moves2, packed move order or existing state APIs.

#### Scenario: Unique targets and castling
- **WHEN** an origin has multiple promotion moves or a legal castle
- **THEN** the masks deduplicate promotion targets and preserve the native original-rook castling-square encoding
- **AND** invalid, empty and enemy origins return zero.

#### Scenario: Output buffer and state ownership
- **WHEN** callers obtain a single returned mask or a full 128-word projection and mutate the returned value, copy, play, unmake or load a board
- **THEN** the board state remains coherent, subsequent results reflect current state, all origin words are overwritten and no internal alias or stale cache escapes.

### Requirement: Destination optimization SHALL be independently qualified
The benchmark SHALL retain equivalent complete output comparisons with
both original-style and efficient published packed controls and black-box
chessops, preserving all existing native and compatibility regressions.

#### Scenario: Determine actual improvement
- **WHEN** a destination workload improves with the new API
- **THEN** the report distinguishes output materialization from core move-generation improvements and discloses all residual nonwins
- **AND** no universal speed claim, automatic merge, tag or publication follows.
