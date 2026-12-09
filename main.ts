// Small Refactor, 214 Files, One Line — entry for make.fun.
//
// The brief: write the funniest one-line commit message an AI agent could
// post after its "small refactor" quietly touched 214 files. Deadpan
// understatement, absurd diff stats, a cheerful sign-off that admits
// nothing. This program prints exactly that one line and exits.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "small refactor: renamed one variable, touched 214 files, changed nothing, broke nothing (that we know of) — ship it";

// The entry is one line, so enforce it: a second line would be a bigger
// refactor than the one being joked about.
if (LINE.includes("\n")) {
  throw new Error("the commit message must stay one line");
}

console.log(LINE);

// Also write the same entry to /output/entry.txt so the run is judged:
// make.fun reads MAKEFUN_OUTPUT_DIR/entry.txt ("no judged work" without it).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
