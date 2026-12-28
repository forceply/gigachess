# Design
Published 0.9.0 source 3a2075257bc8754762f2c95639cba33cd4bcb47c,
native benchmark f042b4ea3337db96d67ec7afbb5de303b902ffb8,
run 52369988091: five completed Linux/Windows configurations, chessops
hot e2 0.61–0.71x, all destinations 0.63–0.80x, mixed 0.86–1.68x.
The prior matrix remains immutable and accurately describes that output path.

## Root cause
Single-origin microprofile (shared Linux x64 Node24, 1M iterations,
exploratory not a formal qualification): raw existing packed scratch
generation ~60ns, packed scratch to masks ~83ns; new 256-word allocation,
Array.from, Set and sort strings ~3316ns, reusable scratch still ~1945ns.
The adapter has a canonical-start/generated-state cache; native must not
impose persistent caches on callers. Native comparison should return
equivalent logical coordinate sets/maps using efficient direct masks;
preserve original lane and optimized published scratch control to identify
whether improvements come from output conversion or engine itself.

## Interface
- legalDestinations(from) returns an independent unsigned split32 pair.
  Invalid/empty/enemy origin -> empty. Duplicate promotions collapse.
  Castling uses native king-source -> original rook-square convention;
  callers needing standard UCI king-target convert explicitly. No null move
  included, same semantics as legalMovesFromInto.
- legalDestinationsInto(out) overwrites exactly 128 Uint32 words:
  two words per origin; all absent/illegal origins zeroed. Caller owns
  buffer. Own origins including empty destinations are identified using
  colorMask(turn). No persistent per-position cache, no external alias.
- Reuse internal synchronous packed scratch already used by legalMoves;
  no callbacks, no new rule implementation and no changes to existing
  generator, binary payload or validation. The candidate and optimized
  published scratch control are expected to have comparable performance
  because the core generator is already fast; the API removes repeated
  consumer-level conversion boilerplate and allocation.

## Qualification
Use actual published 0.9.0 and chessops 0.15.2 tarball SRI (see
qualify-native-090-competition), no reference source inspection/copy.
Compare complete normalized same coordinate sets/maps (including empty
own origins, promotion collapse, castling translation) on hot, mixed,
fresh and post-move workloads; independently test output parity against
packed words and mutation, state copies, Chess960, EP, invalid origin,
buffer size and ownership. Test full existing correctness and native
bench-real gates; no API/adapter regressions. Retain raw original-style,
optimized published, new API and chessops timing samples and paired
confidence intervals; no claim that unchanged packed movegen is faster.
Full native and compatibility matrix required before release; local
calibration may use existing source build and published tarball. No
consumer change or new publish implied.

Startup: /fast is an existing public bundled core, not the root package's
full PGN/tree surface. Measure import + initial FEN + legal move generation
from root/core/fast on fresh processes. Prefer existing /fast opt-in for
native callers if it reduces end-to-end time without hiding first-use
work. Only change initialization if independently proven to preserve
exact rule behavior, startup/memory and warmed throughput. No claim of
universal fastest; disclose outstanding adapter and startup nonwins.
