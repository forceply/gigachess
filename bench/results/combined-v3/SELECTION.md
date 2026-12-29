# Provisional combined v3 qualification

This is not a release approval. The frozen v2 candidate is
1c1de0a900d13a159f0bd9b4f3c0411bec8480c4. Two narrowly selected runtime
changes only are staged, with exact source diff identities checked:

- 35c55324f1c40b35e29439962c3de23bfd1e4a57: public Chessops-compatible
  lazy descending iterator. Its exact package run
  [52414061249](https://github.com/forceply/gigachess/actions/runs/52414061249)
  passed five runtime configurations; macOS allocation was cancelled
  without execution and its failed-only retry remains queued. This is an
  explicit unresolved component gate, not a waiver. Five completed
  configurations show nominal 13–18% gains vs v2; four have statistically
  supported latest-reference wins, Windows ARM64 latest-reference interval
  overlaps parity. Locked comparison gains all five. Previous exploratory
  versions are not admitted. Evidence:
  [candidate residual qualification](https://github.com/forceply/gigachess/tree/d37cbff/bench/results/v2-adapter-residual).
- 97bc77a42310322172a3a7a865caf0879f9b57d4: independently owned native SAN
  arrays, same full SAN output; complete native direct output 1.137–1.217x
  vs earlier full legacy path, ARM64 confirmed, x64 intervals broad.
  Repeat x64 core startup total still 0.965x [0.938,0.993] versus v2; this
  modest slowdown is disclosed and requires final cold qualification.
  [Immutable receipts](https://github.com/forceply/gigachess/blob/f91e827302f24fe57d3c0baf99c34382adc9d816/bench/results/native-san-list-52413391612/REVIEW.md).

Final candidate source tree: e42845150c1a88b21f24ab16c85e5ca9c24db08b.
No speculative packed-number, copy-on-write, FEN or destination changes
are included. Qualification runs all six supported Node configurations
plus Chromium and WebKit with actual packed candidate, actual registry
reference archives, exact v2/f55 controls, independent duplicate processes,
full equal-output parity, native/compatibility workloads, cold ready/RSS,
and corrected legacy quick gates. Browser reverse guards additionally use
five independent page contexts and test the documented iterable protocol.
Raw findings and confidence intervals, including adverse or inconclusive
cells, must be reviewed before release; green workflow execution alone
does not mean universal performance superiority.
