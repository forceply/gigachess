# Qualify published GigaChess 0.9.0 native public API competitiveness

## Why
Compatibility-adapter measurements alone do not establish native API
performance. Provide independently reproducible equivalent end-product
comparisons of the actual released pure JS/TS package against two popular
reference packages; reveal both practical wins and gaps.

## What changes
- Pin published GigaChess 0.9.0, chess.js 1.4.0 and chessops 0.15.2 archives,
  record versions/integrity and exact source revision.
- Independently qualify native Board APIs vs black-box reference APIs
  for common, complete logical results on standard chess.
- Retain all matched and failed parity/timing cells, including fresh,
  warm, state transition, startup/memory, and real CC0 game trajectories.
- No runtime changes, merge/tag/publish or universal "fastest" claim.

## Capabilities
### New Capabilities
- `gigachess-native-competitive-matrix`: released-artifact performance evidence.
### Modified Capabilities
None. Native/compatibility contracts remain binding.

## Impact
Benchmark harness, hosted workflow and evidence only. Existing 0.9.0 release
and separate performance proposals remain untouched.
