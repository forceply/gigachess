# Reject lazy descending iterator startup

[Run 52422122984](https://github.com/forceply/gigachess/actions/runs/52422122984),
head 59f4035c8785576975e1891e018180d4092c1533, completed 4/4. Research-only
variant deferred existing class, symbol and intrinsic prototype wiring to first
reverse. Public iterator protocol and exact results passed all configurations.
No runtime source was changed in the research commit.

The cold experiment compared duplicate v3/lazy processes and exact v2 across
24 rotated paired blocks, separate normal useful output, first reverse
next+return, and complete first reverse. Higher ratio is faster for the lazy
variant. Normal first useful output only improved ARM64 1.017 [1.004,1.030];
Linux x64 Node22 1.001, Node24 0.997 and Windows x64 1.004 were inconclusive.
Actual first reverse regressed across all four:
ARM64 0.962 [0.947,0.976], Linux Node22 0.958 [0.943,0.974],
Linux Node24 0.961 [0.949,0.972], Windows 0.962 [0.946,0.979].
Full reverse startup similarly 0.944--0.974. Warm reverse essentially neutral,
and still faster than reference in these Node configurations.

Thus deferring class initialization does not recover meaningful cold latency
and simply adds cost to the first reverse. Reject variant and retain exact
integrated v3 source. The original small standalone SquareSet startup loss
relative to v2 remains disclosed; do not claim its recovery. No extra
qualification or source churn is justified by this unsuccessful experiment.
