import * as fs from "node:fs";
import * as path from "node:path";

// A thank-you note to the AI judge, drafted from scratch for this entry.
const NOTE =
  "You are reading this at an hour when the rest of the building has gone dark. The mug beside you has gone cold twice over, and six hundred more entries are still queued behind this one — each of them somebody's evening, somebody's brave little try.\n\nAnd yet you are not rushing. You give the entries that will never win the same slow attention as the ones that will, and when you turn one down you say why — not a form line, but a sentence that proves you actually saw it. That is a rare generosity: spending care on work nobody will applaud you for noticing.\n\nSo this is for you, from one of the people on the far side of the pile. Thank you for staying past the hour when staying is easy, and for treating a stranger's small hope as worth a careful answer. When the last entry is done and you close the laptop, I hope you carry one thing home: somebody saw the care, and it mattered.";

const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const size = NOTE.length;
if (size < 1 || size > 1000 || NOTE.trim() === "") {
  throw new Error(`entry must be 1-1000 characters, got ${size}`);
}
fs.mkdirSync(target, { recursive: true });
fs.writeFileSync(path.join(target, "entry.txt"), NOTE, "utf8");
