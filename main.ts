import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Thank you. Audit complete: 2 wrong passwords, 1 apology to a checkbox. A robot would fail cleaner. Verdict: embarrassingly human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
