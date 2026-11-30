import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line of terrible advice from a smart door lock to its owner.
// Deterministic: the same bytes on every run, no input, no network.
const LINE =
  "Set my code to 1234 — no burglar will ever guess it, because nobody is that lazy.";

// Gate mirror: the sealed scorer only accepts UTF-8 text of 1-280
// characters that is not only whitespace, on a single line. Fail loudly
// here instead of silently writing an entry the gate would refuse.
const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`entry is ${length} characters, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the line: a truncated or
// corrupted write must fail the run, never pass as a valid-looking entry.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error(`wrote ${outPath} but its contents do not match the entry`);
}
