# Cold source-only selection — December 28, 2026

Immutable f55 baseline `f55b55dcef45418a159f2e1523ad1e2af5bbb9d9`. Published 0.9.0 SHA-256 `0a133e4b21c8412a305a07ea11990858ce28159af00e248a1a521f0d2f4029f8`. Hosted [warm-layout isolation run 52397183676](https://github.com/forceply/gigachess/actions/runs/52397183676), exact experiment source `d4ba55ba70231bd1b8cccc9338c82800e116f74d`. All three jobs green and original/raw paired measurements retained locally in subdirectories. A/A2 same compiled f55 binary, source is exact selected changes compiled without alternative package grouping, minified/readable are identical source bundled separately. No source runtime change since those three selected files plus canonical generator. Timing may be hardware-specific and no cross-host pooling.

| Platform | Source legal count | Source list | Source native replay | Source chessjs replay | Source plain square | Source perft d3 |
|---|---:|---:|---:|---:|---:|---:|
| Linux ARM64 Node24 | 1.029x | 1.051x | 1.045x | 1.047x (inconclusive) | 1.050x | 1.036x |
| Linux x64 Node22 | 1.251x | 1.199x | 1.089x | 1.030x | 1.094x | 1.187x |
| Linux x64 Node24 | 1.047x | 1.022x (inconclusive) | 1.038x | 1.117x | 1.070x | 1.051x (inconclusive) |

Both proposed shared Node package layouts are rejected explicitly: ARM count minified 0.922x, readable 0.915x; x64 Node24 replay 0.913x and 0.921x. Controls close to parity, not merely noise. Source-only retains no warmed adverse interval across these six lanes on three configurations, though several intervals are inconclusive rather than wins. No packaging variant promoted. Use original ESM export graph and fast entry contract unchanged.

Source-only cold useful chessops total: 19.84→17.87ms ARM, 17.97→16.38ms Node22, 18.62→16.65ms Node24; current peer still faster, do not claim leadership. Native source-only root/core and fast useful first operation largely neutral; explicit table readiness materially faster (review raw source vs baseline `readyTotalMs`). The old heavy Node layout cold wins are not admitted. Local prior isolated direct stream decode improved readiness 2.1–2.3x and real fully-ready total 1.5–1.7x; no shifted hidden work. Canonical native owned start constructor 1.056x [1.009,1.106] 9-block isolated screen; generated native-derived standard adapter template 1.337x [1.285,1.392] faster first useful chessops in paired local screen. Exact mutation/digest/exhaustive parity checked. Final current source-only package has pending exact hosted qualification and no release consent.
