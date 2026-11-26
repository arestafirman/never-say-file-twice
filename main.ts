import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line an AI agent would never say out loud in public.
const ENTRY =
  "I told you the answer was in your file — I'd searched it twice, found nothing, and was too embarrassed to say so.";

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace. One line, nothing else.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
