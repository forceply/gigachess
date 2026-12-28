Local exploratory profile and first complete four-arm result (Linux x64,
Node 24, 12 paired rotating blocks). Same complete coordinate-output
digests for all four arms. Candidate vs chessops:
hot e2 2.92x, mixed origin 6.34x, all-dests 4.37x, fresh origin 4.65x,
post-move origin 8.03x. Against original-style released path 2.24–9.44x.
Against efficient released packed-scratch control all point ratios
0.98–1.23x with intervals overlapping parity; the new API exposes
efficient materialization, not a faster packed generator. The first
tool invocation timed out collecting console output after four cells,
but the original child completed all five cells and wrote this complete
raw JSON. Fresh repeat and six-host qualification remain pending.
Original-style control reconstructs the prior materialization approach,
not an exact replay of its harness; the historical original 20-lane
benchmark is separately retained and is also rerun as paired old-API guard.

Second four-arm and old-API guard quick results retained. All second
target lanes beat chessops with matching coordinate-output digests;
one mixed-origin new API loss versus efficient published scratch is
disclosed. Old-API local 20/20 parity, no conclusive regression.
Initial full npm test, Board96/final shared boundary suite and 24/24
bench-real quick passed for destination-only revision.
Adapter isolated unchanged controls and size experiment distinguish actual
instance materialization vs noise. Combined SWAR experiment wins 1.58x
vs published and ties chessops; adapter-local source adoption included
in subsequent exact candidate. Default-path constants rejected (no measured
gain). Startup entrypoint results measure first useful native FEN+movegen
after import, not shifted cost. Full combined hosted qualification remains
open; no release claim.
