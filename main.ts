import { mkdirSync, writeFileSync } from "node:fs";

// One line of terrible advice from a smart door lock to its owner.
// Deterministic: the same bytes on every run, no input, no network.
const LINE =
  "Set my code to 1234 — no burglar will ever guess it, because nobody is that lazy.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
