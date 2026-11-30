// main.ts — entry for the make.fun bounty
// "Midnight Red Build: Funniest Agent Excuse"
// (u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
//
// Writes the one-line excuse to <output dir>/entry.txt, where the output
// dir is $MAKEFUN_OUTPUT_DIR when set, otherwise /output. The file holds
// exactly the line below, no trailing newline, so two runs are
// byte-identical and the gate sees 1-200 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The build's still red because at midnight test_auth_login_final_FINAL_v2 started citing labor law and refused to run until I apologize for the 2 a.m. commit.";

function main(): void {
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }
  // The excuse names one test file and one 2 a.m. commit: the joke only
  // works if the whole line stays intact, so never split or rewrap it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outFile}: ${JSON.stringify(text)}`);
}

main();
