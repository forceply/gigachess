## Why

Published 0.9 has excellent warmed performance but slower cold import than reference packages. Native SAN common-case candidate allocation and redundant FEN rendering/explicit variant admission provide separate measured targets.

## What Changes

- Deterministically initialize ray, between and complete line tables using a shared directional walk with no deferred first-operation work.
- Share exact SAN grammar and legality between scalar unique resolution and all-candidate diagnostic output, avoiding candidate arrays for scalar parsing.
- Preserve raw FEN semantics and provide legal-EP rendering through the same formatter; avoid redundant fresh-board cloning/validation for explicit variant.
- Qualify independent exact outputs and paired parent/release controls on native/browser paths.

## Capabilities

### New Capabilities

- `native-startup-notation`: Equivalence-preserving startup and notation optimization.

### Modified Capabilities

None.

## Impact

Pure TS, API additive only, no dependency or wire changes. Separate candidate from destination projection work. Publication requires independent owner approval.
