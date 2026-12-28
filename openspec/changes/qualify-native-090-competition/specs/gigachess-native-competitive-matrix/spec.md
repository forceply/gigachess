## ADDED Requirements
### Requirement: Native performance evidence SHALL use released packages and matched outputs
Reference packages and native GigaChess SHALL be pinned by version and
archive integrity. Benchmark arms SHALL produce equivalent complete
logical outputs on declared common chess rules; unsupported functionality
SHALL be separately scoped and no unverified runtime source copied.

#### Scenario: Run common native queries
- **WHEN** measuring FEN, SAN, legal move or destination, replay, state/projection or perft
- **THEN** each arm returns equivalent full logical output, produces matching parity digests and retains any failing cell.

### Requirement: Qualification SHALL preserve reproducible measurements
The harness SHALL record raw repeated paired samples, process memory,
separate cold observations, exact package/runtime identity, corpus metadata,
all failures and confidence intervals on declared platform cells.

#### Scenario: Classify performance
- **WHEN** an equivalent cell produces a geometric speedup at least 1.05 and paired 95% lower interval above 1
- **THEN** the cell may be called a demonstrated win limited to that API, workload and runtime
- **AND** ties, losses, unsupported cases and outstanding browser/platform gates remain disclosed.

### Requirement: The released runtime SHALL remain unchanged
This qualification SHALL NOT change native or compatibility runtime code,
publish packages, create tags or merge main.

#### Scenario: Submit evidence
- **WHEN** independent review completes
- **THEN** provide the exact immutable evidence revision to the owner and preserve historical comparison disclosures.
