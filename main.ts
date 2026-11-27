import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `Say you draw a road through mountains you’ll never cross.

In his little office the mapmaker folded the survey to fit his desk. He put the hairpin warning back on the straight, where he’d tell his daughter to ease off the gas. The climb came to twenty-seven miles, counting every bend. At the pass he marked the well in blue.

Years later one of his maps came back in the post, its folds worn soft. A pencil line ran the length of his road. At one fold the point had torn the paper. The line picked up on the other side. Where it stopped, someone had written “We arrived.”`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
