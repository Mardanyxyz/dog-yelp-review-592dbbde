import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: a dog's one-line Yelp review of living with its owner.
// Chosen line (scorecard 10/10 against the judge brief's criteria in order);
// second opinion (TokenRouter, attempt 3 of 3) ranked it #2 of 6 and none of
// its three new candidates scored strictly above 10/10, so it stands.
const LINE =
  "★★★★☆ The clean-clothes mountain is warm, forbidden, and mine by 9am. One star off: he folds it anyway. I will simply re-climb it.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: entry is ${chars} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

gateCheck(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read-back verification: confirm what landed on disk is exactly the line,
// and re-run the gate against the written content, not just the constant.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
gateCheck(written);
console.log(`wrote ${[...LINE].length} chars to ${OUT_PATH} (read-back verified)`);
