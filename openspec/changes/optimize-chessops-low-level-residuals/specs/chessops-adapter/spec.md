## ADDED Requirements

### Requirement: Measured low-level adapter optimization

The chessops adapter SHALL retain exact public signed-lo/hi word semantics, modulo 64-bit arithmetic, ownership, and lazy descending generator behavior while evaluating independent performance improvements. Qualification SHALL preserve shared-process results and add duplicate-control isolated-process comparisons. Unsupported claims of improvement or source-level regression SHALL NOT be inferred from an identical-code duplicate arm artifact.

#### Scenario: Equivalent public arithmetic and iteration

- **WHEN** edge or random signed 32-bit words are counted, reversed, subtracted, or traversed
- **THEN** values and order match independent integer oracles and the published reference
- **AND** lazy generator snapshots, early exit and error behavior are preserved.

#### Scenario: Equivalent adapter benchmark controls

- **WHEN** evaluating the selected candidate against the published latest comparator and immutable f55 baseline
- **THEN** exact workload digests and complete timings are retained
- **AND** repeated independent process and same-code duplicate controls discriminate material source changes from shared-process JIT effects
- **AND** any material regression or remaining nonwin is documented rather than hidden.


#### Scenario: Canonical standard-start castling construction

- **WHEN** a fresh standard-start castle configuration is created
- **THEN** every path matches the existing authoritative engine geometry
- **AND** path, rook and rights objects and their nested containers remain independently owned
- **AND** arbitrary setup and Chess960 path derivation continue using the native engine.
