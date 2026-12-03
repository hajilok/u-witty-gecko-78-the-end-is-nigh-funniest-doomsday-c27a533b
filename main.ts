import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "15 April: the IRS audits the Sun, finds 4.6 billion years of unreported fusion, and repossesses it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
