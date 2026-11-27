import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `Before the first bus, the gardener pressed the soil firm around two oaks in the public garden. Both shadows fit across his boot. He’d put a new slat in the bench and turned it east. He’d only seen the view standing up.

The night nurse came through the gate with her shoes in one hand. She sat on the bench and put them between her feet. When the light reached her bare toes, she spread them. The hedge was already cut. He went back to the far end and clipped a leaf at a time, closing the shears with both hands. They barely clicked.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
