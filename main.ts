import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `Sea calm. Lamp lit. No ships in trouble.

The keeper had a shelf of books that said so. One winter he’d opened an old one to see what he’d done on his birthday. Sea calm. Lamp lit. No ships in trouble.

At dawn a timer would take over. On his last watch, a ship passed beyond the reach of the light. He saw no hull, caught no name. Low in the dark, a lamp flashed twice. He held his cup halfway to his mouth until the glass went cold against his thumb.

Sea calm. Lamp lit. No ships in trouble. Two flashes.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
