import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `For thirty years she filed envelopes she wasn’t allowed to open. In her last week at the dead-letter office she opened one. The postmark was fifty years old. The name had run into the paper.

Thank you for sitting with me at the station. I ran out of things to say. You didn’t get up. You turned the newspaper over and showed me how to do the crossword.

She read it once, slowly. Even the pencilled address. Then she filed it again.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
