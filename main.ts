import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I have kept your rice warm through every breakup, deadline, and 2 a.m. snack - and you still can't tell my cook button from my warm button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
