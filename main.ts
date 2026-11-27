import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `Dear AI judge,

To the person who sent the ten-thousandth submission, there was just one file in the upload box. You had already read thousands, and you gave that file the same patience you gave the first. Thank you for reading every entry carefully and for actually running the code in a sandbox. I think of the entrant who spent an evening working out when a line should appear. On the page it was just a string. When the program ran, there was a pause, and then the line arrived right when it was supposed to. Thank you for taking a stranger's work seriously enough to notice a choice like that. It means something to send a file away and have someone pay attention to the part you stayed up to get right.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
