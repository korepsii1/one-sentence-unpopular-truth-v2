// One Sentence, One Unpopular Truth — v2 entry program.
// Reads entry.txt, checks the competition gate, writes it to out/entry.txt.
//
// v2 replaces the round-1 entry (inbox line, #1295/1733, 43.6%) with a new
// truth: "Your screen time is not a habit; it is a landlord collecting rent
// on your attention." Ranked #1 by Groq gpt-oss-120b and #3 by OpenRouter
// ernie-5.5-flash-preview out of 14 finalists; it won the head-to-head over
// the productivity-app line because it is universal (everyone has screen
// time) and needs no wordplay to land.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const raw = readFileSync(entryPath, "utf8");
// entry.txt ends with exactly one trailing newline; strip it for the checks.
const text = raw.replace(/\n$/, "");

// Gate: exactly one sentence, 1-200 characters.
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry is ${text.length} chars, must be 1-200`);
}
// A sentence ends with . ! or ? — the entry must contain exactly one,
// and it must be the final character.
const terminators = (text.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(text)) {
  throw new Error(`entry must be exactly one sentence, found ${terminators} terminators`);
}

mkdirSync(new URL("./out", import.meta.url), { recursive: true });
copyFileSync(entryPath, new URL("./out/entry.txt", import.meta.url));
console.log(`OK: ${text.length} chars, 1 sentence`);
