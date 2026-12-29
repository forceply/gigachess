# Exact v3 primary developer workflow magnitude (six configurations)

Exact v3 e0c434768273ac9f776a8bb8214c1286686c06c2/tree
e42845150c1a88b21f24ab16c85e5ca9c24db08b was independently compiled
from git archive and run in separately spawned baseline-native and
baseline-adapter processes in each exact v4 qualification block
[52425949917](https://github.com/forceply/gigachess/actions/runs/52425949917).
All six hosted Node configurations, actual pinned reference process
and full timed logical output parity. The same exact v3 source has
separate installed-archive qualification 52418029334. These baseline
measurements use source-compiled dist, not itself an npm registry
package or a claim about artifact cross-OS byte identity.

Original five primary workflows, equal unique weighting after geometric
collapse across same six machine configurations. Owned Move2 compile
additional v4-specific lane excluded from headline. Real PGN corpus
256 CC0 games/16,113 plies, tokenization and ready initialization
outside warm, all conversion/restore/output work inside.

| Peer | Native vs peer | Adapter vs peer | Native vs own adapter |
|---|---:|---:|---:|
| Chess.js 1.4.0 | 50.439x | 16.729x | 3.015x |
| Chessops 0.15.2 | 3.491x | 1.545x | 2.260x |

All 30/30 comparisons in each column/family statistically confirmed.
This is not 30 distinct workloads; it is five distinct practical
workflows replicated on six configs. Exact v4 native primary headline
51.031x and3.543x, incremental paired native ~1.2%/1.5% geomean,
not uniformly faster. Exact v3 retains latest Chessops adapter
144/144 nominal (136 confirmed) standard micro-workflow matrix vs
v4 137/144 (126 confirmed). No universal fastest claim.

Representative Linux x64 Node24 absolute medians, 256 real complete
SAN games/16,113 moves:
- Native 19.805ms (12,926 games/s), Chess.js adapter88.241ms (2,901),
  actual Chess.js1641.876ms (156). p95 per game .202/.749/12.623ms.
- Native19.344ms (13,234 games/s), ops adapter41.147ms (6,222),
  actual Chessops58.540ms (4,373). p95 .175/.433/.500ms.
Other complete workflows range vs actual chessops: interactive
3.456–4.485x, SAN replay2.775–3.371x, canonical conversion + second
replay3.395–3.970x, history2.718–3.309x, logical mask processing
3.321–4.375x.

Raw data preserved in sibling v4 qualification immutable archive;
this JSON is the independent exact v3 paired subset. No new
runtime work or publication. v3 warm accepted bounded, cold reverse
standalone prior relative sub-ms adverse still needs owner disposition.
