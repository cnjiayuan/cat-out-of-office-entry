// Cat's Out-of-Office: writes the cat's one-line auto-reply to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out of office: my human is on vacation, so all treats, laps, and 3 a.m. hallway sprints are now self-service.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length > 200) throw new Error("line too long for the gate");
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
