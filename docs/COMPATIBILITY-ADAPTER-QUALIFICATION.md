# Compatibility adapters — development qualification (unreleased)
This is candidate evidence, not a published release benchmark. Published baseline:
gigachess 0.8.0, chess.js 1.4.0 (BSD-2-Clause), chessops 0.15.1
(GPL-3.0-or-later, independent black-box oracle only). Current stable chessops
0.15.2 is separately pinned and measured. No new runtime dependency, no borrowed
reference implementation. Lockfile retains reference integrities; the new hosted
workflow verifies the published 0.8.0 archive and separately installed reference.

## Measured local candidate
Linux x64, Node 24.13.0, matched public API output, six standard FEN fixtures
including pins, promotion, en passant, and endgame, plus eight-ply replay and
10,000 randomized SquareSet differential tests. Nine paired rotating-order
blocks per lane. Complete raw timings and output digests retained in
`bench/results/compat-adapters-20261228/final-local-matrix.json`.
Candidate geometric speedup against the pinned peers: **31/34 nominal wins;
30/34 conclusive wins (>=1.05 and paired 95% lower bound >1)**. The remaining
four: fresh post-play destination query 1.036× (CI 0.948–1.133), size 0.954×
(0.948–0.960), unsigned subtract 0.992× (0.915–1.076), reverse scan 0.954×
(0.945–0.964). Size and reverse are small primitive nonwins, not omitted.
The two old baseline semantics mismatches (context blocker and unsigned
subtraction) are not timed as equivalent old-to-new claims.

Selected same-API gains (versus reference, not native packed-count claims):
- fresh checkout default + e2 destination count **4.51×** (28.79× versus 0.8.0)
- repeated destination query **27.29×** (38.44× versus 0.8.0)
- all destinations map **12.21×**
- fresh mixed-position destinations **1.48×**
- checked eight-move replay **1.69×** (2.72× versus 0.8.0)
- chess.js-style SAN replay **18.13×** and verbose move list **44.04×**.
These are scoped local results, not a claim of fastest in every workflow.

## Implementation boundaries
The sole legal engine remains Board96. A single-origin query uses the same
native pin/check/EP/castling/promotion generator, with origin filtering only
on generation masks (never occupancy or legality masks). A facade generation
owns numeric destination projection, never returned Set/Map objects. Canonical
start is the only shared immutable template; mutation invalidates projections.
Correct x-ray blockers now include either side's single intervening piece.
Public Castles container remains stable across mutations, including retained
discarded-side paths, independently verified against the reference. Fixed
upper-rank masks and unsigned low-word borrow. All templates, arithmetic,
and optimizations independently authored; no copied GPL source.

## Native controls
V5 native A/A2/B over pinned 256-game corpus: all 7 lane digests identical,
legal generation ratio 1.05, perft 0.998; FEN write 0.993 within same-binary
A2 0.991. V5 official quick 24/24 gates passed (full raw logs). Final native
qualification pending. Same-binary adapter control exposes a repeatable
third-import ordering artifact for chess.js initial FEN (0.82× despite
identical archive bytes); do not label this as a measured code regression.
Use independent cold processes and corroborating native guards.

## Remaining acceptance
Hosted cross-platform qualification, browser/isolated cold measurement,
full native and package tests, and independent evidence review. No tag,
merge, publication or public website performance update in this development
change.
