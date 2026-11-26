import { writeFileSync, mkdirSync } from "node:fs";

// Funniest Sign on a Haunted Server Room Door
// u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a
// One line, 96 characters — inside the 1–120 gate.
const entry =
  "PLEASE KNOCK. The ghost on call has worked a 12-hour shift and will possess the nearest printer.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry is ${entry.length} chars, gate is 1-120`);
}
if (entry.trim() !== entry || entry.split("\n").length !== 1) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
