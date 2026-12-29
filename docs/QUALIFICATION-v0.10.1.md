# GigaChess 0.10.1: PGN producer qualification

Correctness-only patch. Runtime tree `1b66eb9ae4ca4862eead3a4b711233070c885c94`, independently exercised exact source commit [f37c8445](https://github.com/forceply/gigachess/commit/f37c8445c66d44a813d49f966f8395eb12715ade). Earlier old-test expectation incorrectly asserted illegal black-first `1. c5`; corrected to `1... c5` without changing runtime. No Board96, moves2, rules engine, adapter or external dependency changes.

## Correctness

- Core 10 self-roundtrips, 5 ChessTree roundtrips, 4 explicit unrepresentable-comment rejections; independent strict PgnVault 0.4.1 package acceptance (9 core + 4 facade cases). Published 0.10.0 incorrect outputs independently reproduced.
- [Exact hosted strict and paired performance workflow](https://github.com/forceply/gigachess/actions/runs/52578391480) four actual x64/ARM64 Node22/24 configurations all passed.
- [Exact hosted broad CI](https://github.com/forceply/gigachess/actions/runs/52578496400) six actual Linux/Windows Node22/24 configurations passed. Two macOS jobs canceled before receiving a runner (zero steps); these are not presented as hosted passes.
- Owner-authorized actual Apple Silicon macOS27.2.1 fallback: Node22.24.0 and Node24.24.0 official arm64 distributions SHA256 verified (3c50870c74752340f1413be9b5005f1b1d71dbbe8e1a890a9425568614a75b5b and a729e07b7a04780eaf657544ab0a6d6c25a64a06f835cbc4caf50d9fe4126e14). Exact source and lock, isolated npm checkout, all stages independently passed: npm ci, typecheck, build, npm test, Board96 suite (16,113 replay plies), final shared boundaries, official quick 24/24, explicit 10+5+4 PGN roundtrip tests. Node24 parent npm-launch environment removed in private scratch to avoid inherited unrelated allow-scripts configuration; isolated actual install/build passed without changing user/global settings. Neither hosted canceled job was reported green. Track-free local exact source checked, scratch removed after execution.

Local actual quick log SHA256 Node22 `03c02f07c342be4905c69bdc10d13737603b4f9fdec19344056cb26f7fb8439a`, Node24 `1bbc82eaf2693810a493f65e4f4c12a6b12f2a950ddcc37f0bf2f0022a812b3a`; producer roundtrip log `e975fdde2762816c7f885de7da98bcd3a64c7eff22dea419cf3c5244941152b6` both. Node22 all-tests `e1f6aae1db24a0758899f1f26bd03d1ed3246a5c717a09f491e13495af45bd4a`, Node24 `19957b97c0801a538f8de9339cf0d5ab6529050e9201e7919ef538cd1f6c4253`; Board96 Node22 `c6996f2ce218ca900d2107b96147db30d947e1638a7f431f085cd587f65a9c7e`, Node24 `2b0c581c482f282657186db2eab995f2a49fbbcb87bffc1cab488d1c87d16183`; shared `f5fd3acb820ec66a3684f01352b649a4213b5b1bed16edc7780534ecf787c7cb` both.

## Equal-output performance versus 0.10.0

Same measured output and witness, 256 actual mainline games, 128 annotation games. Four hosted configurations, duplicate A/A and B/B samples. Ratios >1 faster, <1 slower. No claim of a speed improvement; correctness requires a literal-brace scan in comments. Corrected invalid old outputs are not comparable as performance work.

| Host | Real parse | Real write | Annotation write | ChessTree annotations |
| --- | ---: | ---: | ---: | ---: |
| ARM64 Node24 | 1.0023x | 0.9767x | 0.9584x | 0.9775x |
| x64 Node24 | 0.9980x | 0.9898x | 0.9499x | 0.9584x |
| ARM64 Node22 | 0.9915x | 0.9814x | 0.9454x | 0.9755x |
| x64 Node22 | 0.9860x | 0.9997x | 0.9625x | 0.9965x |

Node22 parse duplicate-control ratios were noisy (ARM .859/.871, x64 .804/.808), so no precise parse regression assertion. Observed annotation-write throughput decreases approximately 3.7–5.5% and ChessTree 0.4–4.2%; equivalent correct outputs, not universal runtime regressions. Ordinary real writing within 2.4%. Prior 0.10.0 broader benchmark marketing is explicitly historical, not a new complete competitive matrix.

Release archive qualification: the existing official nonpublishing workflow must pack and verify the exact versioned archive and installed consumer before owner tag authorization. Actual strict producer regressions are now included in packed-consumer tests. No publication by this document.
