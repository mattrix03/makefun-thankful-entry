import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `The tuner laid his coat across a front-row seat. Tomorrow someone would sit there and hear the pianist breathe. By then he’d be across town tuning an upright in a room where the washing machine had to be turned off.

He struck the A until the wavering stopped. He tried it again with just the weight of his finger. The note held.

He played one chord, softly, and stood. He lifted his coat by the collar so the buttons wouldn’t knock against the seat. He let the door close against his palm. The chord went on ringing in the empty seats.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
