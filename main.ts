import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `At the border desk, an old man holds up his cuffs. In the doctor’s language you say, “I can button my own shirt again.” You read a child’s note to the stranger who lent her a coat. They look at each other as you say, “I was still warm when I woke up.”

The last woman in line slides her phone through the slot. You tell her brother, “I still have your key.”

She turns back. “Thank you,” she says in your language. “For bringing me across.”

You open your mouth to tell her you only brought the words. You slide her phone back with both hands.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
