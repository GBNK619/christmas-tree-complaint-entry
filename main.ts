import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Local paths, if ever needed, are derived from this module's location
// rather than the caller's working directory.
const moduleDir = dirname(fileURLToPath(import.meta.url));
void moduleDir;

const MAX_LENGTH = 200;

const rawLine =
  "Three weeks holding 43 baubles and a star, watered twice, climbed by the cat — and at 6 a.m. you blame ME for the needles on the presents?";

function validateEntry(value: string): string {
  const line = value.trim();

  if (line.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be exactly one line.");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${line.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }

  return line;
}

function main(): void {
  const line = validateEntry(rawLine);
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
}

main();
