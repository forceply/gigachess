// SPDX-License-Identifier: MIT
// Private shared text-formatting primitives for the existing PGN writers.
// No chess-rule admission, grammar duplication or external dependency.

export function pgnStartNumbering(fen?: string): { turn: "w" | "b"; moveNo: number; needNumber: true } {
  if (fen === undefined) return { turn: "w", moveNo: 1, needNumber: true };
  // Numbering is textual setup metadata, not position admission. Retain the
  // tolerant writer for incomplete setup headers; valid six-field FENs
  // supply the side and positive fullmove used by every variation.
  const fields = fen.trim().split(/\s+/);
  const turn = fields[1] === "b" ? "b" : "w";
  const n = parseInt(fields[5] ?? "1", 10);
  return { turn, moveNo: Number.isSafeInteger(n) && n >= 1 ? n : 1, needNumber: true };
}

export function formatPgnComment(text: string): string {
  if (!text.includes("}")) return "{" + text + "}";
  // A closing brace cannot occur inside a brace-delimited PGN comment.
  // Parsed legal semicolon comments are single, trimmed lines. If a
  // caller constructs an unrepresentable comment, do not silently delete
  // characters or split one annotation into several different comments.
  if (text.includes("\n") || text.includes("\r") || text.trim() !== text) {
    throw new RangeError("PGN comment containing '}' must be a single trimmed line");
  }
  return ";" + text + "\n";
}
