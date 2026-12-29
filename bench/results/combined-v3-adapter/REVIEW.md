# Exact integrated v3 adapter qualification

[Run 52418029334](https://github.com/forceply/gigachess/actions/runs/52418029334) completed **8/8** jobs on commit e0c434768273ac9f776a8bb8214c1286686c06c2, runtime tree e42845150c1a88b21f24ab16c85e5ca9c24db08b. This is not release approval. The distinct reverse-only package run 52414061249 passed five jobs; its Mac job was canceled without allocation three times and was not executed. The integrated Mac run did execute the selected identical iterator source, actual installed payload, all protocol/ownership tests, equal-result benchmark and complete quick correctness gates. Do not count the separate reverse Mac as a pass.

Raw scope: public synthetic masks, complete output and pinned public packages. The selected raw reports are in the compressed archive; the manifest includes SHA-256 for all 259 downloaded report files from the eight hosted artifacts. Separate source commit and release package untouched. Aggregate uses paired log ratios across 12 order-randomized blocks, geometric mean of two independent processes per candidate/baseline arm; higher is faster. The difference in duplicate controls must be considered, not treated as an automatic win.

## Complete descending array (latest Chessops 0.15.2)

| Environment | v3/v2 ratio [95% CI] | v3/reference ratio [95% CI] |
|---|---:|---:|
| Linux x64 Node22 | 1.136 [1.123,1.150] | 1.099 [1.086,1.111] |
| Linux x64 Node24 | 1.160 [1.144,1.175] | 1.107 [1.081,1.133] |
| Linux ARM64 Node24 | 1.174 [1.145,1.204] | 1.154 [1.125,1.183] |
| macOS ARM64 Node24 | 1.174 [1.140,1.209] | 1.165 [1.125,1.207] |
| Windows x64 Node24 | 1.190 [1.166,1.215] | 1.138 [1.066,1.215] |
| Windows ARM64 Node24 | 1.152 [1.149,1.156] | 1.060 [1.056,1.065] |
| Chromium | 1.155 [1.146,1.164] | 1.082 [1.074,1.091] |
| WebKit | 1.088 [1.074,1.103] | 0.861 [0.841,0.882] |

All six Node isolated latest-reference comparisons win, both browsers improve
relative to v2, but **WebKit still loses to the reference**. Browser useful
arrays and all four internal protocol arms match. This does not imply universal
adapter superiority.

## Residual and cold tradeoffs

- Standalone SquareSet import + non-reverse first useful operation is slower
  than v2 on Linux Node22 0.924 [0.917,0.930], Linux x64 Node24 0.922
  [0.896,0.948], Windows x64 0.910 [0.887,0.934], Windows ARM64 0.926
  [0.904,0.949]. Absolute median differences +0.06--0.13ms; still faster
  than previous released0.9.0. macOS 0.904 [0.788,1.037] and Linux ARM64
  0.982 [0.920,1.048] inconclusive. Full startup has small but measurable
  2--4% losses on several lanes versus v2, while maintaining older gains.
- Windows x64 latest mixed default() 0.865 [0.853,0.877] vs v2;
  duplicate baseline 0.952, duplicate candidate 0.997. Must be disclosed;
  requires isolated confirmation before attributing causality. macOS mixed
  rbit 0.931 [0.910,0.954] vs v2, duplicate controls close to unity; isolated
  low-level lanes did not confirm. Other adverse mixed results include
  Linux ARM64 size/minus with very variable candidate duplicates and x64
  locked default+dests with candidate duplicate 1.191. Do not interpret
  unlike contexts or noisy duplicates as known runtime regressions.
- Whole-list native SAN direct is a separate additive contract: confirmed
  gain vs v2 in five configurations (1.066--1.198); Node22 interval
  inconclusive. Origin-specific additive SAN path is slower on several
  configurations (Linux ARM64 .948, Winx64 .937, WinARM .967, Node22 .963;
  Mac and Linux24 inconclusive); old public API unchanged. Full native
  qualification and exact independent disposition belong to native auditor.
- The final release review must consider all full native, adapter, published,
  cold and legacy guards. These adapter findings cannot waive non-adapter
  residuals.

Bounded cold class-initialization screen is separately testing whether the
normal first-use cost can be recovered without shifting cost into the first
reverse or reducing warm performance. No experiment is admitted to immutable
v3 or any release by this receipt.
