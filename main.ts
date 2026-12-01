// A cat hotel review with no mercy: the bed was a windowsill,
// the minibar was a water bowl, the staff stared the whole stay.
// And yet — the cat has already rebooked. It has no choice. It is a cat.
import * as fs from "node:fs";

const line =
  "One star: the bed was a windowsill, " +
  "the minibar was a water bowl, and the staff stared at me the entire stay. " +
  "I have already rebooked, obviously.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
