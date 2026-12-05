// The Headline From Crypto's Last Day — make.fun bounty entry.
//
// The entry is a single line: the newspaper headline from crypto's last
// day. One line only. The funniest, sharpest headline wins.
//
// The headline: crypto dies at 17 — young for an asset class, old for a
// fad — and the obituary writes itself. Forty thousand coins survive it,
// not one of them with a use case, and the last true believer is still
// shouting "buy the dip" at the funeral. Newspaper style, all caps, the
// way a real obituary headline reads: name, age, cause, survivors.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline. One line, no trailing newline in the file.
const HEADLINE =
  "CRYPTO, 17, DIES QUIETLY: SURVIVED BY 40,000 COINS, NO USE CASE, AND ONE MAN STILL SHOUTING 'BUY THE DIP'";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Headline must be 1-200 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Headline must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Headline must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT_DIR
// (or MAKEFUN_OUTPUT for a full path) only exists so the entry can be
// tested locally without that sandbox.
function outputPath(): string {
  if (process.env.MAKEFUN_OUTPUT) return process.env.MAKEFUN_OUTPUT;
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  validate(HEADLINE);
  const path = outputPath();
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, HEADLINE, "utf8");
  // Read-back verification: what the grader will read must be exactly
  // what was intended — same bytes, same characters, still one line, and
  // still inside the 1-200 gate after a UTF-8 round trip.
  const back = readFileSync(path, "utf8");
  if (back !== HEADLINE) {
    throw new Error("Read-back mismatch: entry.txt does not match the headline.");
  }
  validate(back);
  console.log(`Wrote ${[...HEADLINE].length} characters to ${path}`);
  console.log("Read-back verified: entry matches the headline exactly.");
}

main();
