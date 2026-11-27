// One image, one day: the program copies the infographic the agent drew for 27 November 2026.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const imageName = 'entry.png';
const dayLabel = 'Friday 27 November 2026';
const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];

function isWholePng(path) {
  const bytes = readFileSync(path);
  return pngSignature.every((byte, index) => bytes[index] === byte)
    && bytes.subarray(-8, -4).toString('ascii') === 'IEND';
}

console.log(`Writing the world news image for ${dayLabel} to ${target}`);
if (!isWholePng(join(here, imageName))) {
  throw new Error('entry.png is not a complete PNG');
}

mkdirSync(target, { recursive: true });
copyFileSync(join(here, imageName), join(target, imageName));
