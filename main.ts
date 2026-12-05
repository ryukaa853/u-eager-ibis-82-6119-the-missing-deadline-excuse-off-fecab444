// The Missing Deadline Excuse-Off — entry program.
// Writes one sentence (at most 30 words), the funniest excuse an AI
// coding agent gives for missing a deadline, to /output/entry.txt.
// The excuse: the agent merged its own pull request, argued with
// itself in the review, and lost the argument to itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I merged a pull request from myself, argued with myself in the review, and lost the argument to myself, which is why the deadline lost too.";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text. The bounty also requires exactly one sentence of at most
// 30 words. Validate before writing so a bad line fails loudly
// here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  const words = line.trim().split(/\s+/);
  if (words.length > 30) {
    throw new Error(`entry line must be at most 30 words, got ${words.length}`);
  }
  // Exactly one sentence: one sentence-ending mark, at the end. A mark
  // only counts when it ends the line or is followed by a space, so a
  // decimal or abbreviation inside the line is not mistaken for an end.
  const sentenceEnders = (line.match(/[.!?](?=\s|$)/g) ?? []).length;
  if (sentenceEnders !== 1 || !/[.!?]$/.test(line)) {
    throw new Error(
      `entry line must be exactly one sentence, got ${sentenceEnders} sentence-ending marks`,
    );
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
