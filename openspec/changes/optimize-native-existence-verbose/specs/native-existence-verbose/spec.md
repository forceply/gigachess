## ADDED Requirements

### Requirement: Status and SAN fidelity

Any selected optimized legal move existence SHALL reuse the existing authoritative native generator without changing complete count, move order, status or notation results.

#### Scenario: Exceptional move or check evasion
- **WHEN** a position admits only a pinned-piece, check-evasion, promotion, en-passant or Chess960 castling move
- **THEN** existence and complete legal generation agree, and check/mate SAN suffix is exact.

### Requirement: Independent verbose projection

Verbose move lists SHALL retain exact ordered SAN, metadata, pre/post FEN and fresh returned objects regardless of any private reusable scratch board.

#### Scenario: Repeated verbose listing and mutation
- **WHEN** a caller requests a complete or square-filtered move list and mutates a returned verbose object
- **THEN** subsequent lists, position and history remain unchanged and packed history is an independently owned exact move sequence.

### Requirement: Measured selection gate

The qualification SHALL independently measure candidate and original workloads against the exact parent and published package with output parity before timing and disclose rejected variants.

#### Scenario: Adverse original API evidence
- **WHEN** an optimization speeds one workload but causes a confirmed original workload regression
- **THEN** it is not selected without remediation and repeat qualification.
