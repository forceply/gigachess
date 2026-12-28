# Design

## Authority and baseline
- Published GigaChess 0.8.0 tag `d4d419375a96707a4fff667858e3d9c9fe67ab57`;
  proposal base main `4e83922e07d9a79772f34450b51c49e73728eef6`.
- Reference packages locked by the existing package lock: chess.js **1.4.0**,
  chessops **0.15.1**. Freeze exact package integrity, license, Node/runtime
  version, lockfile and source/packaged revision. If current stable reference
  versions differ, report a second version-pinned matrix for supported common
  APIs rather than silently replacing the baseline.
- Preliminary owner-side smoke supplied for this proposal: Linux x86-64,
  Node 24, seven paired blocks, synthetic fixture, GigaChess 0.8.0:
  chess.js-style FEN 4.54x; eight SAN replay 10.61x; chessops-style FEN 2.00x;
  chessops-style destination count **0.15x** (higher is faster). These are
  provisional motivation, not release evidence; reconstruct exact fixtures,
  call sequence, returned-output checks and timings before citing publicly.
- Read AGENTS.md, ADR-021, shared native replay contract, active Board96
  changes, existing independent benchmark evidence and third-party notices.
  Preserve complete native regression controls including published artifact
  and selected later accepted baseline if another change lands.

## Decisions
1. Profile first; do not presume causes from a ratio. Current main
   `src/chessops/chess.ts` dests() loops over native.legalMoves() and filters
   the origin each call, ignores supplied context; allDests() builds a Map
   including empty own-piece entries. Test origin-targeted generation, a
   generation-scoped per-origin bitset projection and context reuse as
   alternatives against uncached controls. Measure conversion/native bridge,
   board snapshot/invalidation, allocations, history, SAN formatting and
   FEN serialization before optimizing. Cache only if ownership and mutation
   coherence are proven, including direct publicly exposed facade fields,
   mutable boards, stale contexts, clone/copy, play/load/undo/reset/setups,
   promotions, castling, EP and attacks. Returned arrays, sets, maps,
   verbose records and history must retain documented ownership semantics;
   internal buffers must never leak, alias unrelated calls or expose stale
   cached state. Do not replace real output with a count in timed code.
2. Keep native Board96 as the authoritative state and separate facade objects.
   Prefer direct native primitives, cheap projections and demand-specific
   conversion, not parallel rule engines or chessops-specific native layout.
   Native public entry points retain split32, zero runtime deps, pure JS/TS,
   validated wire formats, coherent hashes and explicit variants. Adapters
   must not become a mandatory native hot-path tax. No copying GPL/AGPL-only
   code; chessops is an independently installed black-box oracle; admit
   permissive code only after pinned license/source and notices review,
   with no copying of incompatible transitive material or runtime dependency.
   Record implementation-neutral research, source-admission ledger and
   independent reviewer approval before any borrowed implementation.
3. Freeze a workload inventory and eligibility before optimization. Compare
   each API to the same reference API; each lane produces the complete
   equivalent output, does equal validation and state tracking, and consumes
   results in a digest outside/inside timing consistently. Fresh calls vs
   reused immutable position and supplied context vs freshly computed context
   are separate lanes; legal destination sets deduplicate promotions
   identically, preserve empty map entries and documented rank/file/rook
   origin semantics. Do not compare native packed counts against chessops
   Map output or chess.js SAN arrays; do not compare checked vs trusted, cached
   vs cold, verbose vs simple, FEN load vs parse-only. Use real published
   tarballs/module entry points and fixed state-reset rules. Unsupported
   variants, drops, permissiveness, browser or API differences are explicit
   N/A or documented mismatch; do not invent equivalence or narrow existing
   advertised contracts without owner decision.
4. Benchmark surface:
   - chess.js: constructor/default and arbitrary FEN, load/validate/serialize
     FEN, moves() SAN and verbose, source-square filter, direct SAN/UCI/object
     legal move (only shared contracts), 8-ply and variable-length replay,
     undo/history simple and verbose, reset, status/draw/repetition/terminal
     checks, perft and PGN where shared behavior matches. Include error paths,
     not just valid repeated start states.
   - chessops: parseFen/makeFen and setupPosition/full toSetup, ctx(), dests()
     per square including empty and pinned/king cases, allDests() full Map,
     hasDests/isLegal/kingAttackers, makeSan/parseSan, play, clone, outcome,
     replay, perft and board/squareSet operations where comparable.
   - Native controls: 24 existing bench-real gates, published 0.8.0
     perft/movegen, FEN/SAN, checked/trusted replay/admission, projection
     and positions/events, Board96/moves2, full state/undo, memory/startup.
   Freeze API outcome/return shape/order semantics, failure behavior, setup
   metadata, reset state and explicit variant coverage per cell.
5. Correctness gates: deterministic differential against both reference
   libs for documented standard/Chess960 intersection, native cross-language
   fixtures for Board96/moves2/Polyglot/repetition, all 960 castling fixtures
   as appropriate, pinned/legal EP, promotions, clocks, terminal states,
   SAN ambiguities, malformed FEN/PGN, null handling when supported,
   randomized legal trajectories and undo, mutable setup/context/board/clone
   adversarial cases, stable return shapes/order and independent downstream
   smoke. Preserve documented differences rather than force native state
   into a reference artifact. Verify both cold and warmed cache paths.
6. Measure at least nine paired alternating/interleaved blocks per cell,
   same fixture and runtime, no timing of setup for one side only, predeclared
   warmups, sufficient duration, randomized seeded permutation, raw per-round
   wall/CPU/RSS/heap/GC, output digests and p95 plus paired log-ratio 95% CI.
   Separate cold first import/first call, warmed/GC-balanced and normal
   process, bundle bytes, peak RSS and allocations; include browser (Chromium
   and available WebKit) and Node supported LTS 22/24 on Linux x64/ARM64,
   Windows x64, macOS ARM64/Intel where runners available. Test realistic
   public/licensed and synthetic positions: opening, tactical pins/checks,
   castle/EP/promotion, endgame, varied uncached corpus, repeated same-state
   interaction, play/undo/reset trajectories; include mixed workloads and
   100K+ replay/sizing, with practicable scale controls. Conclusive win:
   geometric speedup >=1.05 and paired CI lower bound >1.0; prioritize
   practical improvements and target >1x for destination count without
   declaring a tie a win. Destination count must improve significantly from
   published 0.8.0; if a fair reference win is not achievable, retain the
   best qualified improvement and seek explicit owner disposition with
   root-cause evidence. No new adapter regression and no native regression:
   zero correctness failures; existing 24 native gates remain green and
   no confirmed adverse speed/RSS/startup/bundle regression after calibrated
   repeatability checks. Freeze noise and practical detection thresholds
   before screening, rerun ambiguous paired cells (do not hide tradeoffs).
   No threshold is permission to introduce regressions; retain baseline or
   obtain explicit reviewed owner decision if a real tradeoff is unavoidable.
7. Bounded investigation: baseline and profile; isolate one hypothesis at a
   time; retain measured rejection evidence and test safety before combining;
   stop when no practical confirmed gain survives. Independently acceptance
   review exact immutable code and packaged artifact, no open-ended
   benchmark campaign. Run public repository hosted CI and qualification;
   private downstream smoke local only. No merge/tag/publish authorized.

## Risks
Fast move-list caches can go stale after exposed facade mutation; context
shortcuts may alter check/pin or castling behavior; allocation reduction can
leak internal objects; synthetic repeated-position results can exaggerate
cache speed. Use independent state-digest parity, varied state and ownership
probes. Claims limited to measured package versions, API, platform, workload,
sample scale and confidence, explicitly show nonwins and unsupported APIs.
