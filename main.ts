// What the Fridge Grumbles at 2 AM — one-line entry for make.fun.
// The fridge speaks for itself: first person, cold, and very tired of
// being opened, stared into, and closed again in the dark.
// Writes the line (plus a single trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Open, stare, close, repeat at 2 AM. I'm a fridge, not a slot machine, and that yogurt from November is never paying out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
