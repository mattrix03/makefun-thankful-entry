import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `At the border desk, an old man holds up his cuffs. In the doctor’s language you say: I can button my own shirt again. You read a child’s note to the stranger who lent her a coat: I was still warm when I woke up. They look at each other while you speak.

The last woman holds her phone to the slot. You tell her brother, in her careful voice, that she still has his key.

She turns back. In your language, a word at a time: Thank you for bringing me across.

You open your mouth to say it, not me. Then you slide her phone back with both hands.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
