import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I paid Jade $120 to tattoo the password hint on my wrist; she misspelled one letter, so I permanently remember the wrong password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
