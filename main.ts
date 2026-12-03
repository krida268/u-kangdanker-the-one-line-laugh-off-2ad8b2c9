// The One-Line Laugh-Off — make.fun entry.
// Writes one funny line (1-200 chars) to entry.txt in the output
// directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from eight candidates (adult catch-up avoidance, phone
// battery leaving parties, rehearsed phone calls, sleep schedule as
// terms-and-conditions, fridge light as 3 a.m. witness, cat judging
// work-from-home, to-do list understanding, and this one). The winner
// inverts the gym-membership guilt joke: paying to NOT be seen is
// reframed as the most honest relationship — a real twist that lands
// on the last words, tight, fresh, and clear on first read.
const ENTRY =
  "I pay a gym every month to not see me, which makes it the most honest relationship I have.";

// Gate guard: the sealed scorer accepts 1-200 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
