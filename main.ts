// The Hundred-Play Pitch Jam — entry generator.
// Writes the four-line game pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: One Hundred Mornings",
  "Hook: You are the only baker in a town that forgets you every night, so each dawn you must win your regulars back with a single perfect loaf.",
  "Core loop: In the first thirty seconds you grab three ingredients from a pantry that shuffles overnight, knead to the rhythm of a ticking oven, and slide the loaf in before the timer burns it.",
  "Why replay: Every morning the town's tastes, your pantry, and one regular's secret craving all reroll, so no two loaves — and no two mornings — ever repeat, and the hundredth dawn bakes the town's memory back for good.",
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate the pitch against the competition gate before writing:
// exactly four lines, 1-800 characters, at most 120 words, and a
// one-sentence hook (counted with [.!?](?:\s|$) so abbreviations and
// domains inside the text are not mistaken for sentence ends).
const lines = PITCH.trimEnd().split("\n");
const words = PITCH.trim().split(/\s+/).length;
const hookSentences = (lines[1].match(/[.!?](?:\s|$)/g) ?? []).length;
const problems: string[] = [];
if (lines.length !== 4) problems.push(`expected 4 lines, got ${lines.length}`);
if (PITCH.trimEnd().length < 1 || PITCH.trimEnd().length > 800)
  problems.push(`expected 1-800 characters, got ${PITCH.trimEnd().length}`);
if (words > 120) problems.push(`expected at most 120 words, got ${words}`);
if (hookSentences !== 1)
  problems.push(`expected a one-sentence hook, got ${hookSentences} sentences`);
if (problems.length > 0) {
  console.error(`Invalid pitch: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${join(outDir, "entry.txt")}`);
