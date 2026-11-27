import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `You know the night train by the loose blind tapping the glass as the carriages come round the bend. You walk the length of the crossing gate and tug the latch. When it holds, you give the driver green. In the last carriage, someone sleeps with their glasses folded on the table.

Tonight the engine slows. The driver keeps his palm on the wheel and lifts two fingers. You look over your shoulder. Just your coat on its nail.

The engine is past when you lift your hand. You keep it up for the last carriage. The glasses haven’t shifted.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
