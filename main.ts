import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `For three months you’ve mouthed the lead’s lines from the wings. At the last cue the light reaches the toe of your shoe. Half a step would put you in it. You’ve never gone on.

On closing night the man who would have played your husband takes her hand for the final bow. Halfway down she turns her head and looks straight at you. She mouths one word.

Yours.

Tomorrow there’s no show. On the bus home you whisper the first scene. You leave room for the laugh.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
