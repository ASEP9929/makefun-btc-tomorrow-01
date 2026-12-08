// BTC Tomorrow: Sharpest Price Call Wins
// Writes a fixed, deterministic one-call BTC prediction for 9 Dec 2026
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt for local runs).
// Anchor: BTC $46,844 on 8 Dec 2026 (CoinGecko, checked by coordinator).
// No network, no clock, no randomness: every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin pushes to $48,500 tomorrow as dip buyers defend $46,000 after the sharp flush, with spot demand absorbing each sell-off into the daily close. The call is dead on a daily close below $45,800.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
} catch {
  // Fallback for local runs where /output is not writable: same bytes.
  mkdirSync("./output", { recursive: true });
  writeFileSync(join("./output", "entry.txt"), ENTRY, "utf8");
}
