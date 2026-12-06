// What You'd Do With Your Last $100 — make.fun bounty entry.
// The program writes one line to /output/entry.txt for the program/v1 harness:
// exactly what the entrant would spend their last $100 on and why. The line
// names a concrete split with real amounts — a bike for delivery shifts, a
// charger and a haircut for the interview, rice to eat — and turns on the
// honest detail that the next $100 has to be earned, not wished for.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "$60 for a secondhand bike so I can take the delivery shifts, $25 for a charger and a haircut for the interview, $15 for the biggest bag of rice I can carry — because the next $100 has to come from me, not from luck.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
