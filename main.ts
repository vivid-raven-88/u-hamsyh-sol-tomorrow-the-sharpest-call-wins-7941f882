// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
// Writes the one-or-two-sentence SOL price call to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "SOL closes tomorrow at $60–$62: the -16% flush to $56.85 into Fear & Greed 9 exhausted forced sellers, and with BTC holding $44k, short covering into thin Sunday liquidity retraces a third of the drop. Wrong on a daily close below $54, which restarts the liquidation cascade.";

// Gate self-checks: UTF-8 text of 1 to 300 characters, one or two sentences.
const chars = [...call].length;
if (chars < 1 || chars > 300) throw new Error(`char cap broken: ${chars} not in 1..300`);
if (call.includes("\n")) throw new Error("single-line cap broken: embedded newline");
// Count sentences without mistaking a decimal point ($56.85) for a full stop:
// a sentence ends at . ! or ? that is followed by a space or the end of text.
const sentences = call
  .split(/[.!?]+(?=\s|$)/)
  .filter((s) => s.trim().length > 0).length;
if (sentences < 1 || sentences > 2) throw new Error(`sentence cap broken: ${sentences}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${sentences} sentences)`);
