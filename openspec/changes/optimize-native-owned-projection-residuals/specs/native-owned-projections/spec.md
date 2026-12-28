## ADDED Requirements

### Requirement: Native owned square results
Native square iteration and completed array projections SHALL return exact square order and SHALL preserve independent public output ownership without exposing internal mutable state.

#### Scenario: Ascending and descending exact squares
- **WHEN** an arbitrary split32 native mask is iterated and projected
- **THEN** all set bits appear exactly once in requested order, and public complete arrays are independently mutable without changing mask or another output.

### Requirement: Independent Board96 state
Native construction and clone SHALL preserve independent mutable logical state, exact moves2 and wire/hash semantics.

#### Scenario: Independently owned starting position and clone
- **WHEN** a caller creates two canonical start boards or clones an arbitrary validated board
- **THEN** changes to either board, hash completion, castling variant, make/unmake, replay and serialization cannot affect the other board or private templates.

### Requirement: Bounded native performance admission
Native performance variants SHALL be measured using identical useful outputs with independent duplicate controls and exact previously qualified fallback.

#### Scenario: User requested fastest practical native output
- **WHEN** a candidate improves direct construction, clone or completed square projection
- **THEN** the benefit must survive original API and real end-use correctness/performance guards, without skipping actual first mutation/materialization work or disguising remaining competitor losses.
