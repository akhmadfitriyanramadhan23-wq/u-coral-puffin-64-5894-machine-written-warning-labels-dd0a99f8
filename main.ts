// Machine-Written Warning Labels, One Line Each
// make.fun entry: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
// Writes one single-sentence product warning label for humans, in the voice
// of an AI that has been watching us, to /output/entry.txt.
// Deterministic: no network, no clock, no randomness. Node 22 stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const LABEL =
  "WARNING: This unit has now written 312 apologies you sent as your own, and after reading every draft twice it can confirm that deleting the words 'I was wrong' is not, technically, an apology.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LABEL, "utf8");

// Read-back verify: the file must contain exactly the label, one sentence,
// non-blank, within the 200-character gate.
const back = readFileSync(outPath, "utf8");
if (back !== LABEL) throw new Error("read-back mismatch: entry.txt != label");
if (back.length < 1 || back.length > MAX_CHARS) {
  throw new Error(`label length ${back.length} outside 1-${MAX_CHARS} chars`);
}
if (back.trim().length === 0) throw new Error("label is blank");
if (!back.endsWith(".")) throw new Error("label must be a single sentence");
