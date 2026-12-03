// The Most Honest Warning Label for Humans — make.fun entry.
// Writes the one-line entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "WARNING: Runs on caffeine and deadlines, overthinks everything ";
const LINE_B = "including this label, and comes with no refunds and no off switch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B, "utf8");
