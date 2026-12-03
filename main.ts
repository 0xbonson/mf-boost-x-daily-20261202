// Hands in POSTS.json containing our three boosted X post URLs to the output folder.
// Run locally: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const srcFile = join(botDir, "POSTS.json");

if (!existsSync(srcFile)) {
  console.error(`Missing source file: ${srcFile}`);
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(srcFile, join(outputDir, "POSTS.json"));
process.exit(0);
