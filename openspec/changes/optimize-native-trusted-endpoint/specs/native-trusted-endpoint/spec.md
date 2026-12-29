## ADDED Requirements

### Requirement: Trusted endpoint ordinary specialization
Trusted endpoint Move2 replay SHALL only use the certified ordinary position transition only after deriving exact moving/captured roles and confirming absence of castling rights, promotion, null and en-passant.

#### Scenario: Exact special fallback and final state
- **WHEN** previously trusted legal aligned or unaligned Move2 words are processed with intermediate caches unobservable
- **THEN** ordinary no-rights words match the general transition and all special words use the existing general transition, final FEN, Board96 bytes, Polyglot and checkers remain exact; checked and observer paths are unchanged.

### Requirement: Real endpoint benefit
The trusted-only optimization SHALL be measured against previous identical trusted input/output, including real complete input SAN conversion plus trusted replay, and preserve checked and observable semantics.

#### Scenario: No unfair comparison
- **WHEN** actual trusted endpoint performance is reported
- **THEN** prior legal input admission cost is explicitly accounted for or labeled outside endpoint timing; no peer raw Move2 equivalence claim and all old-path regression controls retained.

