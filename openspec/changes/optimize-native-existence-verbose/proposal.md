## Why

The consolidated native projection and notation candidate leaves two further bounded allocation/traversal opportunities in status and chess.js-compatible verbose output. Optimize them only if exact full-output parity and original workload performance remain intact.

## What Changes

- Evaluate move existence using the same authoritative native generator, without a duplicate legal engine or weakened status/SAN semantics.
- Eliminate redundant identical pre-move FEN rendering and scratch board cloning in verbose move listings; preserve fresh returned values and move ordering.
- Evaluate direct packed-history projection, preserving independently owned output.
- Qualify each candidate independently against the published package and exact consolidated parent; reject measured adverse material changes rather than waive them.

## Capabilities

### New Capabilities

- `native-existence-verbose`: Bounded status and verbose-projection performance qualification.

### Modified Capabilities

None.

## Impact

Pure native JS/TS runtime; no dependency, wire format, compatibility surface or release change. Independent release review and owner approval remain required.
