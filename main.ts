// Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe — make.fun entry.
// Zero dependencies, no network. Writes the recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string = [
  "Sweet Iris, inspired by La Vie Est Belle — original blend, not the proprietary formula (30.0g, 18% fragrance oils).",
  "Top: blackcurrant oil 0.4g, pear oil 0.6g.",
  "Heart: iris oil 0.9g, jasmine oil 0.6g, orange blossom oil 0.5g.",
  "Base: praline oil 0.9g, vanilla oil 0.7g, patchouli oil 0.4g, tonka bean oil 0.4g.",
  "Perfumer's alcohol 24.6g. Fragrance oils total 5.4g; 5.4+24.6=30.0g.",
  "1) Weigh each oil into a glass bottle on a 0.1g scale, base first, then heart, then top; swirl 30 seconds.",
  "2) Add alcohol away from flame, cap, shake gently 1 minute.",
  "3) Macerate 14 days in a dark cupboard; shake 10 seconds daily for the first 7 days, then rest.",
  "4) Pour into an atomizer; label name and date.",
  "Patch test: dab on inner forearm, wait 24 hours; if itching or redness appears, wash off and do not wear it.",
].join("\n");

// Gate self-check: 1-800 code points, not only whitespace. Hardened in
// round 2: reject control characters (line breaks excepted), blank edge
// lines / stray edge whitespace, and any text whose final line is not the
// patch-test note, so the judged recipe always ends on the safety note.
function validate(text: string): string[] {
  const problems: string[] = [];
  const count: number = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > 800) problems.push(`length ${count} outside 1-800`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\u0000-\u0009\u000B-\u001F\u007F]/.test(text))
    problems.push("contains control characters");
  const lines: string[] = text.split("\n");
  if (lines.some((line) => line.trim().length === 0))
    problems.push("contains a blank line");
  if (!lines[lines.length - 1].startsWith("Patch test:"))
    problems.push("does not end with the patch-test note");
  return problems;
}

// Optional argv[2] overrides the candidate text, for negative self-checks only;
// the harness runs with no arguments and always gets ENTRY.
const candidate: string = process.argv[2] ?? ENTRY;
const problems: string[] = validate(candidate);
if (problems.length > 0) {
  console.error(`gate self-check failed: ${problems.join("; ")}`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), candidate, "utf8");
console.log(`wrote ${[...candidate].length} chars to ${join(outDir, "entry.txt")}`);
