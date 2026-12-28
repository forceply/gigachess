## ADDED Requirements

### Requirement: FEN active castling geometry inference
Plain FEN variant inference SHALL consider only active castling rights when detecting Chess960. Explicit variant identity SHALL remain authoritative subject to active geometry validation.

#### Scenario: Orthodox active rights with inactive king moved
- **WHEN** the active rights use orthodox king and rook squares and an inactive king has moved
- **THEN** the inferred variant is standard and normal castling uses existing moves2 and SAN encoding.

#### Scenario: Nonorthodox or absent active rights
- **WHEN** an active right uses nonorthodox geometry
- **THEN** infer Chess960 and reject explicit standard for incompatible active geometry.
- **WHEN** no nonorthodox active rights remain
- **THEN** plain FEN infers standard and explicit Chess960 can retain identity.

#### Scenario: Independent representations
- **WHEN** logically equal playable states are admitted with standard and explicit Chess960 identity where both are valid
- **THEN** the existing Board96 flag alone distinguishes the binary state and the Polyglot position hash remains unchanged.
