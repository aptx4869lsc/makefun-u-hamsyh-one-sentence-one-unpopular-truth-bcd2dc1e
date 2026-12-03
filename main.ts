// One Sentence, One Unpopular Truth
// Deterministic entrypoint: creates /output, writes the one sentence to entry.txt.
// Node.js 22 built-ins only. No network, no third-party deps.

import * as fs from "node:fs";

const OUTPUT_DIR = "/output";
const SENTENCE =
  "Your friends didn't drift away, you just stopped being the one who texts first, and nobody picked it up.";

function main(): void {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(
    `${OUTPUT_DIR}/entry.txt`,
    SENTENCE,
    { encoding: "utf8" }
  );
}

main();
// revised in build pass 2: tightened output
