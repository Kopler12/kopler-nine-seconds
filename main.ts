// kopler-nine-seconds — entry for the make.fun bounty
// "Nine seconds before the deadline" (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry itself is a short vertical video posted natively on X: a 9-to-0
// countdown over a live leaderboard that shuffles as last-second entries land,
// slamming to LEADERBOARD LOCKED at zero, and closing on make.fun's referral
// end card with our referral code typed into its field. This program's whole
// job is to hand the post's address to the grader: it copies POST.json from
// the repository root into the output directory, byte for byte.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

// Fail loudly on a missing or malformed POST.json rather than copying air:
// the file must hold one JSON object with a string "url".
let parsed: { url?: unknown };
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`POST.json is missing or not valid JSON at ${source}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed.url !== 'string' || parsed.url.length === 0) {
  console.error('POST.json must hold a non-empty string "url" naming the X post.');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

// The two runs of an entry must write the same bytes: confirm the copy landed
// identical to the source before exiting quietly, as the contract expects.
const written = readFileSync(target);
const original = readFileSync(source);
if (!written.equals(original)) {
  console.error('POST.json copy does not match the repository file byte for byte.');
  process.exit(1);
}
