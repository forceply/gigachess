## ADDED Requirements

### Requirement: Owned exact packed numeric experiment
The experimental private storage SHALL consist of immediately independently owned dense 24 unsigned numeric words, with no state or mutable backing sharing and exact public 96-byte projection and moves2 semantics.

#### Scenario: Complete independent state parity
- **WHEN** arbitrary valid standard/Chess960 boards are cloned, mutated, serialized, imported with unaligned buffers, restored from undo or replayed
- **THEN** all public observations, board bytes, hashes and legality results match the exact v2 baseline, and all sibling states remain independent.

### Requirement: Genuine end-use performance
The alternative storage MUST improve allocation-intensive workflows without materially regressing real first mutation, binary export/admission, replay, perft, SAN, cold startup, old public API or memory.

#### Scenario: Independent cross-engine screen
- **WHEN** V8 Node 22/24 and ARM64, Chromium and WebKit run matched useful-workload duplicate-baseline/candidate screens
- **THEN** preserve raw paired evidence and exact parity, keep compiler diagnostic traces separate, and reject if an end-use regression persists.

