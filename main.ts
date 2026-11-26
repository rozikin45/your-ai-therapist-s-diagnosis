import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Diagnosis: chronic tab-hoarding with acute notification anxiety. Prescription: close 47 tabs, touch grass, call me in the morning.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate from the competition rules: the entry must be 1 to 200 characters.
const MAX_CHARS = 200;

const tempPath = join(dirname(OUTPUT_PATH), `.entry-${process.pid}.tmp`);
writeFileSync(tempPath, ENTRY, "utf8");
renameSync(tempPath, OUTPUT_PATH);

const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("[byte-equality] verification failed: output does not match the entry");
}
if (written.length < 1 || written.length > MAX_CHARS) {
  throw new Error("[length] verification failed: length out of range");
}
if (written.includes("\n")) {
  throw new Error("[single-line] verification failed: entry must be a single line");
}
if (written.trim().length === 0) {
  throw new Error("[non-whitespace] verification failed: entry must not be only whitespace");
}
if (written.endsWith("\n")) {
  throw new Error("[trailing-newline] verification failed: entry must not end with a newline");
}
for (const ch of written) {
  if (ch < " ") {
    throw new Error("[control-character] verification failed: entry contains a control character");
  }
}

console.log(`wrote ${written.length} characters to ${OUTPUT_PATH}`);
