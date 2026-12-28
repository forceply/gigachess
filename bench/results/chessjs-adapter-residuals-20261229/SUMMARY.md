# Chess.js adapter residual optimization, 2026-12-29

Baseline source: `f55b55dcef45418a159f2e1523ad1e2af5bbb9d9`. Selected runtime pending final gate; this receipt is incremental adapter-vs-adapter evidence, not a new published competitor benchmark claim. The reference is the independently installed chess.js 1.4.0 API, used only for behavior/digest parity. No reference code copied; only `src/nativeChess.ts` runtime changed.

## Why optimize

Baseline V8 CPU sampling on the ten matched workflows identified avoidable adapter work. On eight-ply SAN replay GC represented 35.0% of samples; FEN formatting and its legal-EP wrapper represented 17.7%. Constructor + mixed FEN samples included constructor 25.3%, GC 20.8%, FEN formatting/wrapper 15.3%, and Board96 construction 11.4%. Square-SAN spent 19.4% in native move generation and 6.6% in allocating the full legal-move list despite asking for one origin. Verbose-list normalization dominates the matched timed workload; FEN formatting/wrapper still accounted for 15.4%. These CPU profiles are indicative, not precise exclusive costs on an uncontended host.

- Keep Board96 as the only chess rules engine. Use its origin-restricted generator for a square query rather than generate and discard every other move. Lazily reuse one 256-word (512-byte) buffer per queried facade; returned SAN arrays and verbose DTOs remain independently allocated. Snapshot before executing option getters, resolve them before borrowing the buffer, and never expose the buffer.
- Canonical FEN is immutable for a private board snapshot. The validated standard initial setup needs no reformatting; general input FEN still undergoes Board96 parsing and legal-en-passant normalization. Store the canonical FEN and reuse the before/after strings already necessary for history. Update it only alongside successful load, move, undo or transactional moves2 replacement. History and public Board96 access still return independent copies. No global arbitrary-position cache.
- Avoid duplicated square-name conversion. Group related facade metadata in one private record while retaining direct board access for status/perft hot paths. This does not change Board96, Chessops, packaging, native APIs, or error behavior.

## Method

`bench/bench-chessjs-residuals.mjs` contains the exact ten existing unified chess.js lane definitions. For each, a chess.js reference worker and four isolated A/A+B/B workers produce 384 independently normalized results with identical SHA-256 parity. Timed blocks include the same normalized useful result on all four timed workers; each block checks output digest and sink. Nine seeded randomized blocks, separately calibrated per workload to >=45ms where possible, record wall time and process CPU time, plus process memory observations (not isolated peak RSS). The reported A/B ratio is the paired log ratio of the geometric mean of two independent baseline workers and two independent candidate workers; A/A and B/B intervals reveal JIT/host variation. Run with `BASELINE_DIST` and `CANDIDATE_DIST` pointing to independently built dist directories. Final local tests use an x64 shared Debian server and pinned CPU affinity; hosted cross-platform confirmation is still required. Node 22.24.0 and 24.13.0 local runtimes are not the exact older bench-real runner pins; do not treat them as final cross-platform marketing data.

## Iteration selection

V1 cached FEN and origin-filtering, full ownership parity passed, but shared-process timings had questionable control intervals. V2 added only origin scratch and exact initial FEN fast path; isolated Node24 showed square-SAN 2.58x and replay 1.50x, but mixed FEN nominal 0.93x. V3 tried deriving current FEN from history instead of explicit state; rejected for conclusive full SAN and status losses (0.93x, 0.91x). V4 extended private scratch to whole-list generation and reused square names; V5 additionally resolved reentrant option getters before borrowing the buffer. V5 had confirmed square and replay wins on both Node versions, but nominal mixed-FEN loss on both and one CPU-time confidence loss. V6 consolidated all private data (including board) into one record; rejected for a Node24 status regression 0.866x [0.825,0.910] despite major other wins. V7 retains direct board access and groups just metadata; repetition can immediately return false when fewer than two prior positions exist. This is a logically necessary bound independent of benchmark input.

## Selected V7 paired results

Runtime commit `19607b64606a2b917da3138f44fadb722a4099a9`, exact built `nativeChess.js` SHA-256 `b0f287da7251e8d68a54bd42b9f91710a14349ca0f0d15ecb293437a8f87f353` (baseline `b154e01dd4de744216cfd3a8d2265fe28d041996be9b4feaef585bd5f82a1a6c`). Higher is faster; brackets are the paired 95% intervals. Both original complete 10-lane runs have exact independent chess.js output parity and no conclusive material wall-time regression.

| Workload | Node 22 wall | Node 24 wall | Node 24 repeat wall |
|---|---:|---:|---:|
| fen-start | 5.73x [4.52, 7.27] | 3.96x [2.32, 6.75] | — |
| fen-mixed | 1.13x [0.88, 1.47] | 1.09x [0.80, 1.48] | 1.34x [1.08, 1.66] |
| moves-san | 1.20x [1.10, 1.31] | 1.04x [0.92, 1.19] | — |
| moves-verbose | 1.09x [1.03, 1.16] | 1.04x [0.92, 1.16] | — |
| square-san | 2.19x [2.14, 2.25] | 2.73x [2.34, 3.17] | — |
| san-replay | 1.34x [1.00, 1.79] | 0.96x [0.71, 1.29] | 2.53x [1.52, 4.20] |
| history-undo | 1.64x [1.46, 1.85] | 0.89x [0.57, 1.38] | 1.21x [0.72, 2.04] |
| default | 2.72x [2.25, 3.28] | 2.00x [1.31, 3.05] | — |
| status | 0.96x [0.82, 1.12] | 1.03x [0.95, 1.10] | 0.96x [0.70, 1.32] |
| perft-d2 | 0.97x [0.92, 1.02] | 1.06x [0.96, 1.18] | — |

Node24 first-run nominal SAN replay/history losses have wide intervals and are not reproducible in the independent repeat; the repeated replay ratio is 2.53x [1.52,4.20], mixed FEN 1.34x [1.08,1.66]. The repeat history and status remain inconclusive. Controls for constructor/replay lanes are wider (JIT and server noise), so report only direction and conservative measured ranges; no universal speedup guarantee. Both Node versions confirm large constructor + canonical FEN, default construction and origin-SAN wins. Node22 also confirms full SAN, verbose and history-undo gains. Raw wall, CPU, A/A and B/B intervals, per-block ordering and parity digests are in the three JSON receipts.

