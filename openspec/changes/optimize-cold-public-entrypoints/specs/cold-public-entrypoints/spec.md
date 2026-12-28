## ADDED Requirements

### Requirement: Honest native cold and fully-ready startup
The library SHALL measure real fresh-import latency including an actual equivalent useful operation, optionally through explicit fully-ready hash/slider initialization. Optimization MUST NOT trade material warm throughput or exact state for import-only gains.

#### Scenario: Complete a cold operation and preload
- **WHEN** a caller constructs a playable board and obtains a legal move list or applies a checked move
- **THEN** import, first useful result and total SHALL be independently measured and correct
- **AND** explicit preload SHALL return exact hash/Board96 correctness without an HTTP Response or network dependency.

#### Scenario: Canonical default mutation
- **WHEN** a default position or its returned legal destination map is mutated or a caller requests Chess960
- **THEN** generated standard-start-only data SHALL NOT escape into mutable state or change any other position, and native legality, wire identity, exact cache state and variant SHALL remain unchanged.

#### Scenario: Evaluate a build layout alternative
- **WHEN** a packaging experiment improves import but reproducibly regresses warm operations
- **THEN** the candidate SHALL be rejected pending explicit owner disposition rather than promoting import-only timings.
