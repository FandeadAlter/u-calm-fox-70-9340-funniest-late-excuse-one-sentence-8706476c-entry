import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my Roomba unionized, blocked the door, and demanded weekends off before releasing my shoes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
