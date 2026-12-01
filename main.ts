import { mkdirSync, writeFileSync } from "node:fs";

// make.fun one-liner entry: writes the entry text verbatim to /output/entry.txt.
// Node 22+, no dependencies, no network, deterministic output.
// The entry is written exactly as-is, with no trailing newline appended.
const entry =
  "Charming suite, doting staff, but the chef has served the same brown kibble 400 mornings running and still calls it a menu.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
