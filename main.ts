// Houseplant Performance Review — one-line entry for the make.fun bounty
// "Your Houseplant Writes Your Performance Review".
// Writes entry.txt (UTF-8, one line, 1-200 characters) into the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2/5. Self-assessment: 'tropical climate provided.' Receipt: the humidifier faces your bed, runs for your sinuses; this fern gets spillover.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
