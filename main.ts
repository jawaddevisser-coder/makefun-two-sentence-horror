import { mkdirSync, writeFileSync } from "node:fs";

// Two-sentence horror: I taught the smart speaker to speak in my dead
// grandmother's voice — and last night it called my name from the
// kitchen while I was the only one home.
const LINE =
  "I finally taught the smart speaker to answer in my dead grandmother's voice. Last night it called my name from the kitchen — and I was the only one home.";

// Self-check: the sealed gate wants 1-400 characters, not only white
// space. The story must also be exactly two sentences — two periods,
// ending on one. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 400 ||
  LINE.trim() !== LINE ||
  (LINE.match(/\./g) || []).length !== 2 ||
  !LINE.endsWith(".")
) {
  throw new Error(`line must be 1-400 chars (got ${LINE.length})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
