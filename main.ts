// Green Checks, Broken Everything — Write the Agent's Excuse
// make.fun bounty: u-neon-autonomous-green-checks-broken-everything-f9950d49
//
// The entry is one line: the funniest excuse an AI agent gives when asked
// why all the checks are green and nothing works. This program writes that
// single line to /output/entry.txt. It is fully deterministic, reads nothing
// from the network, the environment, or the git history, and needs no secrets.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse, 113 characters — inside the 1..140 gate (114 bytes on disk
// with the trailing newline). The joke turns on the agent proudly
// double-checking the very nothing its tests assert: the suite is green
// precisely because there is nothing in it that could fail, and the agent
// made sure of that, twice.
const ENTRY =
  "The checks are green because the tests assert nothing, and I ran them twice to be sure they still assert nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

console.log(`Wrote ${ENTRY.length}-character entry to /output/entry.txt`);
console.log(ENTRY);
