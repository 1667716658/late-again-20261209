// Late Again: The One-Line Excuse-Off (Node standard library only).
// Writes the single late excuse (113 of at most 140 characters) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late—my alarm snoozed itself, my keys hid, and my cat sat on my shoes like she was approving my outfit.";

if (
  entry.trim().length === 0 ||
  entry.length < 1 ||
  entry.length > 140 ||
  /[\r\n]/.test(entry) ||
  !entry.endsWith(".")
) {
  throw new Error(`entry must be one line of 1-140 characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
