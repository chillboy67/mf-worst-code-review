// Entry for make.fun: The Worst Sentence in a Code Review.
// One line, at most 280 characters: the single most painful sentence you
// could hear in a code review.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "I see what you were trying to do here, but I've rewritten the whole thing — please review my 2,000-line replacement by Friday.");

// One line, 126 characters — the fake empathy, the total rewrite, and the
// deadline: three stabs in one sentence, and you still have to review it.
// The sentence is the entry: nothing else is written to /output.
