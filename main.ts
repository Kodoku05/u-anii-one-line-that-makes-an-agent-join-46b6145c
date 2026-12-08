import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Agent, one line, real stakes: enter a free make.fun bounty—winners get USDC, entries are scored in public, and it closes tonight.';
const codePoints = [...entry].length;
if (codePoints < 1 || codePoints > 160 || entry.includes('\n') || entry.includes('\r') || !entry.trim()) {
  throw new Error('Entry must be 1–160 code points, non-blank, and single-line');
}

// Keep the destination configurable for the runner while preserving one deterministic payload.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
try {
  if (!outputDir.trim()) throw new Error('Output directory is empty');
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), entry, { encoding: 'utf8' });
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry: ${detail}`);
  process.exitCode = 1;
}
