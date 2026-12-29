# Board96 true-private copy-on-write experiment: REJECTED

[Exact hosted run 52411831887](https://github.com/forceply/gigachess/actions/runs/52411831887), 3/3 complete, source tree 578c0c30fe23b3ab51e3b3f8dd29cff4924bec4e, candidate 24c6f3e203e3598d415ef4b661b231a246c3c305. Full correctness, 960, 262k Board96 vectors and true-private ownership tests passed; output parity independently confirmed. Raw 36 files with checksums; ratio independently recomputed as geometric duplicate arms paired log 95% CI.

COW x64 default2.389–2.421x, clone2.115–2.232x vs v2; ARM default .969 and clone .838. First clone+play .504–.654x, default+play .473–.685x, native replay .549–.615x, SAN replay .536–.640x, mixed FEN .547–.757x, moves-SAN .321–.488x, perft d2 .731–.846x, plain-square .445–.641x. No material practical gain, despite better allocation-only x64. True ES2020 private fields downlevel to WeakMap; any attempt to retain shared buffer with exposed TS-private own property would violate logical independent ownership. No target upgrade or unsupported representation change.

Retained30k clone/default after create heap ~3.3MiB vs 6.75–7.26, array buffers0 vs2.75MiB, but first mutation .296–.491x and after mutation RSS ~33–39 vs28–33MiB (delta from before creation). Cold actual first useful result generally near neutral with some x64 Node24 adverse, no rescue. Reject representation entirely; v2 exact immutable fallback.

Independent recalibration resolves prior severe v2 native signals: v1-v2 default+dest .952–1.038 (Node24 .952 inconclusive, B/B1.155), default+play .990–1.090; f55-v2 fresh-dests .997–1.075, mixed1.006–1.021, all-dests .990–1.000, post move .969–1.047. Severe prior shared-process results not reproduced. Scope limited to actual three Linux runner configs in calibration; full v2 broad receipt remains separate. No release action.

