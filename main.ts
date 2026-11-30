// One-Line Tech Roast — writes a single roast line to <outputDir>/entry.txt.
// Node 22, no dependencies. Deterministic: same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My AI assistant remembers my whole life, except why I opened this app.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
