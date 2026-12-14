// The Funniest Excuse You Overslept With — a make.fun one-liner entry.
//
// The joke in one beat: the dream already did the whole morning routine,
// so waking up feels like being asked to work a second, unpaid shift.
// "for free" is the sting — the commute was already suffered once,
// and nobody is paying overtime for the rerun.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I dreamed I got up, showered, and commuted — then woke up and refused to do it all again for free.";

// Kit gate: one text, 1-120 characters, not only whitespace.
// Counted in UTF-16 code units; the em dash is one unit, so the
// 98-char line sits comfortably under the cap with room to spare.
// Keep the line tight and single-line so it lands in one reading.
function validateExcuse(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`excuse must be 1-120 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not have leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must be a single line");
  }
}

function main(): void {
  validateExcuse(EXCUSE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Create the output dir if needed; never delete the dir itself
  // (the grader may mount it as a volume).
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  // Exact line, UTF-8, no trailing newline.
  writeFileSync(outputPath, EXCUSE, "utf8");
}

main();
