import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `For forty years she proofread the tide tables, her thumbnail pinning a ruler beneath each line. A man could come home on a figure she’d checked and never know her name.

This spring a fisherman left a parcel at the office. Since boyhood he’d folded the tables to fit his coat pocket. Inside were a shell and a slip of paper. “Low water, 6th, as printed.”

She found the sixth and set the shell beside the figure. She lifted the shell to turn the page. Sand ran into the fold.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
