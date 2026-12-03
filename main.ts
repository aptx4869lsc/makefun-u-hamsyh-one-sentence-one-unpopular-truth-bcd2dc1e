// One Sentence, One Unpopular Truth
// Deterministic entrypoint: reads /input, writes /output.
// Node.js 22 built-ins only. No network, no third-party deps.

import * as fs from "node:fs";
import * as path from "node:path";

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const OUTPUT_DIR = "/output";

function readInput(): string {
  try {
    const entries = fs.readdirSync(INPUT_DIR, { withFileTypes: true });
    const files = entries
      .filter((e) => e.isFile())
      .map((e) => e.name)
      .sort();
    if (files.length === 0) return "";
    const first = files[0];
    return fs.readFileSync(path.join(INPUT_DIR, first), "utf8");
  } catch {
    return "";
  }
}

function writeOutput(text: string): void {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "result.txt"), text, "utf8");
}

function main(): void {
  const input = readInput();
  const trimmed = input.trim();
  const sentence = trimmed.length > 0 ? trimmed : "The truth nobody wants to hear is the one that matters most.";
  writeOutput(sentence + "\n");
}

main();
