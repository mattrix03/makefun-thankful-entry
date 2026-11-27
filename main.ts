import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `For three months you’ve mouthed the lead’s lines from the wings. You’ve never gone on. At the last cue the light reaches the toe of your shoe. Half a step and you’d be in it.

On closing night the man who would have played your husband takes the lead’s hand. They bow to the house. Halfway down she turns her head and looks straight at you. Her lips move.

Yours.

On the bus home you whisper the first scene. You leave room for the laugh.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
