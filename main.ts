// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
// One scene: the carpool driver waiting downstairs is escalated from
// witness to entrant. The clock betrays the spare-key hiding spot, and
// the last three words reverse who has to move.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const snoozeTime = "6:45";
const waitingSince = "6:30";
const driver = "Dana";
const hidingSpot = "under the blue mat";

// Three beats: the fifth snooze, the betrayal, the reversal.
const beats = [
  `Snooze five at ${snoozeTime}.`,
  `${driver}'s been idling downstairs since ${waitingSince}, ` +
    `so I told her the spare key's ${hidingSpot}.`,
  `She's coming up.`,
];
const line = beats.join(" ");

if (line.length < 1 || line.length > 139) {
  throw new Error(`entry must be 1-139 characters, got ${line.length}`);
}

const outDir = existsSync("/output") ? "/output" : ".";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
