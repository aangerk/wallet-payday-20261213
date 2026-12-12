// Your Wallet the Day After Payday: One Honest Line.
// Writes one wallet-voice line (184 characters) to /output/entry.txt:
// down to $4.17 after rent, a Steam sale, and a wedding envelope that
// cost four times what was promised.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One day after payday, your wallet here: I'm down to $4.17 — rent took $950, Steam took $59 for games you'll never play, and that wedding envelope was $200, not the $50 you pinky-swore.";

// Self-check: the gate accepts 1-200 characters, not only white space,
// on a single line; this entry also carries no link. The amounts are the
// specificity the brief asks for: $950 rent, a $59 Steam sale, and a $200
// wedding envelope against a $50 promise, leaving $4.17 the day after payday.
const chars = [...LINE].length;
if (
  chars < 1 ||
  chars > 200 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  /https?:\/\//.test(LINE)
) {
  throw new Error(`entry must be one link-free line of 1-200 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
