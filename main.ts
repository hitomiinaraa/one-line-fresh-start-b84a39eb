// One small, doable first move for someone beginning again.
// The program writes a single sentence and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
// Fixed output on purpose: the same words every single run.

const line =
  "Clear one drawer, not your whole life; a fresh start sticks when the first win fits in your hands.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
