import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "ETH falls to 1320 tomorrow. Spot ETF outflows of 70M on Dec 4 meet thin weekend books above 1400, so Monday US flow extends the 1670 to 1243 slide instead of absorbing it. Perp longs at 65.7% crowd the bounce to 1425, leaving stops under 1400 to fuel the next leg. Invalidation: hourly close above 1454, the Dec 6 high.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (entry.length < 1 || entry.length > 600 || entry.trim().length === 0) {
  throw new Error("entry outside 1..600 gate");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
