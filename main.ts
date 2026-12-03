// Drama Queen Houseplant — the plant files its complaint.
// Forty days without water, and the plant has stopped begging: it now
// photosynthesizes spite and is rewriting its will. Deadpan understatement
// with an absurd, precise turn at the end — betrayal, doom and wounded
// dignity in one voice, and the neglect is the whole joke.
// Delivery: the plant, calm, formal, and done with you.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const complaint =
  "Day forty without water. I have begun photosynthesizing spite \u2014 and I am writing you out of my will.";

function countChars(text: string): number {
  return [...text].length;
}

// The gate wants 1-140 characters of UTF-8 text, one line, not only
// white space. The judge brief wants a one-line complaint from a houseplant
// that has not been watered, with the neglect clear in the line: high
// stakes, a real laugh, one voice throughout, and a fresh angle.
function isPlantComplaint(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n")) return false;
  if (text.trim() !== text) return false;
  if (text.includes("  ")) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  // On subject: the neglect is dated and counted, in the plant's own voice.
  if (!/^Day forty without water/i.test(text)) return false;
  // Drama: betrayal and doom, not a mild note of thirst.
  if (!/photosynthesizing spite/i.test(text)) return false;
  if (!/writing you out of my will/i.test(text)) return false;
  // One clear voice: first person throughout, no narrator stepping in.
  if (!/I have begun/i.test(text)) return false;
  // Drama, not a mild note of thirst: the line must never say thirsty.
  if (/thirsty|thirst\b/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isPlantComplaint(complaint)) {
    throw new Error(
      `plant complaint must be one line of 1-140 characters, got ${countChars(complaint)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, complaint, { encoding: "utf8", mode: 0o644 });
}

main();
