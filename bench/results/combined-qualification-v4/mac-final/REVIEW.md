# Final Mac bounded repeat and candidate selection

[52433622621](https://github.com/forceply/gigachess/actions/runs/52433622621)
attempt2 actual success162211867849, evidence commit6392be2, runtime v4
486c554b458482ebf6d656de14bcb283f7373906. All outputs exactly match.
Actual complete Mac history Chess.js adapter prior .859 now
.934[.791,1.102]/1.020[.903,1.152], batch median42.107→42.049ms and
30.508→30.550ms. Native Chessops interactive prior .785 now
1.090[.903,1.316]/1.117[.935,1.334], medians5.569→4.444 and
4.905→4.731ms. Old native replay prior .924 now .956[.869,1.051].
Thus material complete workflow losses not repeated, but wide controls.

New old native Mac legal list .898 [.822,.981], absolute batch
95.85→105.46ms, baseline null1.107 [.968,1.266], candidate null1.014
[.889,1.158]. No causal loss proven, but not a clean no-regression
receipt. Given v4 primary five-workflow geometric gains only1.2–1.5%
against v3, standard latest facade wins reduced from 144/144 to
137/144 nominal across separate peer runs, and unresolved old/cold
signals, choose exact v3 as conservative strongest release candidate.
v4 additive bulk SAN remains valid research; do not ship in this
candidate, and do not start further speculative qualification.

## Recommended 0.10.0 release
Exact v3 e0c434768273ac9f776a8bb8214c1286686c06c2/tree
e42845150c1a88b21f24ab16c85e5ca9c24db08b. Version-stamped branch
release/0.10.0-candidate, commit56764d87324e811749556e06dc21ddd8ad9e4bf6,
source identical. Package version, root lock versions, release docs
and package smoke doc checks only. Manual nonpublishing official release
[52441576661](https://github.com/forceply/gigachess/actions/runs/52441576661).
Requires owner explicit tradeoff disposition and version archive
qualification before merge/tag/publication.

v3 standalone Chessops SquareSet cold medians in ms (published/v2/v3):
Node22 1.6514/1.0157/1.0995, x64Node24 1.2023/.8384/.9019,
WinARM 2.8546/1.7751/1.9057, Winx64 1.9809/1.2087/1.3164.
Mac1.1196/.7799/.8755 and ARM.9740/.6856/.7159, both intermediate
comparison inconclusive. All remain faster than published on these
samples. Relative intermediate four confirmed ~7–9% adverse means
0.0635–0.1306ms additional median; direct streaming output gains
13.6–19% all six Node, browser15.5/8.8%. No blanket waiver or
universal faster claim. v3 exact cold published all36/36 and ready
18/18 confirmed faster overall.
