import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out of office: Emma's in Kyoto until Sunday; I, Miso, run the house now, moved your meeting to her laundry basket at 4 p.m., and will attend if the sunbeam does. She can apologize in tuna.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log([...line].length);
