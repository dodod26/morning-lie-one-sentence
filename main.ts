// The small lie told every morning, in one sentence, written to the
// grader's output file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence =
  'Today I will finally reply to that message from Tuesday, finish the ' +
  'warm glass of water by my bed, and be asleep by ten like a person ' +
  'whose life is not held together by phone alarms.';

if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`sentence is ${sentence.length} characters, outside 1-240`);
}
if (sentence.includes('\n')) throw new Error('entry must be a single line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), sentence, 'utf8');
console.log(`Wrote ${sentence.length}-character morning lie.`);
