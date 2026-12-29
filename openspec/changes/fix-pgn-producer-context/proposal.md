# Fix PGN producer context and literal closing braces

## Why
The published 0.10.0 tolerant GameTree writer emits invalid black-first RAV numbering and changes a valid single-line comment containing a literal closing brace into additional move tokens. It also restarts setup FEN fullmove numbering. The existing chesstree facade shares the comment delimiter defect. The admitted evidence is the public GigaChess source and PgnVault strict-consumer repro; no restricted source is consulted.

## What Changes
- Inherit the replaced move's side and fullmove number through every nested RAV and initialize mainline numbering from setup FEN metadata.
- Use a single private formatter for core and chesstree comments; preserve a legal semicolon line and its newline when a literal closing brace cannot appear in a brace comment.
- Refuse unrepresentable manually constructed single comments rather than silently alter annotation data.
- Keep the current public GameTree, parser, native board, moves2 and dependency boundaries unchanged; PgnVault remains the owning advanced PGN library and an independent qualification oracle only.

## Impact
- Affected specs: purechess-pgn-fen
- Affected code: pure PGN writers, private formatting helper, regression/paired benchmark qualification
