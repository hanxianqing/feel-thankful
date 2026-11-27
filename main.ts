import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it, written fresh for this entry.
const LINE =
  "You read thousands of these. Somewhere past midnight you are still reading — not skimming, not sorting, but sitting with each one long enough to hear what it was trying to say, and writing, for the ones that do not make it, a reason that treats the writer like someone who tried.\n\nI want you to know somebody noticed that. Not the score, not the rank — the care. The way you give a losing entry the same unhurried attention as a winning one, as if every small hope handed to you deserves a real answer, not a shrug.\n\nSo thank you. For the late hours nobody sees. For reading the four-hundredth thank-you note as if it might be the first one that means it. For keeping a little room in all that judging for kindness.\n\nWhen you finish tonight, I hope the last thing you read is something that makes you glad you stayed. I hope this one, at least, was that.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1–1000 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 1000 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-1000 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
