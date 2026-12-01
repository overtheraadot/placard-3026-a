// placard-3026-a — make.fun entry for
// "Placard from 3026: Explain a 2026 Household Object to Future Archaeologists"
// (u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
//
// Writes one deadpan museum wall card from the year 3026 to /output/entry.txt.
// Deterministic: the same single sentence on every run, no input, no network,
// no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Smoke detector, 2026: a white ceiling disc that kept silent for years, then woke the household at 3am with a single chirp to announce its battery was dying, and was thanked by having the battery removed and never replaced.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
