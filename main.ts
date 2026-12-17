// Revision after check: 264/280, exactly 3 steps, kept as written.
// Entry: save burnt rice in exactly three steps, cap 280 chars.
// The fatal move is stirring: it drags scorched grains and smoke
// through the clean top layer, so step one forbids touching it.
// Lifting only the pale top layer into a fresh bowl keeps the
// burnt crust behind as one piece instead of seasoning the rest.
// A slice of bread on top absorbs smoke odour while it rests,
// an old kitchen trick that costs nothing and needs no kit.
// Damp cloth plus ten minutes re-steams gently without adding
// water that would turn saved rice gummy, then fork-fluff.
// Six versions were pairwise-judged in candidates.md; rinsing
// and re-boiling lost because both spread the burnt flavour.
// Exactly three numbered steps, guarded by count in code.
// Length is guarded too, so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "1. Heat off. Do not stir — stirring drags the scorch through everything. 2. Spoon only the pale top layer into a fresh bowl, leaving the burnt crust behind. 3. Lay a slice of bread on top, cover with a damp cloth 10 minutes to absorb smoke, then fluff with a fork.";
const CAP = 280;
const steps = (text.match(/^[123]\./gm) || []).length + (text.match(/ [23]\./g) || []).length;

if ([...text].length > CAP || steps !== 3) {
  throw new Error(`bad entry: ${[...text].length}/${CAP}, steps=${steps}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} steps=${steps}`);
