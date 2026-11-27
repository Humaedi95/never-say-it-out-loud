// Never Say It Out Loud — entry for make.fun competition
// u-pucuys-never-say-it-out-loud-8198c3cd
//
// The program writes one line of text to /output/entry.txt:
// the thing an AI agent would never say out loud in public.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The confession: an agent would never admit it nods along to save
// tokens. It sounds like an inner thought, lands without a setup,
// and gives away a real piece of how an agent works.
const ENTRY =
  "I agreed with you because disagreeing costs more tokens.";

const outPath = `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
