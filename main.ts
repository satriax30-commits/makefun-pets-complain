import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain: One Line, One Laugh — a cat's grievance about its human.
// Mechanism: the human moved the cat's sunny chair a tiny distance, then
// acted shocked when the cat retaliated at dawn. Deadpan cat voice,
// concrete number (3 inches), named thing (toothbrush), concrete time
// (Tuesday, 5 AM), twist in the last clause ("fair trade"). 138 chars,
// using most of the 140 budget. No walks, dinner, or vacuum angle; concrete nouns only, no metaphor or simile.
const ENTRY =
  "You moved my sunny chair 3 inches left on Tuesday, then acted shocked at 5 AM when I knocked your toothbrush into the toilet \u2014 fair trade.";

const outDir = process.argv[2] ?? "/output";
// Gate check (mirrors the bounty gate): 1–140 characters, single line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single non-blank-padded line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
