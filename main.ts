// Houseplant's One-Line Complaint — a text after a week unwatered.
// Angle: not a plea but a diary entry with a witness; the cactus
// sending a card makes the neglect feel officially documented.

import { mkdirSync, writeFileSync } from "node:fs";

const diary = new Map<string, string>([
  ["day", "Day 7:"],
  ["state", "I've started photosynthesizing out of spite."],
  ["witness", "The cactus sent a sympathy card. It just said 'told you.'"],
]);
const text = [...diary.values()].join(" ");

if (text.length > 160) throw new Error(`too long: ${text.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text.length, text);
