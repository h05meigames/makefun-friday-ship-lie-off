// The Friday Ship Lie-Off — v3 (rewrite, post-open session).
// One line, 140 characters or fewer: the most convincing lie a developer
// tells themselves right before shipping on a Friday.
//
// v2: "Nobody uses this on weekends anyway — ship it Friday, and if it
// breaks, Monday-me can deal with it." (99 chars)
// Concrete defects of v2 against the judge brief:
// 1. FRESHNESS (criterion 4): "Nobody uses this on weekends anyway" is
//    the stock Friday-ship excuse — some version of "nobody is watching"
//    is what every entry says. It is an excuse about the users, not a
//    lie about the ship itself.
// 2. TIGHTNESS (criterion 5): "ship it Friday" restates the premise.
//    The task already IS shipping on Friday, so those three words buy
//    nothing and delay the punch.
// 3. FUNNY (criterion 2): "Monday-me can deal with it" ends on a
//    person who does not exist yet, and "deal with it" has no image
//    and no cost — the laugh is a mild smile at best.
// 4. CONVINCING (criterion 3): v2 never shows the dev half-knowing
//    the lie is false. The most believable Friday lies are the ones
//    the shipper catches themselves telling and tells anyway.
//
// v3 fixes all four with a real sentence change, not a synonym swap:
// the angle moves to the untested rollback (a lie about the safety
// net, not about the users); the premise restatement is cut; and the
// punch is the dev admitting the rollback was never tested — then
// re-asserting the lie in the same breath, ending on the punch.
// Gate: the entry file is UTF-8 text of 1 to 140 characters.
// Post-v3 targeted edit (separate step, entry line only): "the change"
// -> "the diff" — the exact word a tired shipper uses for a one-line
// ship; two characters tighter, same punch.
import { mkdirSync, writeFileSync } from "node:fs";

const lie =
  "It's Friday, the diff is one line, and if prod breaks, the rollback is one click — I never tested the rollback, but it's one click.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lie + "\n", "utf8");
console.log(lie);
