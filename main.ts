import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Where the GPS Finally Gives Up — one line: the thing a navigation device
// says out loud at the moment it gives up on you. It must read as the
// DEVICE speaking, not a description of one.
// Chosen line (drafted fresh in this session, after 7 candidates were compared):
const entry =
  "I've recalculated seventeen times. The satellites have filed for divorce.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// The device is speaking in its own voice: it has done the recalculating,
// and now even the satellites have given up on the driver.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, must be 1-200`);
}
if (!entry.trim()) {
  throw new Error('entry must not be only whitespace');
}
if (entry.includes('\n')) {
  throw new Error('entry must be a single line');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
console.log(`wrote ${entry.length} chars to ${join(out, 'entry.txt')}`);
