// Monday ate my alarm: one excuse line, 160 characters or fewer.
import { mkdirSync, writeFileSync } from "node:fs";

// Tightened: the lying mug is the punchline, so it lands last and short.
const line =
  "Monday ate my alarm, my keys hid in yesterday's jeans, and my coffee mug says World's Most Punctual — the mug is lying too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
