## Context

Exact combined candidate f6fc07fb9439701516d53bbaa7145505479cadd3, source tree d2f74bdf31495f6ffc849548fa3e8f50f65bc555. Latest reference standard matrix 21 confirmed native losses: 6 default constructor, 6 clone, 6 completed reversed array, 3 default+destination count. Mac clone and ARM default+destination count had previously nominal wins on f55; target meaningful real improvements, not rewriting the result.

## Decisions

- Keep exact native Board96 96-byte independently mutable state and externally supplied buffer ownership. Private constructor accepts/copies only owned internal data; no shared mutable snapshots. Test cloned and canonical fresh states, undo, binary/hash, both variants, replay, any raw observable public projection; changing allocation timing must not hide first mutation cost.
- Native ascending iteration uses local lo/hi numeric copies; descending iterator and complete owned descending array are public additive useful APIs, preserve ascending behavior and expose legitimate full result. Historical native iter+reverse composition remains measured.
- Candidate variants: current typed constructor, explicit set, adopt fresh typed copy, adopt slice, adopt ArrayBuffer copy. Each uses distinct backing memory. Scratch variant builds are research only until selected; no changes to compatibility adapters.
- Independent paired A/A+B/B workers, actual pinned refs (including latest chessops), complete output parity and timed output digest/sink. Include construction+first move, clone+first move, all destinations, full SAN/replay, perft, mixed FEN and set-size guards. Do not claim equal internal guarantees where facade lazy snapshots differ from eagerly owned native Board96. Reject trade-offs or explicitly disclose irreducible contract costs.
