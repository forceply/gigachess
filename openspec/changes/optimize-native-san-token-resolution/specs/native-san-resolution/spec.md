## ADDED Requirements

### Requirement: Exact SAN grammar and authoritative resolution

The native SAN recognizer SHALL maintain the existing accepted spelling, strict and tolerant capture policy, invalid/ambiguous diagnostic and ordered candidate results, while using the same authoritative native legality path and moves2 encoding.

#### Scenario: Existing spelling and malformed input
- **WHEN** a caller supplies ordinary, annotated, disambiguated, malformed, promotion, null or castling SAN (including existing numeric castling and whitespace handling)
- **THEN** the unique word, ordered candidate list and strict diagnostic match the previously accepted native contract exactly.

#### Scenario: Exceptional legal positions
- **WHEN** a caller resolves SAN in a check, pinned position, en-passant, ambiguous position or Chess960 start
- **THEN** the same legal candidate order, capture semantics and no-move/ambiguous distinction are preserved.

### Requirement: Evidence-led optimization

A native SAN performance change SHALL be measured against the immutable parent, with same-binary A/A control, actual public entrypoints, full output parity and original warm API guard lanes. No confirmed material regression may be silently accepted.

#### Scenario: Measured improvement and regression guard
- **WHEN** the optimized recognizer is evaluated on the pinned real corpus and supported hosted runtime configurations
- **THEN** separate parsing, diagnostics and actual replay results, exact output digests, timing confidence intervals and unchanged workload guards are retained and the selected changes require independent review.
