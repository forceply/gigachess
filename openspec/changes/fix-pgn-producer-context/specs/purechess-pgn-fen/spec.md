## ADDED Requirements

### Requirement: PGN writers SHALL preserve numbering context and representable annotation text
The existing pure PGN writer and chesstree compatibility formatter SHALL emit legal move indications for the starting FEN side/fullmove and the replaced move's inherited context in every nested RAV. They SHALL preserve all representable legal single comments, using a terminating semicolon line when a literal closing brace makes brace delimiters impossible. Manually constructed single comments that cannot be emitted as one legal lossless PGN comment SHALL fail explicitly rather than silently corrupt the game. No advanced PGN grammar or runtime dependency shall be introduced.

#### Scenario: Black-first nested alternative
- **WHEN** a GameTree has a black alternative to move 17 in a noninitial setup, with another black alternative nested inside it
- **THEN** both alternatives begin with `17...` and their continuation uses `18.` for White, with identical tree semantics on strict reparse

#### Scenario: Literal closing brace retained in an annotation
- **WHEN** a legal semicolon comment contains a literal closing brace, including at the end of a recursive variation
- **THEN** both public writers emit a semicolon comment terminated by a newline before subsequent move, RAV close or result, and strict reparse preserves moves and comment attachment exactly

#### Scenario: Unrepresentable manually supplied single comment
- **WHEN** a caller supplies a single comment containing both a literal closing brace and a line break
- **THEN** the writer fails explicitly instead of splitting or stripping its contents
