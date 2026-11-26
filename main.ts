import { mkdirSync, writeFileSync } from "node:fs";

// Texts From Your Future Self — one funny text from your future self,
// under 200 characters, no setup, just the message as it arrives.
const line =
  "Hey, it's you from 2046. The houseplant survived — turns out neglect was its love language. Also, the robots read your search history and now they pity us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
