# Experiment with true-private Board96 copy-on-write

## Why
The exact integrated v2 native wins 119/132 comparable latest chessops warm cells. Remaining nonwins are creation and clone of independently mutable Board96. Four eager typed-array copy variants already rejected because no consistent cross-platform gain or real mutation regressions. Test one bounded COW alternative preserving full public logical ownership. No release admission and no public API or ES2020 target change.

## What changes
Conservative true-private shared backing flag, detach before every write including lazy hash/cache, replay captured reference, explicit variant, copyInto/undo. Canonical initial template shares only until mutation; no raw buffer exports. Actual end-use performance and memory after mutation required. Reject if hot or real first-mutation/replay materially worse. Untouched v2 fallback retained.
