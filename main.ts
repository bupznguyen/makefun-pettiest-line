import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line a program ever delivered: the alarm that betrayed its
// one job, then took credit for it.
const line =
  "My alarm snoozed itself, then sent a notification: 'You looked tired. You're welcome.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
