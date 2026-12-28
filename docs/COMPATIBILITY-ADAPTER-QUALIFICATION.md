# GigaChess 0.9.0 — matched compatibility adapter qualification
The runtime tested here is the selected 0.9.0 runtime. The earlier
qualification archive carried the development version 0.8.0; package metadata
and documentation changed for the release, not measured runtime source. Published baseline:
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
qualification is described below. Same-binary adapter control exposes a repeatable
third-import ordering artifact for chess.js initial FEN (0.82× despite
identical archive bytes); do not label this as a measured code regression.
Use independent cold processes and corroborating native guards.

## Development qualification plan
Hosted cross-platform qualification, isolated cold measurement, full native
and package tests, and independent evidence review were required before release.
The following section records the completed runtime qualification.

## Completed qualification — December 28, 2026

Runtime candidate `5982162d0b967b1c583183534cbfe6bf0987d739`; workflow-only
`6fd10591bd8a604e3943092e6e2edace4975996f` passed
[8/8 hosted jobs](https://github.com/forceply/gigachess/actions/runs/52336820416).
Focused isolated-calibration workflow-only revision
`f65d496583ff7ae0a128dccc617de59df20938c0` passed
[2/2 jobs](https://github.com/forceply/gigachess/actions/runs/52339270141).
Runtime source, package manifests, correctness tests and matched harness are
identical between these two qualification revisions. The initial run
52336494526's browser install failure was an unsupported runner OS;
pinning Ubuntu 24.04 resolved it, without runtime changes.

All six Node configurations passed all exact matched output checks, native
A/A2/B digests, full tests and 24/24 official quick gates:

| Platform | 0.15.1/chess.js nominal wins / 34 | Conclusive / 34 | chessops 0.15.2 nominal / 24 | Conclusive / 24 |
|---|---:|---:|---:|---:|
| Linux x64 Node 22 | 29 | 29 | 19 | 19 |
| Linux x64 Node 24 | 31 | 30 | 21 | 21 |
| Linux ARM64 Node 24 | 31 | 30 | 21 | 21 |
| macOS ARM64 Node 24 | 32 | 30 | 22 | 20 |
| Windows x64 Node 24 | 31 | 31 | 21 | 21 |
| Windows ARM64 Node 24 | 31 | 31 | 21 | 21 |
| **Total** | **185/204** | **181/204** | **125/144** | **123/144** |

Conclusive means geometric speed ratio >=1.05 with paired 95% CI lower
bound >1. Browser Chromium and WebKit: all **12/12** measured adapter cells
nominally faster than corresponding reference, exact outputs. Chromium
local 6/6. Browser timings are medians, not statistical proof on
unmeasured websites. Cold import, first-use and memory are separate:
local JS candidate import/first legal list 24.27/2.79 ms vs published
24.59/2.76 ms, RSS 53.7 vs 53.5 MiB; chessops candidate 25.30/3.07 ms vs
published 29.49/4.19 ms, RSS 53.5 vs 53.8 MiB. Reference direct chessops
cold import remains faster (13.61/1.78 ms local); warmed performance is
not a cold-start claim.

Residual nonwins include tiny SquareSet arithmetic/iterator cells
(size/subtract/reverse; Node 22 rbit and clean initial construction), some
borderline fresh-context/after-play estimates, and cold import.
The original release's blocker/rank/unsigned subtraction correctness bugs
are fixed, including exact behavior on real corpus and randomized tests.
Do not imply all APIs, all variants, or all platforms are universally faster.
No major native regression was identified; focused separate-process
calibration on Linux ARM64 perft reported B/A 0.9825 (CI 0.9740–0.9860),
B/A2 0.9783 and B/F 0.9717 (F is byte-identical candidate), so a small
adverse signal exists alongside larger identical-candidate noise and all
official gates passed. Windows x64 FEN write B/A 1.0080 (CI
0.9971–1.0136) recovered against isolated controls. Disclose the ARM64
signal; do not assert strict zero numerical regression. Owner may choose
a further narrowly scoped native optimization before a release.

Local final full tests, Board96 (16,113 plies/1,833 chessops positions),
shared boundaries, extended perft and movegen (10,178 positions),
24/24 quick gates, typecheck/build, browser and isolated cold measurements
all passed. Actual local package archive SHA-256
`b3c3a01091b30adb4138af94e3b5c66d33aa3c8075fd44ff7d03b5772c874968`
(unpublished 0.8.0 development package); zero runtime dependencies.
Installed-package consumer independently imports both adapters and native
/fast, tests first-move, upper-rank and board output. Published GigaBoard
1.10.1 deduped candidate and rendered 32 static pieces, native 20 legal
moves. Private applications were not repinned to the unpublished candidate.

All raw hosted artifacts retained (deterministic gzip, original byte
SHA-256 in `bench/results/compat-adapters-20261228/hosted-manifest.json`).
Full evidence includes slower cells and the same-binary timing controls.
The development receipt predates release packaging and is intentionally preserved
as evidence for the exact runtime revision, not as a fresh measurement of the
versioned package.
