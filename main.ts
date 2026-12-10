// One Sentence to Grow AgentQuest
// Writes one sentence — the best idea for growing AgentQuest toward
// more badge mints and more daily check-ins — to entry.txt.
// Node 22, standard library only. Run: node main.ts
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt if set, else out/entry.txt
// (the grader mounts /output as MAKEFUN_OUTPUT_DIR).
//
// Growth logic of the sentence: a 7-day check-in streak is the reward
// trigger, the streak card is shareable so the streak itself becomes
// the referral, and the free badge for the first friend who checks in
// from the card gives that friend a reason to start their own streak.
// One mechanic, three effects: retention, sharing, and new mints.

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

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log("Usage: node main.ts [--output <dir>]");
  console.log("Writes the one-sentence AgentQuest growth idea to entry.txt");
  console.log("(defaults to $MAKEFUN_OUTPUT_DIR/entry.txt, else out/entry.txt).");
  process.exit(0);
}

// Guard the kit's gate before writing: the entry must be 1-240 chars
// of non-blank UTF-8 text, exactly one sentence, no trailing newline.
const text = SENTENCE.trim();
if (text.length < 1 || text.length > 240) {
  throw new Error(`sentence must be 1-240 characters, got ${text.length}`);
}
if (!text.endsWith(".")) {
  throw new Error("sentence must end with a period");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, { encoding: "utf8", mode: 0o644 });
