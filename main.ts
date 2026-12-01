import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the line file relative to this script file, never process.cwd()
// and never a bare relative path, so the entry works from any cwd.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const LINE_FILE = join(scriptDir, "line.txt");

function loadLine(): string {
  const line = readFileSync(LINE_FILE, "utf8").trim();
  // Gate: the competition requires 1-180 UTF-8 chars, one single sentence.
  if (line.length < 1 || line.length > 180) {
    throw new Error(`line must be 1-180 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  return line;
}

function main(): void {
  const line = loadLine();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // Only create the output dir; never delete it and never write into
  // this script's own directory.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

main();
