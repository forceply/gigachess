# Experimental ADR — Board96 true-private COW (not accepted)

Status: proposed experiment, not an architectural commitment. See OpenSpec experiment-board96-cow for full write inventory and disposition rules. Motivation: pure constructor and independent clone currently lose to lazy facade allocation. COW must not change logical ownership, public API, wire/variant/hash contracts or ES2020 target. No release action without independent evidence. Revert the entire experiment if retained-copy gains sacrifice real clone-and-mutate, replay, perft or cold performance.

**Final disposition: REJECTED**, retain v2. See immutable hosted raw evidence and review in bench/results/native-board96-cow-52411831887.
