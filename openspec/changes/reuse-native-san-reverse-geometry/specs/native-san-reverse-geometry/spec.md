## ADDED Requirements

### Requirement: Preserve SAN and move legality with internal geometry reuse

The SAN resolver SHALL reuse symmetric reverse non-pawn attack geometry only for candidates certified under unchanged board occupancy and known role. Public move legality and all non-geometric checks SHALL remain unchanged.

#### Scenario: Same legal output from symmetric piece geometry

- **WHEN** a strict or tolerant SAN token identifies a non-pawn origin under current occupancy
- **THEN** the resolver SHALL emit exactly the same ordered legal candidates and unique resolution as independent legality enumeration and prior behavior, including castling, pins and checks.

#### Scenario: Retain forward checks for unproven moves

- **WHEN** a caller uses any public move legality or move admission API, or a pawn SAN token needs direction or EP validation
- **THEN** normal forward geometry and every existing legality rule SHALL still apply.

#### Scenario: Admit only measured complete-workflow improvement

- **WHEN** qualification compares the exact prior checked batch and this candidate
- **THEN** complete actual endpoint, owned conversion plus replay, canonical output, old hot paths and cold/ready outputs SHALL retain parity; material performance regressions SHALL block candidate admission.
