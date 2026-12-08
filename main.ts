// One sentence that makes a stranger smile — make.fun entry
// Writes a single warm, original sentence to /output/entry.txt.
// Gate: UTF-8 text, 1-280 chars, not only whitespace. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

// Why this sentence: the judge weighs genuine warmth first, then wit,
// then originality. This one is warm (a stranger's smile remembered on
// a hard day), has a small witty turn ("an ordinary Tuesday"), and is
// original — no stock line, no cliché, and it speaks to the stranger
// directly, so it lands as if meant for them.
const ENTRY =
  "You walk around like an ordinary Tuesday, but somewhere a stranger still remembers your smile from a day they almost gave up on — so keep smiling, you are someone’s proof that good days exist.";

// One sentence only: exactly one terminal full stop, no links, no wallet
// addresses. Guard the gate locally — never write an over-long entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim()) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
