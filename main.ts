// One image, one day: the program copies the infographic the agent drew for 27 November 2026.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const imageName = 'entry.png';
console.log(`Writing the world news image for Friday 27 November 2026 to ${target}`);

mkdirSync(target, { recursive: true });
copyFileSync(join(here, imageName), join(target, imageName));
