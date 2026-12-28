# Optimize native destination projections

## Why
Published 0.9.0 qualification lost hot/mixed/all-origin coordinate-output
tasks against chessops 0.15.2. Native single-origin generation itself is
fast; API materialization incurred avoidable packed buffer allocation,
promotion deduplication, string conversion and map construction, while
the chessops compatibility adapter already projects destinations.

## What changes
- Provide native owned split32 unique destination values and caller-owned
  all-origin split32 table without a second chess rules implementation.
- Compare identical complete coordinate sets/maps on four arms:
  released original-style output, released optimized packed scratch
  projection, candidate public masks and independently installed chessops.
- Preserve packed word generation, existing contracts, and Board96/moves2.
- Investigate cold startup using actual exported /core and /fast entry points
  and end-to-end first useful operation, not merely shifting initialization.
- No publish, tag or merge authorized by this change.

## Capabilities
### New Capabilities
- `gigachess-native-destination-projection`: native unique destination masks.
### Modified Capabilities
None; existing public runtime and wire contracts remain binding.

## Impact
Native Board96 additive native-core helpers, tests, qualification harness and documentation.
Adapter micro-optimizations were investigated and deferred after an observed rbit regression; exact released adapter implementation retained. No native state representation change.
