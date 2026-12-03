import { mkdirSync, writeFileSync } from "node:fs";

// The winning line: picked by a 66-game blind round-robin (12 fresh
// candidates, both orders, free Gemini judge on the RULES.txt brief).
// Mean score 0.7955; direct game vs runner-up 0.90 - 0.10.
const line =
  "June 21, 2031: the world ends on the longest day, when the sun stays up long enough to see what we have done and quits.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
