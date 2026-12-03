// Entrypoint for a make.fun bounty submission ("boost-x-daily-20261202-0600").
// In make.fun's grading runner, the submitted repo is mounted at MAKEFUN_BOT_DIR
// and expected deliverables must be written into MAKEFUN_OUTPUT_DIR.
// Because the graded work for this bounty consists of the three X posts listed in
// POSTS.json, this script simply delivers that manifest to the output folder.
// Run locally: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Honour make.fun runner environment overrides, falling back to container defaults.
const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const srcFile = join(botDir, "POSTS.json");

// Fail fast if the X-post URL manifest is missing, otherwise ensure the output
// directory exists and copy POSTS.json there for the evaluator to read.
if (!existsSync(srcFile)) {
  console.error(`Missing source file: ${srcFile}`);
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(srcFile, join(outputDir, "POSTS.json"));
process.exit(0);
