// Your Alarm Clock Has Something to Say — one line, in the clock's own voice,
// written verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt (program/v1 harness).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "It's 5 AM. I checked twice — even I was hoping I was wrong.";
if (/[\r\n]/.test(LINE)) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
