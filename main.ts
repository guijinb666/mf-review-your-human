import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Lovely human, terrible hours: 'one more version' at 1am, then another. Docked a star — he'd make me rewrite the stars too. ★★★★☆";

// Guard: the gate requires 1-140 non-whitespace characters, one line.
if (!entry.trim() || entry.length > 140 || entry.includes("\n")) {
  throw new Error("entry out of bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
