# GigaChess 0.9.0 migration

Install `npm install gigachess@0.9.0`. Native Board96 v1 serialization,
canonical 16-bit moves2, standard and Chess960 identities, Polyglot and FIDE
repetition-key contracts are unchanged from 0.8.0. All adapters use one native
Board96 rules engine; no runtime dependency is required.

## Compatibility imports

For documented chess.js APIs, replace `import { Chess } from "chess.js"`
with `import { Chess } from "gigachess/chessjs"`.
For documented chessops APIs, replace the package prefix with
`gigachess/chessops` or its supported subpaths. This is not a claim to implement
all upstream variants, optional APIs, or private internals. The native API is
still preferable for allocation-minimized packed replay and caller-owned buffers.

## Correctness fixes to account for

- `ctx().blockers` now includes either side's single intervening blocker on
  an x-ray from an enemy slider. A stale caller context cannot yield a stale
  current-position destination set; recalculate context when your own code
  uses its fields after mutation.
- `SquareSet.fromRank` now correctly covers upper ranks; `minus64` subtracts
  unsigned low words with borrow propagated to the high word. Rely on the
  corrected result rather than any downstream workaround.
- Mutable `Castles` identity and paths reconcile with native rights after
  play. Returned destination sets/maps are independent values, never a
  writable shared cache. Recompute results after a mutation.

`Chess.default()`, `Chess.fromSetup()`, checked move play and all native factories
retain their documented contracts. Re-run application tests with your pinned
versions before updating. See the [0.8.0 native migration](MIGRATION-v0.8.0.md)
for its analysis and replay API additions. Benchmark evidence and limits:
[compatibility qualification](COMPATIBILITY-ADAPTER-QUALIFICATION.md).
