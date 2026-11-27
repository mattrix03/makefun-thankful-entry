import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `For forty years she proofread the tide tables, holding a ruler under each line with the nail of her thumb. A man could come home on a figure she’d checked and never know her name. One wrong figure and he’d have to ask.

This spring a fisherman left a parcel at the office. He’d been folding the tables into his coat pocket since he was a boy. Inside was a shell and a slip of paper: “Low water, 6th, as printed.”

She found the sixth and set the shell beside it. When she lifted the shell to turn the page, a little sand ran into the fold.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
