## ADDED Requirements

### Requirement: Exact consolidated runtime identity
A combined performance candidate SHALL preserve Board96/moves2 and public API semantics and MUST pin each admitted source origin, runtime tree, package archive integrity and installed bytes.

#### Scenario: Provisional independent changes combined
- **WHEN** independently selected changes are applied to the frozen preceding candidate
- **THEN** the new source tree is independently qualified as a new candidate and shall not inherit an individual approval or release permission.

#### Scenario: Actual archive verified
- **WHEN** the candidate package is built and installed into a clean consumer
- **THEN** exact archive integrity, installed runtime files, export mapping, independent ownership and absence of runtime dependencies are verified.

### Requirement: Matched useful-workflow matrix
The candidate SHALL report one stable matched workload row with reference, adapter and native times, parity, paired speedups and uncertainty, explicit non-applicable native operations and separate cold initialization.

#### Scenario: Comparable public outputs
- **WHEN** native and adapter APIs can produce the same useful result
- **THEN** all timed arms materialize the same useful output with complete parity and independent output ownership, while documenting any distinct API guarantees.

#### Scenario: No native equivalent
- **WHEN** a reference-specific primitive or facade-specific DTO has no corresponding native API
- **THEN** the native cell is marked N/A with precise rationale and the adapter/reference comparison remains reported.

### Requirement: Independent release gate
The candidate SHALL pass complete correctness and cross-platform/browser qualification and retain raw evidence, including negative and inconclusive results, before an independent recommendation.

#### Scenario: Adverse paired signal
- **WHEN** a material slowdown is observed against the preceding candidate or released baseline
- **THEN** independent duplicate-control calibration and real-workload impact assessment are required before acceptance or a documented owner scope decision.

#### Scenario: Missing or queued platform
- **WHEN** a required hosted job has not executed
- **THEN** it remains an explicitly outstanding platform and is not recorded as a success.
