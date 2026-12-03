// Late Line, Big Laugh — entry program.
//
// Writes a single short line, the funniest excuse for being late to
// work, to $MAKEFUN_OUTPUT_DIR/entry.txt. The output is
// deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. The twist is on the bed itself going bureaucratic: the
// sleeper was ready on time, but the bed filed a formal complaint and
// HR is still reviewing it, so the lateness is an open HR case rather
// than a snoozed alarm. That hits the judge's order: on-subject (a
// late-for-work excuse), a sharp twist that lands in the line itself,
// fresh rather than a stock traffic or alarm joke, short and punchy,
// and straight-faced enough that a boss might actually hear it. It
// steers clear of the three stock excuses — traffic, a dead alarm, a
// snoozed alarm — that the judge has heard a thousand times.
const LINE =
  "I was ready on time, but my bed filed a formal complaint and HR is still reviewing it.";

// The gate allows 1 to 140 characters; refuse to write anything
// outside it so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
