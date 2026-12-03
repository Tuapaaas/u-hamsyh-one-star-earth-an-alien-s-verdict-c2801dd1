// One-Star Earth: An Alien's Verdict
// Writes a single original one-star review of planet Earth, filed by a
// disappointed alien tourist, to <output dir>/entry.txt.
//
// The review: one specific, vivid grievance — the neighbours upstairs have
// been renovating since before the reviewer's species had language, and the
// front desk dismisses the noise as geology — delivered deadpan, closing on
// the verdict a real review site would publish. No dependencies; Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The neighbours upstairs have been renovating since before my species invented language, and the front desk insists the noise is geology. One star; I will not be rebooking.";

// Self-check the competition gate before writing anything:
// entry.txt must be UTF-8 text of 1-250 characters, not only whitespace,
// and at most two sentences (the kit's gate; the judge's brief caps it at two).
function checkGate(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("gate: review is empty or only whitespace");
  }
  if (text.length > 250) {
    throw new Error(`gate: review is ${text.length} characters, over the 250 limit`);
  }
  // Count sentence terminators (. ! ?) that end a sentence. The review's
  // second sentence uses a semicolon, which is not a terminator, so the
  // split below must yield at most 2 non-empty parts.
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length > 2) {
    throw new Error(`gate: review has ${sentences.length} sentences, over the 2 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: review must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("gate: review must not contain links");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
checkGate(REVIEW);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to ${join(outDir, "entry.txt")}`);
