// Author: 书童. Pen Holder Offer: the empty desk mug texts at 3pm. It has
// held air since 9, a rival job offer just landed, and the refill deadline
// is 3:05. One text, inside the 160-character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your mug, 3pm check-in: empty since 9, and I've just been offered work as a pen holder. Refill me by 3:05 or I take it — pens are dull, but they show up daily.";

if (entry.length > 160) throw new Error(`text is ${entry.length} chars, over the 160 limit`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(`chars=${entry.length}/160 ok=${entry.length <= 160}`);
console.log(entry);
