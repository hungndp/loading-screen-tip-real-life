// SPDX-License-Identifier: MIT
// One loading-screen tip for real life: the 3:17am smoke-alarm chirp,
// a chair, a held button, and Dave as the landing gear.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "Tip: When the smoke alarm chirps at 3:17am, climb onto a chair and hold its button down; ";
const PUNCH = "Dave, asleep below, will absorb fall damage.";
const tip = SETUP + PUNCH;

function gateCheck(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 160 || text.trim().length === 0) {
    throw new Error(`gate check failed: ${count} characters`);
  }
  return count;
}

const charCount = gateCheck(tip);

function writeAndVerify(text: string): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, text, "utf8");
  if (readFileSync(outputPath, "utf8") !== text) {
    throw new Error("read-back verification failed");
  }
  return outputPath;
}

const outputPath = writeAndVerify(tip);
console.log(`wrote ${charCount} characters to ${outputPath}`);
