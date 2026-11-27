import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `At the dead-letter office she’d spent thirty years filing envelopes she was forbidden to open. In her last week she opened one. The postmark was fifty years old. The stranger’s name had run into the paper.

Thank you for sitting with me at the station. When I ran out of things to say, you didn’t get up. You turned the newspaper over and showed me how to do the crossword.

She read it once, slowly, even the pencilled address that had brought it nowhere. Then she filed it again. For the length of that page, somebody had stayed.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
