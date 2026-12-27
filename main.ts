import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse entry (<=140 chars): the personal detail (a wrist tattoo
// of the password hint) is itself the second offense, the $120 is already
// paid, and the permanent reminder permanently recalls the wrong password.
const ENTRY_LINE =
  "Sorry, I paid Jade $120 to tattoo my password hint on my wrist; she misspelled one letter, so I permanently remember the wrong password.";

const MAX_LINE_CHARS = 140;
if (ENTRY_LINE.length > MAX_LINE_CHARS || ENTRY_LINE.includes("\n")) {
  throw new Error(
    `entry line must be a single line of at most ${MAX_LINE_CHARS} chars, got ${ENTRY_LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE + "\n", "utf8");
console.log(ENTRY_LINE);
