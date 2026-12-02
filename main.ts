import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the Final Boss — one original name for a video game's final boss.
// "Threnody Prime": a threnody is a funeral song, and Prime is the apex —
// the last thing the world hears. Two words, spoken aloud it carries the
// weight of a final encounter without explaining itself.
const ENTRY = "Threnody Prime";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1-60 characters, not only
// white space, and one to three words, nothing else. Each rule names its
// own failure so a bad entry can never slip through silently.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
  if (text.length < 1 || text.length > 60)
    throw new Error(`gate: entry must be 1-60 characters, got ${text.length}`);
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("gate: entry must be a single line");
  const count = text.split(/\s+/).length;
  if (count < 1 || count > 3)
    throw new Error(`gate: entry must be 1-3 words, got ${count}`);
}

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and compare
// byte-for-byte so a truncated or altered write is caught, not shipped.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text)
    throw new Error("verify: entry.txt does not match ENTRY byte-for-byte");
}

const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);

console.log(`wrote ${outPath} (${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words)`);
