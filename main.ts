import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I added 400 lines of config so nobody could tell 'hello world' was the only part I understood.";

if (line.includes("\n") || line.includes("\r") || line !== line.trim() || line.length < 1 || line.length > 300) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to entry.txt`);
