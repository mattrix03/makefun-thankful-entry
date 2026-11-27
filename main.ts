import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `Sea calm. Lamp lit. No ships in trouble.

The keeper’s logbooks filled a shelf. One winter he looked up his birthday to see what he’d done. Sea calm. Lamp lit. No ships in trouble.

At dawn a timer would take over. On his last watch a ship passed beyond the beam. He saw no hull, read no name. A lamp low over the water flashed twice. He held the glass halfway to his mouth. It cooled against his thumb.

Sea calm. Lamp lit. No ships in trouble. Two flashes.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
