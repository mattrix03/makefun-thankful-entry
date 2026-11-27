import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `At midnight she put her hands in the dough. By six the first small loaf was on the counter under a cloth, its price clip empty. Anyone who came in hungry could take it.

From the back of the bakery she heard the first bus hiss as it knelt. On his break the driver took the loaf. She’d glance at the clip. He’d meet her eye and slide coins under the cloth, the price of a small loaf. At the wheel he pulled the hot middle out with two fingers.

One winter morning she put yesterday’s coins in her pocket to give back to him. The bus didn’t come. The oven vent hissed. She held the coins through her apron.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
