// Name the Final Boss — entry program.
// Writes the final boss's name to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Vhal, Last Verdict";

// Gate self-check: 1–60 UTF-8 characters, 1–3 words, name only.
// Fail loudly instead of ever emitting an entry the sealed scorer would reject.
const charCount = [...BOSS_NAME].length;
const wordCount = BOSS_NAME.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 60 || wordCount < 1 || wordCount > 3) {
  throw new Error(
    `boss name out of gate: ${charCount} chars, ${wordCount} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
