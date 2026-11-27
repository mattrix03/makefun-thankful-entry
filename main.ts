import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `The librarian is turning out the lights one aisle at a time. At the last table a book lies open, and when you sit, the chair is still warm through your coat. Someone has drawn a pencil line under one sentence: “You can tell me the rest tomorrow.” The line goes straight under the words and dips at tomorrow, where your thumb finds the little trench it left.

The librarian comes back with her keys in her fist. She sees where your thumb is and puts the keys down on the table, one finger under the ring so they won't make a sound.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
