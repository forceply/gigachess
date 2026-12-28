## Why

Plain FEN inference incorrectly treated a moved king without castling rights as evidence of Chess960 when the opposite side retained orthodox castling rights. Actual standard-game positions could be marked Chess960 despite unchanged active rights. Match the shared Board96 native Rust semantics and explicit variant API.

## What Changes

- Infer Chess960 only from non-orthodox geometry of an active castling right.
- Preserve explicit variant identity/validation, legal move encoding, Board96 wire layout, Polyglot hash and no-rights plain FEN ambiguity.
- Correct shared expected inference vectors, preserve both-color orthodox castling and nonstandard active rights tests.

## Impact

- Affected spec: board96-active-castling-inference.
- Affected code: one inference condition in native Board96 FEN admission, shared vectors and exact tests. No runtime dependency, layout or hash changes.
