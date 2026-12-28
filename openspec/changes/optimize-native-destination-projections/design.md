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
- legalDestinations(board, from) returns an independent unsigned split32 pair.
  Invalid/empty/enemy origin -> empty. Duplicate promotions collapse.
  Castling uses native king-source -> original rook-square convention;
  callers needing standard UCI king-target convert explicitly. No null move
  included, same semantics as legalMovesFromInto.
- legalDestinationsInto(board, out) overwrites exactly 128 Uint32 words:
  two words per origin; all absent/illegal origins zeroed. Caller owns
  buffer. Own origins including empty destinations are identified using
  colorMask(turn). No persistent per-position cache, no external alias.
- Use helper-private synchronous packed scratch with existing public packed generators;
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

## Adapter weak spots and bounded experiments
Published 0.9.0 hosted adapter matrix against chessops 0.15.2 (run
52336820416) reported six nominal size, minus64 and reversed nonwins,
one default construction loss on Linux Node22 and two rbit nonwins.
Independent isolated 12-pair Linux Node24 tests with identical released
and source-control SquareSet code reproduce size deficit (0.61x vs
chessops, conclusive), while minus64 and rbit64 are inconclusive:
0.98–1.06x candidate/published control intervals overlap parity.
Reversed traversal is generator/materialization dominated; source control
0.90x vs chessops with interval crossing 1, released 0.83x with interval below
1. No semantics-changing iterator rewrite admitted.

Combined two-half SWAR popcount, derived from arithmetic over the
project's existing population count, uses one exact integer multiplication
after adding nibble counts (combined byte <=16, total <=64). Adapter-local
change avoids altering native hot-path popcount. Experimental one-million
random 64-bit pairs matched; isolated 12-pair improvement 1.58x [1.39,1.79]
vs published and 1.00x [.89,1.13] vs chessops. Admit with explicit
correctness test (1,000,081 edge/random pairs) and combined candidate
qualification. No comparator implementation inspected/copied.

Default construction builds mutable per-instance Castles containers and
independent board handles from the immutable canonical template. Replacing
four deterministic default path lookups with equivalent mask constants
was tested, exact path parity, but no improvement vs published
0.966x [.911,1.023]; reject. Local fresh-process Node24 control beats
chessops 2.13x [2.02,2.25]; prior Node22 nonwin remains a platform-specific
qualification item rather than proof a mutable-state cache should be added.

Second four-arm destination run confirms all five coordinate-output
wins vs chessops. Efficient published packed-scratch control mixed-origin
0.79x [.63,.98] vs new API (candidate allocates owned value); remaining
four inconclusive, preserve that tradeoff rather than claim engine speedup.
Local old-API 20-lane paired smoke has identical all-lane outputs and
no confirmed candidate regression; performance estimates wide on shared host.

Fresh rotated 12-process published root/core/fast entry sample end-to-end
import + initial FEN + all 20 legal moves: root 34.24ms, core 30.93ms,
fast 18.83ms median; first useful work 1.75/1.71/2.09ms. Existing /fast
opt-in reduces full cold time despite slightly higher first-use time.
Root exports additional PGN/tree features and shares native module
identity with /core; rebundling or lazily removing synchronous exports
would alter existing API/identity. No speculative startup change.


## Shape calibration and selected API
The original 384cdfa method-placement candidate recorded green correctness
but original-API benchmark regressions; calibration run 52376488132
(three Linux runtime configurations, 14 lanes, 12 isolated process blocks)
uses A/A distinct identical published modules, B exact candidate, C candidate
with only nativeBoard96.js replaced by published. Severe fresh-dests
regression did not reproduce: ARM B/A .986 and B/A2 1.002, x64 Node24 B/A
.988 while A2/A .878, Node22 B/A .976. The old benchmark's deficits move
between lanes, and identical code A/A controls sometimes differ substantially
(e.g. x64 adapter rbit .710, local adapter default .777).

However ARM adapter rbit B/A .763 [.757,.769] with stable A/A .995 and
C/B .933 [.791,1.101] is a real signal requiring remedy; x64 mixed-origin
B/A .907 [.829,.992], C/B1.086 [1.015,1.162] also motivates avoiding class
layout edits. The selected follow-up uses standalone native-core helpers
`legalDestinations(board, from)` and `legalDestinationsInto(board, out)`
over existing packed APIs. Board96's generated JavaScript is byte-exact
published in this isolated candidate. The adapter combined popcount moves
to a separate helper module, keeping the generated SquareSet class body
byte-exact except imported helper path. Do not claim that merged future
SAN/FEN edits retain exact published Board96 bytes: requalify the final
combined implementation. The API is unreleased, no migration requirement.
All previous method candidate observations are retained as historical
experiments rather than claims for the standalone selection. No persistent
cache, no duplicate rules, no class prototype modification.


## Final adapter disposition (supersedes experimental admission)
The separated-helper calibration (run 52377067097, 3/3 complete)
records old-native Board96 byte-identical across all arms. ARM rbit
B/A .830 is within identical A2/A .824, Node22 near parity, but x64 Node24
B/A .763 [.720,.808] and B/A2 .773 [.723,.826] with stable A/A .987 show
a persistent performance tradeoff from adapter code shape. Independent
256-byte rbit reversal table experiment exact for one million pairs but
only 1.015x [1.008,1.022] local versus published, adds eager initialization
and module bytes. Reject both size and reversal variants; restore exact
published SquareSet module. Preserve test coverage, raw calibration and
rejected source evidence. Do not claim adapter size improvement in final
candidate. Standalone destination API remains a meaningful feature and
output optimization. Root/first-use and old API guards must be re-run
on the consolidated future SAN/FEN/geometry candidate.
