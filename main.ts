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
    return "";
  }
}

function writeOutput(text: string): void {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "result.txt"), text, "utf8");
}

function main(): void {
  const raw = readInput();
  const trimmed = raw.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const verdict = trimmed.length > 0 ? "one_sentence" : "empty";
  writeOutput(
    JSON.stringify({
      verdict,
      words,
      truth: "The most unpopular truth is the one nobody says out loud.",
    }),
  );
}

main();
