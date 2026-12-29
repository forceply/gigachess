## ADDED Requirements

### Requirement: Direct native legal SAN list
Public native legalSanMoves(board, from?) SHALL render all legal moves using existing native SAN semantics and exact generator order, including promotions/castling/EP, without exposing its private packed scratch or mutating board.

#### Scenario: Independent ordered SAN projection
- **WHEN** an arbitrary valid native board and optional origin are supplied
- **THEN** the independently owned result equals the exact prior legal word list mapped through toSan, invalid origins return empty, reentrant calls and exceptions cannot corrupt subsequent results.

### Requirement: Equivalent useful output and performance qualification
The new native SAN projection SHALL be measured against prior full SAN composition and actual adapter/reference using identical output semantics. Prior public benchmarks and cold/warm guards remain unchanged; no release without independent full qualification.


#### Scenario: Same complete useful SAN output
- **WHEN** direct and prior native compositions and actual reference and adapter produce equal complete ordered results
- **THEN** paired timings retain output parity, old public source guards and cold/warm evidence before any claim or admission.
