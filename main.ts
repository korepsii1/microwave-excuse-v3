import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location, never from the process cwd:
// the grader runs `node /bot/main.ts` from cwd `/`, so relative paths break.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

// The grader's output directory is absolute; never write into the repo
// itself (the repo is read-only during grading).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = readFileSync(entryPath, "utf8").trimEnd();

// Gate from the bounty rules: UTF-8 text, 1-280 chars, one line, not blank.
// trimEnd() strips only the file's trailing newline so the length check
// measures the entry itself, not the newline that terminates the file.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
console.log(`Wrote ${entry.length}-character entry to ${join(outDir, "entry.txt")}`);
