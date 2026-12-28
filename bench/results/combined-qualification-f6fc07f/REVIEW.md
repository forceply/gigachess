# Independent combined qualification receipt — HOLD

Exact candidate `f6fc07fb9439701516d53bbaa7145505479cadd3`, source tree `d2f74bdf31495f6ffc849548fa3e8f50f65bc555`. [Hosted run 52400294392](https://github.com/forceply/gigachess/actions/runs/52400294392) completed **8/8** (6 Node plus Chromium/WebKit), all full tests and each 24/24 corrected legacy quick gate; exact FEN roundtrip 1202/1202 across six runners. The independently recomputed 348 warm/18 cold standard rows passed parity, 120 native original guard rows and all separate adapter, destination, cold/ready, native/adapter null controls passed parity. Successful correctness/benchmark execution does **not** imply all performance objectives achieved.

[One-view standard table, all six hosted configurations and cold separately](SUMMARY.md); [machine-readable same-workflow aggregate](aggregate.json); [all recomputed paired relative guards](independent-guards.json); [raw exact fingerprints](manifest.json). Prior f55 baseline [exact 6-hosted result](https://github.com/forceply/gigachess/tree/393854445139d17b3f1706f7e7a007b04c1e9f25/bench/results/f55-identical-workflows) retained. Cross-run standard medians are descriptive only, not paired causal comparisons; controlled direct f55/published guard comparisons are separate.

## Warm same-workflow result — nominal / conclusive

| Peer | Adapter vs reference | Native vs reference | Native vs adapter |
|---|---:|---:|---:|
| chess.js 1.4.0 | 60/60, 60 | 54/54, 54 | 45/54, 35 |
| chessops 0.15.1 | 138/144, 124 | 113/132, 110 | 98/132, 86 |
| chessops 0.15.2 | 136/144, 128 | 111/132, 110 | 103/132, 90 |

Latest chessops adapter f55 was 128/144 nominal,119 conclusive; now 136/144,128. Native f55 was 113/132,111; now 111/132,110. Native no equivalent for full chess.js verbose DTO or chessops arithmetic minus64/rbit64; N/A not counted. Same complete outputs and nine paired blocks, confidence intervals crossing 1 inconclusive.

Representative Linux x64 Node24 useful operations: chess.js SAN-eight ref/adapter/native 793.127/16.493/3.773 µs; chessops FEN 10.059/6.033/1.107 µs; chessops hot-dests .751/.205/.093 µs; complete map 4.853/2.113/1.560 µs; checked replay 10.614/6.563/2.795 µs. Native full-destination API independent complete coordinate output 30/30 wins vs latest chessops, 3.000–9.683×; older published efficient manually managed scratch still faster in many cases, disclosed rather than disguised as core gain. Legacy native warm 120/120 confirmed vs chess.js; 105/120 nominal/103 confirmed vs chessops. Cold first-use still loses peers (no universal winner).

## Direct improvements vs f55 and published 0.9

- Native old 20-lane guard, 6 configs: 68/120 nominal/32 confirmed vs f55, six confirmed small losses (none material >5% nominal); against published 70/120 nominal/31 confirmed, eight confirmed losses, including noisy Mac FEN-render .691 [0.518,.922], Windows ARM mixed .897 [.849,.948], Linux22 status .947 [.917,.979]. Original native hot/all destination composition remains inefficient; new API separate. Independent native warm-package controls 35/36 nominal/32 confirmed vs f55, zero confirmed loss.
- Targeted native SAN unique 1.860–2.643×, candidate list 1.673–2.104×, diagnostics 1.704–2.324×, real replay 1.264–2.036×, SAN render+replay 1.360–1.562× vs f55, 6/6 confirmed for each. Existing guard SAN list one small confirmed loss; no material.
- Targeted Chess.js adapter initial FEN 1.655–2.119×, origin SAN 1.725–2.040×, eight SAN replay 1.485–1.980×, history undo 1.322–1.670× vs f55. Four confirmed adverse cells including material Node22 perft.
- Cold actual installed package vs published: 36/36 conclusive first-use gains 1.049–1.787×; 18/18 fully-ready gains 1.593–2.217×. Vs f55 first-use 33/36 nominal/22 confirmed, one small confirmed core loss; fully-ready 18/18 confirmed 1.512–2.158×. Peer cold remains slower. Browser actual cold/ready vs f55 all four cells inconclusive; warm browser all 12 nominal wins against actual references, but Chromium default+dest-count .882 [.868,.895] vs f55. Browser verbose 8/8 nominal vs f55, five confirmed; 8/8 confirmed vs published.

## Unresolved material regressions (HOLD)

1. Chessops **default + e2 destination count** latest reference five configurations vs independently duplicated f55/combined, geometric duplicated-control paired values: Mac .814 [.747,.888], Linux ARM .823 [.819,.826], Linux x64 Node24 .851 [.827,.875], Windows ARM .885 [.873,.898], Windows x64 .870 [.804,.941]. Locked reference and shared-process guards corroborate, plus Chromium .882. Constructor-only default also adverse some configs (e.g. Linux ARM .919, WinARM .862). These are materially slower than the preceding candidate even though faster than the reference in many cases. Investigate canonical start object shape/destination table, standard castle mask constructor, sparse signed popcount independently; no causal claim until component screen.
2. Chess.js Node22 perft-d2: targeted .928 [.917,.938] with A/A1.008 and B/B1.039, isolated five-arm .946 [.900,.994], original shared .888. Native perft controls not materially adverse, so isolate facade/module shape, not speculative native algorithm changes.
3. Other adverse cells need bounded assessment: isolated ARM Chess.js full SAN .833 with B/B1.298 (large same-binary variation); Mac status .938; raw shared status/constructor and Windows hot-context .820 with B/B1.200, ARM minus .848 with B/B1.401, x64 minus and Windows reverse with A/A severe variation. All listed with exact CIs/controls in independent-guards.json. Do not treat null-control effects as proven causal changes.
4. Original native comparator nonwins include default construction+dest count, default, independent clone and reversed complete array; old packed-to-coordinate materialization is a distinct legacy path. Exact new compact map wins do not erase losses. No claim of all-workload superiority.

### Closed targeted mixed-context Node22 latest-reference hot-e2 guard

Exact latest peer raw full mixed f55/B 1.0005 [.9903,1.0109], A2/B .9949 [.9837,1.0063], A/B2 1.0176 [1.0053,1.0300]; raw lone .9989 [.9881,1.0099], A/B2 .9852 [.9662,1.0046]; normalized full mixed .992 [.9754,1.0088], A2/B .9802 [.9668,.9937], duplicate A/B2 1.0051 [.9857,1.0249]; normalized lone 1.0006 [.9802,1.0215], duplicate 1.0010 [.9889,1.0133]. Actual peer 25.5–31.7× raw and 4.23–5.00× complete numeric arrays. The prior ~10% loss does not persist in latest mixed/lone controls. Locked 0.15.1 mixed .924 with candidate duplicate 1.086, not a globally resolved regression without disclosure.

## Candidate archive identity

No publication. All runners verified actual installed candidate archive integrity, zero runtime dependencies, unchanged export map and 148 installed compiled files against their own build. Unix/Mac/browser all six archives share SHA256 `759b1bdb31c2b646cf31a80092abfc9e769cdf842a31c9d25784b6339396b452`; two Windows archives share `28c5172c108bd37c50d8e9413b8dd8232f2a804b1edd44571c42e09338310990`. All 148 Windows installed hashes differ as a group from Unix, likely platform line endings but raw tarballs not retained to prove cause. No cross-OS byte-identical assertion; exact actual release archive/version requires separate verification. Candidate metadata 0.9.0 is unpublished qualification archive, not published 0.9.0.

**Disposition:** Correctness/compatibility/qualification execution ACCEPT, performance **HOLD** for bounded causal remediation of material repeated relative regressions, not speculative optimization of every microbench. No merge/tag/publish. The frozen source and all raw artifacts preserved; subsequent source replacement requires exact requalification.
