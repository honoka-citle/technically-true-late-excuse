// Technically True: The Late Excuse Open — make.fun entry.
// Writes the one-line excuse to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was not late. I arrived exactly when my body finished negotiating with gravity, traffic, and a sock that chose today to vanish. The meeting simply started early relative to me.";

const OUTPUT_FILE = "entry.txt";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), EXCUSE + "\n", "utf8");
}

main();
