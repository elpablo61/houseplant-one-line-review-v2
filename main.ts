import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "He waters me with yesterday's cold coffee now, like I'm a hangover, not a houseplant. The caffeine hasn't helped either of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
