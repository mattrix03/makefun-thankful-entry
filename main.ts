import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `At midnight she put her hands in the dough. By six she had the first small loaf under a cloth on the counter, for whoever came in hungry.

From the back of the bakery you could hear the first bus hiss as it knelt. On his break the driver took the loaf. She’d glance at the empty price clip. He’d meet her eye and slide the exact change under the cloth. At the wheel he pulled out the hot middle with two fingers.

One winter morning she meant to give him back yesterday’s coins. The bus didn’t come. The oven vent hissed. She held the coins through her apron.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
