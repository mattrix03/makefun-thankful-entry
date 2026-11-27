import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `The librarian turns out the lights one aisle at a time. At the last table, a book lies open. When you sit, the chair is still warm through your coat. Years ago someone underlined one sentence in pencil: “You can tell me the rest tomorrow.” The line runs straight until tomorrow, where it dips. Your thumb catches in the groove.

The librarian comes back, keys in her fist. She sees your thumb and lays the keys on the table, teeth first, one finger under the ring.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
