# Reduce genuine cold startup and readiness latency

The exact `f55b55dcef45418a159f2e1523ad1e2af5bbb9d9` fallback already optimizes warmed chess operations but still spends time synchronously compiling/evaluating its public ESM graph, lazily generating canonical adapter state, and wrapping local compressed slider bytes in an unnecessary HTTP Response. Optimize actual fresh-process import + first useful operation, and explicit hash/slider readiness, without shifting costs from import into first call or changing chess behavior. Measure actual published 0.9.0, f55, candidate, chess.js 1.4.0 and chessops 0.15.1/0.15.2; retain losses and exact output digests. No publication in this change.

- Use true cold qualification on Node 22/24 and browser, keep optional lazy table behavior synchronous fallback and explicit preload semantics.
- Evaluate focused source-level decode and native-owned canonical start data; avoid extra mutable board/projection state.
- For Node, use one shared heavy ESM runtime, small shared light chessops entries and existing independently documented `/fast`; browser/default exports stay original tree-shakable ESM. Verify actual archived consumer, identities/caches and warm throughput before accepting build changes.
- Retire misleading synthetic legacy bundle-size evidence; actual initial/lazy bytes and original historical target disposition only. No new runtime dependencies, wire format change or restricted source inspection.
