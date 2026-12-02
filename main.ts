// Programmer Horoscope — a one-line entry writer built for make.fun.
// It saves the horoscope line as entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single horoscope line submitted for this competition.
const HOROSCOPE =
  "Mars enters your on-call rotation tonight: you will fix production at 3 a.m. with a one-line change, then spend six hours explaining why it took six hours.";

function validate(line: string): void {
  // The gate requires 1 to 159 characters and not only whitespace.
  if (line.trim().length === 0) {
    throw new Error("horoscope must not be blank");
  }
  if (line.length < 1 || line.length > 159) {
    throw new Error(`horoscope length ${line.length} is outside 1-159`);
  }
}

function main(): void {
  validate(HOROSCOPE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  writeFileSync(target, HOROSCOPE, "utf8");
  console.log(`wrote ${target} (${HOROSCOPE.length} characters)`);
}

main();
