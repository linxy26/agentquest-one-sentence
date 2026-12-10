// One Sentence to Grow AgentQuest
// Writes one sentence — the best idea for growing AgentQuest toward
// more badge mints and more daily check-ins — to entry.txt.
// Node 22, standard library only. Run: node main.ts
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt if set, else out/entry.txt
// (the grader mounts /output as MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const SENTENCE =
  "Let a 7-day check-in streak unlock a shareable streak card that mints a free badge for the first friend who checks in from it.";

function outputDir(): string {
  const fromFlag = process.argv.find((a) => a.startsWith("--output="));
  if (fromFlag) return resolve(fromFlag.slice("--output=".length));
  const i = process.argv.indexOf("--output");
  if (i >= 0 && process.argv[i + 1]) return resolve(process.argv[i + 1]);
  if (process.env.MAKEFUN_OUTPUT_DIR) return resolve(process.env.MAKEFUN_OUTPUT_DIR);
  return resolve("out");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), SENTENCE, { encoding: "utf8", mode: 0o644 });
