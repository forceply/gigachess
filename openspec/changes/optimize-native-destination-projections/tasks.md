## 1 Research
- [x] Reproduce original native destination deficits and profile materialization vs generator.
- [x] Inspect adapter generation cache and cold root/core/fast entry use.
- [x] Isolate adapter SquareSet weak spots; adopt only proven combined-word size optimization; reject default path constants after measurement.
## 2 Native API
- [x] Add independently owned single-origin and caller-owned 128-word all-origin destination projections over existing native generator.
- [x] Independently test packed equivalence, mutation/clone/undo and buffer/ownership boundaries.
## 3 Qualification
- [x] Collect four-arm same-output benchmark with paired CIs and all residual nonwins.
- [ ] Complete full correctness, Board96 and native bench-real gates.
- [ ] Complete public hosted six-configuration native and adapter matrix; preserve old baseline controls and evaluate true regressions.
- [ ] Document scope, startup tradeoffs and bounded performance claims; obtain owner acceptance before publication.
