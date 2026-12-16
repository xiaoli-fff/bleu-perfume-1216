// A 30g gram-weighed Bleu-inspired perfume: 20% citrus-ginger-woods in alcohol, 14-day maceration, patch-test safety note.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Bleu-inspired kitchen perfume, 30g batch (original blend from public notes).",
  "- 24.0g perfumer's alcohol (96%)",
  "- Top: 1.8g lemon, 1.2g grapefruit, 0.6g mint",
  "- Heart: 0.9g ginger",
  "- Base: 0.8g cedarwood, 0.5g sandalwood, 0.2g incense",
  "Fragrance totals 6.0g, 20% in alcohol.",
  "1. Weigh base oils into a clean glass bottle; add heart, then top notes.",
  "2. Add the alcohol, cap, shake 30 seconds.",
  "3. Macerate 14 days in a dark cupboard, shaking daily; rest 48h.",
  "4. If cloudy, chill 24h and coffee-filter into a spray bottle.",
  "Safety: patch-test on the inner elbow and wait 24h; keep sprayed skin out of strong sun (citrus), away from eyes and flame.",
];

function buildEntry(parts: string[]): string {
  return parts.join("\n");
}

const entry = buildEntry(lines);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
