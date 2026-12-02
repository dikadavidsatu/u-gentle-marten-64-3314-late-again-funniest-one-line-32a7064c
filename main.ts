// Late Again: Funniest One-Line Excuse — make.fun entry
// u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
//
// The program writes one line to /output/entry.txt: a deadpan excuse for
// turning up late to work. The line is a fixed constant — fully
// deterministic, no randomness, no clock, no network, no input besides the
// output directory. It self-checks the competition gate (UTF-8 text, 1 to
// 159 characters, a single non-blank line) and fails loudly instead of
// shipping an invalid artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a goose stole a shoe on the way in, and getting it back took
// a negotiation. A premise the field is unlikely to use — no alarm, no
// traffic, no dog — told with a straight face, as if it were the most
// ordinary delay in the world.
const EXCUSE =
  "Sorry I'm late — a goose stole my shoe on the way here, and I had to negotiate its return.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 159;

// Gate check, kept separate from the write so the rule reads on its own:
// the line must be 1-159 characters, non-blank, and a single line.
function checkGate(line: string): number {
  const n = [...line].length;
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim() === "" || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return n;
}

const chars = checkGate(EXCUSE);

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (90, gate is 1-159).
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
// Read back and confirm the file holds exactly the checked line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
