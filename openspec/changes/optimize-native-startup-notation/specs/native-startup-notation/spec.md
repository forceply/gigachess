## ADDED Requirements

### Requirement: Equivalent startup geometry

The runtime SHALL initialize equivalent ray, between and full line geometry synchronously without deferred first-use work.

#### Scenario: Exhaustive square pair geometry
- **WHEN** any two squares are queried immediately after import
- **THEN** all three masks equal the independent directional geometry contract including same-square and unaligned cases.

### Requirement: Exact scalar SAN resolution

Native scalar SAN parsing SHALL use the same admitted syntax and legality as complete ordered candidate diagnostics and reject ambiguous tokens.

#### Scenario: Multiple legal origins
- **WHEN** one SAN token admits two legal origins
- **THEN** scalar parsing returns null while complete diagnostics return both ordered independently owned candidates.

### Requirement: Variant and EP fidelity

FEN operations SHALL preserve explicit variant admission, raw stored EP behavior and the separately requested legal-EP rendering convention.

#### Scenario: Inactive en passant square
- **WHEN** a valid board has an EP square with no legal capture
- **THEN** raw FEN retains the square and legal-EP FEN writes a dash without changing the board.
