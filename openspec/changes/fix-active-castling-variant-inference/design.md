## Decision

When variant is not explicitly supplied, FEN has castling geometry evidence only for active rights. For each active right, nonstandard king or rook square identifies Chess960. An inactive king can be anywhere legal and does not establish variant. Without nonorthodox active rights, infer standard; callers preserving Chess960 shall use explicit variant because FEN alone may be ambiguous. Existing explicit Chess960 with orthodox active geometry remains valid. An active nonorthodox right cannot be forced to standard.

Remove the redundant post-loop condition that considered both kings whenever any rights were present. Keep active-right validation/scanning and moves2 unchanged. The flag byte 78 differs only where prior inference was erroneous; Polyglot hash and all other binary bytes unchanged for same logical state. Exact source correction separate from performance changes; no release action until combined JS and Rust qualification.
