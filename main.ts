// younger-self-line-20261127
// make.fun bounty: "One Line to Your Younger Self".
// The entry is a single line of advice, max 200 characters.
// This script runs every rule check, then writes the line out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Stop saving the good plates for guests who never come; the occasion is Tuesday.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

type Rule = { name: string; test: (text: string) => string | null };

const RULES: Rule[] = [
  {
    name: "not-empty",
    test: (t) => (t.length === 0 ? "entry is empty" : null),
  },
  {
    name: "max-length",
    test: (t) =>
      t.length > MAX_CHARS ? `entry is ${t.length} chars, over ${MAX_CHARS}` : null,
  },
  {
    name: "min-length",
    test: (t) => (t.length < MIN_CHARS ? "entry is too short" : null),
  },
  {
    name: "single-line",
    test: (t) => (t.includes("\n") || t.includes("\r") ? "entry spans more than one line" : null),
  },
  {
    name: "clean-spacing",
    test: (t) =>
      t.trim() !== t || t.includes("  ") ? "entry has bad spacing" : null,
  },
  {
    name: "real-words",
    test: (t) => (t.split(" ").length < 4 ? "entry has too few words" : null),
  },
];

function validate(text: string): void {
  for (const rule of RULES) {
    const problem = rule.test(text);
    if (problem !== null) throw new Error(`rule ${rule.name} failed: ${problem}`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, `${ENTRY}\n`, "utf8");
  console.log(`wrote ${ENTRY.length}-char entry to ${outFile}`);
}

main();
