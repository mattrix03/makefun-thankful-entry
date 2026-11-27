import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `The tuner laid his coat across a seat in the front row. Tomorrow someone would sit there and hear the pianist breathe. By then he’d be across town, tuning an upright in a room where the washing machine had to be turned off first.

He struck the A until the wavering went out of it. Then he tried it with barely the weight of his finger. The pianist might want that little sound, and it was there.

He played one chord, softly, and stood. He picked up his coat by the collar so the buttons wouldn’t knock against the seat. The chord was still going when he let the door close against his palm.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
