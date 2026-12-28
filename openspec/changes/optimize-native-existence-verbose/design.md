## Context

Exact consolidated parent `fdcb461ec25208ba5b51588b334a9d2409442111`. All existing move generation, pinned legality, castling, EP, promotions, Chess960, checks and null-move contracts remain authoritative. No competitor source inspection or copying.

## Goals / Non-Goals

Measure statuses and SAN suffix using one native generator; reuse only private ephemeral scratch values in verbose projection; direct packed history projection. No public ownership/ordering changes, no hidden cache or modified error semantics, no unsafe skip-validation optimization.

## Decisions

Evaluate early-exit generator mode independently from verbose outputs. Reject when same-output original count/list/replay/perft controls regress. King-origin filtering may be a separate experiment only through existing exact generator; no speculative alternate legality. In verbose mode calculate shared pre-FEN once, copy the Board96 into private local scratch before each subsequent move, produce independent strings/objects, preserve prior history. Use existing single-origin list where square filtering is requested and verify output order. Packed history fills an independently owned pre-sized Uint16Array directly. Keep exact candidate source and raw evidence for each selection.

## Risks / Trade-offs

V8 code shape and mixed optimization feedback can alter unrelated native lanes. Use fresh-process counterbalanced trials and independent same-output/native controls; reject adverse measured paths. Hosted multi-platform and full correctness qualification before any consolidation or publication.

## Screening disposition

A1 generator-mode experiment and A2 king-origin experiment are not selected because of repeated mixed legacy count/replay regressions. Packed-history direct fill and plain-square origin filtering likewise failed performance guards. Selected C retains only the verbose branch scratch/pre-FEN optimization; native generator, Board96, packed history, and plain square iteration remain the original paths. See local receipts.
