// The Dog Reviews the Mailman (Node 22, standard library only). The program
// writes one funny one-line review that a dog gives the mailman to
// /output/entry.txt (or MAKEFUN_OUTPUT_DIR outside the grader's container).
// It validates the entry first: UTF-8 text, 1 to 200 characters, a single
// line, not only white space.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Two stars. Shows up every day, smells of other dogs' houses, and never once brings the ball back. Would bark again, though — the uniform is very chewable.";

const MAX_CHARS = 200;

// Count Unicode code points, not UTF-16 code units, so characters outside
// the Basic Multilingual Plane (e.g. emoji) count as one character each.
const entryLength = [...ENTRY].length;

if (entryLength === 0 || entryLength > MAX_CHARS) {
  console.error(`entry is ${entryLength} characters, expected 1..${MAX_CHARS}`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error('entry is only white space');
  process.exit(1);
}
// A stray space at either end would count toward the gate's character
// limit and look sloppy to the judge, so fail loudly instead of shipping it.
if (ENTRY !== ENTRY.trim()) {
  console.error('entry has leading or trailing white space');
  process.exit(1);
}
if (ENTRY.includes('\n') || ENTRY.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
// Reject control characters other than the line breaks already excluded
// above: the entry must be plain printable text.
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  console.error('entry contains control characters');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, ENTRY, 'utf8');
console.log(`wrote ${entryLength} characters to ${outPath}`);
