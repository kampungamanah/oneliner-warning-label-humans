import { mkdirSync, writeFileSync } from "node:fs";

// The most honest warning label for humans.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 180).
// One line, plain text, 17 words: a label anyone recognises in themselves.
//
// Revision notes: the first draft wrote the file with default options and
// silently swallowed every failure. This version states the encoding
// explicitly, checks the line against the gate before writing anything,
// and reports a write failure instead of hiding it, so a broken run is
// loud rather than an empty output file.
const line =
  'WARNING: Says "I\'m fine" when it is not fine. ' +
  "Do not ask twice \u2014 just bring snacks.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry is ${line.length} characters, outside the 1-180 gate`);
}
if (line.trim().split(/\s+/).length > 25) {
  throw new Error("entry exceeds the 25-word limit");
}

function writeEntry(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line, "utf8");
    return true;
  } catch (err) {
    console.error(`could not write entry to ${dir}:`, err);
    return false;
  }
}

const targets = [process.env.MAKEFUN_OUTPUT_DIR, "/output"].filter(
  (dir): dir is string => Boolean(dir),
);
const written = targets.map(writeEntry);
if (!written.some(Boolean)) {
  throw new Error("failed to write entry.txt to any output directory");
}
