import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `The mapmaker drew a road through mountains he would never cross.

He folded the survey to fit his desk. He moved the hairpin warning back onto the straight, where he’d tell his daughter to ease off the gas. He measured the climb bend by bend, twenty-seven miles to the pass. He marked the well there in blue.

Years later one of his maps came back in the post, worn soft at the folds. A pencil line followed every bend. At one fold the point had gone through the paper. On the far side of the tear, the line went on. At the end someone had written “We arrived.”`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
