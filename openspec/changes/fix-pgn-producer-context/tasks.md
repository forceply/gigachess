## 1. Writer correctness
- [x] Reproduce the published black-first RAV and closing-brace comment corruption.
- [x] Preserve FEN and recursive replaced-move numbering.
- [x] Share lossless comment formatting between core and chesstree writers; preserve line terminators.
- [x] Add direct and facade exact regression cases, including unrepresentable manual annotation.
## 2. Qualification
- [x] Verify direct self-reparse and independent exact public PgnVault semantic parity.
- [ ] Complete all native platform/Node and normal tests.
- [ ] Compare actual equal-output old/new writer and parser timings; retain raw receipts.
- [ ] Independent owner release decision (no automatic version/tag/publication).
