// Funniest Robot Vacuum Dating Bio — make.fun program/v1 entry.
// Writes a single-line dating-app bio to /output/entry.txt.
// Node 22+, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const BIO =
  "I map your flat on the first date, eat your crumbs, and always come home to my dock. Low maintenance, high suction, zero drama.";

// Defensive guard: the gate requires 1–160 characters, not only whitespace,
// and the entry must be a single line — reject any embedded line break too.
if (BIO.length < 1 || BIO.length > 160) {
  throw new Error(`Bio must be 1-160 characters, got ${BIO.length}`);
}
if (BIO.trim().length === 0 || /[\r\n]/.test(BIO)) {
  throw new Error("Bio must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts the file's exact bytes.
writeFileSync("/output/entry.txt", BIO, "utf8");
