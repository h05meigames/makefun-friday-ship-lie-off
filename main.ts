// The Friday Ship Lie-Off — v2.
// One line, 140 characters or fewer: the most convincing lie a developer
// tells themselves right before shipping on a Friday.
//
// v1: "It's Friday, the tests are green, and nobody uses this on weekends
// anyway — ship it and let Monday deal with it." (112 chars)
// v1's weakness: three beats of setup before the punch. "The tests are
// green" is filler every Friday-ship lie already says, and "let Monday
// deal with it" is flat — it blames a day, not a person, and the ending
// lands as two imperatives in a row instead of one punch.
//
// v2 fixes it: the green-tests clause is cut, the line opens straight on
// the fresh angle (the weekend as a safety net nobody is watching), and
// the punch is the dev dumping the fallout on their own future self —
// "Monday-me", in the exact words a tired shipper would use.
// Gate: the entry file is UTF-8 text of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const lie =
  "Nobody uses this on weekends anyway — ship it Friday, and if it breaks, Monday-me can deal with it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lie + "\n", "utf8");
console.log(lie);
