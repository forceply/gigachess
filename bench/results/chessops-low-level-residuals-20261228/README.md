# Chessops low-level residual investigation

Base immutable runtime: `f55b55dcef45418a159f2e1523ad1e2af5bbb9d9`. This branch qualifies only the measured low-level adapter changes. The published comparator packages are black-box: chessops 0.15.2 and, for the existing matched matrix, locked 0.15.1; no restricted implementation source was inspected or copied.

## What was measured

- Conventional shared-process 34/24 matched adapter workloads preserved exactly; no favorable cells removed. Latest chessops reference from published 0.15.2.
- Exact identical-code duplicate control under Node v22.24.0 demonstrates JIT arm bias: an independent byte-identical copy of f55 in the **candidate** arm reports rbit64 0.72x and minus64 0.93x versus the other f55 arm. No source difference can explain those ratios. This does not erase the original results; it explains why shared-process arm effects alone cannot justify an optimization or regression finding.
- Supplemental process-isolated public API harness executes the same 384-result parity digest and same calibrated timing loop as the conventional benchmark, with two f55 workers, candidate and published reference. Each worker imports only its selected library. Seeded randomized worker/sampling order and raw sample arrays retained. Setup/parity/digest operations occur outside timing.
- Exploratory per-operation workers also consume each result, on exact legacy 64-word and independent 1,024 mixed density/sparse/dense word sets. These are bounded screening measurements, not replacements for the full workload matrix or universal speed claims. Local CPU affinity 6 of 8, concurrent host load varied. Raw CPU timing and same-code controls retained. Node v22.24.0 binary and pinned native-guard Node v24.19.0 archive verified against official SHA256 manifests, recorded here.

## Source selection

1. Signed split32 nibble population count. Combine both halves while each nibble count is at most eight, then one int32 multiplication. This legitimately reduces arithmetic and avoids materializing unsigned intermediate Numbers. Native popcount untouched. Isolated randomized actual workload size improves in repeated configurations; reference wins/ties vary by engine. The earlier alternative changed rbit timings due shared-process arm effects; independent control is required.
2. Branchless modulo 64-bit subtraction, using the unsigned high-bit borrow generate/propagate formula. Independent BigInt verified. Mixed-word public operation microbenchmark on Node22/24 improves approximately 1.08x/1.11x over f55 and 1.03x/1.02x over chessops in those controlled runs; dense legacy operation is near parity. Retained only if full public matrix remains non-regressing.
3. Standard-start castling path masks named in adapter code, verified exactly against authoritative engine between() for all four initial paths. Every default position retains new independent mutable nested containers and new SquareSet path/rights objects. No dynamic castling rules duplicated. Direct otherwise-identical A/B, same isolated workload, gives Node22 constructor **1.487x [1.418, 1.560]**, actual constructor+occupied.size **1.445x [1.400, 1.491]**, Node24 constructor **1.155x [1.070, 1.246]**, default+dests+size **1.238x [1.134, 1.351]**, occupied count near parity. Clone, checked replay and post-play guards retained.
4. Rejected: redundant Board getter changes (uncertain benefit), all bit-reversal arithmetic rewrites (no independently confirmed material gain), generator state/lookup/nibble-table rewrites (dense adverse results despite some mixed gains), extra sparse count branches, assorted popcount shapes. Original rbit64 and reversed generator code remain unchanged in the selected runtime. No arbitrary cache, new runtime dependency or generator ABI change.

These raw screening receipts include earlier rejected source experiments, clearly separated from the selected final candidate. Ratios >1 indicate faster. Duplicate-control variation and residual losses are disclosed; no "fastest in all workloads" claim.

## Commands

From exact f55 and candidate checkout, build each with the same dependency lock. Install published comparator via exact npm version; use public API only. For conventional latest matrix:
```sh
BASELINE_DIST=/path/to/f55/dist BASELINE_LABEL=f55 CHESSOPS_REFERENCE_DIST=/path/to/chessops-0.15.2/dist COMPAT_PREFIX=chessops/ COMPAT_REPORT=shared.json node bench/bench-compat-adapters.mjs
```
For supplemental independent matrix:
```sh
BASELINE_DIST=/path/to/f55/dist BASELINE_LABEL=f55 CHESSOPS_REFERENCE_DIST=/path/to/chessops-0.15.2/dist COMPAT_PREFIX=chessops/ BLOCKS=12 MINIMUM_MS=40 MAXIMUM_ITERATIONS=4000000 ORDER_SEED=410354 COMPAT_REPORT=isolated.json node bench/bench-compat-adapters-isolated.mjs
```
The explicit diagnostic `COMPAT_EXTRA_CTOR=1` additionally times construction **and** occupied-size together (the original default lane computes occupied-size only in its parity normalizer). Do not pool this diagnostic with conventional cells. The original shared-process evidence remains intact. Non-publishing hosted workflow may be run separately; whole integrated release remains subject to unified qualification.


## Native guard exit caveat
The full pinned Node24.19.0 `bench-real.mjs --quick` report ends explicitly with **24/24 gates passed — all gates met**. The command supervisor reached its timeout just at/after the complete report, so the outer tool did not separately certify process exit 0. All eight suites and all 24 gates are present in the archived raw log. This is evidence of all recorded gates passing, not a claim of a clean supervisor exit. The final integrated hosted qualification must finish normally.

## Selected exact candidate and final repeat
Runtime/test commit `f41117b598f9a30ed2f5b02d30a7e4c7478216e0`, source tree `23dbecf301a6ccad8ab14f828c5bd67b753b6b88`. Source changes limited to signed adapter nibble count, branchless subtract borrow and fresh canonical standard-start castle path masks. Original rbit and reversed generator retained.

Full npm test, Board96 tests, final shared boundaries, destination parity, 1,000,081 signed count cases and 101,331 independent BigInt arithmetic/generator/ownership cases succeeded. Final conventional matched shared process result counts: locked Node24 34/34, latest Node22 and Node24 24/24 each. Final independent latest 24/24 each. Each shared and isolated corresponding 384-result semantic digest matches. Local serial correctness/matrix command exited 0; native quick caveat above. The dedicated hosted workflow is manually dispatchable only; final integrated candidate must run the unified qualification normally.

### Latest reference: exact selected independent process results
Paired geometric ratios (faster >1), full-order then targeted repeat. Node22.24.0 and pinned Node24.19.0, candidate / chessops 0.15.2. These are not pooled across platforms or substituted for the conventional shared-process evidence.

| Workload | Node22 full | Node22 repeat | Node24 full | Node24 repeat |
|---|---:|---:|---:|---:|
| Default constructor | 1.617 | 1.725 | 1.500 | 1.692 |
| Default + dests + size | 7.233 | 8.025 | 7.007 | 6.387 |
| SquareSet.size | 1.046 | 1.074 | 0.989 | 1.023 |
| SquareSet.minus64 | 1.013 | 1.042 | 1.073 | 1.079 |
| SquareSet.rbit64 (unchanged source) | 1.008 | 1.014 | 1.091 | 1.056 |
| SquareSet.reversed (unchanged source) | 0.882 | 0.979 | 0.899 | 0.918 |

Direct final without-vs-with Castle comparison confirms Node24 default constructor 1.281x [1.250,1.314] and default-dests-count 1.393x [1.299,1.494], Node22 ctor 1.270x [1.229,1.312]. Timed constructor+occupied count is a distinct *additional diagnostic*, not the original default lane's timed operation. Same exact Node22 direct size-only contribution is 1.072x [1.062,1.082]. Branchless minus showed repeat mixed-word micro gains (approximately 8–11% vs f55), exact full Node22/24 minus improvements in repeated candidate-vs-baseline results, and remains fully parity checked.

### Retained mixed-context guard: hot e2
A Node22 full final isolated run showed hot-e2 candidate / f55 1.052 but candidate / duplicate-f55 0.914 (null duplicate itself 1.15 vs f55). The targeted repeat showed candidate / f55 0.895 [0.861,0.930] and candidate / duplicate 0.897 [0.862,0.933], despite 27.4x against reference. This possible ~10% relative regression is **not waived**. Individually removing each independent source component on Node22 does not identify a cause: final / without Castle 1.018 [0.967,1.071], final / without count 0.999 [0.982,1.017], final / without branchless minus 1.005 [0.973,1.038] on the hot-e2 lane. Direct removal experiments are compiled scratch variants whose only difference is restoration of the respective f55 implementation. These controls do not prove complete-combination neutrality. Two lone-hot-e2 seeds (no mixed workload prelude) are near f55 parity (0.98 and 0.95) and >31x reference; mixed-order residual therefore remains under review. The final integrated paired qualification must repeat the hot-e2 lane with exact f55 and duplicate controls. Reversed remains a disclosed reference nonwin with unchanged generator. No unconditional claim of all-workload superiority.

**Disposition:** local exact correctness and recorded native quick gates pass. Selected constructor/count/subtraction changes have independently measured benefits. **Conditional candidate for integrated independent review only; no standalone release, merge, tag, or publication approval.** Resolve/assess hot-e2 relative guard in exact integrated candidate. All original failures and rejected screening results remain available.
