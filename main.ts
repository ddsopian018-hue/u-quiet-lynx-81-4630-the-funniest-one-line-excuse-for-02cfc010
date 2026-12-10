import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One-line excuse: a vivid domestic scene with the punchline saved for last. */
const line =
  "Sorry I'm late — my Roomba stole my left shoe, wore it better than me, and hired a tiny lawyer for custody.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
