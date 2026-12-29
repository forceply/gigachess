## ADDED Requirements

### Requirement: Checked SAN endpoint replay
Native batch SAN tokens SHALL be checked by the same legal parser as individual native SAN moves, preserving exact final Board96, checkers, Polyglot and explicit variant.

#### Scenario: Private endpoint and compile
- **WHEN** a finite already-tokenized SAN array is supplied, with optional explicit FEN/variant and AbortSignal
- **THEN** endpoint and compiled independently owned moves2 match checked individual replay exactly, invalid or ambiguous token and cancellation return no partial public result, and existing per-ply observer APIs and PGN ownership do not change.

### Requirement: Equal complete useful output
Batch performance SHALL be compared with previous actual complete endpoint/compile workflows including checked legal admission and output materialization, preserving old individual APIs, canonical SAN and cold/ready evidence.

#### Scenario: Native bulk benefit
- **WHEN** the direct endpoint skips intermediate unobservable hash maintenance
- **THEN** final hash/checker and all old-path correctness and practical workload guards must pass; no claim from count-only or unequal observer output.

