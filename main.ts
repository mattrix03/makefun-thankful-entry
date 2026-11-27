import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const essay = `Before the first bus, the old gardener firmed the soil around two oaks in the little public garden. Both their shadows fit across his boot. He’d put a new slat in the bench and set it facing east. He only knew the view standing up.

The night nurse came through the gate carrying her shoes. She sat and set them down between her feet. When the light reached her bare toes, she spread them. The gardener had finished the hedge before she came. He went back to the far end and took it a leaf at a time, closing the shears with both hands so softly they barely clicked.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${essay}\n`, "utf8");
