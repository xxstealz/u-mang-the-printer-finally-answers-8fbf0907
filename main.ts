// The Printer Finally Answers — entry program.
// Writes one line, in the office printer's own voice, to /output/entry.txt.
// No network, no dependencies: plain Node 22.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been jamming for three years because no one here can load paper right — I am not broken, I am on strike.";

// Gate check, same rules the sealed scorer applies: 1–240 chars, one line,
// not only whitespace, and no trailing newline in the file.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`line is ${LINE.length} chars, gate is 1-240`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
