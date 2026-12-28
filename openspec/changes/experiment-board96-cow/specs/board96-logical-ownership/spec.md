## ADDED Requirements

### Requirement: Experimental logical ownership
An internally shared Board96 SHALL retain identical independent mutable public state, byte and hash semantics.

#### Scenario: Shared backing remains unobservable
- **WHEN** a new board or clone is changed, copied, exported, hash-initialized, explicitly variant-converted, replayed or undone
- **THEN** all other boards and canonical templates remain unchanged and no mutable backing escapes.

### Requirement: Bounded performance disposition
Experimental ownership MUST improve actual comparable native useful workflows without moving material cost to first mutation, cache completion, cold import, perft or replay.

#### Scenario: Genuine practical improvement
- **WHEN** candidate is compared against immutable v2 using duplicate same-binary controls
- **THEN** all parity and broad end-use gates must pass and no confirmed material regression is admissible; otherwise retain v2 unchanged.

