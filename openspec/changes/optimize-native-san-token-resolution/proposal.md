## Why

The native unique SAN resolver already avoids candidate-list allocation; its normal path still creates regular-expression match/capture objects and normalizes strings using separate replacements. Repeated SAN ingestion, replay and interactive notation diagnostics deserve independent measurement without changing rule semantics or API contracts.

## What Changes

- Parse the existing SAN grammar with bounded scalar character inspection, retaining trim, arbitrary trailing `!?+#`, upper-case piece/promotion tokens, optional explicit origin, strict/tolerant capture, mixed letter-O/zero castling and null spellings.
- Keep the same reverse-origin and authoritative legal move gate, ordered ambiguity diagnostics and moves2 representation.
- Independently compare exact parent A/A/B runs, real pinned CC0 corpus parsing and replay, all native/adapter correctness and original warmed guard lanes on six configurations; retain exact released 0.9 comparison.

## Capabilities

### New Capabilities

- `native-san-resolution`: Allocation-reduced SAN spelling and unique/candidate diagnostic resolution.

## Impact

No public API, Board96/moves2, move ordering, dependency, wire format or licensing changes. Selection requires exact parity and demonstrated improvement without a confirmed native or adapter regression; publication is separately owner-gated.
