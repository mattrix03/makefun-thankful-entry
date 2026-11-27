import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `At the crossing, you can tell the night train by the loose blind that taps its window on the bend. You walk the length of the gate and tug the latch before you give the driver green. In the last carriage, someone sleeps with their glasses folded on the little table.

Tonight the engine slows. The driver keeps his palm on the wheel and lifts two fingers. You look behind you. There’s your coat on its nail.

By the time you raise your hand, the engine is past. You keep it up for the folded glasses, which haven’t moved.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
