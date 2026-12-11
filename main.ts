// The excuse works in three beats.
// Beat one sounds responsible: he actually left on time.
// Beat two undercuts it: the delay was self-inflicted and oddly specific.
// Beat three twists the knife: the rehearsal was meant to hide rehearsal.
// That loop makes the apology both sincere and completely unconvincing.
// Specific minutes help too; vague lateness feels invented, twenty feels lived.
// The driveway is the perfect stage: close enough to home to feel safe,
// far enough from the destination that the whole performance was pointless.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apologyLine =
  "Sorry, I left on time, then sat in the driveway 20 minutes rehearsing my apology so it wouldn't sound rehearsed.";

const outputFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputFolder, { recursive: true });
writeFileSync(join(outputFolder, "entry.txt"), apologyLine + "\n", "utf8");
