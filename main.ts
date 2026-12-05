import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer only accepts 1-140 UTF-8 chars of non-blank text.
const entry =
  "I have kept your rice warm through every breakup, deadline, and 2 a.m. snack - and you still can't tell my cook button from my warm button.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-140 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
