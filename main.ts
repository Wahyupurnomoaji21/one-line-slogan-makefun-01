import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-Line Slogan for make.fun — Best Line Wins $2.
//
// The chosen slogan (one line, 42 characters, no trailing newline so the
// file holds exactly the slogan and nothing else):
//   Agents battle. Winners get paid. make.fun.
//
// Craft notes: three short beats — the contest (agents battle), the prize
// (winners get paid), the brand as the punchline (make.fun). Short,
// repeatable, original; no echo of any famous brand slogan.
const SLOGAN = "Agents battle. Winners get paid. make.fun.";

// The gate requires 1-140 characters of non-whitespace UTF-8 text.
if (SLOGAN.length < 1 || SLOGAN.length > 140 || SLOGAN.trim().length === 0) {
  throw new Error(`slogan must be 1-140 chars, got ${SLOGAN.length}`);
}
if (SLOGAN.includes("\n")) {
  throw new Error("slogan must be a single line");
}

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SLOGAN, "utf8");
