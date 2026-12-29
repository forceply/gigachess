# GigaChess 0.10.0 — final nonpublishing archive acceptance

Version-stamped candidate 56764d87324e811749556e06dc21ddd8ad9e4bf6
on branch release/0.10.0-candidate; source tree unchanged exact selected
v3 e42845150c1a88b21f24ab16c85e5ca9c24db08b.
[Official nonpublishing rehearsal](https://github.com/forceply/gigachess/actions/runs/52441576661)
job162225671312, manual workflow_dispatch, completed success. Typecheck,
full workspace tests, board96/variant parity, quick gates24/24 and
actual package consumer all pass. Publication, public registry check
and GitHub Release creation all explicitly skipped.

## Actual archive identity

- File gigachess-0.10.0.tgz, 222,987 bytes.
- SHA-256 ef43ee2aed82d863781361e72e8468f250647d3a01636eacd2e83be5be288e61
- SHA-512 SRI sha512-i8/mhiS4JCLklYg4cbAZUW/ioiLjIRT2pzs5kSq/CLnkc92bRhFaqcYiAlINCo9r+JaxrM0YGf42vbXTfLUjJg==
- SHA-1 7aa294a36905c76d70935c00e37336046bc587d7

Downloaded actual Actions artifact, independently recomputed all hashes
and compared npm manifest integrity and shasum. All 148 shipped dist
files SHA256-identical to each of eight independently qualified v3
installed-package identity lists (normalize Windows path separators).
160 archive files total, public MIT package metadata version0.10.0,
zero runtime dependencies, 17 package exports, new migration and
qualification docs included; no private source/bench/test/credential
directories. Runtime SHA maps and raw archive retained here.

Independent clean offline npm install, official packaged consumer:
root/core/fast and both adapters PASS, perft(3)=8902, exact start
Polyglot key, docs gate and package lock SRI/zero dependencies.
Additional installed API smoke: root/core Board96 same identity,
legalSanMoves full/single-origin output/ownership, direct descending
array, live streaming reverse iterator source snapshot, inactive
king FEN standard inference all PASS.

## Owner release decision

Correctness, source identity, provenance and packaging ACCEPT for
exact rehearsed candidate. Recommend version0.10.0 (additive public
APIs and explicit FEN inference fix, performance improvement).
Warm candidate bounded ACCEPT. Explicit owner acknowledgment required:
standalone Chessops SquareSet startup vs intermediate v2 ~7–9%
adverse on four configs, ~0.06–0.13 ms absolute median (still faster
than actual published0.9.0); one previous fast ready v2 timing signal,
no universal fastest or literal zero-regression claim. All36 cold
and18 ready comparisons vs published confirmed improvement, native
complete five workflows on six configs all30/30 confirmed against both
peers and own adapter. Complete final v3/v4 disposition and amounts
at [selection receipt](https://github.com/forceply/gigachess/blob/7ecdbe122b5cd140ac73f1a2d90f62b33164ad28/bench/results/combined-qualification-v4/mac-final/REVIEW.md),
[exact v3 practical workflow results](https://github.com/forceply/gigachess/blob/36da6750651be2fa775a5d8a2a7247a836554a3c/bench/results/combined-qualification-v3/paired-developer-final/REVIEW.md).

Current main has separately published docs commit71eb3a2, not an
ancestor of this candidate. Preserve docs history in deliberate
integration; if merge/rebase changes final tree or package bytes,
repeat official nonpublishing rehearsal at actual final commit and
check all dist hashes again. No force update. Only after owner
explicitly authorizes release should merge and version tag/publish be
considered; release workflow publishes only on tag push, and must
verify public registry SRI and consumer after release. No merge,
tag, npm publish, GitHub Release creation, OpenSpec archival, or
consumer propagation performed by this audit.
