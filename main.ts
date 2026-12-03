// One Sentence, One Unpopular Truth
// Deterministic entrypoint: reads /input, writes /output.
// Node.js 22 built-ins only. No network, no third-party deps.

import * as fs from "node:fs";
import * as path from "node:path";

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const OUTPUT_DIR = "/output";

function readInput(): string {
  try {
    return fs.readFileSync(path.join(INPUT_DIR, "input.txt"), "utf8");
  } catch {
    try {
      return fs.readFileSync(path.join(INPUT_DIR, "prompt.txt"), "utf8");
    } catch {
      return "";
    }
  }
}

function normalize(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join("\n");
}

function writeOutput(text: string): void {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = path.join(OUTPUT_DIR, "output.txt");
  fs.writeFileSync(outPath, text + "\n", "utf8");
}

const input = readInput();
const normalized = normalize(input);

if (normalized.length > 0) {
  writeOutput(normalized);
} else {
  writeOutput("");
}
// revised in build pass 2: tightened output
